---
description: Continue with the next open milestone from docs/tasks.md
---
Read `docs/tasks.md` and find the first milestone with unchecked items.

1. State which milestone and items you will work on and list the files you expect to touch.
2. Wait for my go-ahead if the work adds a dependency, changes the schema, or touches more than one milestone.
3. Write or extend tests first where the item has testable behaviour.
4. Implement in small steps. Keep `src/engine` framework-free.
5. Run `npm test` and `npm run typecheck`. Fix what fails.
6. Tick the finished items in `docs/tasks.md` and summarise what changed and what is still open.

Follow the rules in `CLAUDE.md`, especially: no LLM in the verdict path, unknown never excludes, every criterion has a source.
