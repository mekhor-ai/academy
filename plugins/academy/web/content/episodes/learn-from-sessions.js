// Episode for "Learn from your own sessions": The Report Card. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "learn-from-sessions",
  title: "The Report Card",
  intro: "It's the team's monthly retrospective. Priya wants to know where Claude Code helps and where it gets in the way, without relying on gut feelings. Watch closely: afterwards, you'll help turn the findings into fixes.",
  pass: 0.8,
  badge: { icon: "📋", name: "Pattern Spotter" },
  set: [{ type: "room", kind: "meeting" }, { type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "priya", "ravi"),
  beats: [
    { time: "15:00", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "thinking" }, { actor: "priya", at: 600, face: "left", pose: "idle", mood: "thinking" }], narrate: "Friday, 15:00. The monthly retrospective. Priya asked everyone to bring something better than gut feelings." },
    { say: "priya", mood: "thinking", pose: "explain", text: "Every session is a record of how we work: what we asked, where it went wrong, what we kept repeating. Let's actually look.", mark: "data" },
    { say: "sam", mood: "neutral", pose: "type", text: "I ran the insights report on my last month.", screen: { kind: "terminal", title: "/insights", lines: [{ text: "64 sessions · 3 projects", kind: "" }, { text: "Friction: corrected the test command 14 times", kind: "warn" }, { text: "Friction: approved npm test 312 times", kind: "warn" }] }, mark: "report" },
    { say: "sam", screen: null, mood: "shocked", pose: "panic", fx: "shout", text: "Three hundred and twelve times! I clicked yes on the same command three hundred and twelve times!" },
    { say: "priya", mood: "happy", pose: "point", text: "Every repeated friction is a setup change waiting to happen. That one's an allow rule. The test command correction: one line in CLAUDE.md.", mark: "fixes" },
    { do: [{ actor: "ravi", enter: "door", walk: 780, face: "left", pose: "idle", mood: "thinking" }], others: { priya: { face: "right" } } },
    { say: "ravi", mood: "thinking", pose: "explain", text: "I'd like to see this for all forty developers. Which teams struggle, and what does it cost?", mark: "monitoring" },
    { say: "priya", mood: "neutral", pose: "explain", text: "Claude Code can export usage metrics through OpenTelemetry into our own monitoring: sessions, cost, tool use. Trends, not guesses." },
    { say: "sam", mood: "happy", pose: "explain", text: "Great, I'll post my whole report in the company channel then!" },
    { say: "priya", face: "left", mood: "worried", pose: "panic", bubble: "shout", shake: true, text: "Wait! Your report is built from your transcripts. Last week you pasted a client's database password into a session!", mark: "privacy" },
    { say: "sam", mood: "sad", pose: "facepalm", fx: "sweat", text: "Oh no. Right: read it first, share only what's needed." },
    { say: "ravi", mood: "neutral", pose: "explain", text: "And for team monitoring, we agree openly what's measured and why. Trust first." },
    { say: "priya", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Three fixes from one report, team trends on the way, and privacy kept. Best retro yet!", others: { sam: { mood: "happy", pose: "cheer" }, ravi: { mood: "happy" } } },
    { narrate: "The end. Your sessions are data: report on them, turn friction into fixes, monitor trends, and keep privacy first." },
  ],
  questions: [
    { mark: "data", covers: ["Your sessions are data"], q: "Why did Priya want to look at past sessions?", options: ["To check who works hardest", "They're a record of how the team works, showing patterns you don't notice day to day", "To delete them", "Because Ravi asked"], answer: 1, why: "Sessions show what was asked, what went wrong, and what keeps repeating.", concept: "Sessions as data" },
    { mark: "report", covers: ["Usage reports"], q: "How did Sam get his findings?", options: ["He remembered them", "He counted by hand", "A usage report on his past sessions, with `/insights`", "Priya told him"], answer: 2, why: "Claude Code can analyse past sessions and report projects, wins and friction.", concept: "Usage report" },
    { mark: "fixes", covers: ["Turn friction into fixes"], q: "What's the fix for \"approved npm test 312 times\"?", options: ["An allow rule for npm test", "Clicking faster", "A longer CLAUDE.md", "A new laptop"], answer: 0, why: "Every repeated friction is a setup change: here, an allow rule.", concept: "Friction to fixes" },
    { mark: "monitoring", covers: ["Team monitoring"], q: "How could Ravi see trends across all forty developers?", options: ["Ask each one in a meeting", "Read everyone's laptop", "Guess from the bill", "Export usage metrics through OpenTelemetry into their own monitoring"], answer: 3, why: "Team-wide metrics on sessions, cost and tool use, in your own tools.", concept: "OpenTelemetry" },
    { mark: "privacy", covers: ["Privacy first"], q: "Why did Priya stop Sam from posting his report?", options: ["It was too long", "The report reads his transcripts, which contained a pasted client password", "Reports are secret by law", "It had spelling mistakes"], answer: 1, why: "Know what's in a report before sharing, and agree openly what's monitored.", concept: "Privacy" },
  ],
};
