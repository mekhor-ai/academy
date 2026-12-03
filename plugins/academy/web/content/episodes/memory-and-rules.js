// Episode for "Memory and rules": Groundhog Session. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "memory-and-rules",
  title: "Groundhog Session",
  intro: "Every morning, every developer on Priya's team explains the same things to Claude Code, again. Today, Priya decides to fix it. Watch closely: afterwards, you'll help get the team's memory right.",
  pass: 0.8,
  badge: { icon: "📌", name: "Memory Keeper" },
  set: [{ type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "priya", "leo"),
  beats: [
    { time: "09:15", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Tuesday, 9:15. Sam starts a fresh Claude Code session, like every morning." },
    { say: "sam", mood: "angry", pose: "type", fx: "anger", text: "No, not npm test, that needs the database! Use test unit. I told you that yesterday!" },
    { do: [{ actor: "priya", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }] },
    { say: "priya", mood: "thinking", pose: "explain", text: "Yesterday was a different session. Write it in the project's CLAUDE.md. It's read at the start of every session, for everyone.", mark: "claude-md" },
    { say: "sam", mood: "happy", pose: "type", text: "Done: how to run the tests, and never edit the generated files. Fresh session... and it already knows!", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "> run the tests", kind: "you" }, { text: "● Bash(npm run test:unit)", kind: "ok" }] } },

    { time: "14:00", narrate: "Two weeks later.", screen: null, do: [{ actor: "sam", pose: "type", mood: "worried" }] },
    { do: [{ actor: "leo", enter: "door", walk: 770, face: "left", pose: "hips", mood: "angry" }], others: { priya: { face: "right" } } },
    { say: "leo", mood: "angry", pose: "hips", bubble: "shout", fx: "anger", shake: true, text: "Why does Claude answer me with emojis and pirate jokes?!", mark: "personal" },
    { say: "sam", face: "right", mood: "sad", pose: "facepalm", fx: "sweat", text: "Oops. I added my personal preferences to the team's CLAUDE.md." },
    { say: "priya", mood: "neutral", pose: "explain", text: "Your taste goes in your own file, in your home folder's dot claude. Only you see it. The project file is for things the whole team needs." },
    { say: "leo", face: "left", mood: "thinking", pose: "think", text: "And the file's grown to four hundred lines. Every session starts slower and already half full.", mark: "short" },
    { say: "priya", mood: "thinking", pose: "point", text: "Every line loads every time. Keep what prevents real mistakes; delete the rest." },
    { say: "leo", mood: "neutral", pose: "explain", text: "Like the payments section: it only matters in the payments folder. Make it a path rule, so it loads only when Claude works there.", mark: "rules" },
    { say: "sam", mood: "thinking", pose: "think", text: "And the long API guide? Can CLAUDE.md just point to it?" },
    { say: "priya", mood: "happy", pose: "explain", text: "Yes, import it with an at sign and the path. Then it's one place to update." },
    { time: "16:30", narrate: "16:30. One last surprise.", do: [{ actor: "sam", pose: "type", mood: "shocked" }] },
    { say: "sam", mood: "shocked", pose: "panic", fx: "shout", text: "It edited a generated file anyway! The rule is right there in CLAUDE.md!", mark: "advice" },
    { say: "leo", mood: "neutral", pose: "explain", text: "Memory is advice: followed most of the time, not every time. If it truly must never happen, that's a job for a hook." },
    { say: "priya", mood: "happy", pose: "cheer", fx: "sparkle", text: "Short and true for the team, personal stays personal, rules where they apply, hooks for must-haves.", others: { sam: { mood: "happy" }, leo: { mood: "happy", pose: "wave" } } },
    { narrate: "The end. CLAUDE.md is the team's always-on memory: keep it short, shared, and true." },
  ],
  questions: [
    { mark: "claude-md", covers: ["CLAUDE.md: memory that's always on"], q: "Why did Sam have to repeat himself every morning before the fix?", options: ["Claude Code was broken", "Each session started fresh, and nothing told it the team's setup: that's what CLAUDE.md is for", "Sam typed too fast", "The database was down"], answer: 1, why: "CLAUDE.md is read at the start of every session, so it's the place for what every session must know.", concept: "CLAUDE.md" },
    { mark: "personal", covers: ["Shared or personal"], q: "Why did Leo suddenly get emojis and pirate jokes?", options: ["Claude was in a funny mood", "Leo's plan changed", "Sam put personal preferences in the shared project file, which everyone gets", "It was April Fools' Day"], answer: 2, why: "Project CLAUDE.md is shared; personal taste goes in ~/.claude/CLAUDE.md.", concept: "Shared vs personal" },
    { mark: "short", covers: ["Short and true"], q: "What's the problem with a 400-line CLAUDE.md?", options: ["Every line loads into every session, costing context and attention", "Files over 300 lines are deleted", "It's fine, longer is better", "Claude can't read long files"], answer: 0, why: "Memory is always on, so it has to earn its place: short and true.", concept: "Keep it short" },
    { mark: "rules", covers: ["Imports and path rules"], q: "What did Leo suggest for the payments section?", options: ["Delete it", "Move it to the top in capitals", "Email it to the team", "Make it a path rule that loads only when Claude works on payment files"], answer: 3, why: "Rules in .claude/rules/ with paths load only where they apply; @imports keep long docs in one place.", concept: "Path rules" },
    { mark: "advice", covers: ["Memory is advice"], q: "The rule was in CLAUDE.md, but Claude still edited a generated file. Why?", options: ["Memory is advice, followed most of the time: must-haves need a hook", "CLAUDE.md is only read on Mondays", "Sam's rule had a typo", "Claude ignores all rules"], answer: 0, why: "For things that must never happen, use a hook: it runs every time.", concept: "Advice vs guarantee" },
  ],
};
