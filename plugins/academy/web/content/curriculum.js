// The whole course, in order from easiest to hardest: tracks build on each other, and within a
// track each lesson needs only what came before it. A lesson with `ready: true` has a file in
// content/lessons/<id>.js; the others show on the map as "coming soon" and never block anything.
// Each written lesson also has an episode in content/episodes/<id>.js.

export const TRACKS = [
  {
    id: "basics",
    title: "AI basics",
    audience: "For everyone. Start here if AI is new to you.",
    lessons: [
      { id: "language-models", title: "What is a language model?", summary: "How AI writes, one word at a time, and why it can sound sure and still be wrong.", ready: true },
      { id: "tokens-and-context", title: "Tokens and context", summary: "The AI's working memory: what it can see, and why it forgets.", ready: true },
      { id: "prompting", title: "Prompting: say what you mean", summary: "Goals, constraints and examples: what makes a request easy to get right.", ready: true },
      { id: "agent-loop", title: "From chatbot to agent", summary: "You, the app, the agent loop and the model: who does what when an AI uses tools.", ready: true },
    ],
  },
  {
    id: "claude-code",
    title: "Claude Code fundamentals",
    audience: "For developers new to Claude Code.",
    lessons: [
      { id: "first-session", title: "Your first session", summary: "Install, pick a plan and a model, and give Claude its first task.", ready: true },
      { id: "sessions-and-checkpoints", title: "Sessions and checkpoints", summary: "Continue, resume, rewind: picking up work and undoing a wrong turn.", ready: true },
      { id: "permissions-and-sandbox", title: "Permission modes and the sandbox", summary: "Decide what runs without asking, and keep Claude inside safe walls.", ready: true },
      { id: "memory-and-rules", title: "Memory and rules", summary: "CLAUDE.md, imports and scopes: what every session should know about your project.", ready: true },
      { id: "commands-and-skills", title: "Commands and skills", summary: "Turn what you repeat into a command, and know-how into a skill.", ready: true },
      { id: "mcp", title: "MCP: connect your tools", summary: "One open standard to plug in your tracker, database or browser, signed in safely.", ready: true },
      { id: "subagents", title: "Subagents", summary: "Helpers with their own clean context: when to use them and how to make your own.", ready: true },
      { id: "hooks", title: "Hooks: rules that can't be forgotten", summary: "Scripts that run at fixed moments, so a guardrail holds every single time.", ready: true },
    ],
  },
  {
    id: "context",
    title: "Context engineering",
    audience: "Get better answers by managing what the model sees.",
    lessons: [
      { id: "whats-in-context", title: "What's in your context", summary: "Everything the model sees in one call, and the layers that are always, sometimes or never loaded.", ready: true },
      { id: "untrusted-content", title: "Untrusted content", summary: "When text tries to give orders: prompt injection, the dangerous mix, and the approvals that stop it.", ready: true },
      { id: "models-and-effort", title: "Choosing a model and effort", summary: "Big model or small, more thinking or less: matching the tool to the task.", ready: true },
      { id: "caching-and-cost", title: "Tokens, caching and cost", summary: "Why a stable setup is cheaper and faster, and how to keep it that way.", ready: true },
      { id: "maps", title: "Maps of your code", summary: "Write down what's expensive to look up: architecture levels, schemas and diagrams as code.", ready: true },
    ],
  },
  {
    id: "spec-to-code",
    title: "From spec to code",
    audience: "A dependable way to build with an agent.",
    lessons: [
      { id: "specs", title: "Specs before code", summary: "Let the AI interview you, then check the plan before anything is built.", ready: true },
      { id: "tests-as-done", title: "Tests define done", summary: "Given, when, then: examples the agent can check its own work against.", ready: true },
      { id: "implementation-loop", title: "The implementation loop", summary: "Small steps, a validator, clear stop conditions, and you deciding.", ready: true },
      { id: "quality-gates", title: "Quality gates", summary: "Checks that give the same answer every time, and only ever let quality go up.", ready: true },
      { id: "code-review", title: "Code review with Claude", summary: "A reviewer with fresh eyes, and findings you check before you act on them.", ready: true },
      { id: "loops", title: "Loops", summary: "Let the agent repeat until a condition holds, safely and without gaming the measure.", ready: true },
    ],
  },
  {
    id: "teams",
    title: "AI for your whole team",
    audience: "For leads and teams sharing one setup.",
    lessons: [
      { id: "shared-setup", title: "One setup for everyone", summary: "Share rules, skills and guardrails instead of personal prompts.", ready: true },
      { id: "plugins", title: "Plugins and marketplaces", summary: "Package your team's workflow so everyone installs it in one command.", ready: true },
    ],
  },
  {
    id: "scaling-up",
    title: "Scaling up",
    audience: "The advanced track: under the hood, in parallel, and beyond the defaults.",
    lessons: [
      { id: "under-the-hood", title: "Under the hood", summary: "What Claude Code keeps on your machine, what leaves it, and the settings that control both.", ready: true },
      { id: "learn-from-sessions", title: "Learn from your own sessions", summary: "Usage reports and monitoring: see where you get stuck and what to automate.", ready: true },
      { id: "parallel-work", title: "Parallel work with worktrees", summary: "Several agents, several tasks, no tripping over each other.", ready: true },
      { id: "beyond-vanilla", title: "Beyond vanilla", summary: "Mods that reshape Claude Code itself, and the software-factory idea.", ready: true },
    ],
  },
];

// Every lesson has five steps, in this order. The last is the test: a cartoon episode set in an
// office, then questions about what happened; reaching the pass mark completes the lesson.
export const STEPS = [
  { id: "learn", label: "Learn" },
  { id: "see", label: "See it" },
  { id: "try", label: "Try it" },
  { id: "play", label: "Play" },
  { id: "episode", label: "Episode" },
];

export function allLessons() {
  return TRACKS.flatMap((t) => t.lessons.map((l) => ({ ...l, track: t.id })));
}

export function findLesson(id) {
  return allLessons().find((l) => l.id === id) || null;
}
