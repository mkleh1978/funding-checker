import type { Profile } from "../engine/index";
import type { Locale } from "./i18n";

export interface ProfilePreset {
  id: string;
  today: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  profile: Profile;
}

export const PROFILE_PRESETS: ProfilePreset[] = [
  {
    id: "berlin-ai-startup",
    today: "2026-12-25",
    title: {
      de: "Berliner KI-Startup (Referenzbeispiel)",
      en: "Berlin AI startup (worked example)",
    },
    summary: {
      de: "GmbH, 8 Monate alt, 3 Vollzeit-Gründer, 4 VZÄ, KI-Prototyp ohne Umsatz, kein Auslandspartner.",
      en: "GmbH, 8 months old, 3 full-time founders, 4 FTE, AI prototype with no revenue, no foreign partner.",
    },
    profile: {
      company: {
        country: "DE",
        state: "BE",
        city: "Berlin",
        founded: true,
        registration_date: "2026-04-20",
        legal_form: "limited_company",
        fte: 4,
        turnover_eur: 0,
        balance_eur: 150000,
        has_revenue: false,
        corporate_shareholders_25: false,
      },
      founders: {
        count: 3,
        all_full_time: true,
        residence_state: "BE",
        max_years_since_degree: 3,
        qualifications: ["doctorate", "graduate", "graduate"],
        women_led: false,
        enrolled_students: false,
      },
      project: {
        tags: ["ai", "technology", "software", "fintech"],
        maturity: "prototype",
        rd_activity: true,
        annual_rd_spend_eur: 180000,
        foreign_partner_countries: 0,
        consortium_partners: 1,
        builds_on_eu_project: false,
      },
      funding: {
        de_minimis_received_eur: 0,
        prior_programmes: [],
        equity_eur: 25000,
      },
    },
  },
  {
    id: "hamburg-solo-founder",
    today: "2026-12-25",
    title: {
      de: "Hamburger Einzelgründer vor Gründung",
      en: "Hamburg solo founder before incorporation",
    },
    summary: {
      de: "Noch nicht gegründet, Sitz Hamburg, 1 Gründer, KI-Software-Prototyp mit eigener F&E.",
      en: "Pre-incorporation, Hamburg, 1 founder, AI software prototype with own R&D.",
    },
    profile: {
      company: {
        country: "DE",
        state: "HH",
        city: "Hamburg",
        founded: false,
        fte: 1,
        turnover_eur: 0,
        balance_eur: 0,
        has_revenue: false,
        corporate_shareholders_25: false,
      },
      founders: {
        count: 1,
        all_full_time: true,
        residence_state: "HH",
        university_host: false,
        max_years_since_degree: 4,
        women_led: false,
        enrolled_students: false,
        permanent_employment: false,
      },
      project: {
        tags: ["technology", "software", "ai"],
        maturity: "prototype",
        trl: 4,
        rd_activity: true,
        annual_rd_spend_eur: 40000,
        foreign_partner_countries: 0,
        consortium_partners: 1,
        builds_on_eu_project: false,
      },
      funding: {
        de_minimis_received_eur: 0,
        prior_programmes: [],
        equity_eur: 10000,
      },
    },
  },
  {
    id: "university-spinoff",
    today: "2026-12-25",
    title: {
      de: "Ausgründung mit Hochschule (Berlin)",
      en: "University spin-off with host institution",
    },
    summary: {
      de: "3 Gründer (1 Promotion, 2 Abschlüsse), Hochschulanbindung, baut auf EU-Projekt auf.",
      en: "3 founders (1 doctorate, 2 graduates), university host, builds on an EU research project.",
    },
    profile: {
      company: {
        country: "DE",
        state: "BE",
        city: "Berlin",
        founded: false,
        fte: 3,
        turnover_eur: 0,
        balance_eur: 0,
        has_revenue: false,
        corporate_shareholders_25: false,
      },
      founders: {
        count: 3,
        all_full_time: true,
        residence_state: "BE",
        university_host: true,
        max_years_since_degree: 2,
        qualifications: ["doctorate", "graduate", "graduate"],
        women_led: false,
        enrolled_students: false,
        permanent_employment: false,
      },
      project: {
        tags: ["deep-tech", "ai", "technology"],
        maturity: "prototype",
        trl: 5,
        rd_activity: true,
        annual_rd_spend_eur: 120000,
        foreign_partner_countries: 0,
        consortium_partners: 1,
        builds_on_eu_project: true,
      },
      funding: {
        de_minimis_received_eur: 0,
        prior_programmes: [],
        equity_eur: 0,
      },
    },
  },
  {
    id: "women-led-deeptech-sme",
    today: "2026-12-25",
    title: {
      de: "Deep-Tech-KMU mit Gründerin und Auslandspartner",
      en: "Women-led deep tech SME with foreign partner",
    },
    summary: {
      de: "Berlin, 2,5 Jahre alt, 12 VZÄ, Pilotphase mit Umsatz, 1 ausländisches Partnerland.",
      en: "Berlin, 2.5 years old, 12 FTE, pilot with revenue, 1 foreign R&D partner country.",
    },
    profile: {
      company: {
        country: "DE",
        state: "BE",
        city: "Berlin",
        founded: true,
        registration_date: "2024-06-01",
        legal_form: "limited_company",
        fte: 12,
        turnover_eur: 800000,
        balance_eur: 600000,
        has_revenue: true,
        corporate_shareholders_25: false,
      },
      founders: {
        count: 2,
        all_full_time: true,
        residence_state: "BE",
        university_host: false,
        max_years_since_degree: 7,
        women_led: true,
        enrolled_students: false,
        permanent_employment: false,
      },
      project: {
        tags: ["deep-tech", "cybersecurity", "technology"],
        maturity: "pilot",
        trl: 6,
        rd_activity: true,
        annual_rd_spend_eur: 500000,
        foreign_partner_countries: 1,
        consortium_partners: 2,
        builds_on_eu_project: false,
      },
      funding: {
        de_minimis_received_eur: 50000,
        prior_programmes: [],
        equity_eur: 400000,
      },
    },
  },
  {
    id: "five-year-old-60-staff",
    today: "2026-12-25",
    title: {
      de: "Fünf Jahre altes Unternehmen (60 VZÄ, München)",
      en: "Five-year-old company with 60 staff (Munich)",
    },
    summary: {
      de: "Mittleres Unternehmen, 60 VZÄ, am Markt, Konsortium mit 3 Partnern aus 3 Ländern.",
      en: "Medium enterprise, 60 FTE, on the market, 3-partner consortium across 3 countries.",
    },
    profile: {
      company: {
        country: "DE",
        state: "BY",
        city: "Munich",
        founded: true,
        registration_date: "2021-10-01",
        legal_form: "limited_company",
        fte: 60,
        turnover_eur: 8500000,
        balance_eur: 5000000,
        has_revenue: true,
        corporate_shareholders_25: false,
      },
      founders: {
        count: 2,
        all_full_time: true,
        residence_state: "BY",
        university_host: false,
        max_years_since_degree: 10,
        women_led: false,
        enrolled_students: false,
        permanent_employment: false,
      },
      project: {
        tags: ["technology", "software", "ai"],
        maturity: "market",
        trl: 8,
        rd_activity: true,
        annual_rd_spend_eur: 1500000,
        foreign_partner_countries: 2,
        consortium_partners: 3,
        builds_on_eu_project: false,
      },
      funding: {
        de_minimis_received_eur: 100000,
        prior_programmes: [],
        equity_eur: 2000000,
      },
    },
  },
];
