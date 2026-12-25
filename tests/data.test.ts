import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv } from "ajv";
import formatsModule from "ajv-formats";
import { describe, expect, it } from "vitest";
import { evaluateAll, evaluateCrossRules } from "../src/engine/index.js";
import { loadCrossRules, loadProgrammes } from "../src/engine/load.js";

const DIR = "data/programmes";
const schema = JSON.parse(readFileSync("schema/programme.schema.json", "utf8"));
const ajv = new Ajv({ allErrors: true });
// ajv-formats ships CommonJS; unwrap the default export under NodeNext.
const addFormats = ((formatsModule as unknown as { default?: unknown }).default ??
  formatsModule) as (a: Ajv) => void;
addFormats(ajv);
const validate = ajv.compile(schema);
const programmes = loadProgrammes(DIR);
const crossRules = loadCrossRules("data/rules/cross.json");

describe("programme data", () => {
  it.each(readdirSync(DIR).filter((f) => f.endsWith(".json")))(
    "%s matches the schema",
    (file) => {
      const data = JSON.parse(readFileSync(join(DIR, file), "utf8"));
      const ok = validate(data);
      expect(validate.errors ?? []).toEqual([]);
      expect(ok).toBe(true);
      expect(`${data.id}.json`).toBe(file);
    },
  );
  it("has unique criterion ids per programme", () => {
    for (const p of programmes) {
      const ids = p.criteria.map((c) => c.id);
      expect(new Set(ids).size, p.id).toBe(ids.length);
    }
  });
  it("cross-programme rules reference valid programme ids", () => {
    const validIds = new Set(programmes.map((p) => p.id));
    expect(crossRules.length).toBeGreaterThan(0);
    for (const rule of crossRules) {
      for (const id of rule.programmes) {
        expect(validIds.has(id), `${rule.id}: unknown programme ${id}`).toBe(true);
      }
    }
    const conflicts = evaluateCrossRules(["sibb-incubator", "berliner-startup-stipendium"], crossRules);
    expect(conflicts.conflicts.length).toBeGreaterThan(0);
  });
});

describe("reference profiles", () => {
  const dir = "tests/profiles";
  const profileFiles = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  const programmeIds = programmes.map((p) => p.id).sort();

  for (const file of profileFiles) {
    const { profile, expected, today } = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const results = Object.fromEntries(
      evaluateAll(programmes, profile, today).map((r) => [r.programme, r]),
    );

    it(`${file}: covers every programme`, () => {
      expect(Object.keys(expected).sort()).toEqual(programmeIds);
    });

    it.each(Object.entries(expected))(`${file}: %s is %s`, (id, verdict) => {
      expect(results[id as string]?.verdict).toBe(verdict);
    });
  }

  it("marks Eurostars as a near miss with hint for the worked example", () => {
    const { profile, today } = JSON.parse(
      readFileSync(join(dir, "berlin-ai-startup.json"), "utf8"),
    );
    const results = evaluateAll(programmes, profile, today);
    const eurostars = results.find((x) => x.programme === "eurostars");
    expect(eurostars?.near_miss).toBe(true);
    expect(eurostars?.near_miss_hints.length).toBe(1);

    const eic = results.find((x) => x.programme === "eic-accelerator");
    expect(eic?.next_reachable_deadline?.deadline).toBe("2027-03-17");
  });

  it("computes EXIST EUR 96,000 stipend for university spin-off profile", () => {
    const { profile, today } = JSON.parse(
      readFileSync(join(dir, "university-spinoff.json"), "utf8"),
    );
    const exist = evaluateAll(programmes, profile, today).find(
      (x) => x.programme === "exist-gruendungsstipendium",
    );
    expect(exist?.amount.estimated_amount).toBe(96000);
  });

  it("computes InnoFounder EUR 45,000 cap for Hamburg solo founder", () => {
    const { profile, today } = JSON.parse(
      readFileSync(join(dir, "hamburg-solo-founder.json"), "utf8"),
    );
    const inno = evaluateAll(programmes, profile, today).find(
      (x) => x.programme === "innofounder-hh",
    );
    expect(inno?.amount.estimated_amount).toBe(45000);
  });
});
