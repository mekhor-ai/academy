// Episode for "Choosing a model and effort": The Expensive Typo. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "models-and-effort",
  title: "The Expensive Typo",
  intro: "Lina from finance has a question for the software team: why did their AI bill double this month? Meanwhile, a nasty payment bug won't go away. Watch closely: afterwards, you'll help them pick the right tool for each job.",
  pass: 0.8,
  badge: { icon: "⚖️", name: "Model Matcher" },
  set: [{ type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "lina", "leo"),
  beats: [
    { time: "10:00", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Wednesday, 10:00. Sam is fixing spelling mistakes in code comments, using the biggest model at maximum effort." },
    { say: "sam", mood: "happy", pose: "type", text: "The biggest model, thinking as hard as it can. Only the best for my typos!" },
    { wait: 2400, screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "Thinking… (2 min 40 s)", kind: "warn" }, { text: "Fixed 30 spelling mistakes in comments.", kind: "ok" }] } },
    { do: [{ actor: "lina", enter: "door", walk: 600, face: "left", pose: "hips", mood: "angry" }], screen: null },
    { say: "lina", mood: "angry", pose: "hips", bubble: "shout", fx: "anger", shake: true, text: "Sam! The AI bill doubled this month. What are you doing with it?", mark: "cost" },
    { say: "sam", mood: "worried", pose: "shrug", text: "Fixing typos... with the biggest model, at maximum effort. Nearly three minutes each." },
    { say: "lina", mood: "neutral", pose: "explain", text: "Bigger models are slower and cost more. For typos, a fast model is plenty. Switch with slash model." },
    { say: "sam", mood: "happy", pose: "type", text: "Fast model: same thirty fixes in four seconds.", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "> /model  →  fast model", kind: "you" }, { text: "Fixed 30 spelling mistakes in comments. (4 s)", kind: "ok" }] }, mark: "switch" },

    { time: "14:00", narrate: "14:00. The payment bug.", screen: null, do: [{ actor: "sam", pose: "type", mood: "worried" }] },
    { do: [{ actor: "leo", enter: "door", walk: 770, face: "left", pose: "idle", mood: "worried" }], others: { lina: { face: "right" } } },
    { say: "leo", mood: "worried", pose: "explain", text: "Customers are charged twice, but only when it's busy. Sam, what did the model say?" },
    { say: "sam", mood: "shocked", pose: "panic", fx: "shout", text: "The fast model was sure it's a typo in the email template. I shipped the fix. It didn't help at all!", mark: "hard-task" },
    { say: "leo", mood: "thinking", pose: "explain", text: "A subtle bug about money and timing needs the most capable model, and more effort: let it think longer before answering.", mark: "effort" },
    { say: "sam", mood: "happy", pose: "type", text: "Most capable model, more effort...", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "Found it: two workers can pick up the same pending payment before either marks it as sent.", kind: "ok" }] } },
    { say: "lina", screen: null, mood: "thinking", pose: "think", text: "So which one should the team use for writing tests? Everyone has an opinion.", mark: "measure" },
    { say: "leo", mood: "neutral", pose: "point", text: "Don't argue: measure. Same task, both models, compare the quality, the time and the cost." },
    { say: "lina", mood: "happy", pose: "cheer", fx: "sparkle", text: "Fast for simple, capable for hard, and a smaller bill. I like this team.", others: { sam: { mood: "laugh", pose: "cheer" }, leo: { mood: "happy" } } },
    { narrate: "The end. Match the model and the effort to the task, switch with /model, and measure when you're not sure." },
  ],
  questions: [
    { mark: "cost", covers: ["Bigger isn't always better"], q: "Why did the AI bill double?", options: ["Prices went up", "Sam used the biggest model at maximum effort for simple typo fixes: slower and costlier for no benefit", "Lina made a mistake", "Too many people used the office Wi-Fi"], answer: 1, why: "Bigger models cost more and are slower. For simple work, that's waste.", concept: "Cost of bigger models" },
    { mark: "switch", covers: ["Switch any time"], q: "How did Sam change to a fast model?", options: ["Reinstalled Claude Code", "Asked IT", "Typed `/model` and picked a fast one", "Restarted the laptop"], answer: 2, why: "/model switches mid-session; subagents can use smaller models too.", concept: "/model" },
    { mark: "hard-task", covers: ["Match the model to the task"], q: "Why did the fast model's fix for the double charges fail?", options: ["The bug was hard, subtle and about money: a job for the most capable model", "Fast models can't write code", "The email template was wrong too", "It was Friday"], answer: 0, why: "Simple work: fast model. Tricky, high-stakes problems: the most capable.", concept: "Match the task" },
    { mark: "effort", covers: ["Effort: how hard it thinks"], q: "Besides the model, what else did Leo turn up for the payment bug?", options: ["The screen brightness", "The number of tests", "The temperature of the office", "The effort: let it think longer before answering"], answer: 3, why: "More effort helps on hard problems; on routine work it just adds time and cost.", concept: "Effort" },
    { mark: "measure", covers: ["Measure, don't guess"], q: "How should the team decide which model to use for writing tests?", options: ["Ask the most senior person", "Always the most expensive", "Run the same task with both and compare quality, time and cost", "Flip a coin"], answer: 2, why: "Let results decide, not habits or opinions.", concept: "Measure" },
  ],
};
