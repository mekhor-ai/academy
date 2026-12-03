# Coach guide: from chatbot to agent

**Goal:** the learner sees the agent loop in a real session: tool requests, results, more requests,
then an answer, plus a real permission prompt.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/agent-loop/` with `total.js` (a function that adds
   tax but returns before applying it) and `total.test.js` (a test that expects the taxed value,
   using only Node's built-in `node:test`).
2. **Ask a question you can't answer by guessing.** Have the learner ask: *Why does the test in the
   agent-loop practice folder fail?* Answer by really working: run the test, read the file, then
   explain. Afterwards, list the tool calls you made, in order, and say which part of the loop each
   was.
3. **Point at the loop.** In one or two sentences: you (the model) asked for each tool; Claude Code
   (the app) ran it and gave you the result.
4. **A permission prompt.** Propose the fix and make the edit. Claude Code will ask the learner to
   approve it (unless they've allowed edits already). Tell them before it appears: *you're about to
   see the app ask you, because I'm about to change a file*.
5. **Wrap up** as the practice rules say: a chatbot talks, an agent acts, the app keeps it in line.
