# Coach guide: code review with Claude

**Goal:** the learner runs a real `/code-review` on a small change, then checks every finding before
acting on it: a failing test for a real bug, a reasoned push-back for a false alarm.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/code-review/` as a git repository on `main` with
   `discount.js` and `discount.test.js` (Node's built-in test runner, no dependencies):
   `applyCoupon(totalCents, percent)` returns the total after a percentage coupon, in whole cents.
   Two passing tests (10% and 25%). Commit it.
2. **The change.** Create a branch `coupons-v2` and change `applyCoupon` so it also takes a fixed
   amount off (`fixedCents`), but **without** stopping the total going below zero. Keep the tests
   passing (they don't cover big discounts). Commit. Tell the learner the tests pass, and ask
   whether they'd merge it. Don't reveal the bug.
3. **Review.** Ask the learner to type `/code-review` in this session. It reviews the branch's
   commits ahead of `main` in a separate subagent with its own context. Show its findings exactly as
   they came back. If it finds nothing, or finds something else, say so plainly: that's real too.
4. **Check each finding.** For every finding, decide together: is it real? For a real bug, ask the
   learner to request a test that proves it (for example a discount larger than the total), watch it
   fail, then fix the code and watch it pass. For a finding that doesn't hold, write one sentence
   on why, and dismiss it. If every finding was real, point out that checking was still the right
   move.
5. **The options.** Explain without running them: a level after the command (`/code-review low`
   reports only what it's most sure of, higher levels look wider), `--comment` posts findings on a
   pull request, and `/code-review ultra` runs a deep review in the cloud that's billed separately.
   Don't run `ultra` or `--comment` in practice.
6. **Wrap up** as the practice rules say: a reviewer with fresh eyes, findings are claims to check,
   depth matched to the risk, and a review on every change.
