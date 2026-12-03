// Lesson: Tests define done (From spec to code, lesson 2)

const gwt = `Scenario: a refund takes the points back
  {{given}} a customer with 120 points
  And an order that earned them 40 points
  {{when}} the order is refunded
  {{then}} the customer has 80 points`;

export default {
  id: "tests-as-done",
  title: "Tests define done",
  minutes: 12,
  learn: [
    { icon: "🏁", title: "How does it know it's done?", body: "An agent stops when it **thinks** it's finished. A **test** turns \"finished\" into something it can check: when the tests pass, the job is done; while they fail, it isn't." },
    { icon: "📖", title: "Given, when, then", body: "Describe behaviour as examples: **Given** a situation, **When** something happens, **Then** this is the result. *Given a customer with 120 points, when an order worth 40 is refunded, then they have 80.* Anyone can read it." },
    { icon: "1️⃣", title: "Tests first", body: "Write the tests from the spec **before** the code, and agree on them. Then the agent builds until they pass, instead of writing tests that simply match whatever it built." },
    { icon: "🪜", title: "The lowest level that catches it", body: "Test logic with fast **unit** tests, the wiring between parts with **integration** tests, and only a few critical journeys **end to end**. Fast tests mean fast rounds for the agent." },
    { icon: "📜", title: "Tests are the contract", body: "The tests are the agreed definition of done. The agent must **not change a test to make it pass** without your approval. Changing the exam isn't passing it." },
  ],
  scene: {
    title: "Tests turn \"done\" into a check",
    nodes: [
      { id: "spec", x: 90, y: 150, icon: "📐", label: "spec" },
      { id: "tests", x: 260, y: 150, icon: "🧪", label: "tests (agreed)", w: 140 },
      { id: "agent", x: 450, y: 70, icon: "✳️", label: "agent builds", w: 130 },
      { id: "check", x: 450, y: 230, icon: "🏁", label: "all green = done", w: 150 },
    ],
    states: [
      { caption: "Without tests, the agent stops when it thinks it's done. That's a feeling, not a fact.", mood: "think", show: ["spec", "agent"], arrows: ["spec>agent"], note: { at: "agent", text: "\"Looks finished to me!\"" } },
      { caption: "So first, turn the spec into tests: given, when, then. Agree on them.", mood: "happy", show: ["spec", "tests"], arrows: ["spec>tests"], hot: ["tests"], packet: { from: "spec", to: "tests", text: "given · when · then" } },
      { caption: "Then the agent builds, and runs the tests after each step.", mood: "happy", show: ["spec", "tests", "agent", "check"], arrows: ["tests>agent", "agent>check"], packet: { from: "agent", to: "check", text: "2 failing…" } },
      { caption: "It keeps going until everything is green. Now \"done\" is a fact.", mood: "wow", show: ["spec", "tests", "agent", "check"], arrows: ["tests>agent", "agent>check"], hot: ["check"], packet: { from: "agent", to: "check", text: "✓ all passing" } },
      { caption: "And the tests are the contract: changing a test to make it pass needs your approval.", mood: "happy", show: ["spec", "tests", "agent", "check"], bad: ["agent"], arrows: ["agent>tests"], packet: { from: "agent", to: "tests", text: "edit test? ✋", bad: true } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Write the contract",
    intro: "A simulated project: loyalty points, with a spec already agreed.",
    project: "~/shop-api",
    steps: [
      {
        type: "editor",
        say: "Turn a rule from the spec into a behaviour example. Fill in the three keywords.",
        file: "features/refunds.feature",
        template: gwt,
        blanks: [
          { id: "given", options: ["Given", "When", "Then"], answer: "Given", hint: "The starting situation comes first." },
          { id: "when", options: ["Given", "When", "Then"], answer: "When", hint: "Then the thing that happens." },
          { id: "then", options: ["Given", "When", "Then"], answer: "Then", hint: "And finally the result you expect." },
        ],
      },
      {
        type: "choose",
        say: "Where should the \"refund takes points back\" rule be tested?",
        options: [
          { text: "A unit test of the points calculation.", right: true, why: "It's pure logic: the lowest, fastest level that catches it." },
          { text: "A full browser test that clicks through checkout and refund.", why: "Slow and fragile for a calculation. Keep end-to-end tests for a few critical journeys." },
          { text: "No test: it's obvious.", why: "Then the agent can't know when it's done." },
        ],
      },
      {
        type: "choose",
        say: "Claude reports: *\"The refund test failed, so I updated the expected value to 120. All green!\"* What do you do?",
        options: [
          { text: "Great, ship it.", why: "It changed the exam instead of passing it. The bug is still there." },
          { text: "Revert the test change: tests are the contract. Ask it to fix the code instead.", right: true, why: "Changing a test needs your approval, and here the test was right." },
          { text: "Delete the test, it's causing trouble.", why: "Even worse: now nothing checks refunds at all." },
        ],
        output: [{ kind: "ok", text: "✓ Test restored · code fixed · 14 passing" }],
      },
    ],
    done: "Examples written as given, when, then; tests first; the lowest level that catches it; and the tests as a contract. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Which kind of test?",
    prompt: "What's the lowest level of test that catches each problem?",
    buckets: [{ id: "unit", label: "Unit" }, { id: "integration", label: "Integration" }, { id: "e2e", label: "End to end" }],
    items: [
      { text: "The points calculation rounds wrongly.", bucket: "unit", why: "Pure logic: a fast unit test." },
      { text: "The orders service saves points to the wrong database table.", bucket: "integration", why: "Two parts working together: the service and the database." },
      { text: "A customer can't complete checkout in the browser.", bucket: "e2e", why: "A critical journey through the whole system." },
      { text: "A date helper returns the wrong weekday.", bucket: "unit", why: "Small, pure logic." },
      { text: "The payment service and the email service disagree about message format.", bucket: "integration", why: "The wiring between two parts." },
      { text: "A new user can sign up, buy, and see points on their account page.", bucket: "e2e", why: "A full user journey, worth one end-to-end test." },
    ],
  },
  real: {
    command: "/academy:practice tests-as-done",
    steps: [
      "In Claude Code, type `/academy:practice tests-as-done`.",
      "You'll write given-when-then examples for a tiny function, and turn them into tests first.",
      "Then Claude builds until they pass, without touching the tests.",
    ],
  },
};
