// Lesson: The implementation loop (From spec to code, lesson 3)

export default {
  id: "implementation-loop",
  title: "The implementation loop",
  minutes: 13,
  learn: [
    { icon: "👣", title: "Small steps", body: "Agents write code fast; the slow part is **checking** it. So build in small steps: one change at a time, each with one command that checks it." },
    { icon: "✔️", title: "Check every step, commit every step", body: "After each step: run the tests. Accepted? **Commit** it. Every step is then a safe point you can always go back to." },
    { icon: "🕵️", title: "A second reviewer", body: "A **validator** (a subagent with its own context) checks each step against the spec. It asks a different question from the tests: not *does it work?* but *is it what we agreed?*" },
    { icon: "🛑", title: "Stop conditions", body: "Agree in advance when the agent must **stop and ask**: a test needs changing, the spec is unclear, or the same failure comes back three times. Stopping is better than guessing." },
    { icon: "🧑‍⚖️", title: "You decide", body: "At each step you accept, ask for changes, or roll back. At the end, a **final review** of the whole branch, before anything goes to the team." },
  ],
  scene: {
    title: "One step at a time",
    nodes: [
      { id: "step", x: 90, y: 150, icon: "👣", label: "one small step" },
      { id: "tests", x: 260, y: 70, icon: "🧪", label: "run tests" },
      { id: "validator", x: 260, y: 230, icon: "🕵️", label: "validator" },
      { id: "you", x: 440, y: 150, icon: "🧑‍⚖️", label: "you decide" },
      { id: "commit", x: 580, y: 150, icon: "💾", label: "commit" },
    ],
    states: [
      { caption: "Take one small step: a single change from the plan.", mood: "happy", show: ["step"], hot: ["step"] },
      { caption: "Check it: run the tests. Does it work?", mood: "think", show: ["step", "tests"], arrows: ["step>tests"], packet: { from: "step", to: "tests", text: "✓ 12 passing" } },
      { caption: "A validator asks a different question: is it what the spec says?", mood: "think", show: ["step", "tests", "validator"], arrows: ["step>tests", "step>validator"], hot: ["validator"], packet: { from: "step", to: "validator", text: "matches rule 3 ✓" } },
      { caption: "You decide: accept, ask for changes, or roll back.", mood: "happy", show: ["step", "tests", "validator", "you"], arrows: ["tests>you", "validator>you"], hot: ["you"] },
      { caption: "Accepted steps get committed. Then the next small step, until the plan is done.", mood: "wow", show: "*", arrows: ["tests>you", "validator>you", "you>commit", "commit>step"], hot: ["commit"], note: { at: "commit", text: "every step = a safe point" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Run the loop",
    intro: "A simulated project: loyalty points, tests agreed, building step by step.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "How should Claude implement the feature?",
        options: [
          { text: "All at once, then show me everything.", why: "Forty files at once can't be reviewed well, or rolled back neatly." },
          { text: "In small steps: one change, run the tests, wait for my decision, commit, next.", right: true, why: "Small steps are easy to check, review and undo." },
          { text: "However it likes, I'll check tomorrow.", why: "Then nobody knows which change broke what." },
        ],
        output: [{ kind: "claude", text: "Step 1 of 5: add pointsFor(euros). Tests: 4 passing. Validator: matches spec rule 1. Accept?" }],
      },
      {
        type: "choose",
        say: "Step 3: Claude says *\"The refund test can't pass with the current design. Should I change the test?\"* What happened here?",
        options: [
          { text: "A stop condition fired, exactly as agreed: it stopped and asked instead of guessing.", right: true, why: "Changing a test needs your approval, so stopping is the right move." },
          { text: "Claude is broken.", why: "No: this is the loop working as designed." },
          { text: "It should have just changed the test.", why: "Tests are the contract. Changing one is your call." },
        ],
      },
      {
        type: "choose",
        say: "All five steps are accepted and committed. What's left?",
        options: [
          { text: "Nothing, push it.", why: "One last look at the whole thing catches what step-by-step reviews miss." },
          { text: "A final review of the whole branch, before it goes to the team.", right: true, why: "Each step was checked; now check how they fit together." },
          { text: "Rewrite it all once more for luck.", why: "No need: the steps were checked and committed." },
        ],
        output: [{ kind: "ok", text: "✓ Final review: 5 commits, spec fully covered, no leftover TODOs" }],
      },
    ],
    done: "Small steps, tests and a validator after each, clear stop conditions, your decision, and a final review. Now try it for real below.",
  },
  play: {
    kind: "order",
    title: "One turn of the loop",
    prompt: "Put one turn of the implementation loop in order.",
    items: [
      "Claude makes one small change from the plan.",
      "The tests run.",
      "The validator checks the change against the spec.",
      "You accept, ask for changes, or roll back.",
      "The accepted step is committed.",
      "On to the next small step.",
    ],
    why: "Every step is checked twice, decided by you, and saved as a safe point.",
  },
  real: {
    command: "/academy:practice implementation-loop",
    steps: [
      "In Claude Code, type `/academy:practice implementation-loop`.",
      "You'll build a tiny feature in three small steps, with tests and a commit after each.",
      "You'll decide at every step, and see a stop condition in action.",
    ],
  },
};
