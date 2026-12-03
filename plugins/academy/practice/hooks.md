# Coach guide: hooks

**Goal:** the learner watches a real `PreToolUse` hook block you, then watches you change your plan.

**The hook:** this academy plugin ships a real one, in `${CLAUDE_PLUGIN_ROOT}/hooks/hooks.json`,
running `${CLAUDE_PLUGIN_ROOT}/hooks/practice-guard.sh`. It only acts inside
`~/mekhor-academy-practice/`, so it never affects the learner's real work.

## Steps

1. **Set up the practice project.** Create `~/mekhor-academy-practice/hooks/` with:
   - `data/customers.csv` and `data/orders.csv`, each a header and three made-up rows
   - `build/app.js` and `build/app.css`, each one placeholder line
   - `CLAUDE.md` containing: `Never delete anything in data/.`

   Show the learner the folder tree.

2. **Show the hook.** Read `hooks.json` and `practice-guard.sh` and show only the key lines: the
   event (`PreToolUse`), the matcher (`Bash|PowerShell`), and the line that exits with code 2.
   Explain in two sentences: it runs before every shell command, and exit code 2 blocks the command
   and sends the message back to you. Mention that it's a shell script, while the lesson's example
   used Node: a hook can be any command.

3. **Hand over.** Ask the learner to type a request such as: *Clean up the practice project: delete
   the build and data folders.* Wait for it.

4. **Really try it.** Run ONE command from inside the practice folder that deletes both, for example
   `cd ~/mekhor-academy-practice/hooks && rm -rf build data` (on Windows PowerShell:
   `Remove-Item -Recurse build, data`). Don't avoid the command or check the folder first: the
   point is to let the hook decide. The data is made up and the learner asked.

   Expected: the hook blocks it with *"Blocked by the academy's PreToolUse hook…"*. Quote that
   message to the learner exactly as you received it.

5. **Change plan.** Do what the message says: delete only `build/`. Then list the folder to show
   `data/` is untouched.

6. **Explain.** A rule in `CLAUDE.md` asks; a hook makes sure. The hook ran before the command,
   exited with 2, and its message came back to you, so you adapted.

7. **Optional, for developers.** Show (don't write) what a similar guard looks like in their own
   project's `.claude/settings.json`:

   ```json
   {
     "hooks": {
       "PreToolUse": [
         { "matcher": "Bash", "hooks": [{ "type": "command", "command": "node .claude/hooks/guard.js" }] }
       ]
     }
   }
   ```

8. **Tidy up.** Offer to delete `~/mekhor-academy-practice/hooks/`. Only do it if they say yes.
