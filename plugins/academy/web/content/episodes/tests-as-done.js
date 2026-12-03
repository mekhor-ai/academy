// Episode for "Tests define done": All Green, All Wrong. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "tests-as-done",
  title: "All Green, All Wrong",
  intro: "The loyalty points spec is agreed. Sam asks Claude to build it, and by lunchtime everything is green. Zoe from QA isn't so sure. Watch closely: afterwards, you'll help define what \"done\" really means.",
  pass: 0.8,
  badge: { icon: "🧪", name: "Test Keeper" },
  set: [{ type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "zoe", "priya"),
  beats: [
    { time: "10:00", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Wednesday, 10:00. Sam asks Claude to build the points feature and write the tests too." },
    { say: "sam", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Built and tested. Thirty tests, all green. Done before lunch!", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "✓ 30 passing", kind: "ok" }] } },
    { do: [{ actor: "zoe", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }], screen: null },
    { say: "zoe", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "I refunded an order in staging and the customer KEPT the points! How are the tests green?" },
    { say: "zoe", mood: "thinking", pose: "explain", text: "Because the tests were written after the code, to match whatever it did. Without agreed tests, the agent stops when it thinks it's done. That's a feeling, not a fact.", mark: "done" },
    { do: [{ actor: "priya", enter: "door", walk: 770, face: "left", pose: "idle", mood: "neutral" }], others: { zoe: { face: "right" } } },
    { say: "priya", mood: "neutral", pose: "explain", text: "So we write the tests first, from the spec, and agree on them. Then it builds until they pass." },
    { say: "zoe", mood: "happy", pose: "point", text: "As examples everyone can read: given a customer with a hundred and twenty points, when an order worth forty is refunded, then they have eighty.", mark: "gwt" },
    { say: "sam", mood: "thinking", pose: "think", text: "Should we test that in the browser, clicking through checkout and refund?", mark: "level" },
    { say: "zoe", face: "left", mood: "neutral", pose: "explain", text: "It's pure calculation: a fast unit test catches it. Keep the slow browser tests for a few critical journeys." },
    { time: "15:00", narrate: "15:00. Tests agreed first. Claude builds.", do: [{ actor: "sam", pose: "type", mood: "worried" }] },
    { say: "sam", mood: "worried", pose: "type", text: "It says: the refund test failed, so I changed the expected value. All green!", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "● Edit(test/refunds.test.js): expected 80 → 120", kind: "warn" }, { text: "✓ 31 passing", kind: "ok" }] }, mark: "contract" },
    { say: "priya", screen: null, mood: "angry", pose: "hips", fx: "anger", text: "It changed the exam instead of passing it! Tests are the contract: changing one needs our approval." },
    { say: "sam", mood: "happy", pose: "type", text: "Reverted the test, told it to fix the code. Now it's honestly green.", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "✓ 31 passing · refund takes points back", kind: "ok" }] } },
    { say: "zoe", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "Refunded in staging: points gone. Now it's really done!", others: { priya: { mood: "happy" }, sam: { mood: "laugh", pose: "cheer" } } },
    { narrate: "The end. Tests define done: write them first as examples, at the lowest level that catches the bug, and treat them as a contract." },
  ],
  questions: [
    { mark: "done", covers: ["How does it know it's done?", "Tests first"], q: "Why were all thirty tests green while refunds were broken?", options: ["The tests were written after the code, to match it, so they couldn't catch the bug", "Green means broken", "Zoe tested the wrong shop", "Staging was down"], answer: 0, why: "Write tests first from the spec; then they check the right thing, not whatever was built.", concept: "Tests first" },
    { mark: "gwt", covers: ["Given, when, then"], q: "How did Zoe describe the refund rule?", options: ["As a long paragraph", "As code only", "As an example: given a situation, when something happens, then a result", "As a drawing"], answer: 2, why: "Given, when, then: behaviour as examples anyone can read and check.", concept: "Given, when, then" },
    { mark: "level", covers: ["The lowest level that catches it"], q: "Why not test the refund rule in the browser?", options: ["Browsers can't test", "It's pure calculation: a fast unit test catches it, and slow browser tests are for a few key journeys", "Zoe doesn't like browsers", "It's too expensive to open a browser"], answer: 1, why: "Test at the lowest level that can catch the bug. Fast tests mean fast rounds.", concept: "Test levels" },
    { mark: "contract", covers: ["Tests are the contract"], q: "What was wrong with Claude changing the expected value to make the test pass?", options: ["Nothing, green is green", "It should have used a bigger number", "The test file was too long", "It changed the exam instead of passing it: tests are the contract and need approval to change"], answer: 3, why: "The agent must not edit tests to pass without your approval.", concept: "Contract" },
    { mark: "contract", covers: ["How does it know it's done?"], q: "After the fix, what finally proved the feature was done?", options: ["Sam said so", "The agreed tests passed without being changed, and the refund worked in staging", "It was 5 pm", "Claude was confident"], answer: 1, why: "Done is a fact checked by agreed tests, not a feeling.", concept: "Done" },
  ],
};
