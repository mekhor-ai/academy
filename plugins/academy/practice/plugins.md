# Coach guide: plugins and marketplaces

**Goal:** the learner explores a real plugin (this academy) and a real marketplace, and learns to
read what a plugin installs before trusting it.

## Steps

1. **What's installed?** Ask the learner to run `claude plugin list` (or open `/plugin`) and find
   this academy among their plugins.
2. **Read a plugin.** Open `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json` and the folders next
   to it (`skills/`, `hooks/`). Walk through them: three skills (`start`, `practice`, `tutor`) and one
   hook. Read the hook script together, and point out that it only acts inside the practice folder.
   That's what reading a plugin before trusting it looks like.
3. **A marketplace.** Explain that the academy came from a marketplace, which is a git repository
   with a `.claude-plugin/marketplace.json` listing its plugins. If they cloned the academy
   repository, show that file; otherwise describe it.
4. **Updates.** Mention `claude plugin marketplace update <name>` to pull new versions, and that a
   good plugin has a changelog.
5. **Wrap up** as the practice rules say: package, share, install in two commands, trust and read,
   version it.
