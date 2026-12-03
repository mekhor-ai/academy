// Lesson: What's in your context (Context engineering, lesson 1)

export default {
  id: "whats-in-context",
  title: "What's in your context",
  minutes: 12,
  learn: [
    { icon: "📦", title: "Everything in one call", body: "For every reply, the model sees one big bundle: Claude Code's own instructions, the **descriptions of every tool** it may use, your `CLAUDE.md`, the conversation so far, and every file and command output it has read." },
    { icon: "🧅", title: "Three layers", body: "**Always loaded:** instructions, tool descriptions, `CLAUDE.md`. **Loaded on demand:** skills, path rules, files it decides to read. **Produced as you go:** your messages, its answers, tool output. Each layer fills the same window." },
    { icon: "📊", title: "See it with /context", body: "Type `/context` in Claude Code to see what's using the window right now, and how much room is left. Even a fresh session isn't empty." },
    { icon: "📜", title: "Tool output adds up", body: "A long test log or a big file read can take more room than your whole conversation. Ask for summaries, read the part you need, or send a subagent to do the reading." },
    { icon: "✂️", title: "Curate what's always on", body: "Things in the always-on layer cost you in **every** session. Move rarely needed details into on-demand rules or skills, and switch off tool servers you don't use." },
  ],
  scene: {
    title: "Three layers, one window",
    nodes: [
      { id: "always", x: 110, y: 70, icon: "📌", label: "always loaded", w: 150 },
      { id: "demand", x: 110, y: 150, icon: "🎒", label: "on demand", w: 150 },
      { id: "made", x: 110, y: 230, icon: "💬", label: "made as you go", w: 150 },
      { id: "window", x: 440, y: 150, icon: "🪟", label: "the context window", w: 190 },
    ],
    states: [
      { caption: "Before you type a word, the always-on layer is in: instructions, tool descriptions, CLAUDE.md.", mood: "think", show: ["always", "window"], arrows: ["always>window"], hot: ["always"], packet: { from: "always", to: "window", text: "instructions + tools" } },
      { caption: "When a task needs them, skills, path rules and files are loaded on demand.", mood: "happy", show: ["always", "demand", "window"], arrows: ["always>window", "demand>window"], hot: ["demand"], packet: { from: "demand", to: "window", text: "skill: release-notes" } },
      { caption: "Then everything made as you go: messages, answers, and tool output.", mood: "happy", show: "*", arrows: ["always>window", "demand>window", "made>window"], hot: ["made"], packet: { from: "made", to: "window", text: "test log: 4,000 lines" } },
      { caption: "That test log alone can fill more of the window than your whole conversation.", mood: "oops", show: "*", bad: ["made"], arrows: ["made>window"], note: { at: "window", text: "check with /context" } },
      { caption: "Curate it: keep the always-on layer lean, load the rest on demand, and summarise big output.", mood: "wow", show: "*", arrows: ["always>window", "demand>window", "made>window"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Read /context",
    intro: "A simulated session that feels slow from the very first message.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "Find out what's using the context window. Type the command.",
        suggestions: ["/context"],
        accept: ["/context", "context"],
        hint: "Type /context.",
        output: [
          { kind: "claude", text: "Context: 48% used before your first message" },
          { kind: "claude", text: "  instructions 4% · tool descriptions 21% (6 tool servers) · CLAUDE.md 18% · messages 5%" },
        ],
        after: "Almost half full before any work! Tool descriptions and a huge CLAUDE.md are the big ones.",
      },
      {
        type: "choose",
        say: "CLAUDE.md takes 18%: it contains the full API reference, used maybe once a week. Best fix?",
        options: [
          { text: "Move the API reference into a skill or path rule, loaded only when needed.", right: true, why: "Rarely needed details belong in the on-demand layer." },
          { text: "Leave it: more context is always better.", why: "It costs room in every single session, mostly for nothing." },
          { text: "Delete CLAUDE.md completely.", why: "Keep the short, essential facts. Just move the bulk out." },
        ],
      },
      {
        type: "choose",
        say: "Six tool servers are connected; you use two of them. What now?",
        options: [
          { text: "Connect even more, just in case.", why: "Every connected server's tool descriptions sit in the always-on layer." },
          { text: "Disconnect the ones you don't use in this project.", right: true, why: "Fewer tool descriptions means more room for the actual work." },
          { text: "Nothing: tool descriptions are free.", why: "They're text in the context, like everything else." },
        ],
        output: [{ kind: "ok", text: "Context: 14% used before your first message" }],
      },
    ],
    done: "Look with /context, keep the always-on layer lean, and load the rest on demand. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Which layer?",
    prompt: "Which layer of the context does each belong to?",
    buckets: [{ id: "always", label: "Always loaded" }, { id: "demand", label: "On demand" }, { id: "made", label: "Made as you go" }],
    items: [
      { text: "The project's CLAUDE.md.", bucket: "always", why: "Read at the start of every session." },
      { text: "A skill whose description matches your task.", bucket: "demand", why: "Loaded only when the task calls for it." },
      { text: "The output of running the tests.", bucket: "made", why: "Tool output, produced during the session." },
      { text: "The descriptions of every connected tool.", bucket: "always", why: "The model must know which tools exist before it can use them." },
      { text: "A rule for `src/payments/` files, while editing payments.", bucket: "demand", why: "Path rules load when Claude works on matching files." },
      { text: "Your last three messages.", bucket: "made", why: "The conversation, as it happens." },
    ],
  },
  real: {
    command: "/academy:practice whats-in-context",
    steps: [
      "In Claude Code, type `/academy:practice whats-in-context`.",
      "In a second session you'll run `/context` on an empty practice project, then again after adding a big CLAUDE.md.",
      "Then you'll move the bulk into a rule and measure the difference.",
    ],
  },
};
