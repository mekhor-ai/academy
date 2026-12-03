# Coach guide: loops

**Goal:** the learner sees a real Stop hook run a gate and keep a session working, with a round
limit, in a practice project only.

Use a **second** session started in the practice folder: the Stop hook must only apply there.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/loops/` with `sum.js` (a buggy `sum(list)`),
   `sum.test.js` (three `node:test` tests, two failing), and `gate.js`: it runs `node --test`, and
   if anything fails it prints a short reason to stderr and exits 2; it also counts rounds in
   `.rounds` and exits 0 with a message after 5 rounds, so the loop can't run away.
2. **The hook.** Write `.claude/settings.json` there with a `Stop` hook that runs `node gate.js`.
   Show it and explain: every time Claude tries to finish, the gate runs; exit 2 means "keep going".
3. **Run it.** Ask the learner to open a second terminal in that folder, run `claude`, and ask: *Make
   the tests pass.* They should see Claude try to stop, get sent back by the gate, and continue
   until the tests pass.
4. **Guard the measure.** Ask: what if it deleted a failing test? Add a test-count check to
   `gate.js` together (fail if fewer than 3 tests).
5. **Wrap up** as the practice rules say: real stop condition, Stop hook, guarded measure, limits.
