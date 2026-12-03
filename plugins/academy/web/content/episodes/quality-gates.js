// Episode for "Quality gates": The Gate That Cried Wolf. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "quality-gates",
  title: "The Gate That Cried Wolf",
  intro: "Zoe's team has a check that runs before every merge. It fails so often that everybody just clicks \"merge anyway\". Watch closely: afterwards, you'll help build a gate people trust.",
  pass: 0.8,
  badge: { icon: "🚧", name: "Gate Builder" },
  set: [{ type: "desk", id: "zoe-desk", x: 340 }, { type: "door" }],
  cast: cast("zoe", "sam", "ravi"),
  beats: [
    { time: "10:00", do: [{ actor: "zoe", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Tuesday, 10:00. The team's merge check failed again. It fails about one time in five." },
    { do: [{ actor: "sam", enter: "door", walk: 600, face: "left", pose: "shrug", mood: "neutral" }] },
    { say: "sam", mood: "neutral", pose: "shrug", text: "Just merge anyway. That check fails for no reason half the time. Everyone ignores it." },
    { time: "16:00", narrate: "16:00. Customers report checkout is crawling.", do: [{ actor: "zoe", pose: "type", mood: "shocked" }] },
    { say: "zoe", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "The check was RIGHT this time! A real slowdown, and we merged it because nobody believes that gate any more!", mark: "flaky" },
    { do: [{ actor: "ravi", enter: "door", walk: 770, face: "left", pose: "idle", mood: "thinking" }], others: { sam: { face: "right" } } },
    { say: "ravi", mood: "thinking", pose: "explain", text: "A gate is an automatic check that decides: it says yes or no before work moves on. But it only works if it gives the same answer for the same code.", mark: "gate" },
    { say: "ravi", mood: "neutral", pose: "point", text: "Ours measures speed on a shared server that's sometimes busy. That's noise. Make it deterministic, or people and agents learn to ignore it." },
    { say: "sam", face: "right", mood: "thinking", pose: "think", text: "And the code complexity check? It demands under ten everywhere. We're at forty. It's red forever.", mark: "threshold" },
    { say: "ravi", mood: "neutral", pose: "explain", text: "Make it a ratchet: compare with today's baseline, and fail any change that makes it worse. Quality can only go up from here." },
    { say: "zoe", mood: "thinking", pose: "think", text: "Yesterday it went green when the analysis tool wasn't even installed. How?", mark: "exit-codes" },
    { say: "ravi", mood: "angry", pose: "hips", fx: "anger", text: "A broken gate that says yes is the worst kind. Exit zero for pass, one for a real regression, two when the check itself broke." },
    { say: "zoe", mood: "happy", pose: "type", text: "Then let's write down what the gate must check, like a spec, before we build it.", mark: "spec" },
    { say: "sam", mood: "happy", pose: "type", text: "New gate is in. Let's try a change that makes things worse...", screen: { kind: "terminal", title: "gate", lines: [{ text: "complexity: 43 (baseline 40) → regression", kind: "block" }, { text: "exit 1", kind: "warn" }] } },
    { say: "zoe", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "Blocked, for a real reason, every single time. Finally a gate I believe!", others: { ravi: { mood: "happy", pose: "cheer" }, sam: { mood: "happy" } } },
    { narrate: "The end. A trustworthy gate is deterministic, ratchets against a baseline, and says exactly what happened." },
  ],
  questions: [
    { mark: "gate", covers: ["A gate is a check that decides"], q: "What is a quality gate, as Ravi described it?", options: ["A door to the server room", "An automatic check that says yes or no before work moves on", "A code review meeting", "A type of firewall"], answer: 1, why: "Tests, type checks, linters, complexity limits: checks that decide.", concept: "Quality gate" },
    { mark: "flaky", covers: ["Deterministic beats noisy"], q: "Why did a real slowdown get merged?", options: ["Nobody ran the check", "The check was too slow", "The gate was flaky, so everyone had learned to ignore it", "Sam was on holiday"], answer: 2, why: "Same code, same answer. Noisy gates teach people and agents to ignore them.", concept: "Deterministic" },
    { mark: "threshold", covers: ["Ratchet, not threshold"], q: "How did Ravi fix the complexity check that was red forever?", options: ["Turn it off", "A ratchet: compare with today's baseline and fail anything that makes it worse", "Set the limit to 100", "Run it once a year"], answer: 1, why: "Never worse than before: quality can only go up.", concept: "Ratchet" },
    { mark: "exit-codes", covers: ["Clear exit codes"], q: "What should a gate return when its own tool is missing?", options: ["Exit 0, so nobody is blocked", "Nothing", "Exit 1, like a regression", "Exit 2: the check itself broke, which is different from a regression"], answer: 3, why: "0 pass, 1 regression, 2 the check failed: clear for people, agents and hooks.", concept: "Exit codes" },
    { mark: "spec", covers: ["Spec the gate"], q: "What did Zoe suggest before building the new gate?", options: ["Write down what the gate must check, like a spec, then build it", "Buy a tool", "Ask Claude to decide", "Skip the gate"], answer: 0, why: "The gate is software too: specify it before you build it.", concept: "Spec the gate" },
  ],
};
