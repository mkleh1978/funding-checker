# Funding eligibility checker

A web app that tells a startup in under five minutes which public funding programmes it can apply to, and why not for the rest. A founder answers about 14 questions; a deterministic rule engine tests the answers against a curated, sourced programme database and sorts every programme into one of three states: `eligible`, `needs_check`, `excluded`.

Read `docs/concept.md` for the full concept and `docs/tasks.md` for the build plan. Work through the milestones in order.

## Rules that must not be broken

1. **The LLM never decides a verdict.** Verdicts come only from `src/engine`. An LLM may extract candidate rules from guidelines (for human review) and may explain a verdict using the stored source quote. Nothing else.
2. **Unknown never excludes.** A missing answer yields `needs_check`, not `excluded`. Soft criteria never exclude either.
3. **Every criterion carries a source.** `source_url`, `source_status` and `verified_at` are mandatory. Official programme pages and guidelines are the record; aggregators are leads and get `source_status: "secondary"`.
4. **No invented programme facts.** If an amount, date or condition is not confirmed by a source you have opened, leave it out or mark it `unverified`. Never fill gaps from memory.
5. **Results are reproducible.** The engine takes `today` as an argument. No `Date.now()` inside `src/engine`.
6. **Wording.** The product says "eligible on the stated facts", never "you will receive". Grants carry no legal entitlement; the card links to the binding guideline.

## Repository map

| Path | Purpose |
| --- | --- |
| `src/engine/` | Framework-free rule engine: `types.ts`, `derive.ts` (SME class, company age, de minimis headroom), `evaluate.ts` (three-valued logic). Must keep running in browser and Node |
| `data/programmes/*.json` | One file per programme: benefit, calls, criteria with sources. Seed of 19 programmes, verified 2026-12-25 |
| `schema/programme.schema.json` | JSON Schema for programme files. Tests validate every file against it |
| `tests/engine.test.ts` | Unit tests for verdict logic and derived facts |
| `tests/data.test.ts` | Schema validation plus reference profiles with expected verdicts |
| `tests/profiles/*.json` | Reference profiles. Each has `profile`, `today`, `expected` |
| `scripts/check.ts` | CLI: evaluate a profile against all programmes |
| `docs/` | Concept, task plan, data guide |
| `.claude/commands/` | Project slash commands |

## Commands

```bash
npm install
npm test            # vitest, must stay green
npm run typecheck   # tsc --noEmit
npm run check -- tests/profiles/berlin-ai-startup.json 2026-12-25
```

Run `npm test` and `npm run typecheck` before finishing any task.

## Target stack (decided, not yet built)

- Next.js (App Router) with TypeScript and Tailwind. The wizard is a client-side form; the first result needs no login.
- The engine in `src/engine` is imported unchanged by the web app and by server code.
- Postgres with row-level security (Supabase, EU region) for programmes, calls, criteria, source documents, change log and saved profiles.
- Ingestion worker: fetch official pages on a schedule, compare hashes, let an LLM propose rule diffs, queue them for editor review.
- For any Anthropic API or Supabase usage, read the current official documentation first. Do not hardcode model names or API shapes from memory.

## Conventions

- TypeScript strict mode, ES modules, no default exports in `src/engine`.
- Profile fields are optional everywhere. New questions extend `Profile` in `types.ts`, the field pattern in the schema, and the wizard.
- New operators need a unit test for true, false and unknown.
- Programme ids are kebab-case and equal the file name. Criterion ids are snake_case.
- Dates are ISO strings (`YYYY-MM-DD`). Money is a number plus an ISO currency code.
- Commit small, one concern per commit, message in the imperative.

## Copy rules for the product

- English and German UI. Code, comments and docs are in English.
- German copy uses the generic masculine ("Gründer", "Nutzer"). No Gendersternchen, no double forms, no participle forms such as "Gründende".
- No dashes as a stylistic device in copy or UI (no em dashes, no decorative rules before headings). Use commas, colons or separate sentences.
- Plain, specific language: numbers with units, dates, programme names. No marketing superlatives.

## Known gaps in the seed (fix before launch)

- Several programmes have incomplete rule sets (see `notes` in each file), so some `eligible` verdicts rest on too few criteria. Milestone 1 adds a `completeness` flag so the UI can show "rule set in draft".
- The list of Horizon Europe associated countries in `derive.ts` is unconfirmed; associated countries currently evaluate to unknown.
- The de minimis ceiling (EUR 300,000 over three years) is stated from general knowledge and needs a source.
- Eurostars amounts differ per country and are only described in a note.
- INVEST: the guideline is dated to run until December 2026. Confirm its 2027 status.
- EIC Transition 2027: sources state 14 or 16 September. Confirm on the Funding and Tenders Portal.
- Cross-programme rules (exclusions, cumulation, sequence) exist only as `contains_none` checks on `funding.prior_programmes`.

## Privacy

The first check runs in the browser and stores nothing. A profile is saved only when the founder creates an account. The question about women in the founding team is optional and asked at team level. Never log profile contents.
