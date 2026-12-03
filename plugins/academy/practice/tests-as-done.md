# Coach guide: tests define done

**Goal:** the learner writes behaviour examples first, turns them into tests, and watches the code
built to pass them, without the tests being changed.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/tests-as-done/` with an empty `points.js` exporting
   `pointsFor(euros)` and `afterRefund(points, refunded)` that just `throw new Error("todo")`.
2. **Examples first.** Ask the learner for three rules in given-when-then form (help them: "given
   12.80 euros spent, when points are calculated, then 12 points"; "given 120 points and a refund of
   40, then 80"; "given 10 points and a refund of 40, then 0, never negative"). Write them in
   `points.feature`.
3. **Tests first.** Turn them into `points.test.js` with `node:test`. Run them: all fail. That's
   expected.
4. **Build to green.** Implement `points.js` until the tests pass, without editing the tests. Say so
   explicitly. Run them again.
5. **The contract.** Ask: if a test fails and I change the test instead of the code, is it done?
   Discuss.
6. **Wrap up** as the practice rules say.
