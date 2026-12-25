// Usage: npm run check -- tests/profiles/berlin-ai-startup.json [YYYY-MM-DD]
import { readFileSync } from "node:fs";
import { evaluateAll } from "../src/engine/index.js";
import { loadProgrammes } from "../src/engine/load.js";

const [profilePath, today = new Date().toISOString().slice(0, 10)] = process.argv.slice(2);
if (!profilePath) {
  console.error("Usage: npm run check -- <profile.json> [YYYY-MM-DD]");
  process.exit(1);
}
const profile = JSON.parse(readFileSync(profilePath, "utf8")).profile;
const results = evaluateAll(loadProgrammes("data/programmes"), profile, today);

const label = { eligible: "ELIGIBLE   ", needs_check: "NEEDS CHECK", excluded: "EXCLUDED   " } as const;
for (const r of results) {
  console.log(`${label[r.verdict]}  ${r.name}${r.near_miss ? "  (near miss)" : ""}`);
  for (const f of r.failed) console.log(`    no:   ${f.explain}`);
  for (const o of r.open) console.log(`    open: ${o.explain}`);
}
