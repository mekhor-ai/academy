# Coach guide: tokens and context

**Goal:** in a real Claude Code session, the learner sees what fills a context window, watches it
grow, and sees that clearing it really does wipe what the model knew.

Everything happens in a **second** Claude Code session, so this practice session (and your
instructions) stay intact. Don't run `/clear` here yourself.

## Steps

1. **Set up.** Create an empty folder `~/mekhor-academy-practice/tokens-and-context/`, so the second
   session starts clean (no project files or `CLAUDE.md` of theirs). Ask the learner to open a
   second terminal, go to that folder, and start `claude`.

2. **What's already in there?** In the second session, ask them to type `/context`. It shows how the
   context window is being used. Ask them to tell you roughly how much is used and what the biggest
   parts are. Point out: even a brand-new session isn't empty. The instructions and the tools'
   descriptions take up space before anyone types a word.

3. **Watch it grow.** In the second session, have them type a made-up fact, for example
   *My favourite colour is teal*, and ask a question or two. Then `/context` again. The messages
   part has grown: every message, and every answer, is now in the context.

4. **Clear it.** Have them type `/clear`, then ask *What's my favourite colour?* The session no
   longer knows. Explain: `/clear` empties the context, and the model never remembered anything
   outside it.

5. **Squash, don't clear.** Explain in two sentences that `/compact` replaces a long conversation
   with a summary to free up space. That's what the lesson meant by "squashed into a summary". They
   don't need to run it.

6. **Wrap up** as the practice rules say. Tie it back: tokens fill the window, the window has a
   limit, a fresh session starts empty, and a focused context is faster and cheaper.
