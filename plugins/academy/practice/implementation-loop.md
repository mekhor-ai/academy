# Coach guide: the implementation loop

**Goal:** the learner builds a tiny feature in small steps, deciding at each one, with tests and a
commit after every accepted step, and meets a stop condition.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/loop/`, run `git init` there, and add `cart.js` with
   `total(items)` and a passing `cart.test.js`. Commit as "start".
2. **The plan.** Tell the learner the feature (a discount code that takes 10% off, once per order)
   and propose three small steps. Agree on a stop condition: *if a test needs changing, I'll stop and
   ask*.
3. **Step by step.** For each step: make the one change, run the tests, tell them in one line whether
   it matches the plan, then ask: *accept, change, or roll back?* On accept, commit with a short
   message.
4. **A stop condition.** In step 3, point out an existing test that conflicts with the new rule
   (prepare one on purpose), and stop and ask instead of editing it. Let them decide.
5. **Final review.** Show `git log --oneline` and summarise the whole change in three lines.
6. **Wrap up** as the practice rules say.
