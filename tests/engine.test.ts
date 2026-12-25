import { describe, expect, it } from "vitest";
import {
  collectAdaptiveFollowUpFields,
  daysBetween,
  derive,
  estimateAmount,
  evaluate,
  evaluateCrossRules,
  isVerificationStale,
  monthsBetween,
} from "../src/engine/index.js";
import type { CrossRule, Profile, Programme } from "../src/engine/index.js";

const base = {
  explain: "x",
  source_url: "https://example.org",
  source_status: "official" as const,
  verified_at: "2026-12-25",
};
const programme = (
  criteria: Programme["criteria"],
  overrides: Partial<Programme> = {},
): Programme => ({
  id: "p",
  name: "P",
  provider: "X",
  level: "national",
  region: "DE",
  official_url: "https://example.org",
  completeness: "reviewed",
  status: "open",
  benefit: { type: "grant" },
  calls: [{ label: "c", deadline: null }],
  criteria,
  ...overrides,
});
const TODAY = "2026-12-25";

describe("three-valued verdicts", () => {
  const p = programme([
    {
      ...base,
      id: "seat",
      kind: "hard",
      changeable: true,
      near_miss_hint: "Relocate registered office to Germany.",
      test: { field: "company.country", op: "eq", value: "DE" },
    },
    { ...base, id: "fte", kind: "hard", test: { field: "company.fte", op: "lte", value: 5 } },
    { ...base, id: "trl", kind: "soft", test: { field: "project.trl", op: "gte", value: 5 } },
  ]);

  it("is eligible when every criterion is true", () => {
    const profile: Profile = { company: { country: "DE", fte: 3 }, project: { trl: 6 } };
    const r = evaluate(p, profile, TODAY);
    expect(r.verdict).toBe("eligible");
    expect(r.completeness).toBe("reviewed");
    expect(r.status).toBe("open");
  });
  it("needs a check when a fact is missing, and never excludes on unknown", () => {
    const r = evaluate(p, { company: { country: "DE" } }, TODAY);
    expect(r.verdict).toBe("needs_check");
    expect(r.open.map((o) => o.id)).toEqual(["fte", "trl"]);
    expect(collectAdaptiveFollowUpFields([r])).toEqual(["company.fte", "project.trl"]);
  });
  it("is excluded as soon as one hard criterion is false, even with unknowns", () => {
    const r = evaluate(p, { company: { fte: 9, country: "DE" } }, TODAY);
    expect(r.verdict).toBe("excluded");
    expect(r.failed.map((f) => f.id)).toEqual(["fte"]);
    expect(r.near_miss).toBe(false);
    expect(r.near_miss_hints).toEqual([]);
  });
  it("flags a near miss with text hint when the single failed hard criterion is changeable", () => {
    const r = evaluate(p, { company: { country: "FR", fte: 3 }, project: { trl: 6 } }, TODAY);
    expect(r.verdict).toBe("excluded");
    expect(r.near_miss).toBe(true);
    expect(r.near_miss_hints).toEqual(["Relocate registered office to Germany."]);
  });
  it("a false soft criterion never excludes", () => {
    const r = evaluate(p, { company: { country: "DE", fte: 3 }, project: { trl: 2 } }, TODAY);
    expect(r.verdict).toBe("needs_check");
  });
});

describe("when-conditions and composite tests", () => {
  const p = programme([
    {
      ...base,
      id: "registered_after",
      kind: "hard",
      when: { field: "company.founded", op: "eq", value: true },
      test: { field: "company.registration_date", op: "after", value: "2024-12-01" },
    },
    {
      ...base,
      id: "team",
      kind: "hard",
      test: {
        all: [
          { field: "founders.count", op: "gte", value: 2 },
          { field: "founders.count", op: "lte", value: 4 },
        ],
      },
    },
  ]);
  it("skips a criterion whose condition is false", () => {
    expect(evaluate(p, { company: { founded: false }, founders: { count: 2 } }, TODAY).verdict).toBe(
      "eligible",
    );
  });
  it("applies it when the condition is true", () => {
    const profile: Profile = {
      company: { founded: true, registration_date: "2023-05-01" },
      founders: { count: 2 },
    };
    expect(evaluate(p, profile, TODAY).verdict).toBe("excluded");
  });
  it("evaluates all-of ranges", () => {
    expect(evaluate(p, { company: { founded: false }, founders: { count: 5 } }, TODAY).verdict).toBe(
      "excluded",
    );
  });
});

describe("derived facts", () => {
  it("counts whole months", () => {
    expect(monthsBetween("2026-04-20", "2026-12-25")).toBe(8);
    expect(monthsBetween("2026-04-26", "2026-12-25")).toBe(7);
  });
  it("uses the programme's own reference date for company age", () => {
    const p = programme([
      { ...base, id: "age", kind: "hard", test: { field: "derived.age_months", op: "lte", value: 12 } },
    ]);
    const profile: Profile = { company: { founded: true, registration_date: "2026-01-10" } };
    expect(evaluate(p, profile, TODAY).verdict).toBe("eligible");
    expect(evaluate({ ...p, age_reference_date: "2027-03-23" }, profile, TODAY).verdict).toBe(
      "excluded",
    );
  });
  it("classifies SME size and leaves it unknown with a corporate shareholder", () => {
    const company = { fte: 4, turnover_eur: 0, balance_eur: 150000 };
    expect(derive({ company: { ...company, corporate_shareholders_25: false } }, TODAY).sme_class).toBe(
      "micro",
    );
    expect(
      derive({ company: { ...company, corporate_shareholders_25: true } }, TODAY).sme_class,
    ).toBeUndefined();
    expect(
      derive({ company: { fte: 30, turnover_eur: 4e6, corporate_shareholders_25: false } }, TODAY)
        .sme_class,
    ).toBe("small");
  });
  it("derives EU, widening, and EIT RIS membership cleanly", () => {
    const de = derive({ company: { country: "DE" } }, TODAY);
    expect(de.in_eu).toBe(true);
    expect(de.in_eu_or_associated).toBe(true);
    expect(de.in_widening_country).toBe(false);
    expect(de.in_eit_ris_country).toBe(false);

    const pl = derive({ company: { country: "PL" } }, TODAY);
    expect(pl.in_eu).toBe(true);
    expect(pl.in_widening_country).toBe(true);
    expect(pl.in_eit_ris_country).toBe(true);

    const es = derive({ company: { country: "ES" } }, TODAY);
    expect(es.in_eu).toBe(true);
    expect(es.in_widening_country).toBe(false);
    expect(es.in_eit_ris_country).toBe(true);

    const ua = derive({ company: { country: "UA" } }, TODAY);
    expect(ua.in_eu).toBe(false);
    expect(ua.in_eu_or_associated).toBeUndefined();
    expect(ua.in_widening_country).toBeUndefined();

    const us = derive({ company: { country: "US" } }, TODAY);
    expect(us.in_eu).toBe(false);
    expect(us.in_eu_or_associated).toBe(false);
    expect(us.in_widening_country).toBe(false);
    expect(us.in_eit_ris_country).toBe(false);
  });
  it("computes de minimis headroom", () => {
    expect(derive({ funding: { de_minimis_received_eur: 25000 } }, TODAY).de_minimis_headroom_eur).toBe(
      275000,
    );
  });
});

describe("reachable deadlines and verification staleness", () => {
  it("computes calendar day differences and 90-day staleness", () => {
    expect(daysBetween("2026-12-25", "2027-01-20")).toBe(26);
    expect(isVerificationStale("2026-12-25", "2027-03-25")).toBe(false);
    expect(isVerificationStale("2026-12-25", "2027-03-26")).toBe(true);
  });

  it("skips unreachable deadlines based on lead_time_days and picks the next reachable cut-off", () => {
    const p = programme(
      [{ ...base, id: "loc", kind: "hard", test: { field: "company.country", op: "eq", value: "DE" } }],
      {
        calls: [
          {
            label: "Batch 1",
            deadline: "2027-01-20",
            lead_time_days: 45,
            requires: ["short_proposal_go"],
          },
          {
            label: "Batch 2",
            deadline: "2027-03-17",
            lead_time_days: 45,
            requires: ["short_proposal_go"],
          },
          { label: "Short proposals", deadline: null },
        ],
      },
    );
    const r = evaluate(p, { company: { country: "DE" } }, TODAY);
    expect(r.calls[0].reachable).toBe(false);
    expect(r.calls[1].reachable).toBe(true);
    expect(r.next_reachable_deadline?.deadline).toBe("2027-03-17");
  });

  it("marks past deadlines as closed", () => {
    const p = programme(
      [{ ...base, id: "loc", kind: "hard", test: { field: "company.country", op: "eq", value: "DE" } }],
      { calls: [{ label: "Past call", deadline: "2026-11-01" }] },
    );
    const r = evaluate(p, { company: { country: "DE" } }, TODAY);
    expect(r.calls[0].status).toBe("closed");
    expect(r.calls[0].reachable).toBe(false);
    expect(r.next_reachable_deadline).toBeNull();
  });
});

describe("amount calculator and de minimis check", () => {
  it("calculates EXIST stipend by founder qualification", () => {
    const p = programme([], {
      id: "exist-gruendungsstipendium",
      benefit: { type: "stipend", currency: "EUR" },
    });
    const profile: Profile = {
      founders: { count: 3, qualifications: ["doctorate", "graduate", "graduate"] },
    };
    const est = estimateAmount(p, profile, derive(profile, TODAY));
    expect(est.estimated_amount).toBe(96000);
  });

  it("calculates SIBB and flags de minimis overrun", () => {
    const p = programme([], {
      id: "sibb-incubator",
      benefit: { type: "stipend", max_amount: 100000, currency: "EUR", de_minimis: true },
    });
    const profile: Profile = {
      founders: { count: 3 },
      funding: { de_minimis_received_eur: 250000 },
    };
    const est = estimateAmount(p, profile, derive(profile, TODAY));
    expect(est.estimated_amount).toBe(75000);
    expect(est.de_minimis_exceeded).toBe(true);
    expect(est.de_minimis_shortfall_eur).toBe(25000);
  });

  it("calculates InnoFounder solo vs team caps", () => {
    const p = programme([], {
      id: "innofounder-hh",
      benefit: { type: "stipend", max_amount: 75000, currency: "EUR" },
    });
    expect(estimateAmount(p, { founders: { count: 1 } }, {}).estimated_amount).toBe(45000);
    expect(estimateAmount(p, { founders: { count: 2 } }, {}).estimated_amount).toBe(75000);
  });

  it("calculates Forschungszulage at 35% for SMEs and 25% for large companies", () => {
    const p = programme([], {
      id: "forschungszulage",
      benefit: { type: "tax_credit", currency: "EUR", rate: 0.35 },
    });
    const smeEst = estimateAmount(
      p,
      { project: { annual_rd_spend_eur: 200000 } },
      { sme_class: "small" },
    );
    expect(smeEst.estimated_amount).toBe(70000);
    expect(smeEst.rate).toBe(0.35);

    const largeEst = estimateAmount(
      p,
      { project: { annual_rd_spend_eur: 200000 } },
      { sme_class: "large" },
    );
    expect(largeEst.estimated_amount).toBe(50000);
    expect(largeEst.rate).toBe(0.25);
  });
});

describe("cross-programme rules", () => {
  const rules: CrossRule[] = [
    {
      id: "bss_sibb",
      type: "exclusion",
      programmes: ["sibb-incubator", "berliner-startup-stipendium"],
      explain: "Mutually exclusive",
      source_url: "https://sibb.de/en/incubator-apply/",
      source_status: "official",
      verified_at: "2026-12-25",
    },
    {
      id: "seq",
      type: "sequence",
      programmes: ["exist-gruendungsstipendium", "zim"],
      order: ["exist-gruendungsstipendium", "zim"],
      explain: "Stipend before ZIM",
      source_url: "https://example.org",
      source_status: "official",
      verified_at: "2026-12-25",
    },
  ];

  it("detects exclusions and returns relevant sequences", () => {
    const res = evaluateCrossRules(
      ["sibb-incubator", "berliner-startup-stipendium", "exist-gruendungsstipendium", "zim"],
      rules,
    );
    expect(res.conflicts).toHaveLength(1);
    expect(res.conflicts[0].rule_id).toBe("bss_sibb");
    expect(res.sequences).toHaveLength(1);
    expect(res.sequences[0].order).toEqual(["exist-gruendungsstipendium", "zim"]);
  });
});
