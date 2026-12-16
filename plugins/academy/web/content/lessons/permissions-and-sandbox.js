// Lesson: Permission modes and the sandbox (Claude Code fundamentals, lesson 3)

const settings = `{
  "permissions": {
    "{{allowKey}}": ["Bash(npm test)"],
    "{{denyKey}}": ["Read(./.env)", "Bash(rm -rf:*)"]
  }
}`;

export default {
  id: "permissions-and-sandbox",
  title: "Permission modes and the sandbox",
  minutes: 13,
  learn: [
    { icon: "🙋", title: "Claude asks before acting", body: "By default, Claude Code **asks you** before it edits a file or runs a command. Reading is usually free; changing things needs your yes." },
    { icon: "🎚️", title: "Permission modes", body: "Press **Shift+Tab** to switch modes: the normal mode asks each time; *accept edits* lets it edit files without asking; **plan mode** lets it look around and plan, but change nothing. Modes that skip every question are only for isolated, throwaway environments." },
    { icon: "📋", title: "Allow and deny rules", body: "In `.claude/settings.json` you can **allow** safe, common commands (like running the tests) so it stops asking, and **deny** dangerous ones (like reading `.env` or `rm -rf`) so they never run." },
    { icon: "🧱", title: "The sandbox", body: "The **sandbox** runs commands inside limits set by your operating system: they can only write in your project folder, and they ask before reaching sites you haven't allowed. It catches mistakes, but it isn't a security wall: for real isolation, use a container or a separate machine." },
    { icon: "🔐", title: "Least privilege", body: "Give exactly the access the task needs, and no more. More freedom for Claude should always come with more isolation around it." },
  ],
  scene: {
    title: "Rules, then walls",
    nodes: [
      { id: "claude", x: 90, y: 150, icon: "✳️", label: "Claude" },
      { id: "rules", x: 270, y: 150, icon: "📋", label: "allow / deny" },
      { id: "you", x: 270, y: 255, icon: "🙂", label: "you decide" },
      { id: "box", x: 470, y: 150, icon: "🧱", label: "sandbox", w: 130 },
      { id: "secret", x: 575, y: 60, icon: "🔑", label: ".env" },
    ],
    states: [
      { caption: "Claude wants to run the tests. An allow rule says that's always fine: no question needed.", mood: "happy", show: ["claude", "rules", "box"], arrows: ["claude>rules", "rules>box"], packet: { from: "claude", to: "box", text: "npm test ✓" } },
      { caption: "Something new and risky? It comes to you to decide.", mood: "think", show: ["claude", "rules", "you", "box"], arrows: ["claude>rules", "rules>you"], hot: ["you"], packet: { from: "rules", to: "you", text: "git push? [y/n]" } },
      { caption: "Reading your secrets file? A deny rule blocks it, every time.", mood: "oops", show: "*", arrows: ["claude>rules"], bad: ["secret"], packet: { from: "claude", to: "rules", text: "read .env ✗", bad: true } },
      { caption: "And commands that do run stay inside the sandbox: writes only in your project, and a question before new sites.", mood: "happy", show: "*", hot: ["box"], arrows: ["rules>box"], note: { at: "box", text: "writes stay in the project" } },
      { caption: "Least privilege: allow what the task needs, deny what it never should, isolate the rest.", mood: "wow", show: "*", arrows: ["claude>rules", "rules>box", "rules>you"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Set the rules",
    intro: "A simulated project. You'll pick a mode and write a couple of rules.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "You want Claude to explore an unfamiliar codebase and propose a plan, without changing anything yet. Which mode?",
        options: [
          { text: "Plan mode.", right: true, why: "It can read and plan, but makes no changes until you approve the plan." },
          { text: "Accept edits.", why: "That lets it change files without asking: the opposite of what you want." },
          { text: "Skip all permissions.", why: "Only for isolated, throwaway environments. Never for a first look at real code." },
        ],
        output: [{ kind: "claude", text: "Plan mode on. I'll read and propose a plan; nothing will change until you approve it." }],
      },
      {
        type: "editor",
        say: "Stop the endless *\"run npm test?\"* questions, and make sure secrets can never be read.",
        file: ".claude/settings.json",
        template: settings,
        blanks: [
          { id: "allowKey", options: ["deny", "allow", "ask"], answer: "allow", hint: "Running the tests is safe and common: let it through without asking." },
          { id: "denyKey", options: ["allow", "deny", "ask"], answer: "deny", hint: "Secrets and destructive commands should never run." },
        ],
      },
      {
        type: "choose",
        say: "A teammate wants to let Claude run unattended overnight with no questions at all. What's the safe way?",
        options: [
          { text: "Turn off all questions on their everyday laptop.", why: "Then one mistake can reach everything on that laptop." },
          { text: "Only inside an isolated environment (a container or a separate machine) with limited files and network.", right: true, why: "More freedom needs more isolation: least privilege." },
          { text: "Ask Claude to promise to be careful.", why: "A promise isn't a wall." },
        ],
      },
    ],
    done: "Plan mode to explore, allow rules for safe routine, deny rules for what must never happen, and a sandbox around it all. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Allow, deny or ask?",
    prompt: "For a typical project, how should each action be handled?",
    buckets: [{ id: "allow", label: "Allow" }, { id: "ask", label: "Ask each time" }, { id: "deny", label: "Deny" }],
    items: [
      { text: "Run the test suite.", bucket: "allow", why: "Safe, common and constant: asking every time is just noise." },
      { text: "Read the `.env` file with passwords.", bucket: "deny", why: "Secrets should never enter the context." },
      { text: "Push to the shared main branch.", bucket: "ask", why: "Sometimes right, but you want to decide each time." },
      { text: "`rm -rf` on any folder.", bucket: "deny", why: "Destructive and rarely needed." },
      { text: "Run the linter.", bucket: "allow", why: "Harmless and frequent." },
      { text: "Install a new package from the internet.", bucket: "ask", why: "Worth a human glance each time." },
    ],
  },
  real: {
    command: "/academy:practice permissions-and-sandbox",
    steps: [
      "In Claude Code, type `/academy:practice permissions-and-sandbox`.",
      "In a practice project you'll try plan mode with Shift+Tab, and look at your rules with `/permissions`.",
      "Then you'll add an allow rule and a deny rule, and watch both work.",
    ],
  },
};
