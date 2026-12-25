---
description: Re-check one programme file against its sources
argument-hint: <programme id>
---
Verify `data/programmes/$ARGUMENTS.json`.

1. Open every `source_url` in the file and the `official_url`.
2. For each criterion, call and benefit value, compare the file with the source. List differences in a table: field, file value, source value.
3. Prefer official sources. Where a criterion rests on a secondary source, try to find the official passage and upgrade `source_status`.
4. Show me the proposed changes before writing them.
5. After approval, update the file, set `verified_at` to today on every criterion you confirmed, and run `npm test`.
6. If a reference profile's expected verdict changes, explain why and update it.
