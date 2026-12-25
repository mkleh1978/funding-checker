import { derive } from "./derive.js";
import type {
  Criterion,
  CriterionResult,
  Leaf,
  Profile,
  Programme,
  ProgrammeResult,
  Test,
  Tri,
} from "./types.js";

type Facts = Profile & { derived: ReturnType<typeof derive> };

function get(facts: Facts, path: string): unknown {
  return path.split(".").reduce<unknown>((node, key) => {
    if (node === null || node === undefined || typeof node !== "object") return undefined;
    return (node as Record<string, unknown>)[key];
  }, facts);
}

function and(values: Tri[]): Tri {
  if (values.includes(false)) return false;
  if (values.includes("unknown")) return "unknown";
  return true;
}
function or(values: Tri[]): Tri {
  if (values.includes(true)) return true;
  if (values.includes("unknown")) return "unknown";
  return false;
}

function leaf(facts: Facts, t: Leaf): Tri {
  const actual = get(facts, t.field);
  if (actual === undefined || actual === null) return "unknown";
  const v = t.value;
  switch (t.op) {
    case "eq":
      return actual === v;
    case "neq":
      return actual !== v;
    case "in":
      return (v as unknown[]).includes(actual);
    case "not_in":
      return !(v as unknown[]).includes(actual);
    case "lt":
      return (actual as number) < (v as number);
    case "lte":
      return (actual as number) <= (v as number);
    case "gt":
      return (actual as number) > (v as number);
    case "gte":
      return (actual as number) >= (v as number);
    case "after":
      return String(actual) > String(v);
    case "before":
      return String(actual) < String(v);
    case "contains_any":
      return (actual as unknown[]).some((x) => (v as unknown[]).includes(x));
    case "contains_none":
      return !(actual as unknown[]).some((x) => (v as unknown[]).includes(x));
  }
}

export function evalTest(facts: Facts, t: Test): Tri {
  if ("all" in t) return and(t.all.map((x) => evalTest(facts, x)));
  if ("any" in t) return or(t.any.map((x) => evalTest(facts, x)));
  return leaf(facts, t);
}

function evalCriterion(facts: Facts, c: Criterion): Tri {
  if (c.when) {
    const applies = evalTest(facts, c.when);
    if (applies === false) return true; // criterion does not apply
    if (applies === "unknown") {
      // Only unknown if the test itself would not already pass.
      return evalTest(facts, c.test) === true ? true : "unknown";
    }
  }
  return evalTest(facts, c.test);
}

/**
 * Evaluate one programme for one profile.
 *
 * - excluded:    at least one hard criterion is false
 * - eligible:    every hard and every soft criterion is true
 * - needs_check: nothing hard is false, but something is unknown, or a soft criterion is false
 *
 * Soft criteria never exclude. Unknown never excludes.
 * `today` is passed in so that results are reproducible in tests.
 */
export function evaluate(programme: Programme, profile: Profile, today: string): ProgrammeResult {
  const facts: Facts = {
    ...profile,
    derived: derive(profile, programme.age_reference_date ?? today),
  };

  const results: CriterionResult[] = programme.criteria.map((c) => ({
    id: c.id,
    kind: c.kind,
    result: evalCriterion(facts, c),
    explain: c.explain,
    changeable: c.changeable ?? false,
    source_url: c.source_url,
    source_status: c.source_status,
    verified_at: c.verified_at,
  }));

  const hardFailed = results.filter((r) => r.kind === "hard" && r.result === false);
  const open = results.filter(
    (r) => r.result === "unknown" || (r.kind === "soft" && r.result === false),
  );
  const passed = results.filter((r) => r.result === true);

  const verdict = hardFailed.length > 0 ? "excluded" : open.length > 0 ? "needs_check" : "eligible";

  return {
    programme: programme.id,
    name: programme.name,
    verdict,
    near_miss: hardFailed.length === 1 && hardFailed[0].changeable,
    failed: hardFailed,
    open,
    passed,
  };
}

export function evaluateAll(
  programmes: Programme[],
  profile: Profile,
  today: string,
): ProgrammeResult[] {
  const order = { eligible: 0, needs_check: 1, excluded: 2 } as const;
  return programmes
    .map((p) => evaluate(p, profile, today))
    .sort((a, b) => order[a.verdict] - order[b.verdict] || a.name.localeCompare(b.name));
}
