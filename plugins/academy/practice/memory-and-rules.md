# Coach guide: memory and rules

**Goal:** the learner writes a short CLAUDE.md and sees a brand-new session already know it.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/memory/` with `greet.js` (a tiny function) and no
   CLAUDE.md yet.
2. **Before memory.** Ask the learner to open a second terminal there, run `claude`, and ask: *How
   do I run the tests in this project, and what's our naming convention?* It can only guess.
   Then have them exit.
3. **Write memory together.** Ask the learner for two or three facts (make them up: "tests run with
   `node --test`", "functions are named with verbs", "never edit files in `gen/`"). Write them to
   `CLAUDE.md` in the practice folder, short and plain. Show it.
4. **After memory.** Have them start a fresh session there and ask the same question. It now knows,
   without being told.
5. **Look at memory.** In that session, have them type `/memory` to see which memory files are
   loaded. Mention `~/.claude/CLAUDE.md` for personal preferences, and `.claude/rules/` for rules that
   only apply to some paths.
6. **Wrap up** as the practice rules say: short and true, shared vs personal, and memory is advice.
