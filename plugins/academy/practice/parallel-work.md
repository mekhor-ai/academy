# Coach guide: parallel work with worktrees

**Goal:** the learner creates real worktrees of a practice repository, starts a session in one,
merges it and cleans up.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/parallel/` with `git init`, a `README.md` and a
   `cart.js`, and one commit on `main`.
2. **Worktrees by hand.** Run `git worktree add -b docs ../parallel-docs main` and show
   `git worktree list`: two folders, two branches, one history. Show that a change in one folder
   doesn't appear in the other.
3. **With Claude Code.** Ask the learner to open a terminal in the practice repository and run
   `claude --worktree fix-total` (or `-w fix-total`), then ask that session for a tiny change to
   `cart.js` and a commit.
4. **Merge and clean up.** Back on `main`, merge the branches, then remove the worktrees
   (`git worktree remove …`) and show `git worktree list` again.
5. **Background work.** Mention that long tasks can run in the background (`claude --bg`, or `/bg` inside a
   session) and be checked in on from the agent view, opened with `claude agents`. Agent view is
   in research preview, so it may change.
6. **Wrap up** as the practice rules say: one worktree per independent task, short-lived.
