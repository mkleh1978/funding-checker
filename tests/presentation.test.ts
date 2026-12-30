import { describe, expect, it } from "vitest";
import { evaluateAll, evaluateCrossRules, monthsBetween } from "../src/engine/index.js";
import { loadCrossRules, loadProgrammes } from "../src/engine/load.js";
import { localized } from "../src/lib/i18n.js";
import { PROFILE_PRESETS, monthsBefore, resolvePresetProfile } from "../src/lib/presets.js";

const programmes = loadProgrammes("data/programmes");
const crossRules = loadCrossRules("data/rules/cross.json");

describe("example profiles", () => {
  const dates = ["2026-12-30", "2027-03-31", "2028-02-29", "2029-08-31"];

  it.each(dates)("keep their stated company age on %s", (today) => {
    for (const preset of PROFILE_PRESETS) {
      const company = resolvePresetProfile(preset, today).company;
      if (company?.founded) {
        expect(monthsBetween(company.registration_date!, today), preset.id).toBe(
          preset.company_age_months,
        );
      } else {
        expect(company?.registration_date, preset.id).toBeUndefined();
      }
    }
  });

  it("clamps to the last day of a shorter month", () => {
    expect(monthsBefore("2027-03-31", 1)).toBe("2027-02-28");
    expect(monthsBefore("2027-01-15", 2)).toBe("2026-11-15");
  });

  it("no longer offers a deadline that has passed", () => {
    const today = "2027-03-05";
    for (const preset of PROFILE_PRESETS) {
      for (const r of evaluateAll(programmes, resolvePresetProfile(preset, today), today)) {
        const deadline = r.next_reachable_deadline?.deadline;
        if (deadline) expect(deadline >= today, `${preset.id}: ${r.programme}`).toBe(true);
      }
    }
  });
});

describe("German wording", () => {
  it("reaches every criterion and near-miss hint in the results", () => {
    for (const preset of PROFILE_PRESETS) {
      const today = "2026-12-30";
      for (const r of evaluateAll(programmes, resolvePresetProfile(preset, today), today)) {
        for (const c of [...r.passed, ...r.open, ...r.failed]) {
          expect(c.explain_de, `${r.programme}.${c.id}`).toBeTruthy();
        }
        expect(r.near_miss_hints_de.length).toBe(r.near_miss_hints.length);
        for (const hint of r.near_miss_hints_de) expect(r.near_miss_hints).not.toContain(hint);
      }
    }
  });

  it("covers every cross-programme rule", () => {
    const all = evaluateCrossRules(programmes.map((p) => p.id), crossRules);
    for (const rule of [...all.conflicts, ...all.sequences]) {
      expect(rule.explain_de, rule.rule_id).toBeTruthy();
    }
  });

  it("falls back to English when a German text is missing", () => {
    expect(localized("de", "Rule", undefined)).toBe("Rule");
    expect(localized("de", "Rule", "Regel")).toBe("Regel");
    expect(localized("en", "Rule", "Regel")).toBe("Rule");
  });
});

describe("source transparency", () => {
  it("flags exactly the programmes without any official source", () => {
    const flagged = evaluateAll(programmes, {}, "2026-12-30")
      .filter((r) => !r.has_official_source)
      .map((r) => r.programme)
      .sort();
    const expected = programmes
      .filter((p) => p.criteria.every((c) => c.source_status !== "official"))
      .map((p) => p.id)
      .sort();
    expect(flagged).toEqual(expected);
    expect(flagged).toContain("eic-accelerator");
    expect(flagged).not.toContain("invest");
  });

  it("carries the INVEST expiry note in both languages", () => {
    const invest = programmes.find((p) => p.id === "invest");
    expect(invest?.status).toBe("to_confirm");
    expect(invest?.status_note).toContain("December 2026");
    expect(invest?.status_note_de).toContain("Dezember 2026");
  });
});
