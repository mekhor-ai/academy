// Episode for "Sessions and checkpoints": The Lost Afternoon. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "sessions-and-checkpoints",
  title: "The Lost Afternoon",
  intro: "Zoe from QA is building a test suite with Claude Code. It's been a long day of crashes, wrong turns and slow answers. Watch closely: afterwards, you'll help her save the afternoon.",
  pass: 0.8,
  badge: { icon: "⏪", name: "Time Rewinder" },
  set: [{ type: "desk", id: "zoe-desk", x: 340 }, { type: "door" }],
  cast: cast("zoe", "leo", "sam"),
  beats: [
    { time: "13:10", do: [{ actor: "zoe", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Thursday, 13:10. Zoe has spent the morning with Claude Code, building tests for the checkout." },
    { say: "zoe", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "NO! My laptop just restarted for an update! A whole morning of work with Claude, gone!" },
    { do: [{ actor: "leo", enter: "door", walk: 600, face: "left", pose: "idle", mood: "neutral" }] },
    { say: "leo", mood: "happy", pose: "explain", text: "Relax. Your session was saved as you went. Open the project and run claude dash dash continue.", mark: "continue" },
    { say: "zoe", mood: "happy", pose: "type", text: "It's all here! The whole conversation, right where we stopped.", screen: { kind: "terminal", title: "claude --continue", lines: [{ text: "Welcome back. We'd written 14 tests; 2 still fail on refunds.", kind: "" }] } },
    { say: "leo", screen: null, mood: "neutral", pose: "point", text: "And if you ever want an older session, claude dash dash resume shows you the list." },

    { time: "15:30", narrate: "15:30. Things are going less well.", do: [{ actor: "zoe", pose: "type", mood: "worried" }] },
    {
      say: "zoe", mood: "angry", pose: "hips", fx: "anger", text: "Claude rewrote the refund helper, then fixed its fix, then fixed that. It's spaghetti now!",
      screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "● Edit(refunds.js)  ● Edit(refunds.js)  ● Edit(refunds.js)", kind: "tool" }, { text: "⚠ 9 tests failing (was 2)", kind: "warn" }] },
      mark: "wrong-turn",
    },
    { say: "leo", screen: null, mood: "thinking", pose: "explain", text: "Don't patch the patches. Press Escape twice and rewind to the checkpoint before it went wrong. The bad edits and the bad reasoning both go." },
    { say: "zoe", mood: "happy", pose: "type", text: "Rewound! Back to two failing tests, and a clean slate.", screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "⏪ Rewound code and conversation to: \"before refund helper rewrite\"", kind: "ok" }] } },

    { time: "17:20", narrate: "17:20. Hours later, the same session.", screen: null, do: [{ actor: "zoe", pose: "type", mood: "thinking" }] },
    { say: "zoe", mood: "worried", pose: "think", text: "Now it's so slow, and it keeps forgetting things from this morning.", mark: "long" },
    { say: "leo", mood: "neutral", pose: "explain", text: "The session's nearly full. Slash compact swaps the long history for a summary, and frees up room." },
    { say: "zoe", mood: "thinking", pose: "think", text: "Okay. And after that I'm writing the release notes. Same session?", mark: "new-task" },
    { say: "leo", mood: "happy", pose: "point", text: "Different task, fresh start: slash clear. No need to drag refunds into the release notes." },

    { do: [{ actor: "sam", enter: "door", walk: 770, face: "left", pose: "panic", mood: "shocked" }], others: { leo: { face: "right" } } },
    { say: "sam", mood: "shocked", pose: "panic", bubble: "shout", shake: true, text: "Help! I ran a script that rewrote every config file, and rewind won't undo it!", mark: "not-backup" },
    { say: "leo", mood: "neutral", pose: "explain", text: "Checkpoints cover Claude's own edits, not what a shell script does. That's what git is for. Commit often, and you can always go back." },
    { say: "zoe", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Continue, rewind, compact, clear. And commit. Afternoon saved!", others: { leo: { mood: "happy" }, sam: { mood: "worried", pose: "facepalm" } } },
    { narrate: "The end. Sessions are saved, checkpoints rewind Claude's edits, clear and compact manage the context, and git is the real backup." },
  ],
  questions: [
    { mark: "continue", covers: ["A session is one conversation", "Pick up where you left off"], q: "Zoe's laptop restarted mid-task. How did she get her work with Claude back?", options: ["She couldn't: it was lost", "`claude --continue` reopened her most recent session", "She typed everything again", "IT restored it from a backup tape"], answer: 1, why: "Sessions are saved as you go. `--continue` picks up the latest; `--resume` lets you choose.", concept: "Resume a session" },
    { mark: "wrong-turn", covers: ["Rewind a wrong turn"], q: "Claude's fixes kept making the refund code worse. What did Leo suggest?", options: ["Ask Claude to fix it once more", "Delete the file", "Rewind (Esc twice) to the checkpoint before the wrong turn", "Restart the laptop"], answer: 2, why: "Rewinding removes the bad edits and the bad reasoning from the context.", concept: "Checkpoints" },
    { mark: "long", covers: ["Clear or compact"], q: "The same long session became slow and forgetful. What fits?", options: ["`/compact`: replace the history with a summary to free room", "`/clear`: wipe everything", "Type faster", "Buy a new laptop"], answer: 0, why: "Compact keeps the gist of a long, useful session and frees up space.", concept: "Compact" },
    { mark: "new-task", covers: ["Clear or compact"], q: "Zoe is about to switch to writing release notes. Why did Leo say `/clear`?", options: ["Clear makes Claude smarter", "It's a different task, so a clean, empty context works better", "Compact is broken", "Release notes need a new laptop"], answer: 1, why: "A new task deserves a fresh context: no leftover details steering the answers.", concept: "Clear" },
    { mark: "not-backup", covers: ["Checkpoints aren't backups"], q: "Why couldn't Sam rewind the changes from his script?", options: ["He pressed Escape only once", "Rewind is only for paid plans", "The files were too big", "Checkpoints track Claude's own edits, not changes made by a shell script: git is the real backup"], answer: 3, why: "Commit often. Checkpoints are a convenience, not a backup.", concept: "Git is the backup" },
  ],
};
