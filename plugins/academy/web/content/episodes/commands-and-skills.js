// Episode for "Commands and skills": Copy, Paste, Repeat. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "commands-and-skills",
  title: "Copy, Paste, Repeat",
  intro: "Zoe from QA has a sticky note with a review checklist she pastes into Claude ten times a day, and every release, the team rewrites the release notes from scratch. Watch closely: afterwards, you'll help them stop repeating themselves.",
  pass: 0.8,
  badge: { icon: "🎒", name: "Skill Builder" },
  set: [{ type: "desk", id: "zoe-desk", x: 340 }, { type: "door" }],
  cast: cast("zoe", "priya", "sam"),
  beats: [
    { time: "11:00", do: [{ actor: "zoe", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Friday, 11:00. Zoe reviews pull requests with Claude Code. Every time, she pastes the same long checklist." },
    { say: "zoe", mood: "angry", pose: "type", fx: "anger", text: "Copy the checklist, paste the checklist. Tenth time today! There has to be a better way." },
    { do: [{ actor: "priya", enter: "door", walk: 600, face: "left", pose: "idle", mood: "happy" }] },
    { say: "priya", mood: "happy", pose: "explain", text: "Save it once as a command: a file in the commands folder called review. Then you just type slash review.", mark: "command" },
    { say: "zoe", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Slash review! Fifteen lines in seven keystrokes!", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "> /review", kind: "you" }, { text: "Reviewing against the team checklist: tests, naming, errors, security…", kind: "" }] } },

    { time: "15:00", narrate: "15:00. Release day.", screen: null, do: [{ actor: "zoe", pose: "type", mood: "neutral" }] },
    { do: [{ actor: "sam", enter: "door", walk: 770, face: "left", pose: "shrug", mood: "worried" }], others: { priya: { face: "right" } } },
    { say: "sam", mood: "worried", pose: "shrug", text: "Release notes again. Every time someone writes them differently. Last time, someone put the database passwords in!" },
    { say: "priya", mood: "thinking", pose: "explain", text: "That's know-how, not a one-off instruction. Make it a skill: the procedure, written once, and Claude reaches for it whenever release notes come up.", mark: "skill" },
    { say: "sam", face: "left", mood: "happy", pose: "type", text: "Skill written. Its description says: release notes stuff. Now: Claude, write the release notes!" },
    { wait: 2600, screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "> Write the release notes for 2.4", kind: "you" }, { text: "Here are some release notes: lots of changes were made…", kind: "warn" }] } },
    { say: "sam", screen: null, mood: "shocked", pose: "panic", bubble: "shout", shake: true, text: "It ignored my skill completely!", mark: "trigger" },
    { say: "priya", mood: "neutral", pose: "point", text: "Release notes stuff doesn't say when to use it. Write: use when writing release notes or after a release is tagged. The description is the trigger." },
    { say: "sam", mood: "happy", pose: "type", text: "Fixed it. Again!", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "● Skill(release-notes)", kind: "tool" }, { text: "New: gift cards · Improved: faster checkout · Fixed: rounding", kind: "ok" }] } },
    { say: "zoe", screen: null, mood: "thinking", pose: "think", text: "Should I paste our whole hundred-page style guide into that skill?", mark: "lean" },
    { say: "priya", mood: "neutral", pose: "explain", text: "Keep the skill short: the steps and the traps. Put the big guide in a separate file the skill opens only when it needs it." },
    { say: "sam", mood: "thinking", pose: "think", text: "So when do I use which?", mark: "which" },
    { say: "priya", mood: "happy", pose: "cheer", fx: "sparkle", text: "You fire a command when you decide. Claude reaches for a skill when the task calls for it.", others: { zoe: { mood: "happy", pose: "cheer" }, sam: { mood: "happy" } } },
    { narrate: "The end. Commands for what you repeat, skills for know-how, and a clear \"use when\" to make skills fire." },
  ],
  questions: [
    { mark: "command", covers: ["Commands: prompts you reuse"], q: "How did Zoe stop pasting the same checklist?", options: ["She memorised it", "She saved it as a command, so typing /review runs it", "She stopped reviewing", "She made a hook"], answer: 1, why: "A Markdown file in .claude/commands/ becomes /its-name: an instruction you reuse.", concept: "Commands" },
    { mark: "skill", covers: ["Skills: know-how on demand"], q: "Why did Priya suggest a skill, not a command, for release notes?", options: ["Skills are newer", "Commands can't be long", "It's know-how Claude should reach for by itself whenever release notes come up", "Sam asked for one"], answer: 2, why: "Skills load on demand when a task matches: procedure and knowledge, right when needed.", concept: "Skills" },
    { mark: "trigger", covers: ["The description is the trigger"], q: "Why did Claude ignore Sam's first skill?", options: ["Its description, \"release notes stuff\", didn't say when to use it", "Skills only work on Mondays", "Sam typed too fast", "The skill was too short"], answer: 0, why: "Write descriptions as \"Use when…\", naming the situations. That's what makes a skill fire.", concept: "Trigger" },
    { mark: "lean", covers: ["Keep skills lean"], q: "Where should the hundred-page style guide go?", options: ["Pasted into the skill", "Into CLAUDE.md", "Nowhere", "A separate file the skill opens only when needed"], answer: 3, why: "A lean SKILL.md keeps the context light; references load only when needed.", concept: "Lean skills" },
    { mark: "which", covers: ["Command or skill?"], q: "What's the simple rule Priya gave?", options: ["Always use skills", "You fire a command when you decide; Claude reaches for a skill when the task calls for it", "Commands for juniors, skills for seniors", "Use both for everything"], answer: 1, why: "Repeated instruction: command. Procedure or domain knowledge: skill.", concept: "Command vs skill" },
  ],
};
