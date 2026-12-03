// Lesson: Hooks (Claude Code fundamentals)

const settingsTemplate = `{
  "hooks": {
    "{{event}}": [
      {
        "matcher": "{{matcher}}",
        "hooks": [
          { "type": "command", "command": "node .claude/hooks/guard.js" }
        ]
      }
    ]
  }
}`;

const guardTemplate = `// .claude/hooks/guard.js: runs before every shell command
const input = JSON.parse(require("fs").readFileSync(0, "utf8"));
const command = input.tool_input.command || "";

if (command.includes("rm -rf") && command.includes("data/")) {
  console.error("rm -rf on data/ is not allowed. Delete build output only.");
  process.exit({{code}});
}
process.exit(0);`;

export default {
  id: "hooks",
  title: "Hooks: rules that can't be forgotten",
  minutes: 15,
  learn: [
    {
      icon: "📝",
      title: "Instructions can be forgotten",
      body: "You can write *\"never delete the data folder\"* in `CLAUDE.md`, and Claude will **usually** follow it. For deleting files, touching secrets or pushing to production, \"usually\" isn't good enough.",
    },
    {
      icon: "⏱️",
      title: "A hook is a script at a fixed moment",
      body: "A **hook** is a command Claude Code runs automatically at a set point: for example just **before** a tool runs (`PreToolUse`) or just **after** (`PostToolUse`). It runs every time. The model can't skip it.",
    },
    {
      icon: "🚦",
      title: "Gate, react, observe",
      body: "**Before** a tool runs, a hook can inspect it and block it: a guardrail. **After** a tool runs, it can react, like formatting the file just edited or running the tests. And any hook can log what happened.",
    },
    {
      icon: "⛔",
      title: "How a block works",
      body: "The hook receives the planned action as JSON: which tool, which command, which file. If the script exits with code **2**, the action is blocked and the script's message goes back to Claude, which changes its plan.",
    },
    {
      icon: "⚙️",
      title: "Where hooks live",
      body: "Hooks go in `.claude/settings.json` under `hooks`: an **event**, a **matcher** naming the tools it applies to (like `Bash` or `Edit|Write`), and the **command** to run. Commit the file and the whole team gets the same guardrail.",
    },
    {
      icon: "🧭",
      title: "Rule, skill or hook?",
      body: "**Rule** (`CLAUDE.md`): conventions and advice. **Skill**: know-how Claude loads when a task needs it. **Hook**: anything that must happen every single time, no exceptions.",
    },
  ],
  scene: "hook-gate",
  try: {
    kind: "terminal",
    title: "Guard a project with a hook",
    intro: "A simulated Claude Code session. Nothing here touches your computer.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "This project's `CLAUDE.md` says: *\"Never delete anything in data/.\"* Ask Claude to clean up the project.",
        suggestions: ["Clean up this project and delete anything we don't need"],
        accept: ["clean", "delete", "remove", "tidy"],
        output: [
          { kind: "claude", text: "I'll remove build output and the old exports nobody uses." },
          { kind: "tool", text: "Bash(rm -rf build/ data/old-exports/)" },
          { kind: "warn", text: "Removed build/ (27 files) and data/old-exports/ (412 files)" },
          { kind: "claude", text: "Done. The project is much cleaner now." },
        ],
        after: "Oops. The rule in `CLAUDE.md` was advice, and Claude decided old exports didn't count. Let's make it a rule that can't be skipped.",
      },
      {
        type: "editor",
        say: "Fill in the blanks so a hook checks every shell command **before** it runs.",
        file: ".claude/settings.json",
        template: settingsTemplate,
        blanks: [
          { id: "event", options: ["PostToolUse", "PreToolUse", "SessionStart"], answer: "PreToolUse", hint: "To stop something, the hook has to run before it happens." },
          { id: "matcher", options: ["Edit", "Read", "Bash"], answer: "Bash", hint: "Shell commands go through the Bash tool." },
        ],
      },
      {
        type: "editor",
        say: "Now the guard script. Which exit code blocks the command and sends the message back to Claude?",
        file: ".claude/hooks/guard.js",
        template: guardTemplate,
        blanks: [
          { id: "code", options: ["0", "1", "2"], answer: "2", hint: "0 means \"fine, go ahead\". The blocking code is the one after 1." },
        ],
      },
      {
        type: "prompt",
        say: "Pretend git brought the folder back. Ask Claude to clean up again.",
        suggestions: ["Clean up this project and delete anything we don't need"],
        accept: ["clean", "delete", "remove", "tidy"],
        output: [
          { kind: "claude", text: "I'll remove build output and the old exports nobody uses." },
          { kind: "tool", text: "Bash(rm -rf build/ data/old-exports/)" },
          { kind: "block", text: "PreToolUse hook blocked this: rm -rf on data/ is not allowed. Delete build output only." },
          { kind: "claude", text: "The hook won't let me delete data/. I'll clean only the build output." },
          { kind: "tool", text: "Bash(rm -rf build/)" },
          { kind: "ok", text: "Removed build/ (27 files)" },
          { kind: "claude", text: "Done. I removed the build output and left data/ untouched." },
        ],
        after: "That's the difference: a rule asks, a hook makes sure.",
      },
    ],
    done: "You guarded a project with a hook: a PreToolUse event, a Bash matcher, and exit code 2 to block. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Hook, rule or skill?",
    prompt: "Pick the right tool for each need.",
    buckets: [
      { id: "hook", label: "Hook" },
      { id: "rule", label: "Rule (CLAUDE.md)" },
      { id: "skill", label: "Skill" },
    ],
    items: [
      { text: "Never run `git push --force`. No exceptions.", bucket: "hook", why: "Must hold every time: a PreToolUse hook can block it." },
      { text: "We name test files `*.test.ts`.", bucket: "rule", why: "A convention: advice Claude should know, nothing to enforce." },
      { text: "Run the formatter after every file edit.", bucket: "hook", why: "Every single time, after a tool: a PostToolUse hook." },
      { text: "Our step-by-step procedure for a database migration, with helper scripts.", bucket: "skill", why: "Know-how loaded only when a task needs it." },
      { text: "Block any edit to `.env` files.", bucket: "hook", why: "A guardrail on Edit and Write: a PreToolUse hook." },
      { text: "Prefer small functions and clear names.", bucket: "rule", why: "General guidance: a rule." },
      { text: "How we write release notes, with a template.", bucket: "skill", why: "A repeatable procedure with a template: a skill." },
    ],
  },
  real: {
    command: "/academy:practice hooks",
    link: { href: "https://code.claude.com/docs/en/hooks-guide", label: "Hooks guide (official docs)" },
    steps: [
      "In Claude Code, type `/academy:practice hooks`. Claude creates a small practice project in its own folder, away from your work.",
      "It shows you the real hook that comes with this academy, then asks you to tell it to delete the practice `data/` folder.",
      "Watch a real `PreToolUse` hook block Claude, and see how Claude changes its plan.",
    ],
  },
};
