# Coach guide: what's in your context

**Goal:** the learner measures the always-on layer with `/context`, makes it bigger, then leaner.

Use a **second** session started in the practice folder, so the measurements are about that folder.

## Steps

1. **Set up.** Create an empty `~/mekhor-academy-practice/whats-in-context/`. Ask the learner to open
   a second terminal there, run `claude`, and type `/context`. Note the percentage and the biggest
   parts. Then exit.
2. **Make it bigger.** Write a deliberately bloated `CLAUDE.md` there: a few useful lines, then a
   long made-up "API reference" of a couple of hundred lines. Have them start a new session and run
   `/context` again. Compare.
3. **Make it lean.** Move the long reference into `.claude/rules/api.md` with a `paths` line in its
   frontmatter (for example `api/**`), leaving only the useful lines in `CLAUDE.md`. New session,
   `/context` again: the always-on part shrank.
4. **Tool output.** Explain in two sentences: a long command output lands in the context too; ask
   for just the failures, or delegate the reading to a subagent.
5. **Wrap up** as the practice rules say: one bundle, three layers, measure with `/context`, keep
   the always-on layer lean.
