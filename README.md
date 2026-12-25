# Funding eligibility checker: Claude Code starter

Starter repository for building the funding eligibility checker with Claude Code. It contains the concept, a working rule engine with tests, a seed of 19 sourced programme files, and a milestone plan.

## What works today

- Rule engine with three-valued logic (`true`, `false`, `unknown`) and three verdicts.
- Derived facts: company age at a programme's reference date, SME class, de minimis headroom.
- 19 programme files validated against a JSON Schema.
- 53 passing tests, including the worked example from the concept.
- A CLI to evaluate any profile.

There is no web app yet. That is Milestone 3 in `docs/tasks.md`.

## Start

```bash
unzip funding-checker-claude-code-package.zip
cd funding-checker
npm install
npm test
npm run check -- tests/profiles/berlin-ai-startup.json 2026-12-25
git init && git add . && git commit -m "Import starter package"
claude
```

In Claude Code, `CLAUDE.md` is loaded automatically. A good first prompt:

> Read docs/concept.md and docs/tasks.md. Summarise the current state in ten lines, then start Milestone 1. Show me your plan before changing files.

## Slash commands

| Command | Use |
| --- | --- |
| `/next-milestone` | Pick up the next open milestone from `docs/tasks.md`, plan, implement, test |
| `/add-programme <name or URL>` | Research one programme from its official page and add a validated file |
| `/verify-programme <id>` | Re-check one programme against its sources and update `verified_at` |
| `/check-profile <file>` | Run a profile through the engine and explain the verdicts |

## Documents

- `docs/concept.md`: product concept with fact check and sources (25 December 2026).
- `docs/tasks.md`: milestones with acceptance criteria.
- `docs/data-guide.md`: how to model a programme, with the field reference.
- `CLAUDE.md`: rules, conventions and known gaps for Claude Code.

## Caveat on the data

The seed was researched on 25 December 2026. Deadlines and guidelines change. Each criterion states its source and whether that source is official or secondary. Treat the seed as a tested starting point, not as a verified production dataset.
