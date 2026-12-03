// Lesson: Memory and rules (Claude Code fundamentals, lesson 4)

export default {
  id: "memory-and-rules",
  title: "Memory and rules",
  minutes: 12,
  learn: [
    { icon: "📌", title: "CLAUDE.md: memory that's always on", body: "A file called `CLAUDE.md` in your project is read **at the start of every session**. Put what every session should know there: how to run the tests, the conventions, the traps." },
    { icon: "✂️", title: "Short and true", body: "Every line is loaded into **every** session, so every line costs context. Keep only what prevents real, repeated mistakes, and delete what's out of date." },
    { icon: "🗂️", title: "Shared or personal", body: "The project's `CLAUDE.md` is **shared**: commit it, and the whole team gets it. Your personal preferences for all your projects go in `~/.claude/CLAUDE.md`, which only you see." },
    { icon: "🧭", title: "Imports and path rules", body: "Pull another file in with `@path/to/file`. Put rules that only matter for some files in `.claude/rules/`, with the paths they apply to: they load only when Claude works there." },
    { icon: "💭", title: "Memory is advice", body: "Claude follows its memory most of the time, not every time. For anything that **must** happen, use a hook instead (you'll meet hooks at the end of this track)." },
  ],
  scene: {
    title: "What loads, and when",
    nodes: [
      { id: "session", x: 320, y: 150, icon: "✳️", label: "new session" },
      { id: "project", x: 110, y: 70, icon: "📌", label: "CLAUDE.md (team)", w: 150 },
      { id: "personal", x: 110, y: 230, icon: "👤", label: "~/.claude (you)", w: 150 },
      { id: "rule", x: 540, y: 70, icon: "🧭", label: "payments rule" },
      { id: "pay", x: 540, y: 230, icon: "💳", label: "payments/ files", w: 140 },
    ],
    states: [
      { caption: "A new session starts. Before you type a word, it reads its memory.", mood: "happy", show: ["session"] },
      { caption: "The project's CLAUDE.md, shared by the whole team, loads every time.", mood: "happy", show: ["session", "project"], arrows: ["project>session"], hot: ["project"], packet: { from: "project", to: "session", text: "npm test · conventions" } },
      { caption: "So do your personal preferences, for every project you work on.", mood: "happy", show: ["session", "project", "personal"], arrows: ["project>session", "personal>session"], packet: { from: "personal", to: "session", text: "\"answer briefly\"" } },
      { caption: "The payments rule waits. It loads only when Claude touches the payments files.", mood: "think", show: "*", arrows: ["project>session", "personal>session", "session>pay", "rule>session"], hot: ["rule"], packet: { from: "rule", to: "session", text: "use the Money type" } },
      { caption: "Keep it short and true. And remember: memory is advice. Must-haves need a hook.", mood: "wow", show: "*", arrows: ["project>session", "personal>session"], note: { at: "session", text: "every line costs context" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Write a good memory",
    intro: "A simulated project. You're writing its first CLAUDE.md.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Which line is most worth putting in the project's CLAUDE.md?",
        options: [
          { text: "Run the tests with `npm run test:unit`, not `npm test` (that one needs a database).", right: true, why: "A real trap Claude would hit every session. Exactly what memory is for." },
          { text: "We are a great team and we love clean code.", why: "Nice, but it changes nothing Claude does." },
          { text: "The full API documentation, 3,000 lines, pasted in.", why: "Loaded into every session: huge context cost. Link it, or use a rule or a skill." },
        ],
      },
      {
        type: "choose",
        say: "You personally like short answers with no emojis. Where does that go?",
        options: [
          { text: "The project's CLAUDE.md.", why: "That would impose your taste on the whole team." },
          { text: "Your personal `~/.claude/CLAUDE.md`.", right: true, why: "Personal preferences, for all your projects, only for you." },
          { text: "A comment in the code.", why: "Claude might never read that file." },
        ],
      },
      {
        type: "choose",
        say: "\"Payment code must always use the Money type\" only matters in `src/payments/`. Best place?",
        options: [
          { text: "A rule in `.claude/rules/` that applies to `src/payments/**`.", right: true, why: "It loads only when Claude works on payment files: no cost the rest of the time." },
          { text: "At the very top of CLAUDE.md, in capitals.", why: "It would load every session, even when nobody touches payments." },
          { text: "Nowhere. Claude will figure it out.", why: "It can't know your conventions unless you write them down." },
        ],
        output: [{ kind: "file", text: "Saved `.claude/rules/payments.md` (paths: src/payments/**)" }],
      },
    ],
    done: "Short, true memory for the team; personal taste kept personal; specific rules loaded only where they apply. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Where does it go?",
    prompt: "Where should each piece of guidance live?",
    buckets: [{ id: "project", label: "Project CLAUDE.md" }, { id: "personal", label: "Personal ~/.claude" }, { id: "rule", label: "Path rule" }],
    items: [
      { text: "How to run this project's tests.", bucket: "project", why: "Every teammate's session needs it." },
      { text: "\"I prefer answers in British English.\"", bucket: "personal", why: "Your taste, for all your projects." },
      { text: "Database migrations must be reversible (only in `db/migrations/`).", bucket: "rule", why: "Specific to some files: load it only there." },
      { text: "\"Never edit the generated files in `gen/`.\"", bucket: "project", why: "A project-wide trap everyone should avoid." },
      { text: "\"Explain things to me like I'm new to TypeScript.\"", bucket: "personal", why: "About you, not the project." },
      { text: "React components in `web/` use hooks, not classes.", bucket: "rule", why: "Only relevant when working in `web/`." },
    ],
  },
  real: {
    command: "/academy:practice memory-and-rules",
    steps: [
      "In Claude Code, type `/academy:practice memory-and-rules`.",
      "You'll write a short CLAUDE.md for a practice project, start a new session there, and see it already knows.",
      "Then you'll open your memory files with `/memory`.",
    ],
  },
};
