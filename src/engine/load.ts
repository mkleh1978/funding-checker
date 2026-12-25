import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Programme } from "./types.js";

/** Load every programme file from a directory (Node only; the web app will read from the database). */
export function loadProgrammes(dir: string): Programme[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as Programme);
}
