import { describe, expect, it } from "vitest";
import { derive, evaluate, monthsBetween } from "../src/engine/index.js";
import type { Programme, Profile } from "../src/engine/index.js";

const base = {
  explain: "x",
  source_url: "https://example.org",
  source_status: "official" as const,
  verified_at: "2026-12-25",
};
const programme = (criteria: Programme["criteria"]): Programme => ({
  id: "p",
  name: "P",
  provider: "X",
  level: "national",
  region: "DE",
  official_url: "https://example.org",
  benefit: { type: "grant" },
  calls: [{ label: "c", deadline: null }],
  criteria,
});
const TODAY = "2026-12-25";

describe("three-valued verdicts", () => {
  const p = programme([
    { ...base, id: "seat", kind: "hard", changeable: true, test: { field: "company.country", op: "eq", value: "DE" } },
    { ...base, id: "fte", kind: "hard", test: { field: "company.fte", op: "lte", value: 5 } },
    { ...base, id: "trl", kind: "soft", test: { field: "project.trl", op: "gte", value: 5 } },
  ]);

  it("is eligible when every criterion is true", () => {
    const profile: Profile = { company: { country: "DE", fte: 3 }, project: { trl: 6 } };
    expect(evaluate(p, profile, TODAY).verdict).toBe("eligible");
  });
  it("needs a check when a fact is missing, and never excludes on unknown", () => {
    const r = evaluate(p, { company: { country: "DE" } }, TODAY);
    expect(r.verdict).toBe("needs_check");
    expect(r.open.map((o) => o.id)).toEqual(["fte", "trl"]);
  });
  it("is excluded as soon as one hard criterion is false, even with unknowns", () => {
    const r = evaluate(p, { company: { fte: 9, country: "DE" } }, TODAY);
    expect(r.verdict).toBe("excluded");
    expect(r.failed.map((f) => f.id)).toEqual(["fte"]);
    expect(r.near_miss).toBe(false);
  });
  it("flags a near miss when the single failed hard criterion is changeable", () => {
    const r = evaluate(p, { company: { country: "FR", fte: 3 }, project: { trl: 6 } }, TODAY);
    expect(r.verdict).toBe("excluded");
    expect(r.near_miss).toBe(true);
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
      test: { all: [{ field: "founders.count", op: "gte", value: 2 }, { field: "founders.count", op: "lte", value: 4 }] },
    },
  ]);
  it("skips a criterion whose condition is false", () => {
    expect(evaluate(p, { company: { founded: false }, founders: { count: 2 } }, TODAY).verdict).toBe("eligible");
  });
  it("applies it when the condition is true", () => {
    const profile: Profile = { company: { founded: true, registration_date: "2023-05-01" }, founders: { count: 2 } };
    expect(evaluate(p, profile, TODAY).verdict).toBe("excluded");
  });
  it("evaluates all-of ranges", () => {
    expect(evaluate(p, { company: { founded: false }, founders: { count: 5 } }, TODAY).verdict).toBe("excluded");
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
    expect(evaluate({ ...p, age_reference_date: "2027-03-23" }, profile, TODAY).verdict).toBe("excluded");
  });
  it("classifies SME size and leaves it unknown with a corporate shareholder", () => {
    const company = { fte: 4, turnover_eur: 0, balance_eur: 150000 };
    expect(derive({ company: { ...company, corporate_shareholders_25: false } }, TODAY).sme_class).toBe("micro");
    expect(derive({ company: { ...company, corporate_shareholders_25: true } }, TODAY).sme_class).toBeUndefined();
    expect(derive({ company: { fte: 30, turnover_eur: 4e6, corporate_shareholders_25: false } }, TODAY).sme_class).toBe("small");
  });
  it("computes de minimis headroom", () => {
    expect(derive({ funding: { de_minimis_received_eur: 25000 } }, TODAY).de_minimis_headroom_eur).toBe(275000);
  });
});
