# Coach guide: beyond vanilla

**Goal:** the learner runs Claude Code headless once, and asks for a small customisation.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/beyond/` with `notes.txt` (ten made-up lines of
   meeting notes).
2. **Headless.** Ask the learner to run, in a terminal in that folder:
   `claude -p "Summarise notes.txt in three bullet points"`. Point out: no chat window, the answer
   is printed and the command ends. That's how Claude Code runs in scripts and CI.
3. **Make it yours.** Ask them what they'd like to see at a glance while working (branch, model,
   context, time). Offer to make a status line or a small mod for it, and only change their
   settings if they say yes. Show the change before applying it.
4. **The factory.** Explain in three sentences: signals start agents, agents loop behind gates, a
   human reviews what ships. Ask them where in their own work a signal could start an agent.
5. **Wrap up** as the practice rules say, and congratulate them: this is the last lesson.
