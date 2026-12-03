// Lesson: Subagents (Claude Code fundamentals, lesson 7)

const agentTemplate = `---
name: security-reviewer
description: {{description}}
tools: Read, Grep, Glob
model: {{model}}
---

Review the change for security problems only: injection, secrets,
missing auth checks. Reply with file:line, the problem and a fix.`;

export default {
  id: "subagents",
  title: "Subagents",
  minutes: 13,
  learn: [
    { icon: "🧑‍💼", title: "A helper with a clean desk", body: "A **subagent** is a separate Claude with its **own context**. Your session hands it a task; it works on it alone and sends back only a short summary." },
    { icon: "🧼", title: "Keep your context clean", body: "Searching fifty files or reading a huge log would flood your session. A subagent does the digging in its own context, and only the **conclusion** lands in yours." },
    { icon: "🛠️", title: "Built in, or your own", body: "Claude Code has built-in helpers, like one for exploring code. You can make your own as a file in `.claude/agents/`: a name, a description of when to use it, the tools it may use, even which model." },
    { icon: "⚡", title: "Work in parallel", body: "Independent jobs can run **at the same time**: one subagent checks security, another performance, another the tests. Then your session pools what they found." },
    { icon: "🚦", title: "When not to", body: "For a one-line fix, or work that needs back-and-forth with you, stay in the main conversation. A subagent can't stop to ask you questions, and it starts from zero each time." },
  ],
  scene: {
    title: "Delegate the digging",
    nodes: [
      { id: "main", x: 110, y: 150, icon: "✳️", label: "your session" },
      { id: "a1", x: 400, y: 60, icon: "🔎", label: "explorer" },
      { id: "a2", x: 400, y: 150, icon: "🛡️", label: "security" },
      { id: "a3", x: 400, y: 240, icon: "⏱️", label: "performance" },
      { id: "files", x: 580, y: 150, icon: "📚", label: "50 files", w: 100 },
    ],
    states: [
      { caption: "Your session needs to know where discounts are calculated, across fifty files.", mood: "think", show: ["main", "files"] },
      { caption: "Instead of reading them all itself, it hands the search to a subagent.", mood: "happy", show: ["main", "a1", "files"], arrows: ["main>a1"], packet: { from: "main", to: "a1", text: "find discount logic" } },
      { caption: "The subagent reads in its own context. All that noise stays on its desk.", mood: "happy", show: ["main", "a1", "files"], arrows: ["a1>files", "files>a1"], hot: ["a1"] },
      { caption: "Only the conclusion comes back. Your context stays clean.", mood: "wow", show: ["main", "a1", "files"], arrows: ["a1>main"], packet: { from: "a1", to: "main", text: "cart.js:42, rules.js:7" } },
      { caption: "Independent jobs can run side by side, then your session pools the results.", mood: "wow", show: "*", arrows: ["main>a1", "main>a2", "main>a3"], hot: ["a2", "a3"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Delegate wisely",
    intro: "A simulated project with a big codebase and a long log.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "Ask Claude to use a subagent to find where discounts are calculated.",
        suggestions: ["Use a subagent to find where discounts are calculated"],
        accept: ["subagent", "agent", "find", "where"],
        hint: "Ask it to delegate the search to a subagent.",
        output: [
          { kind: "tool", text: "Agent(explore: \"find discount calculation\")" },
          { kind: "claude", text: "  ↳ the explorer read 48 files in its own context" },
          { kind: "claude", text: "Discounts are calculated in `src/cart.js:42` and `src/rules.js:7`." },
        ],
        after: "Forty-eight files were read, but only two lines landed in your context.",
      },
      {
        type: "editor",
        say: "Make your own security reviewer. Pick a description that says when to use it, and a fitting model.",
        file: ".claude/agents/security-reviewer.md",
        template: agentTemplate,
        blanks: [
          { id: "description", options: ["Security.", "Use to review a change for security problems before a pull request.", "An agent."], answer: "Use to review a change for security problems before a pull request.", hint: "Like a skill, the description says when to use it." },
          { id: "model", options: ["inherit", "none", "fastest-possible-guess"], answer: "inherit", hint: "`inherit` uses the same model as your session. You could also pick a smaller one for simple jobs." },
        ],
      },
      {
        type: "choose",
        say: "You need to change one word in a log message. Use a subagent?",
        options: [
          { text: "Yes, always delegate.", why: "For a one-line change, the subagent's start-up and summary are pure overhead." },
          { text: "No: just do it in the main conversation.", right: true, why: "Subagents shine for big digs and parallel work, not tiny edits." },
          { text: "Use three subagents, to be sure.", why: "Overkill: more cost and time for the same one-word change." },
        ],
      },
    ],
    done: "Delegate the digging, keep your context clean, run independent jobs in parallel, and skip subagents for small things. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Subagent or not?",
    prompt: "Would a subagent help here?",
    buckets: [{ id: "sub", label: "Use a subagent" }, { id: "main", label: "Stay in the main session" }],
    items: [
      { text: "Search a large codebase for every place that sends email.", bucket: "sub", why: "Lots of reading, a short answer: perfect to delegate." },
      { text: "Fix a typo in one comment.", bucket: "main", why: "Too small to be worth delegating." },
      { text: "Review a change for security, performance and test gaps at once.", bucket: "sub", why: "Independent reviews can run in parallel." },
      { text: "Design a feature together, step by step, with lots of questions.", bucket: "main", why: "A subagent can't stop to ask you things." },
      { text: "Read a 10,000-line log and report the first error.", bucket: "sub", why: "Keeps a huge log out of your context." },
      { text: "Rename one variable in the file you're editing.", bucket: "main", why: "Quick and local." },
    ],
  },
  real: {
    command: "/academy:practice subagents",
    steps: [
      "In Claude Code, type `/academy:practice subagents`.",
      "You'll watch a subagent search a practice project, and see how little comes back to the main session.",
      "Then you'll create your own reviewer in `.claude/agents/` and try it.",
    ],
  },
};
