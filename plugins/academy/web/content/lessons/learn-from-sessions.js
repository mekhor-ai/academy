// Lesson: Learn from your own sessions (Scaling up, lesson 2)

export default {
  id: "learn-from-sessions",
  title: "Learn from your own sessions",
  minutes: 11,
  learn: [
    { icon: "🗂️", title: "Your sessions are data", body: "Every session is a record of how you work with Claude: what you asked, where it went wrong, what you had to repeat. Looking back at them shows patterns you'd never notice day to day." },
    { icon: "📋", title: "Usage reports", body: "Claude Code can analyse your past sessions and write a **report** (the `/insights` command): which projects, where you hit friction, and features worth trying. It's a mirror for your way of working." },
    { icon: "🧱", title: "Turn friction into fixes", body: "Same correction every week? Add it to `CLAUDE.md`. Same instruction pasted daily? A command. Same permission question all day? An allow rule. Every repeated friction is a setup change waiting to happen." },
    { icon: "📡", title: "Team monitoring", body: "For a whole team, Claude Code can export usage metrics through **OpenTelemetry** to your own monitoring: sessions, cost, tool use. Trends across the team, not guesses." },
    { icon: "🕶️", title: "Privacy first", body: "A report reads your transcripts, which can contain anything you've pasted. Know what's in it before you share it, and agree with your team what's monitored and why." },
  ],
  scene: {
    title: "From friction to fixes",
    nodes: [
      { id: "sessions", x: 100, y: 150, icon: "🗂️", label: "past sessions" },
      { id: "report", x: 300, y: 150, icon: "📋", label: "usage report" },
      { id: "memory", x: 520, y: 60, icon: "📌", label: "CLAUDE.md line", w: 140 },
      { id: "command", x: 520, y: 150, icon: "⌨️", label: "new command", w: 130 },
      { id: "rule", x: 520, y: 240, icon: "✅", label: "allow rule" },
    ],
    states: [
      { caption: "Weeks of sessions: a record of how you actually work.", mood: "happy", show: ["sessions"], hot: ["sessions"] },
      { caption: "A usage report reads them and shows the patterns, including the friction.", mood: "think", show: ["sessions", "report"], arrows: ["sessions>report"], packet: { from: "sessions", to: "report", text: "analyse" } },
      { caption: "\"You corrected the test command 14 times.\" That's a line for CLAUDE.md.", mood: "wow", show: ["sessions", "report", "memory"], arrows: ["report>memory"], hot: ["memory"] },
      { caption: "\"You paste the same review checklist daily.\" A command. \"Approved npm test 300 times.\" An allow rule.", mood: "happy", show: "*", arrows: ["report>memory", "report>command", "report>rule"] },
      { caption: "Every repeated friction becomes a setup change. And remember: reports read private transcripts.", mood: "think", show: "*", arrows: ["report>memory", "report>command", "report>rule"], note: { at: "sessions", text: "private: check before sharing" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Read your report",
    intro: "A simulated usage report for one developer's last month.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "Ask Claude Code for a report on your recent sessions.",
        suggestions: ["/insights"],
        accept: ["/insights", "insight", "report"],
        hint: "Type /insights.",
        output: [
          { kind: "claude", text: "Last 30 days: 64 sessions in 3 projects." },
          { kind: "warn", text: "Friction: you corrected \"use npm run test:unit\" 14 times." },
          { kind: "warn", text: "Friction: you approved `npm test` 312 times." },
          { kind: "warn", text: "Friction: you pasted the same review checklist 22 times." },
        ],
        after: "Three repeated frictions. Each one is a setup change waiting to happen.",
      },
      {
        type: "choose",
        say: "\"You approved `npm test` 312 times.\" What's the fix?",
        options: [
          { text: "An allow rule for `npm test` in the project settings.", right: true, why: "Safe, constant, and now automatic." },
          { text: "A line in CLAUDE.md asking it not to ask.", why: "Permissions are settings, not memory." },
          { text: "Keep clicking yes.", why: "312 times is the problem." },
        ],
      },
      {
        type: "choose",
        say: "Your manager asks you to share the full report with the whole company. Anything to check first?",
        options: [
          { text: "No, share it as it is.", why: "It's built from your transcripts, which may contain pasted secrets or client details." },
          { text: "Yes: read it first for anything private (pasted secrets, client details), and share only what's needed.", right: true, why: "Privacy first: reports read your private transcripts." },
          { text: "Delete all your sessions so there's nothing to share.", why: "You'd lose useful history. Just review before sharing." },
        ],
      },
    ],
    done: "Look back at your sessions, turn friction into setup changes, monitor team trends, and keep privacy first. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Which fix?",
    prompt: "A usage report found each friction. What's the best fix?",
    buckets: [{ id: "memory", label: "CLAUDE.md line" }, { id: "command", label: "Command or skill" }, { id: "permission", label: "Allow rule" }],
    items: [
      { text: "You correct the test command in almost every session.", bucket: "memory", why: "A fact every session should know." },
      { text: "You paste the same release checklist every week.", bucket: "command", why: "A reusable instruction." },
      { text: "You approve the linter hundreds of times a month.", bucket: "permission", why: "Safe and constant: allow it." },
      { text: "You keep reminding Claude the API lives in `services/api`.", bucket: "memory", why: "A project fact for memory." },
      { text: "You explain your migration procedure in detail each time.", bucket: "command", why: "A procedure: make it a skill." },
      { text: "You approve `git status` all day.", bucket: "permission", why: "Read-only and harmless: allow it." },
    ],
  },
  real: {
    command: "/academy:practice learn-from-sessions",
    steps: [
      "In Claude Code, type `/academy:practice learn-from-sessions`.",
      "You'll generate a report on your own recent sessions, if you have some.",
      "Then you'll pick one friction from it and turn it into a real setup change.",
    ],
  },
};
