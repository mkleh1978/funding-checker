import type {
  CrossConflict,
  CrossEvaluationResult,
  CrossRule,
  SequenceStep,
} from "./types.js";

/**
 * Evaluate cross-programme rules (exclusions, non-combinable grants, recommended sequences)
 * for a set of selected programme IDs.
 */
export function evaluateCrossRules(
  selectedProgrammeIds: string[],
  rules: CrossRule[],
): CrossEvaluationResult {
  const selected = new Set(selectedProgrammeIds);
  const conflicts: CrossConflict[] = [];
  const sequences: SequenceStep[] = [];

  for (const rule of rules) {
    const matched = rule.programmes.filter((id) => selected.has(id));

    if (rule.type === "exclusion" || rule.type === "non_combinable") {
      if (matched.length >= 2) {
        conflicts.push({
          rule_id: rule.id,
          type: rule.type,
          programmes: matched,
          explain: rule.explain,
          explain_de: rule.explain_de,
          source_url: rule.source_url,
          source_status: rule.source_status,
          verified_at: rule.verified_at,
        });
      }
    } else if (rule.type === "sequence") {
      if (matched.length >= 2 && rule.order && rule.order.length >= 2) {
        const orderedMatched = rule.order.filter((id) => selected.has(id));
        if (orderedMatched.length >= 2) {
          sequences.push({
            rule_id: rule.id,
            order: orderedMatched,
            explain: rule.explain,
            explain_de: rule.explain_de,
            source_url: rule.source_url,
            source_status: rule.source_status,
            verified_at: rule.verified_at,
          });
        }
      }
    }
  }

  return { conflicts, sequences };
}
