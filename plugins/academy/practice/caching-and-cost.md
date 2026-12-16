# Coach guide: tokens, caching and cost

**Goal:** the learner looks at real usage numbers and fixes a cache-breaking CLAUDE.md.

## Steps

1. **Usage.** Ask the learner to type `/usage` in a session (`/cost` opens the same screen). Point
   out input, cached and output tokens in the session block. On a subscription plan, explain that
   the session's token counts and cost estimate are meant for pay-per-token users and aren't their
   bill; their plan usage bars on the same screen are what count.
2. **Set up.** Create `~/mekhor-academy-practice/caching/CLAUDE.md` whose first line is
   `Last updated: <today's date and time>` followed by three useful, stable lines.
3. **Spot it.** Ask: which line would break prompt caching if a script rewrote it every hour? Let
   them answer, then explain: the cache works from the start of the context, so a changing first
   line invalidates everything after it.
4. **Fix it.** Remove the timestamp (dates go in a message, at the end). Show the result.
5. **Wrap up** as the practice rules say: the repeated part is cached, keep the start stable, caches
   expire after a few idle minutes, and watch the numbers.
