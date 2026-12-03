// Lesson: Specs before code (From spec to code, lesson 1)

export default {
  id: "specs",
  title: "Specs before code",
  minutes: 13,
  learn: [
    { icon: "🧭", title: "Plan before you build", body: "Agents write code fast. A wrong direction, built fast, is still wrong. Agreeing the approach **first** is the cheapest place to catch a mistake. Plan mode is made for this." },
    { icon: "🎤", title: "Let it interview you", body: "You know the business; the AI knows how to ask. Say: *ask me questions one at a time until you understand what we need*. It surfaces the questions you'd forget." },
    { icon: "📐", title: "A spec is the blueprint", body: "Write the result down as a **spec**: what to build and for whom, the rules, **acceptance criteria** (how we'll know it works), and what's **out of scope**." },
    { icon: "🔍", title: "Check the spec before the code", body: "Review the spec, and ask a second agent to hunt for gaps and contradictions. Fixing a sentence now is far cheaper than fixing a thousand lines later." },
    { icon: "✅", title: "Small and testable", body: "Every requirement should be **checkable**: \"fast\" isn't, \"loads in under one second\" is. If you can't test it, the agent can't know it's done." },
  ],
  scene: {
    title: "From idea to validated spec",
    nodes: [
      { id: "idea", x: 80, y: 150, icon: "💡", label: "idea" },
      { id: "interview", x: 230, y: 70, icon: "🎤", label: "interview" },
      { id: "spec", x: 390, y: 150, icon: "📐", label: "spec" },
      { id: "review", x: 390, y: 260, icon: "🔍", label: "review" },
      { id: "build", x: 560, y: 150, icon: "🏗️", label: "build" },
    ],
    states: [
      { caption: "An idea: \"loyalty points\". Going straight to code means the agent guesses everything.", mood: "oops", show: ["idea", "build"], arrows: ["idea>build"], bad: ["build"], packet: { from: "idea", to: "build", text: "just build it!", bad: true } },
      { caption: "Instead, the AI interviews you, one question at a time.", mood: "happy", show: ["idea", "interview"], arrows: ["idea>interview"], hot: ["interview"], packet: { from: "interview", to: "idea", text: "Do points expire?" } },
      { caption: "Your answers become a spec: rules, acceptance criteria, and what's out of scope.", mood: "happy", show: ["idea", "interview", "spec"], arrows: ["idea>interview", "interview>spec"], hot: ["spec"] },
      { caption: "Then a review, by you and a second agent, hunts for gaps and contradictions.", mood: "think", show: ["idea", "interview", "spec", "review"], arrows: ["spec>review", "review>spec"], hot: ["review"], note: { at: "review", text: "2 rules contradict!" } },
      { caption: "Only a validated spec goes to build. Plan first, then build fast.", mood: "wow", show: "*", arrows: ["idea>interview", "interview>spec", "spec>build"], hot: ["build"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Spec a feature",
    intro: "A simulated project. The CEO wants \"loyalty points\".",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "What's the best first message to Claude?",
        options: [
          { text: "Build loyalty points.", why: "The agent would have to guess every rule." },
          { text: "We want loyalty points. Ask me questions one at a time until you understand what we need. Don't write code yet.", right: true, why: "Plan first, and let it interview you." },
          { text: "Write all the code for every possible loyalty feature.", why: "Huge, vague and impossible to review." },
        ],
        output: [{ kind: "claude", text: "First question: how do customers earn points? Per order, or per amount spent?" }],
      },
      {
        type: "choose",
        say: "Which line belongs in the spec's acceptance criteria?",
        options: [
          { text: "Points should feel rewarding.", why: "A feeling can't be tested." },
          { text: "A customer earns 1 point per whole euro spent, shown on the receipt.", right: true, why: "Specific and checkable." },
          { text: "Make it nice.", why: "Not testable." },
        ],
      },
      {
        type: "prompt",
        say: "Ask a second agent to review the spec for gaps and contradictions.",
        suggestions: ["Review spec.md for gaps and contradictions before we build"],
        accept: ["review", "gap", "contradict", "check"],
        hint: "Ask for a review of the spec.",
        output: [
          { kind: "tool", text: "Agent(spec-reviewer)" },
          { kind: "warn", text: "Contradiction: rule 3 says points never expire; rule 7 says they expire after a year." },
          { kind: "warn", text: "Gap: what happens to points when an order is refunded?" },
        ],
        after: "Two problems found in a document, instead of in a thousand lines of code.",
      },
    ],
    done: "Plan first, get interviewed, write a testable spec, and review it before any code. Now try it for real below.",
  },
  play: {
    kind: "order",
    title: "Idea to build",
    prompt: "Put the steps from idea to build in order.",
    items: [
      "Describe the idea and ask the AI to interview you.",
      "Answer its questions, one at a time.",
      "Write the spec: rules, acceptance criteria, out of scope.",
      "Review the spec, with a second agent hunting for gaps.",
      "Fix the gaps and contradictions in the spec.",
      "Start building from the validated spec.",
    ],
    why: "Every mistake caught before the build costs a sentence, not a rewrite.",
  },
  real: {
    command: "/academy:practice specs",
    steps: [
      "In Claude Code, type `/academy:practice specs`.",
      "Claude will interview you about a tiny feature, one question at a time.",
      "Then it writes a spec, and a second agent reviews it for gaps.",
    ],
  },
};
