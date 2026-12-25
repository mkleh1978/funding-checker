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

const label = {
  eligible: "ELIGIBLE   ",
  needs_check: "NEEDS CHECK",
  excluded: "EXCLUDED   ",
} as const;

for (const r of results) {
  const tags: string[] = [];
  if (r.near_miss) tags.push("near miss");
  if (r.completeness === "draft") tags.push("draft rules");
  if (r.status === "to_confirm") tags.push("status to confirm");
  if (r.amount.de_minimis_exceeded) tags.push("de minimis warning");
  const suffix = tags.length > 0 ? `  (${tags.join(", ")})` : "";
  console.log(`${label[r.verdict]}  ${r.name}${suffix}`);
  if (r.next_reachable_deadline?.deadline) {
    console.log(
      `    next: ${r.next_reachable_deadline.label} (${r.next_reachable_deadline.deadline})`,
    );
  }
  for (const f of r.failed) console.log(`    no:   ${f.explain}`);
  for (const h of r.near_miss_hints) console.log(`    hint: ${h}`);
  for (const o of r.open) console.log(`    open: ${o.explain}`);
}
