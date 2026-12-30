/** Three-valued logic: a rule is true, false, or unknown (fact not provided). */
export type Tri = true | false | "unknown";

export type Op =
  | "eq"
  | "neq"
  | "in"
  | "not_in"
  | "lt"
  | "lte"
  | "gt"
  | "gte"
  | "after" // ISO date strictly after value
  | "before" // ISO date strictly before value
  | "contains_any" // array field shares at least one item with value[]
  | "contains_none"; // array field shares no item with value[]

export interface Leaf {
  field: string; // dotted path into the profile, e.g. "company.fte" or "derived.sme_class"
  op: Op;
  value: unknown;
}
export type Test = Leaf | { all: Test[] } | { any: Test[] };

export type CriterionKind = "hard" | "soft";
export type SourceStatus = "official" | "secondary" | "unverified";
export type ProgrammeCompleteness = "draft" | "reviewed";
export type ProgrammeStatus = "open" | "upcoming" | "closed" | "to_confirm";
export type CallStatus = "open" | "upcoming" | "closed" | "continuous" | "to_confirm";
export type FounderQualification = "doctorate" | "graduate" | "vocational" | "student";

export interface Criterion {
  id: string;
  kind: CriterionKind;
  test: Test;
  /** If present and false, the criterion does not apply and counts as passed. */
  when?: Test;
  /** Plain-language statement of the requirement, shown on the programme card. */
  explain: string;
  /** German wording of `explain`. */
  explain_de?: string;
  /** True when the founder could realistically change this fact (basis for near-miss hints). */
  changeable?: boolean;
  /** Actionable sentence explaining what would flip a failed changeable criterion. */
  near_miss_hint?: string;
  near_miss_hint_de?: string;
  source_url: string;
  source_quote?: string;
  source_status: SourceStatus;
  verified_at: string; // ISO date
  valid_to?: string | null;
}

export interface Call {
  label: string;
  opens_at?: string; // ISO date
  deadline: string | null; // ISO date, null = continuous
  lead_time_days?: number;
  requires?: string[];
  lead_time_note?: string;
}

export interface Benefit {
  type: "grant" | "stipend" | "tax_credit" | "investor_grant" | "grant_and_loan" | "equity";
  max_amount?: number;
  currency?: string;
  rate?: number; // share of eligible costs covered, 0..1
  de_minimis?: boolean;
  notes?: string;
}

export interface Programme {
  id: string;
  name: string;
  provider: string;
  level: "eu" | "national" | "state" | "city";
  region: string; // ISO country, or "EU", or "DE-BE" style for states
  official_url: string;
  completeness: ProgrammeCompleteness;
  status: ProgrammeStatus;
  /** Date at which company age is measured. Defaults to the evaluation date. */
  age_reference_date?: string;
  benefit: Benefit;
  calls: Call[];
  criteria: Criterion[];
  notes?: string;
  status_note?: string;
  status_note_de?: string;
}

/** Founder answers. Every field is optional: a missing field evaluates to "unknown". */
export interface Profile {
  company?: {
    country?: string; // ISO 3166-1 alpha-2
    state?: string; // German Land code, e.g. "BE", "HH"
    city?: string;
    founded?: boolean;
    registration_date?: string; // ISO date
    legal_form?: string; // "limited_company" | "partnership" | "sole_proprietor" | "other"
    fte?: number;
    turnover_eur?: number;
    balance_eur?: number;
    has_revenue?: boolean;
    corporate_shareholders_25?: boolean;
  };
  founders?: {
    count?: number;
    all_full_time?: boolean;
    residence_state?: string;
    university_host?: boolean;
    max_years_since_degree?: number;
    qualifications?: FounderQualification[];
    women_led?: boolean;
    enrolled_students?: boolean;
    permanent_employment?: boolean;
  };
  project?: {
    tags?: string[];
    maturity?: "idea" | "prototype" | "pilot" | "market";
    trl?: number;
    rd_activity?: boolean;
    annual_rd_spend_eur?: number;
    foreign_partner_countries?: number; // partner countries other than the company's own
    consortium_partners?: number; // independent partners including the company
    builds_on_eu_project?: boolean;
  };
  funding?: {
    de_minimis_received_eur?: number;
    prior_programmes?: string[];
    equity_eur?: number;
  };
}

export type Verdict = "eligible" | "needs_check" | "excluded";

export interface CriterionResult {
  id: string;
  kind: CriterionKind;
  result: Tri;
  explain: string;
  explain_de?: string;
  changeable: boolean;
  near_miss_hint?: string;
  near_miss_hint_de?: string;
  source_url: string;
  source_quote?: string;
  source_status: SourceStatus;
  verified_at: string;
  stale_verification: boolean;
  missing_fields: string[];
}

export interface EvaluatedCall {
  label: string;
  opens_at?: string;
  deadline: string | null;
  status: CallStatus;
  reachable: boolean;
  days_remaining: number | null;
  lead_time_days: number;
  requires: string[];
  lead_time_note?: string;
}

export interface AmountEstimate {
  estimated_amount?: number;
  max_amount?: number;
  currency: string;
  rate?: number;
  own_contribution_rate?: number;
  formula_note?: string;
  de_minimis: boolean;
  de_minimis_exceeded: boolean;
  de_minimis_headroom_eur?: number;
  de_minimis_shortfall_eur?: number;
}

export interface ProgrammeResult {
  programme: string;
  name: string;
  verdict: Verdict;
  completeness: ProgrammeCompleteness;
  status: ProgrammeStatus;
  /** False when no criterion rests on an official source. */
  has_official_source: boolean;
  /** True when exactly one hard criterion fails and the founder could change it. */
  near_miss: boolean;
  /** Actionable hints for changeable failed hard criteria. */
  near_miss_hints: string[];
  near_miss_hints_de: string[];
  calls: EvaluatedCall[];
  next_reachable_deadline: EvaluatedCall | null;
  amount: AmountEstimate;
  failed: CriterionResult[];
  open: CriterionResult[];
  passed: CriterionResult[];
}

export type CrossRuleType = "exclusion" | "non_combinable" | "sequence";

export interface CrossRule {
  id: string;
  type: CrossRuleType;
  programmes: string[];
  /** For sequence rules, ordered phases from earliest to latest, or "parallel". */
  order?: string[];
  explain: string;
  explain_de?: string;
  source_url: string;
  source_status: SourceStatus;
  verified_at: string;
}

export interface CrossRuleFile {
  rules: CrossRule[];
}

export interface CrossConflict {
  rule_id: string;
  type: "exclusion" | "non_combinable";
  programmes: string[];
  explain: string;
  explain_de?: string;
  source_url: string;
  source_status: SourceStatus;
  verified_at: string;
}

export interface SequenceStep {
  rule_id: string;
  order: string[];
  explain: string;
  explain_de?: string;
  source_url: string;
  source_status: SourceStatus;
  verified_at: string;
}

export interface CrossEvaluationResult {
  conflicts: CrossConflict[];
  sequences: SequenceStep[];
}
