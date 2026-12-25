import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { CrossRule, CrossRuleFile, Programme } from "./types.js";

/** Load every programme file from a directory (Node only; the web app will read from bundled data or database). */
export function loadProgrammes(dir: string): Programme[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as Programme);
}

/** Load cross-programme rules from a JSON file (Node only). */
export function loadCrossRules(filePath: string): CrossRule[] {
  const raw = JSON.parse(readFileSync(filePath, "utf8")) as CrossRuleFile;
  return raw.rules;
}
