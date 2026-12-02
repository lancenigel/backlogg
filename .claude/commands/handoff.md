---
description: Update HANDOFF.md and commit so the next session can resume
---

1. Update HANDOFF.md: today's date, Goal, Done, In progress (exact state), ordered
   Next steps, Gotchas, Key files. Be specific enough that a fresh agent can resume cold.
2. If a non-obvious decision was made, add an ADR in docs/decisions/.
3. Run lint + tests and note results in HANDOFF.md.
4. If Memorix is available, call memorix_session_end with the same summary.
5. Show me the diff summary and ask before committing.
