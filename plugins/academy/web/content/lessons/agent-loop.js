// Lesson: From chatbot to agent (AI basics, lesson 4)

export default {
  id: "agent-loop",
  title: "From chatbot to agent",
  minutes: 13,
  learn: [
    { icon: "💬", title: "A chatbot only talks", body: "A plain chatbot takes text in and gives text out. Ask it why a file is broken and it can only **guess**, because it can't open the file." },
    { icon: "🛠️", title: "An agent can act", body: "Give the model **tools** (read a file, search, run a command) and it becomes an **agent**: it can look things up and do things, not just describe them." },
    { icon: "🔄", title: "The agent loop", body: "You ask. The app sends the context to the model. The model answers with text **or** a request to use a tool. The app runs the tool and adds the result to the context. Repeat until the job is done." },
    { icon: "🧑‍🤝‍🧑", title: "Who does what", body: "**You** set the goal and approve. **The app** (like Claude Code) gathers the context, runs the tools and enforces the rules. **The model** is the only part that thinks: it reads text and replies with text or a tool request." },
    { icon: "🛡️", title: "Power needs guardrails", body: "Because an agent acts, it matters **what it may do without asking**. Permissions, approvals and limits keep a helpful agent from doing something you didn't want." },
  ],
  scene: {
    title: "The agent loop",
    nodes: [
      { id: "you", x: 90, y: 150, icon: "🙂", label: "You" },
      { id: "app", x: 290, y: 150, icon: "⚙️", label: "the app (harness)", w: 150 },
      { id: "model", x: 520, y: 70, icon: "🧠", label: "the model" },
      { id: "tools", x: 520, y: 230, icon: "🛠️", label: "tools" },
    ],
    states: [
      { caption: "You ask: why is the test failing? A chatbot could only guess.", mood: "think", show: ["you", "app"], arrows: ["you>app"], packet: { from: "you", to: "app", text: "why is it failing?" } },
      { caption: "The app sends everything relevant to the model: your question, instructions, the list of tools it may use.", mood: "happy", show: ["you", "app", "model"], arrows: ["you>app", "app>model"], hot: ["model"], packet: { from: "app", to: "model", text: "context + tools" } },
      { caption: "The model doesn't guess. It replies with a request: please run the tests.", mood: "wow", show: ["you", "app", "model"], arrows: ["app>model", "model>app"], packet: { from: "model", to: "app", text: "run: npm test" } },
      { caption: "The app checks it's allowed, runs the tool, and adds the result to the context.", mood: "happy", show: "*", arrows: ["app>tools", "tools>app"], hot: ["tools"], packet: { from: "tools", to: "app", text: "1 test failed: …" } },
      { caption: "Around and around: read, run, read again, until the model can answer from real evidence.", mood: "happy", show: "*", arrows: ["app>model", "model>app", "app>tools", "tools>app"], note: { at: "app", text: "loop until done" } },
      { caption: "Then it answers you. You set the goal and approve; the app runs things; the model thinks.", mood: "wow", show: "*", arrows: ["app>you"], hot: ["you"], packet: { from: "app", to: "you", text: "Found it: line 42" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Watch an agent work",
    intro: "A simulated Claude Code session in a small project. Watch the loop, then answer what happened.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "Ask Claude why the tests are failing.",
        suggestions: ["Why are the tests failing?"],
        accept: ["test", "fail", "why", "broken"],
        hint: "Ask about the failing tests.",
        output: [
          { kind: "claude", text: "Let me look rather than guess." },
          { kind: "tool", text: "Bash(npm test)" },
          { kind: "warn", text: "1 failing: totals › adds tax (expected 108, got 100)" },
          { kind: "tool", text: "Read(src/totals.js)" },
          { kind: "claude", text: "Found it: `addTax` returns before applying the rate, on line 42. Shall I fix it?" },
        ],
        after: "That was the loop: run a tool, read the result, run another, then answer from evidence.",
      },
      {
        type: "choose",
        say: "Who decided to run the tests?",
        options: [
          { text: "You did: you typed the command.", why: "You only asked a question. You never typed `npm test`." },
          { text: "The model asked for it, and the app ran it.", right: true, why: "The model replies with a tool request; the app runs it and feeds back the result." },
          { text: "The tests ran by themselves.", why: "Nothing runs unless the model asks and the app allows it." },
        ],
      },
      {
        type: "choose",
        say: "Claude now wants to run `git push --force`. What keeps this safe?",
        options: [
          { text: "Nothing. Agents do whatever they want.", why: "The app enforces rules: it can ask you first, or block the command entirely." },
          { text: "The app asks for your permission first (or blocks it by rule), so you decide.", right: true, why: "Guardrails live in the app: permissions, approvals and rules." },
          { text: "The model promises to be careful.", why: "A promise isn't a guardrail. The app's permissions are." },
        ],
        output: [{ kind: "block", text: "Claude wants to run: git push --force   [Allow] [Deny]" }],
      },
    ],
    done: "You watched the agent loop: the model asks, the app acts and checks permissions, results go back in. Now try it for real below.",
  },
  play: {
    kind: "order",
    title: "Run the loop",
    prompt: "Put one turn of the agent loop in order.",
    items: [
      "You give the goal: *why are the tests failing?*",
      "The app sends the context and the list of tools to the model.",
      "The model replies with a tool request: *run the tests*.",
      "The app checks permissions and runs the tool.",
      "The tool's result is added to the context, and the model reads it.",
      "The model answers you from the evidence.",
    ],
    why: "The model thinks, the app acts, and the results flow back in until there's an answer.",
  },
  real: {
    command: "/academy:practice agent-loop",
    steps: [
      "In Claude Code, type `/academy:practice agent-loop`.",
      "You'll give Claude a question about a tiny practice project and watch each tool call it makes.",
      "Then you'll see a permission prompt, and decide.",
    ],
  },
};
