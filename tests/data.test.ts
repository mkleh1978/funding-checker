import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Ajv } from "ajv";
import formatsModule from "ajv-formats";
import { describe, expect, it } from "vitest";
import { evaluateAll } from "../src/engine/index.js";
import { loadProgrammes } from "../src/engine/load.js";

const DIR = "data/programmes";
const schema = JSON.parse(readFileSync("schema/programme.schema.json", "utf8"));
const ajv = new Ajv({ allErrors: true });
// ajv-formats ships CommonJS; unwrap the default export under NodeNext.
const addFormats = ((formatsModule as unknown as { default?: unknown }).default ?? formatsModule) as (a: Ajv) => void;
addFormats(ajv);
const validate = ajv.compile(schema);
const programmes = loadProgrammes(DIR);

describe("programme data", () => {
  it.each(readdirSync(DIR).filter((f) => f.endsWith(".json")))("%s matches the schema", (file) => {
    const data = JSON.parse(readFileSync(join(DIR, file), "utf8"));
    const ok = validate(data);
    expect(validate.errors ?? []).toEqual([]);
    expect(ok).toBe(true);
    expect(`${data.id}.json`).toBe(file);
  });
  it("has unique criterion ids per programme", () => {
    for (const p of programmes) {
      const ids = p.criteria.map((c) => c.id);
      expect(new Set(ids).size, p.id).toBe(ids.length);
    }
  });
});

describe("reference profiles", () => {
  const dir = "tests/profiles";
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const { profile, expected, today } = JSON.parse(readFileSync(join(dir, file), "utf8"));
    const results = Object.fromEntries(evaluateAll(programmes, profile, today).map((r) => [r.programme, r]));
    it.each(Object.entries(expected))(`${file}: %s is %s`, (id, verdict) => {
      expect(results[id as string]?.verdict).toBe(verdict);
    });
  }
  it("covers every programme in the worked example", () => {
    const { expected } = JSON.parse(readFileSync(join(dir, "berlin-ai-startup.json"), "utf8"));
    expect(Object.keys(expected).sort()).toEqual(programmes.map((p) => p.id).sort());
  });
  it("marks Eurostars as a near miss for the worked example", () => {
    const { profile, today } = JSON.parse(readFileSync(join(dir, "berlin-ai-startup.json"), "utf8"));
    const r = evaluateAll(programmes, profile, today).find((x) => x.programme === "eurostars");
    expect(r?.near_miss).toBe(true);
  });
});
