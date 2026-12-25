---
description: Evaluate a profile and explain the verdicts
argument-hint: <path to profile json>
---
Run `npm run check -- $ARGUMENTS` and explain the result:

- Group programmes by verdict.
- For each excluded programme name the failed criterion and say whether it is a near miss.
- For each `needs_check` programme list the open questions the founder should answer next.
- Point out any verdict that rests on an incomplete rule set (see `notes` in the programme file).

Do not add your own judgement about eligibility beyond what the engine returned.
