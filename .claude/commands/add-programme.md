---
description: Research a funding programme from official sources and add it to data/programmes
argument-hint: <programme name or official URL>
---
Add the programme "$ARGUMENTS" to the database.

1. Find and open the official programme page and the current guideline or call text. Use web search and fetch. If you cannot open an official source, stop and tell me.
2. Read `docs/data-guide.md` and one similar file in `data/programmes/` as a pattern.
3. Extract: provider, level, region, benefit (amount, rate, duration), calls (deadlines, lead-time requirements), and every eligibility condition.
4. Classify each condition as hard (machine-checkable from profile fields) or soft (self-assessed). Put anything competitive or qualitative into `notes`, not into criteria.
5. For each criterion set `source_url`, a short `source_quote` in the original language (under 15 words), `source_status` and today's date as `verified_at`.
6. If a condition needs a profile field that does not exist, propose the field first; do not invent it silently.
7. Write `data/programmes/<id>.json`, run `npm test`, and add the expected verdict for this programme to every profile in `tests/profiles/`.
8. Report: what you modelled, what you left in notes and why, and anything you could not verify.

Never fill a gap from memory. Unverified facts are left out or marked `unverified`.
