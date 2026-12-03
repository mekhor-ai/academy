# Coach guide: under the hood

**Goal:** the learner looks at their own `~/.claude` folder and settings layers, and knows where the
privacy options are. Read only: change nothing in their settings without asking.

## Steps

1. **Tour the folder.** List the top level of `~/.claude` (names only, not file contents). Explain
   each item in a line: settings, personal memory, plugins, and the session transcripts folder.
   Point out that transcripts can contain anything they've pasted, so they're private data.
2. **Settings layers.** Show which settings files exist: user (`~/.claude/settings.json`), and for a
   project, `.claude/settings.json` (shared) and `.claude/settings.local.json` (personal). Mention
   managed settings, set by an organisation, on top of all others.
3. **What leaves.** Explain: what's in the context goes to the model provider; telemetry and error
   reporting are optional extras that can be switched off (show where, in the settings docs at
   https://code.claude.com/docs, rather than changing anything).
4. **Their plan.** Ask what kind of account they use, and point them to that plan's privacy settings
   or terms. Don't guess the terms for them.
5. **Wrap up** as the practice rules say, with the minimum-data checklist: deny secrets, sandbox,
   non-essential traffic off.
