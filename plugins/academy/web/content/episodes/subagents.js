// Episode for "Subagents": The Overflowing Desk. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "subagents",
  title: "The Overflowing Desk",
  intro: "Leo is hunting a bug that only shows up in production, with a 40,000-line log and a codebase he barely knows. His Claude session is drowning. Watch closely: afterwards, you'll help him delegate.",
  pass: 0.8,
  badge: { icon: "🧑‍💼", name: "Delegator" },
  set: [{ type: "desk", id: "leo-desk", x: 340 }, { type: "door" }],
  cast: cast("leo", "priya", "sam"),
  beats: [
    { time: "14:00", do: [{ actor: "leo", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Thursday, 14:00. A bug in production. Leo pastes the whole 40,000-line log into his Claude session." },
    { say: "leo", mood: "angry", pose: "type", fx: "anger", text: "Now it's slow, it's forgotten what we found an hour ago, and it's still reading log lines!", mark: "flooded" },
    { do: [{ actor: "priya", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }] },
    { say: "priya", mood: "thinking", pose: "explain", text: "Hand the digging to a subagent. It's a separate Claude with its own context: it reads the log on its own desk, and sends back only what it found.", mark: "helper" },
    { say: "leo", mood: "neutral", pose: "type", text: "Use a subagent to find the first error in the log and where it comes from.", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "● Agent(explore: \"first error in prod.log\")", kind: "tool" }, { text: "  ↳ read 40,000 lines and 31 files in its own context", kind: "" }, { text: "First error 03:12: null customer in refunds.js:88", kind: "ok" }] } },
    { say: "leo", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "One line back! And my session is still clean.", mark: "clean" },

    { time: "15:30", narrate: "15:30. The fix is ready for review.", do: [{ actor: "leo", pose: "type", mood: "thinking" }] },
    { say: "leo", mood: "thinking", pose: "think", text: "Before I merge, I want a security check, a performance check and a check for missing tests." },
    { say: "priya", mood: "happy", pose: "explain", text: "Those don't depend on each other. Run three subagents at once, then pool what they find.", mark: "parallel" },
    { say: "leo", mood: "happy", pose: "type", text: "Three reviewers, side by side.", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "● Agent(security)  ● Agent(performance)  ● Agent(tests)", kind: "tool" }, { text: "security: ok · performance: ok · tests: refund path untested", kind: "warn" }] } },
    { say: "priya", screen: null, mood: "neutral", pose: "point", text: "Our team has its own security reviewer in the agents folder: a file with a name, a description of when to use it, its tools and its model.", mark: "own" },

    { do: [{ actor: "sam", enter: "door", walk: 770, face: "left", pose: "idle", mood: "happy" }], others: { priya: { face: "right" } } },
    { say: "sam", mood: "happy", pose: "explain", text: "Subagents are great! I just used five of them to change one word in a log message." },
    { say: "priya", mood: "shocked", pose: "facepalm", fx: "sweat", text: "Five? For one word?!", mark: "overkill" },
    { say: "leo", face: "right", mood: "neutral", pose: "explain", text: "For tiny edits, or work where you need to discuss things, stay in your main session. A subagent can't stop to ask you questions, and it starts from zero." },
    { say: "sam", mood: "laugh", pose: "shrug", text: "Right. Big digs and parallel checks: subagents. One word: just me." },
    { say: "priya", mood: "happy", pose: "cheer", fx: "sparkle", text: "Bug found, fix reviewed three ways, and Leo's context is still clean. Ship it!", others: { leo: { mood: "happy", pose: "cheer" } } },
    { narrate: "The end. Subagents keep your context clean and run checks in parallel. Use them for big digs, not for one-word changes." },
  ],
  questions: [
    { mark: "flooded", covers: ["Keep your context clean"], q: "Why did Leo's session become slow and forgetful?", options: ["The log was in the wrong format", "Pasting a huge log flooded his context, crowding out what mattered", "Claude was tired", "Leo's keyboard was broken"], answer: 1, why: "Huge reads fill the context. Delegating keeps them out of your session.", concept: "Clean context" },
    { mark: "helper", covers: ["A helper with a clean desk"], q: "What is a subagent, as Priya described it?", options: ["A cheaper version of Claude", "A human assistant", "A separate Claude with its own context, which sends back only a summary", "A type of hook"], answer: 2, why: "It works alone in its own context and returns just the conclusion.", concept: "Subagent" },
    { mark: "clean", covers: ["Keep your context clean"], q: "What landed in Leo's session after the subagent searched 40,000 lines?", options: ["All 40,000 lines", "Nothing at all", "Just the conclusion: the first error and where it came from", "A copy of every file it read"], answer: 2, why: "The noise stays on the subagent's desk; only the answer comes back.", concept: "Summary back" },
    { mark: "parallel", covers: ["Work in parallel"], q: "Why could the three reviews run at the same time?", options: ["They don't depend on each other", "Three is a lucky number", "Leo has three screens", "Reviews must always run together"], answer: 0, why: "Independent jobs can run in parallel subagents, then you pool the results.", concept: "Parallel work" },
    { mark: "own", covers: ["Built in, or your own"], q: "Where does the team's own security reviewer live?", options: ["In CLAUDE.md", "In a hook", "In the browser", "In a file in .claude/agents/, with a name, description, tools and model"], answer: 3, why: "Built-in helpers exist, and you can define your own in .claude/agents/.", concept: "Custom subagents" },
    { mark: "overkill", covers: ["When not to"], q: "What was wrong with Sam using five subagents for one word?", options: ["Nothing, more is better", "For tiny edits, delegating is pure overhead: do it in the main session", "Subagents can't edit text", "Sam needed six"], answer: 1, why: "Subagents shine for big digs and parallel checks, not tiny changes or back-and-forth.", concept: "When not to delegate" },
  ],
};
