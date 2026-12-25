# Build plan

Milestones in order. Each has a gate that must hold before the next one starts. Tick items as they are done.

## Milestone 0: starter package (done)

- [x] Rule engine with three-valued logic and derived facts
- [x] JSON Schema for programme files
- [x] Seed of 19 programmes with sources (verified 2026-12-25)
- [x] Reference profile and 53 passing tests
- [x] CLI `npm run check`

## Milestone 1: harden the engine (done)

- [x] Add `completeness: "draft" | "reviewed"` to the programme schema and types; set `draft` on every file whose `notes` name missing criteria; expose it in `ProgrammeResult`
- [x] Add `status: "open" | "upcoming" | "closed" | "to_confirm"` per programme and derive call status from deadlines and `today`
- [x] Reachable-deadline logic: structured `lead_time_days` and `requires` on calls (for example a GO on the short proposal, an eligibility letter); result lists the next reachable deadline
- [x] Amount calculator per benefit type; start with EXIST (stipend by qualification), SIBB and InnoFounder (per founder per month, capped), Forschungszulage (rate times R&D cost)
- [x] Near-miss hints as text: for each changeable failed criterion a sentence on what would change the verdict
- [x] Cross-programme rule file `data/rules/cross.json`: exclusions, benefits that cannot be combined, required order; engine returns conflicts for a set of selected programmes
- [x] De minimis check: flag programmes whose grant would exceed the remaining headroom
- [x] Four more reference profiles: Hamburg solo founder before incorporation; university spin-off with a host institution; women-led deep tech SME with a foreign partner; five-year-old company with 60 staff

Gate: `npm test` green, every programme has an expected verdict in every reference profile.

## Milestone 2: data quality

- [ ] Run `/verify-programme` on all 19 files; replace secondary sources by official ones where possible
- [ ] Resolve the open points listed under "Known gaps" in `CLAUDE.md`
- [ ] Split Berliner Startup Stipendium into one record per incubator
- [ ] Model Eurostars funding per country (start with DE and NL)
- [ ] Extend to about 40 programmes: remaining federal schemes for startups, Berlin and Hamburg in full, EU calls open to single companies
- [ ] Move country lists and thresholds from `derive.ts` into sourced data files
- [ ] `docs/data-guide.md` updated with every new field

Gate: an expert reviews the verdicts of 50 test profiles; at least 95% of hard-criteria verdicts are correct. Record the review in `docs/review-log.md`.

## Milestone 3: web app (built)

- [x] Scaffold Next.js (App Router), TypeScript, Tailwind; import `src/engine` unchanged
- [x] Wizard for the 14 core questions, one block per screen, every question skippable ("I do not know")
- [x] Result page with three lists; excluded programmes show the single reason; near misses are marked
- [x] Programme card: verdict per criterion, source link, verified date, amount, own contribution, next reachable deadline, "rule set in draft" flag
- [x] Adaptive follow-up questions: ask only for fields that are unknown in programmes still in play
- [x] German and English UI following the copy rules in `CLAUDE.md`
- [x] PDF export of the shortlist (one page)
- [x] Accessibility: keyboard navigation, labels, contrast; works on a phone
- [ ] Playwright smoke test: worked example from start to result

Gate: median time from first question to result under five minutes in five moderated test sessions.

## Milestone 4: database and admin

- [ ] Supabase project in an EU region; tables for programme, call, criterion, benefit, source_document, change_log; row-level security
- [ ] Import script from `data/programmes/*.json`; the JSON files stay the reviewed source of truth until the admin screen is live
- [ ] Admin review screen: old rule, proposed rule and source text side by side; approve or correct
- [ ] Ingestion worker: scheduled fetch of official pages, hash comparison, LLM proposal of rule diffs into the review queue (read the current Anthropic API documentation first)
- [x] 90-day rule: criteria not verified for 90 days show "to be confirmed" on the card

Gate: a changed official page leads to a reviewed, published rule update within two working days, shown in the change log.

## Milestone 5: accounts and alerts

- [ ] Optional account; saved profile; consent text; data export and deletion
- [ ] Re-evaluation of saved profiles when rules change; email when a verdict or deadline changes
- [ ] Deadline reminders and calendar export
- [ ] Funding roadmap: suggested order of programmes for one profile

## Milestone 6: partners

- [ ] White-label theming and embed for hubs, incubators, banks and agencies
- [ ] Partner view: anonymised statistics on verdicts and near misses
- [ ] Referral option to advisers, clearly labelled and with no influence on verdicts or order

## Decisions still open

- [ ] Scope of the first public version: Germany with EU calls, or several countries
- [ ] Operator and brand
- [ ] Funding types beyond grants, stipends and tax credits (loans, public equity)
- [ ] Who reviews rule changes, and with how many hours a week
