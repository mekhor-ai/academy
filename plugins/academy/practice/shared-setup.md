# Coach guide: one setup for everyone

**Goal:** the learner sees what a shared project setup looks like, what stays personal, and how a
change is proposed for review.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/shared/` with `git init`, and a small shared setup:
   a 5-line `CLAUDE.md`, `.claude/settings.json` (an allow rule for the tests, a deny rule for
   `.env`), and `.claude/commands/review.md`. Commit it as "team setup".
2. **Tour it.** Show the tree and explain each file in one line: memory, permissions, a command.
   Everyone who clones gets the same.
3. **Personal vs shared.** Ask: where would *"I like short answers"* go? (Their home folder's
   `.claude`.) Where would *"never edit gen/"* go? (The shared `CLAUDE.md`.)
4. **Propose a change.** Create a branch `add-gen-rule`, add the rule to `CLAUDE.md`, commit, and show
   `git diff main` as the change a teammate would review. Explain: a real team would open a pull
   request for this.
5. **Wrap up** as the practice rules say: commit the setup, personal stays personal, review it like
   code, grow it from real mistakes.
