# Data guide: how to model a programme

One JSON file per programme in `data/programmes/`, validated against `schema/programme.schema.json`.

## Steps

1. Open the official programme page and the current guideline or call text.
2. List every condition an applicant must meet.
3. Sort each condition:
   - **hard**: can be tested from profile fields (seat, age, headcount, team size, prior funding).
   - **soft**: needs judgement by the founder (innovative, TRL, thematic fit).
   - **competitive**: jury, ranking, budget. Goes into `notes`, never into criteria.
4. Write one criterion per condition with its source.
5. Add the expected verdict to each reference profile and run `npm test`.

## Criterion fields

| Field | Meaning |
| --- | --- |
| `id` | snake_case, unique within the programme |
| `kind` | `hard` or `soft`. Soft criteria never exclude |
| `test` | Leaf `{field, op, value}` or `{all: [...]}` / `{any: [...]}` |
| `when` | Optional condition. If false, the criterion does not apply and passes |
| `explain`, `explain_de` | The requirement in one plain sentence, shown to the founder in English or German. Both are mandatory |
| `changeable` | `true` if the founder could change the fact (basis for near-miss hints) |
| `near_miss_hint`, `near_miss_hint_de` | Actionable hint shown when a changeable hard criterion fails. Always set both |
| `source_url` | Page the rule was read from |
| `source_quote` | Short quote in the original language, under 15 words |
| `source_status` | `official`, `secondary` or `unverified`. Without any `official` criterion the card shows "Not yet checked against official sources" |
| `verified_at` | Date the rule was last checked against the source |
| `valid_to` | Date the rule expires, or `null` |

A programme-level `status_note` (for example an expiring guideline) also needs `status_note_de`.

## Operators

`eq`, `neq`, `in`, `not_in`, `lt`, `lte`, `gt`, `gte`, `after` and `before` (ISO dates), `contains_any` and `contains_none` (array fields such as `project.tags` and `funding.prior_programmes`).

A missing field always evaluates to unknown.

## Profile fields

| Field | Type | Note |
| --- | --- | --- |
| `company.country` | ISO alpha-2 | |
| `company.state` | German Land code | `BE`, `HH`, ... |
| `company.founded` | boolean | `false` sets company age to 0 |
| `company.registration_date` | ISO date | |
| `company.legal_form` | string | `limited_company`, `partnership`, `sole_proprietor`, `other` |
| `company.fte` | number | Full-time equivalents |
| `company.turnover_eur`, `company.balance_eur` | number | For the SME class |
| `company.has_revenue` | boolean | |
| `company.corporate_shareholders_25` | boolean | `true` leaves the SME class unknown |
| `founders.count` | number | |
| `founders.all_full_time` | boolean | |
| `founders.residence_state` | Land code | |
| `founders.university_host` | boolean | A university or research institution hosts the team |
| `founders.max_years_since_degree` | number | Longest time since graduation in the team |
| `founders.qualifications` | string[] | `doctorate`, `graduate`, `vocational`, `student` |
| `founders.women_led` | boolean | Optional question |
| `founders.enrolled_students` | boolean | |
| `founders.permanent_employment` | boolean | Any founder still in a permanent job |
| `project.tags` | string[] | Controlled list, see below |
| `project.maturity` | `idea`, `prototype`, `pilot`, `market` | |
| `project.trl` | 1 to 9 | Self-assessed |
| `project.rd_activity` | boolean | |
| `project.annual_rd_spend_eur` | number | Optional, used for Forschungszulage estimate |
| `project.foreign_partner_countries` | number | Partner countries other than the company's own |
| `project.consortium_partners` | number | Independent partners including the company |
| `project.builds_on_eu_project` | boolean | |
| `funding.de_minimis_received_eur` | number | Last three years |
| `funding.prior_programmes` | string[] | Programme ids |
| `funding.equity_eur` | number | |

## Derived fields

| Field | Source |
| --- | --- |
| `derived.age_months` | Registration date to the programme's `age_reference_date`, or to `today` |
| `derived.sme_class` | `micro`, `small`, `medium`, `large`; unknown without headcount and money figures or with a corporate shareholder |
| `derived.in_eu` | `true` for the 27 EU Member States, `false` otherwise |
| `derived.in_eu_or_associated` | EU members true; unconfirmed associated countries unknown; others false |
| `derived.in_widening_country` | Horizon Europe WIDERA EU-15 widening members true; other EU members false; unconfirmed associated countries unknown |
| `derived.in_eit_ris_country` | EIT RIS EU-17 members (widening EU-15 plus ES, IT) true; other EU members false; unconfirmed associated countries unknown |
| `derived.de_minimis_headroom_eur` | Ceiling minus funding received |

## Tags in use

`ai`, `trustworthy-ai`, `cybersecurity`, `deep-tech`, `technology`, `software`, `digital`, `creative`, `sustainability`, `cleantech`, `energy`, `biotech`, `health`, `mobility`, `agritech`, `games`, `xr`, `fintech`. Add new tags here before using them in a rule.

## Example

```json
{
  "id": "company_age_max",
  "kind": "hard",
  "test": { "field": "derived.age_months", "op": "lte", "value": 12 },
  "explain": "Startup is at most one year old",
  "source_url": "https://www.foerderdatenbank.de/FDB/Content/DE/Foerderprogramm/Land/Hamburg/innofounder-wissensbasierte-gruendungsvorhaben.html",
  "source_quote": "Ihr Startup höchstens 1 Jahr alt ist",
  "source_status": "official",
  "verified_at": "2026-12-25",
  "valid_to": null
}
```
