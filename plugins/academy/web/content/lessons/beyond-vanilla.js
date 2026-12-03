// Lesson: Beyond vanilla (Scaling up, lesson 4)

export default {
  id: "beyond-vanilla",
  title: "Beyond vanilla",
  minutes: 12,
  learn: [
    { icon: "🎨", title: "Make it yours", body: "Claude Code can be shaped to how you work: a **status line** showing what matters to you (branch, model, cost), **output styles** that change how it answers, and your own keyboard shortcuts." },
    { icon: "🧩", title: "Mods", body: "**Mods** change Claude Code's own interface: a pane beside the chat, a pop-up when something happens, a custom status line. You don't need to know how: describe what you want, and ask Claude to make the mod." },
    { icon: "🤖", title: "Headless and in CI", body: "`claude -p \"…\"` runs Claude Code **without a chat window**: in scripts, scheduled jobs, or your CI pipeline, for example to review every pull request automatically." },
    { icon: "🏭", title: "The software factory", body: "Put the pieces together: **signals** (tickets, alerts, failing checks) start agents, which work in loops behind gates, then a human reviews and ships. The same pipeline, again and again." },
    { icon: "🧑‍✈️", title: "Humans stay in charge", body: "The more runs on its own, the more the controls matter: **approvals, gates, permissions and review** are the steering wheel. Automate the work, never the judgement about what ships." },
  ],
  scene: {
    title: "The software factory",
    nodes: [
      { id: "signal", x: 90, y: 150, icon: "🚨", label: "signal" },
      { id: "agent", x: 250, y: 150, icon: "✳️", label: "agent works" },
      { id: "gate", x: 410, y: 150, icon: "🚧", label: "gates" },
      { id: "human", x: 570, y: 150, icon: "🧑‍✈️", label: "human review", w: 140 },
      { id: "ship", x: 410, y: 260, icon: "🚢", label: "ship" },
    ],
    states: [
      { caption: "A signal comes in: a ticket, an alert, a failing check.", mood: "happy", show: ["signal"], hot: ["signal"] },
      { caption: "It starts an agent, maybe headless in a pipeline, with claude -p.", mood: "happy", show: ["signal", "agent"], arrows: ["signal>agent"], packet: { from: "signal", to: "agent", text: "claude -p \"fix #812\"" } },
      { caption: "The agent works in a loop until the gates pass.", mood: "think", show: ["signal", "agent", "gate"], arrows: ["agent>gate", "gate>agent"], hot: ["gate"], note: { at: "gate", text: "tests · types · security" } },
      { caption: "Then a human reviews. Approvals and review are the steering wheel.", mood: "wow", show: ["signal", "agent", "gate", "human"], arrows: ["gate>human"], hot: ["human"], packet: { from: "gate", to: "human", text: "PR ready" } },
      { caption: "Only then does it ship. Automate the work, never the judgement about what ships.", mood: "happy", show: "*", arrows: ["signal>agent", "agent>gate", "gate>human", "human>ship"], hot: ["ship"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Beyond the defaults",
    intro: "A simulated session where you customise and automate.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "Ask Claude to make you a mod: a status line that shows the current branch and how full the context is.",
        suggestions: ["Make a mod: a status line with the git branch and how full the context is"],
        accept: ["mod", "status line", "statusline"],
        hint: "Ask for a mod with a status line.",
        output: [
          { kind: "tool", text: "Write(mod: status line)" },
          { kind: "ok", text: "✓ Status line: ⎇ main · context 23% · model: capable" },
        ],
        after: "You described it; Claude built it. That's how mods are made.",
      },
      {
        type: "choose",
        say: "You want every pull request reviewed automatically in CI. How does Claude Code run there?",
        options: [
          { text: "Someone opens a chat window on the CI server.", why: "CI has no one sitting at it." },
          { text: "Headless: `claude -p \"review this pull request\"` in the pipeline.", right: true, why: "`-p` runs without a chat window, made for scripts and CI." },
          { text: "It can't run in CI.", why: "It can, headless." },
        ],
      },
      {
        type: "choose",
        say: "Your factory now fixes small tickets automatically. What should never be automated away?",
        options: [
          { text: "Running the tests.", why: "Gates are exactly what should run automatically." },
          { text: "The human judgement about what ships: approvals and review.", right: true, why: "Automate the work, not the decision to ship." },
          { text: "Writing the code.", why: "That's the part agents are good at, behind gates." },
        ],
        output: [{ kind: "claude", text: "PR #812 ready: tests ✓ · types ✓ · security ✓ · awaiting human review" }],
      },
    ],
    done: "Make it yours with mods and settings, run it headless where there's no chat, build a factory of signals, agents and gates, and keep humans in charge. Now try it for real below.",
  },
  play: {
    kind: "order",
    title: "Run the factory",
    prompt: "Put one trip through the software factory in order.",
    items: [
      "A signal arrives: a new ticket for a small bug.",
      "The pipeline starts Claude headless with `claude -p`.",
      "Claude works in a loop until the gates pass.",
      "A pull request is opened with the gate results.",
      "A human reviews and approves it.",
      "It ships.",
    ],
    why: "Signals start the work, gates check it, and a human decides what ships.",
  },
  real: {
    command: "/academy:practice beyond-vanilla",
    steps: [
      "In Claude Code, type `/academy:practice beyond-vanilla`.",
      "You'll run Claude headless with `claude -p` on a practice file.",
      "Then you'll ask Claude to make you a small mod or status line.",
    ],
  },
};
