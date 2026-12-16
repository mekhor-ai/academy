# Coach guide: permission modes and the sandbox

**Goal:** the learner switches modes, views their rules, and sees an allow and a deny rule work, in
a practice project only.

Do this in a **second** session, started in the practice folder, so project rules apply there and
nowhere else.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/permissions/` with `app.test.js` (one passing
   `node:test` test), a fake `.env` containing `PASSWORD=not-a-real-secret`, and
   `.claude/settings.json` with no rules yet. Ask the learner to open a second terminal there and run
   `claude`.
2. **Modes.** Have them press **Shift+Tab** a few times and read the mode shown at the bottom of the
   screen, then stop on **plan mode** and ask: *What would you change in this project?* It plans
   without editing. Shift+Tab back to normal afterwards.
3. **See the rules.** Have them type `/permissions` to see the current allow and deny rules (none yet).
4. **Write rules.** In this coaching session, add to the practice project's `.claude/settings.json`:
   `"allow": ["Bash(node --test)"]` and `"deny": ["Read(./.env)"]`. Then have them restart their
   second session in that folder.
5. **Watch them work.** In the second session: *run the tests* (no question), then *show me the .env
   file* (refused by the deny rule).
6. **Wrap up** as the practice rules say. Mention a container or separate machine for anything unattended, and least
   privilege.
