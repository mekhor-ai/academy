# Coach guide: sessions and checkpoints

**Goal:** in a second session, the learner rewinds a real edit and resumes a real session.

Do all of this in a **second** Claude Code session, so this coaching session isn't affected.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/sessions/` with `poem.txt` (four short lines about
   the sea). Ask the learner to open a second terminal there and run `claude`.
2. **A few edits.** In their session, have them ask for three small edits one after another (add a
   title; rhyme the last line; add a fifth line). Each edit leaves a checkpoint.
3. **Rewind.** Have them press **Esc twice** with the prompt empty (or type `/rewind`) and go back to
   before the third edit. Ask them to check `poem.txt`: the fifth line is gone.
4. **Leave and come back.** Have them exit (`/exit` or Ctrl+C twice), then run `claude --continue`
   in the same folder. Their conversation is back. Mention `claude --resume` for older sessions.
5. **Clear vs compact.** Explain in two sentences: `/clear` for a new task, `/compact` to shrink a
   long one. They don't need to run them.
6. **Wrap up** as the practice rules say, and remind them: commit to git for real safety.
