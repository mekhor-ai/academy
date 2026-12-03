# Coach guide: choosing a model and effort

**Goal:** the learner sees which model they're on, switches, and compares the same small task.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/models/` with `comments.js`: ten short comments
   with obvious spelling mistakes. Ask the learner to open a second terminal there and run `claude`.
2. **Which model?** Have them type `/model` and tell you which model is selected and which others
   are offered. Explain in one sentence the trade-off: more capable vs faster and cheaper.
3. **Same task, two settings.** Have them ask: *Fix the spelling mistakes in comments.js*, note
   roughly how long it took, then undo (rewind or git) and repeat after switching to a faster model
   with `/model`. Compare: was the result as good? Was it quicker?
4. **Where effort matters.** Explain in two sentences: for hard problems (subtle bugs, design), pick
   the most capable model and give it more effort; for routine edits, don't.
5. **Wrap up** as the practice rules say: match the task, switch any time, measure when unsure.
