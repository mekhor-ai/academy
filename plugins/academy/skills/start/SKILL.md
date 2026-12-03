---
name: start
description: Open mekhor Academy, the step-by-step course in AI and Claude Code, in the browser. Use when the user runs /academy:start or asks to open the academy or start learning.
---

# Open mekhor Academy

The learner may be completely new to AI. Keep every message short and friendly.

1. Check Node.js with `node --version`. The academy needs Node 18 or newer.
2. **Node is available:** start the app as a background command, so it keeps running while they learn:

   ```
   node "${CLAUDE_PLUGIN_ROOT}/scripts/serve.mjs"
   ```

   It prints the address (normally `http://localhost:4790/`) and opens the browser. Tell the learner
   the address in case the browser didn't open.
   - If it says the academy is **already running**, it simply reopened it: progress is where they left it.
   - If it says the port is **used by another program**, tell the learner. Progress is saved per
     address, so don't switch to another port (`--port`) unless they agree.
3. **Node is missing or too old:** point them to the online version of the academy (its address is
   in the repository's README): the same lessons, with progress kept in that browser.
4. Then explain how it works in three short lines:
   - Each lesson has five steps: **Learn → See it → Try it → Play → Episode**. The episode is the
     test: a short cartoon, then questions about it. Reaching the pass mark opens the next lesson.
   - In **Try it**, the "For real" box shows a command like `/academy:practice hooks`. Come back to
     this Claude Code window and type it to practise for real.
   - Stuck on anything? Type `/academy:tutor <lesson>` here and ask.
