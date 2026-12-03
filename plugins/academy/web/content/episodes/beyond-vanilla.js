// Episode for "Beyond vanilla": The Factory Floor. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "beyond-vanilla",
  title: "The Factory Floor",
  intro: "Six months later. The team knows Claude Code inside out, and Ravi wants to take the next step: a pipeline that fixes small bugs on its own. Grace is nervous. Watch closely: afterwards, you'll help them build it the right way.",
  pass: 0.8,
  badge: { icon: "🏭", name: "Factory Builder" },
  set: [{ type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "ravi", "grace"),
  beats: [
    { time: "10:00", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Monday, 10:00. Six months after Sam's first day. A lot has changed." },
    { say: "sam", mood: "happy", pose: "type", text: "I made my Claude Code mine: a status line with the branch, the model and how full the context is, and answers in a shorter style.", mark: "custom" },
    { say: "sam", mood: "laugh", pose: "cheer", fx: "sparkle", text: "And look: a pane that shows the test results live. I just described it, and Claude built the mod!", screen: { kind: "terminal", title: "mod: test pane", lines: [{ text: "✓ 412 passing · 0 failing · updated 3 s ago", kind: "ok" }] }, mark: "mod" },
    { do: [{ actor: "ravi", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }], screen: null },
    { say: "ravi", mood: "thinking", pose: "explain", text: "Nice. Now the big one: small bug tickets should get fixed without anyone opening a chat window. Can Claude run inside our pipeline?" },
    { say: "sam", face: "right", mood: "neutral", pose: "explain", text: "Headless: claude dash p, with the task. No chat window, made for scripts and CI.", mark: "headless" },
    { say: "ravi", mood: "happy", pose: "point", text: "Then here's the factory: a ticket comes in, the pipeline starts Claude, it loops until the gates pass, and a pull request appears.", mark: "factory" },
    { do: [{ actor: "grace", enter: "door", walk: 780, face: "left", pose: "hips", mood: "worried" }], others: { ravi: { face: "right" } } },
    { say: "grace", mood: "worried", pose: "hips", bubble: "shout", fx: "anger", shake: true, text: "Robots shipping code to our customers while we sleep?! Who decides what goes live?", mark: "humans" },
    { say: "ravi", mood: "neutral", pose: "explain", text: "We do. Agents do the work behind gates, and every pull request still waits for a human to review and approve it. We automate the work, not the judgement." },
    { say: "sam", mood: "neutral", pose: "explain", text: "And the more runs on its own, the more the controls matter: permissions, gates, approvals. They're the steering wheel." },
    { time: "16:00", narrate: "16:00. The first ticket through the factory.", do: [{ actor: "sam", pose: "type", mood: "happy" }] },
    { say: "sam", mood: "happy", pose: "type", text: "Ticket in, fix written, gates passed, pull request waiting for review.", screen: { kind: "terminal", title: "factory", lines: [{ text: "#812 → claude -p → tests ✓ types ✓ security ✓ → PR ready, awaiting review", kind: "ok" }] } },
    { say: "grace", screen: null, mood: "happy", pose: "cheer", text: "And it waited for us. Approved. Ship it!", others: { ravi: { mood: "laugh", pose: "cheer" }, sam: { mood: "laugh", pose: "cheer" } } },
    { narrate: "The end, and the end of the course. Make it yours, automate the work behind gates, and keep humans in charge of what ships." },
  ],
  questions: [
    { mark: "custom", covers: ["Make it yours"], q: "How did Sam make Claude Code his own?", options: ["He rewrote it", "A status line with what matters to him, and a shorter answer style", "He changed his laptop", "He used it less"], answer: 1, why: "Status lines, output styles and shortcuts shape it to how you work.", concept: "Customising" },
    { mark: "mod", covers: ["Mods"], q: "How did Sam get a pane showing live test results?", options: ["He paid for an add-on", "He waited for an update", "He described it, and asked Claude to make the mod", "He drew it on paper"], answer: 2, why: "Mods change Claude Code's own interface, and Claude can make them for you.", concept: "Mods" },
    { mark: "headless", covers: ["Headless and in CI"], q: "How can Claude Code run inside the pipeline?", options: ["Headless, with `claude -p` and the task", "Someone keeps a chat window open on the server", "It can't", "Only on weekends"], answer: 0, why: "`claude -p` runs without a chat window: scripts, scheduled jobs and CI.", concept: "Headless" },
    { mark: "factory", covers: ["The software factory"], q: "What is the factory Ravi described?", options: ["A room full of laptops", "A new office", "A big model", "Signals start agents, which loop behind gates, then a human reviews and ships"], answer: 3, why: "Signals, agents, gates, review: the same pipeline, again and again.", concept: "Software factory" },
    { mark: "humans", covers: ["Humans stay in charge"], q: "Who decides what goes live in the factory?", options: ["The agent", "Humans: every pull request waits for review and approval", "Nobody", "The gates alone"], answer: 1, why: "Automate the work, never the judgement about what ships.", concept: "Humans in charge" },
  ],
};
