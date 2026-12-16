// Lesson: Under the hood (Scaling up, lesson 1)

export default {
  id: "under-the-hood",
  title: "Under the hood",
  minutes: 12,
  learn: [
    { icon: "🏠", title: "What lives on your machine", body: "Your home folder's `.claude` holds your settings, your personal `CLAUDE.md`, installed plugins, and the **transcripts of your sessions**. That's how sessions can be resumed, and it's private data worth knowing about." },
    { icon: "🧅", title: "Settings come in layers", body: "Settings can come from your **user** settings, the **project's** shared settings, your **local** project settings, the command line, and **managed** settings set by your organisation. The more specific layer wins, and nothing you set overrides a managed setting. (Lists such as allowed commands are combined across layers rather than replaced.)" },
    { icon: "📤", title: "What leaves your machine", body: "To answer, the model must see the context, so your prompts, the code it reads and command output **go to the model provider**. Optional extras like usage telemetry and error reports can be switched off in settings." },
    { icon: "📑", title: "Data rules depend on your account", body: "How long data is kept and whether it may be used to improve models **depends on your plan and terms**: personal accounts have privacy settings, and business and API accounts have their own terms. Check yours." },
    { icon: "🔒", title: "A minimum-data setup", body: "For sensitive work: deny reading secrets, use the sandbox, switch off non-essential traffic, and keep secrets out of files Claude reads. What never enters the context can never leave your machine." },
  ],
  scene: {
    title: "What stays, what leaves",
    nodes: [
      { id: "home", x: 110, y: 90, icon: "🏠", label: "~/.claude (local)", w: 150 },
      { id: "session", x: 320, y: 150, icon: "✳️", label: "your session" },
      { id: "model", x: 540, y: 90, icon: "🧠", label: "model provider", w: 140 },
      { id: "extras", x: 540, y: 230, icon: "📊", label: "telemetry (optional)", w: 160 },
      { id: "secret", x: 110, y: 230, icon: "🔑", label: ".env (denied)", w: 130 },
    ],
    states: [
      { caption: "Settings, plugins and session transcripts stay on your machine, in ~/.claude.", mood: "happy", show: ["home", "session"], arrows: ["home>session"], hot: ["home"] },
      { caption: "To answer, the model must see the context: your prompt, code it read, command output.", mood: "think", show: ["home", "session", "model"], arrows: ["session>model"], packet: { from: "session", to: "model", text: "context" } },
      { caption: "Optional extras, like usage telemetry and error reports, can be switched off.", mood: "happy", show: ["home", "session", "model", "extras"], arrows: ["session>model", "session>extras"], bad: ["extras"], note: { at: "extras", text: "can be turned off" } },
      { caption: "A denied secret never enters the context, so it can never leave your machine.", mood: "wow", show: "*", arrows: ["session>model"], bad: ["secret"], packet: { from: "secret", to: "session", text: "read .env ✗", bad: true } },
      { caption: "Know your layers, your plan's data terms, and keep secrets out of the context.", mood: "happy", show: "*", arrows: ["home>session", "session>model"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Lock it down",
    intro: "A simulated security review of a team's Claude Code setup.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Your organisation sets *\"never allow skipping permissions\"* in managed settings. A developer sets the opposite in their user settings. Which wins?",
        options: [
          { text: "The developer's user setting.", why: "Managed settings are set by the organisation and can't be overridden." },
          { text: "The managed setting.", right: true, why: "Managed settings sit on top of every other layer." },
          { text: "Whichever was saved last.", why: "It's about layers, not timing." },
        ],
      },
      {
        type: "choose",
        say: "A colleague asks: *\"Does our code go anywhere when I use Claude Code?\"* What's the honest answer?",
        options: [
          { text: "No, nothing ever leaves the laptop.", why: "The model has to see the context to answer, so what it reads is sent to the model provider." },
          { text: "What Claude reads and your prompts go to the model provider; optional telemetry can be switched off, and data terms depend on your plan.", right: true, why: "Honest and complete: context goes out; extras are optional; terms vary." },
          { text: "Everything on the laptop is uploaded.", why: "Only what's in the context is sent, not your whole disk." },
        ],
      },
      {
        type: "choose",
        say: "You're working on a project with real customer data. What's the best minimum-data step?",
        options: [
          { text: "Deny reading secret and data files, use the sandbox, and switch off non-essential traffic.", right: true, why: "What never enters the context can never leave your machine." },
          { text: "Ask Claude not to look at the customer data.", why: "A request isn't a rule. Deny it." },
          { text: "Nothing: it's probably fine.", why: "For real customer data, \"probably\" isn't good enough." },
        ],
        output: [{ kind: "ok", text: "✓ deny: Read(./data/**), Read(./.env) · sandbox on · non-essential traffic off" }],
      },
    ],
    done: "Know what's stored locally, how settings layer, what leaves your machine, your plan's terms, and how to keep sensitive data out. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Stays or leaves?",
    prompt: "During normal use, does each stay on your machine, or go to the model provider?",
    buckets: [{ id: "stays", label: "Stays local" }, { id: "leaves", label: "Sent to the model" }],
    items: [
      { text: "Your installed plugins.", bucket: "stays", why: "Stored in ~/.claude." },
      { text: "The prompt you just typed.", bucket: "leaves", why: "The model has to read it to answer." },
      { text: "A file Claude read to answer your question.", bucket: "leaves", why: "It became part of the context." },
      { text: "A `.env` file blocked by a deny rule.", bucket: "stays", why: "Denied files never enter the context." },
      { text: "Your settings files.", bucket: "stays", why: "Stored locally." },
      { text: "The output of a test command Claude ran.", bucket: "leaves", why: "Tool output is part of the context." },
    ],
  },
  real: {
    command: "/academy:practice under-the-hood",
    steps: [
      "In Claude Code, type `/academy:practice under-the-hood`.",
      "You'll take a guided tour of your own `~/.claude` folder and settings layers.",
      "Then you'll see where privacy and telemetry options live.",
    ],
  },
};
