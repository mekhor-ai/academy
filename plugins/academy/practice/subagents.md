# Coach guide: subagents

**Goal:** the learner watches a real subagent search, and creates their own subagent.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/subagents/` with about ten small `.js` files; hide
   three `TODO` comments in three of them, and add a `log.txt` of a few hundred made-up lines with one
   line containing `ERROR`.
2. **Delegate a search.** Have the learner ask you: *Use a subagent to find every TODO in the
   subagents practice folder.* Use your agent tool to delegate it. When it returns, point out how
   little came back compared with what was read.
3. **Make their own.** Create `.claude/agents/log-reader.md` in the practice folder with frontmatter
   (`name: log-reader`, a description starting "Use to find errors in log files", `tools: Read, Grep`)
   and a two-line instruction: report the first error line and its line number, nothing else.
4. **Try it.** Ask the learner to open a second session in the practice folder (so it picks up the
   agent) and ask: *Use the log-reader agent on log.txt.* They should see it delegated.
5. **When not to.** Ask them: should we use a subagent to fix a typo in one file? Discuss: no.
6. **Wrap up** as the practice rules say: clean context, parallel work, and not for tiny edits.
