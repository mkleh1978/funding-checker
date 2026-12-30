import { estimateAmount } from "./amount.js";
import { evaluateCall, isVerificationStale, selectNextReachableDeadline } from "./calls.js";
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

function collectMissingForField(facts: Facts, field: string, out: Set<string>): void {
  const actual = get(facts, field);
  if (actual !== undefined && actual !== null) return;

  if (field === "derived.sme_class") {
    if (facts.company?.corporate_shareholders_25 === undefined) {
      out.add("company.corporate_shareholders_25");
    }
    if (facts.company?.fte === undefined) out.add("company.fte");
    if (facts.company?.turnover_eur === undefined && facts.company?.balance_eur === undefined) {
      out.add("company.turnover_eur");
      out.add("company.balance_eur");
    }
    return;
  }
  if (field === "derived.age_months") {
    if (facts.company?.founded === undefined) out.add("company.founded");
    else if (facts.company.founded === true && !facts.company.registration_date) {
      out.add("company.registration_date");
    }
    return;
  }
  if (
    field === "derived.in_eu" ||
    field === "derived.in_eu_or_associated" ||
    field === "derived.in_widening_country" ||
    field === "derived.in_eit_ris_country"
  ) {
    if (!facts.company?.country) out.add("company.country");
    return;
  }
  if (field === "derived.de_minimis_headroom_eur") {
    if (facts.funding?.de_minimis_received_eur === undefined) {
      out.add("funding.de_minimis_received_eur");
    }
    return;
  }

  out.add(field);
}

function collectMissingInTest(facts: Facts, t: Test, out: Set<string>): void {
  if ("all" in t) {
    for (const sub of t.all) collectMissingInTest(facts, sub, out);
    return;
  }
  if ("any" in t) {
    for (const sub of t.any) collectMissingInTest(facts, sub, out);
    return;
  }
  collectMissingForField(facts, t.field, out);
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
  const derived = derive(profile, programme.age_reference_date ?? today);
  const facts: Facts = {
    ...profile,
    derived,
  };

  const results: CriterionResult[] = programme.criteria.map((c) => {
    const result = evalCriterion(facts, c);
    const missing = new Set<string>();
    if (result === "unknown") {
      if (c.when) collectMissingInTest(facts, c.when, missing);
      collectMissingInTest(facts, c.test, missing);
    }
    const changeable = c.changeable ?? false;
    const nearMissHint =
      changeable && result === false && c.kind === "hard"
        ? (c.near_miss_hint ?? `Meet requirement: ${c.explain}`)
        : c.near_miss_hint;
    const nearMissHintDe =
      changeable && result === false && c.kind === "hard" && c.explain_de
        ? (c.near_miss_hint_de ?? `Voraussetzung erfüllen: ${c.explain_de}`)
        : c.near_miss_hint_de;

    return {
      id: c.id,
      kind: c.kind,
      result,
      explain: c.explain,
      explain_de: c.explain_de,
      changeable,
      near_miss_hint: nearMissHint,
      near_miss_hint_de: nearMissHintDe,
      source_url: c.source_url,
      source_quote: c.source_quote,
      source_status: c.source_status,
      verified_at: c.verified_at,
      stale_verification: isVerificationStale(c.verified_at, today),
      missing_fields: Array.from(missing),
    };
  });

  const hardFailed = results.filter((r) => r.kind === "hard" && r.result === false);
  const open = results.filter(
    (r) => r.result === "unknown" || (r.kind === "soft" && r.result === false),
  );
  const passed = results.filter((r) => r.result === true);

  const verdict = hardFailed.length > 0 ? "excluded" : open.length > 0 ? "needs_check" : "eligible";

  const nearMiss = hardFailed.length === 1 && hardFailed[0].changeable;
  const nearMissHints = hardFailed
    .filter((f) => f.changeable && f.near_miss_hint)
    .map((f) => f.near_miss_hint!);
  const nearMissHintsDe = hardFailed
    .filter((f) => f.changeable && f.near_miss_hint)
    .map((f) => f.near_miss_hint_de ?? f.near_miss_hint!);

  const evaluatedCalls = programme.calls.map((call) =>
    evaluateCall(call, today, programme.status),
  );
  const nextReachableDeadline = selectNextReachableDeadline(evaluatedCalls);
  const amount = estimateAmount(programme, profile, derived);

  return {
    programme: programme.id,
    name: programme.name,
    verdict,
    completeness: programme.completeness,
    status: programme.status,
    has_official_source: programme.criteria.some((c) => c.source_status === "official"),
    near_miss: nearMiss,
    near_miss_hints: nearMissHints,
    near_miss_hints_de: nearMissHintsDe,
    calls: evaluatedCalls,
    next_reachable_deadline: nextReachableDeadline,
    amount,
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

/**
 * Collect unique profile fields whose answers are currently missing in programmes
 * that are still in play (verdict === "needs_check"). Used for adaptive follow-up questions.
 */
export function collectAdaptiveFollowUpFields(results: ProgrammeResult[]): string[] {
  const fields = new Set<string>();
  for (const r of results) {
    if (r.verdict !== "needs_check") continue;
    for (const c of r.open) {
      for (const f of c.missing_fields) {
        fields.add(f);
      }
    }
  }
  return Array.from(fields);
}
