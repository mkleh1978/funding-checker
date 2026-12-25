import type { Profile } from "./types.js";

/**
 * EU member states plus countries associated to Horizon Europe.
 * TODO(M2): confirm the associated-country list against the Funding & Tenders
 * Portal and move it into data/ with a source and verified_at date.
 */
export const EU_MEMBERS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
];
export const ASSOCIATED_UNCONFIRMED = ["NO", "IS", "LI", "GB", "CH", "TR", "IL", "UA"];

/** Horizon Europe WIDERA widening EU Member States (15 states). */
export const EU_WIDENING_MEMBERS = [
  "BG", "HR", "CY", "CZ", "EE", "GR", "HU", "LV", "LT", "MT", "PL", "PT", "RO", "SK", "SI",
];

/** EIT Regional Innovation Scheme (RIS) EU Member States (17 states). */
export const EIT_RIS_EU_MEMBERS = [...EU_WIDENING_MEMBERS, "IT", "ES"];

export const DE_MINIMIS_CEILING_EUR = 300_000; // per company over three years; unverified, see docs/concept.md

export interface Derived {
  age_months?: number;
  sme_class?: "micro" | "small" | "medium" | "large";
  in_eu?: boolean;
  in_eu_or_associated?: boolean;
  in_widening_country?: boolean;
  in_eit_ris_country?: boolean;
  de_minimis_headroom_eur?: number;
}

export function monthsBetween(fromIso: string, toIso: string): number {
  const from = new Date(fromIso + "T00:00:00Z");
  const to = new Date(toIso + "T00:00:00Z");
  let months =
    (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth());
  if (to.getUTCDate() < from.getUTCDate()) months -= 1;
  return months;
}

/**
 * Facts that guidelines ask for but founders do not know offhand.
 * A derived fact stays undefined (unknown) when its inputs are missing.
 */
export function derive(profile: Profile, referenceDate: string): Derived {
  const d: Derived = {};
  const c = profile.company ?? {};

  if (c.founded === false) d.age_months = 0;
  else if (c.registration_date) d.age_months = monthsBetween(c.registration_date, referenceDate);

  // SME class. Ownership links can change the class, so a corporate shareholder
  // with 25% or more leaves the class unknown until linked-enterprise data exists.
  if (c.corporate_shareholders_25 === false && typeof c.fte === "number") {
    const money =
      c.turnover_eur !== undefined || c.balance_eur !== undefined
        ? Math.min(c.turnover_eur ?? Infinity, c.balance_eur ?? Infinity)
        : undefined;
    if (money !== undefined) {
      if (c.fte < 10 && money <= 2_000_000) d.sme_class = "micro";
      else if (c.fte < 50 && money <= 10_000_000) d.sme_class = "small";
      else if (c.fte < 250 && (c.turnover_eur ?? Infinity) <= 50_000_000) d.sme_class = "medium";
      else if (c.fte < 250 && (c.balance_eur ?? Infinity) <= 43_000_000) d.sme_class = "medium";
      else d.sme_class = "large";
    }
  }

  if (c.country) {
    d.in_eu = EU_MEMBERS.includes(c.country);
    if (d.in_eu) {
      d.in_eu_or_associated = true;
      d.in_widening_country = EU_WIDENING_MEMBERS.includes(c.country);
      d.in_eit_ris_country = EIT_RIS_EU_MEMBERS.includes(c.country);
    } else if (!ASSOCIATED_UNCONFIRMED.includes(c.country)) {
      d.in_eu_or_associated = false;
      d.in_widening_country = false;
      d.in_eit_ris_country = false;
    }
    // Associated countries stay unknown until the associated-country lists are verified.
  }

  const received = profile.funding?.de_minimis_received_eur;
  if (typeof received === "number") d.de_minimis_headroom_eur = DE_MINIMIS_CEILING_EUR - received;

  return d;
}
