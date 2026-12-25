import type { Derived } from "./derive.js";
import type { AmountEstimate, FounderQualification, Profile, Programme } from "./types.js";

const EXIST_MONTHLY_RATE_EUR: Record<FounderQualification, number> = {
  doctorate: 3000,
  graduate: 2500,
  vocational: 2000,
  student: 1000,
};

function formatEur(n: number): string {
  return `EUR ${n.toLocaleString("en-US")}`;
}

export function estimateAmount(
  programme: Programme,
  profile: Profile,
  derived: Derived,
): AmountEstimate {
  const benefit = programme.benefit;
  const currency = benefit.currency ?? "EUR";
  const deMinimis = benefit.de_minimis ?? false;
  let estimatedAmount: number | undefined;
  let maxAmount = benefit.max_amount;
  let rate = benefit.rate;
  let formulaNote = benefit.notes;

  const foundersCount = profile.founders?.count;

  switch (programme.id) {
    case "exist-gruendungsstipendium": {
      const quals = profile.founders?.qualifications;
      if (quals && quals.length > 0) {
        const capped = quals.slice(0, 3);
        const monthly = capped.reduce((sum, q) => sum + EXIST_MONTHLY_RATE_EUR[q], 0);
        estimatedAmount = monthly * 12;
        const extras =
          capped.length >= 2
            ? "plus up to EUR 30,000 material costs (teams) and EUR 5,000 coaching"
            : "plus material costs and EUR 5,000 coaching";
        formulaNote = `${formatEur(monthly)} per month for 12 months (${formatEur(estimatedAmount)} stipend), ${extras}.`;
      } else if (typeof foundersCount === "number" && foundersCount > 0) {
        const cappedCount = Math.min(foundersCount, 3);
        const minStipend = cappedCount * 1000 * 12;
        const maxStipend = cappedCount * 3000 * 12;
        maxAmount = maxStipend + (cappedCount >= 2 ? 30000 : 0) + 5000;
        formulaNote = `For ${cappedCount} funded founder(s): ${formatEur(minStipend)} to ${formatEur(maxStipend)} stipend over 12 months depending on qualification, plus material costs and EUR 5,000 coaching.`;
      }
      break;
    }

    case "sibb-incubator": {
      if (typeof foundersCount === "number" && foundersCount >= 2) {
        const funded = Math.min(foundersCount, 4);
        estimatedAmount = Math.min(funded * 2500 * 10, 100_000);
        formulaNote = `${funded} founders x EUR 2,500 per month x 10 months = ${formatEur(estimatedAmount)} (capped at EUR 100,000). Counts as de minimis aid.`;
      }
      break;
    }

    case "innofounder-hh": {
      if (typeof foundersCount === "number" && foundersCount >= 1) {
        if (foundersCount === 1) {
          estimatedAmount = 45_000;
          formulaNote = "Solo founder: EUR 2,500 per month for up to 18 months, capped at EUR 45,000.";
        } else {
          const funded = Math.min(foundersCount, 3);
          estimatedAmount = Math.min(funded * 2500 * 18, 75_000);
          formulaNote = `Team (${funded} funded founders, max 3): EUR 2,500 per founder per month for up to 18 months, capped at EUR 75,000.`;
        }
      }
      break;
    }

    case "forschungszulage": {
      const isSme =
        derived.sme_class === "micro" ||
        derived.sme_class === "small" ||
        derived.sme_class === "medium";
      const isLarge = derived.sme_class === "large";
      if (isSme) {
        rate = 0.35;
      } else if (isLarge) {
        rate = 0.25;
      }
      const spend = profile.project?.annual_rd_spend_eur;
      if (typeof spend === "number" && spend >= 0 && rate !== undefined) {
        const cappedBase = Math.min(spend, 12_000_000);
        estimatedAmount = Math.round(cappedBase * rate);
        const pct = Math.round(rate * 100);
        formulaNote = `${pct}% of ${formatEur(cappedBase)} eligible annual R&D base = ${formatEur(estimatedAmount)} per year (assessment base capped at EUR 12,000,000 from 2026).`;
      }
      break;
    }

    default:
      break;
  }

  const ownContributionRate =
    rate !== undefined ? Math.round((1 - rate) * 10000) / 10000 : undefined;

  const headroom = derived.de_minimis_headroom_eur;
  const referenceAmountEur =
    currency === "EUR" ? (estimatedAmount ?? maxAmount) : undefined;
  const deMinimisExceeded =
    deMinimis &&
    typeof headroom === "number" &&
    typeof referenceAmountEur === "number" &&
    referenceAmountEur > headroom;

  const deMinimisShortfall =
    deMinimisExceeded && typeof headroom === "number" && typeof referenceAmountEur === "number"
      ? referenceAmountEur - headroom
      : undefined;

  return {
    estimated_amount: estimatedAmount,
    max_amount: maxAmount,
    currency,
    rate,
    own_contribution_rate: ownContributionRate,
    formula_note: formulaNote,
    de_minimis: deMinimis,
    de_minimis_exceeded: deMinimisExceeded,
    de_minimis_headroom_eur: deMinimis ? headroom : undefined,
    de_minimis_shortfall_eur: deMinimisShortfall,
  };
}
