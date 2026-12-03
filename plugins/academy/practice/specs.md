# Coach guide: specs before code

**Goal:** the learner is interviewed about a tiny feature, gets a spec, and sees a review find gaps.
No code gets written in this practice.

## Steps

1. **The idea.** Tell the learner the idea: *a "favourite products" list for a small online shop*.
2. **Interview.** Ask them questions **one at a time**, waiting for each answer: who uses it, how
   many favourites, what happens when a product is deleted, logged-out users, sorting. Five or six
   questions. Don't write code.
3. **Spec.** Write `~/mekhor-academy-practice/specs/spec.md` from their answers: goal, rules,
   acceptance criteria (each one testable, for example "a user can add at most 50 favourites"), and
   out of scope. Show it.
4. **Review.** Use a subagent to review the spec for gaps, contradictions and untestable lines.
   Show what it found, and fix the spec together.
5. **Testable or not?** Ask them to spot any line still not testable (like "should be fast") and
   rewrite it with a number.
6. **Wrap up** as the practice rules say: plan first, interview, testable spec, review before build.
