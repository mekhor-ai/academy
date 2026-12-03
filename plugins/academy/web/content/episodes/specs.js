// Episode for "Specs before code": The Feature Nobody Asked For. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "specs",
  title: "The Feature Nobody Asked For",
  intro: "Grace, the CEO, mentions \"loyalty points\" in the corridor. Sam hears it and gets straight to work. Watch closely: afterwards, you'll help the team plan before they build.",
  pass: 0.8,
  badge: { icon: "📐", name: "Blueprint Writer" },
  set: [{ type: "room", kind: "kitchen" }, { type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "grace", "priya"),
  beats: [
    { time: "09:30", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Monday, 9:30. Grace said \"we should do loyalty points\" on her way to a meeting. Sam is on it." },
    { say: "sam", mood: "happy", pose: "type", text: "Claude, build loyalty points! Go!", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "● Write ● Write ● Write … 2,000 lines, 24 files", kind: "tool" }, { text: "Done: points per order, gold and silver tiers, a points shop, expiry after 30 days.", kind: "" }] }, mark: "rushed" },
    { do: [{ actor: "grace", enter: "door", walk: 600, face: "left", pose: "idle", mood: "happy" }], screen: null },
    { say: "sam", mood: "laugh", pose: "cheer", text: "Grace! Loyalty points are done: tiers, a points shop, everything!" },
    { say: "grace", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "Tiers?! A shop?! I wanted one point per euro on the receipt. And points must never expire, it's in our terms!" },
    { do: [{ actor: "priya", enter: "door", walk: 770, face: "left", pose: "idle", mood: "thinking" }], others: { grace: { face: "right" } } },
    { say: "priya", mood: "thinking", pose: "explain", text: "Fast in the wrong direction is still wrong. Plan first. Agree what to build before a single line changes.", mark: "plan" },
    { say: "priya", mood: "neutral", pose: "point", text: "Sam, start again in plan mode, and ask Claude to interview Grace, one question at a time." },
    { say: "sam", face: "right", mood: "thinking", pose: "type", text: "Claude, ask Grace questions one at a time until you understand what she wants. No code yet.", screen: { kind: "terminal", title: "plan mode", lines: [{ text: "How are points earned: per order, or per euro spent?", kind: "" }, { text: "Do points ever expire?", kind: "" }, { text: "What happens to points on a refund?", kind: "" }] }, mark: "interview" },
    { say: "grace", screen: null, mood: "happy", pose: "explain", text: "Per euro. Never expire. Refunds take the points back. Good questions, I hadn't thought about refunds!" },
    { say: "priya", mood: "neutral", pose: "explain", text: "Now write it down as a spec: the rules, how we'll know it works, and what's out of scope, like tiers and the shop.", mark: "spec" },
    { say: "sam", mood: "thinking", pose: "think", text: "Can the spec say points should feel rewarding?", mark: "testable" },
    { say: "priya", mood: "neutral", pose: "point", text: "Can't test a feeling. One point per whole euro, shown on the receipt: that we can test." },
    { say: "sam", mood: "happy", pose: "type", text: "And a second agent reviews the spec before we build...", screen: { kind: "terminal", title: "spec review", lines: [{ text: "⚠ Contradiction: rule 2 says points never expire, rule 6 says they expire yearly.", kind: "warn" }] }, mark: "review" },
    { say: "grace", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "Caught in a document, not in two thousand lines of code. Now build it!", others: { priya: { mood: "happy", pose: "cheer" }, sam: { mood: "happy" } } },
    { narrate: "The end. Plan first, let the AI interview you, write a testable spec, and review it before you build." },
  ],
  questions: [
    { mark: "rushed", covers: ["Plan before you build"], q: "Why did Sam's two thousand lines miss the mark?", options: ["The code had typos", "He built straight away, so the agent guessed every rule", "Claude is bad at features", "Grace changed her mind"], answer: 1, why: "Agree the approach first: it's the cheapest place to catch a wrong direction.", concept: "Plan first" },
    { mark: "plan", covers: ["Plan before you build"], q: "What did Priya mean by \"fast in the wrong direction is still wrong\"?", options: ["Agents should be slower", "Speed of building doesn't help if what's built isn't what's needed: plan first", "Sam types too fast", "Always use the biggest model"], answer: 1, why: "The bottleneck is knowing what to build, not typing it.", concept: "Direction before speed" },
    { mark: "interview", covers: ["Let it interview you"], q: "How did they find out what Grace really wanted?", options: ["They guessed", "They copied a competitor", "Claude interviewed Grace, one question at a time, in plan mode", "Grace wrote the code"], answer: 2, why: "Let the AI ask: it surfaces questions like \"what about refunds?\".", concept: "Interview" },
    { mark: "spec", covers: ["A spec is the blueprint"], q: "What goes into the spec, according to Priya?", options: ["Only the code", "The rules, how we'll know it works, and what's out of scope", "A list of team members", "The budget"], answer: 1, why: "A spec covers what to build, acceptance criteria, and what's out of scope.", concept: "Spec" },
    { mark: "testable", covers: ["Small and testable"], q: "Why not write \"points should feel rewarding\" in the spec?", options: ["It's too short", "It's rude", "It's in the wrong language", "A feeling can't be tested; \"one point per euro on the receipt\" can"], answer: 3, why: "If you can't test it, the agent can't know it's done.", concept: "Testable requirements" },
    { mark: "review", covers: ["Check the spec before the code"], q: "What did the second agent's review catch?", options: ["A contradiction in the spec, before any code was written", "A typo in the code", "A missing semicolon", "Nothing"], answer: 0, why: "Review the spec first: a sentence is cheaper to fix than a thousand lines.", concept: "Spec review" },
  ],
};
