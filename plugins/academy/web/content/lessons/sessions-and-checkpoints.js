// Lesson: Sessions and checkpoints (Claude Code fundamentals, lesson 2)

export default {
  id: "sessions-and-checkpoints",
  title: "Sessions and checkpoints",
  minutes: 11,
  learn: [
    { icon: "🧵", title: "A session is one conversation", body: "Everything since you typed `claude` is one **session**: your messages, its answers, the files it read. That's its context, and it's saved as you go." },
    { icon: "▶️", title: "Pick up where you left off", body: "Closed the terminal? `claude --continue` reopens your most recent session. `claude --resume` shows a list, so you can pick an older one." },
    { icon: "⏪", title: "Rewind a wrong turn", body: "Claude Code keeps **checkpoints** of its own file edits. Press **Esc twice** on an empty prompt (or type `/rewind`) to go back to an earlier point, in the code, the conversation, or both. Changes made by shell commands (deleting a file, a migration) aren't in checkpoints: git is still your safety net." },
    { icon: "🧹", title: "Clear or compact", body: "Starting a different task? `/clear` gives a fresh, empty context. Long session getting slow? `/compact` replaces the history with a summary, to free up room." },
    { icon: "💾", title: "Checkpoints aren't backups", body: "Checkpoints track **Claude's own edits**, not everything: changes made by shell commands, or by you outside the session, may not rewind. For real safety, commit to git often." },
  ],
  scene: {
    title: "Rewinding a wrong turn",
    nodes: [
      { id: "c1", x: 90, y: 110, icon: "✅", label: "checkpoint 1" },
      { id: "c2", x: 250, y: 110, icon: "✅", label: "checkpoint 2" },
      { id: "c3", x: 410, y: 110, icon: "❌", label: "wrong turn" },
      { id: "c4", x: 570, y: 110, icon: "❌", label: "worse" },
      { id: "fix", x: 410, y: 235, icon: "✨", label: "new direction" },
    ],
    states: [
      { caption: "Each change Claude makes leaves a checkpoint behind.", mood: "happy", show: ["c1", "c2"], arrows: ["c1>c2"], hot: ["c2"] },
      { caption: "Then it takes a wrong turn, and patching it only makes it worse.", mood: "oops", show: ["c1", "c2", "c3", "c4"], arrows: ["c1>c2", "c2>c3", "c3>c4"], bad: ["c3", "c4"] },
      { caption: "Instead of piling on fixes, press Esc twice and rewind to the last good checkpoint.", mood: "think", show: ["c1", "c2", "c3", "c4"], arrows: ["c1>c2"], hot: ["c2"], packet: { from: "c4", to: "c2", text: "⏪ rewind" } },
      { caption: "From there, try a better direction. The bad reasoning is gone from the context too.", mood: "wow", show: ["c1", "c2", "fix"], arrows: ["c1>c2", "c2>fix"], hot: ["fix"] },
      { caption: "Remember: checkpoints cover Claude's edits. Commit to git for anything you can't afford to lose.", mood: "happy", show: ["c1", "c2", "fix"], arrows: ["c1>c2", "c2>fix"], note: { at: "fix", text: "git commit = real backup" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Manage a session",
    intro: "A simulated Claude Code session that's had a long day.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "You closed your laptop yesterday mid-task. This morning, how do you get back to that exact session?",
        options: [
          { text: "Run `claude --continue`.", right: true, why: "It reopens your most recent session, history and all." },
          { text: "Run `claude` and explain everything again.", why: "That starts a fresh session. No need: your session was saved." },
          { text: "It's gone forever.", why: "Sessions are saved. `--continue` or `--resume` bring them back." },
        ],
        output: [{ kind: "claude", text: "Welcome back. We were adding the discount rule; two tests still fail." }],
      },
      {
        type: "choose",
        say: "Claude's last three edits went in the wrong direction, and each fix made it messier. What now?",
        options: [
          { text: "Keep asking it to fix its fixes.", why: "The wrong reasoning stays in the context and keeps steering it." },
          { text: "Press Esc twice and rewind to the checkpoint before the wrong turn.", right: true, why: "Rewinding removes both the bad edits and the bad reasoning." },
          { text: "Delete the project and start over.", why: "Far too drastic. That's what checkpoints are for." },
        ],
        output: [{ kind: "ok", text: "⏪ Rewound code and conversation to: \"add discount test\"" }],
      },
      {
        type: "choose",
        say: "Discount done. Now you want Claude to write release notes, a totally different task. Best move?",
        options: [
          { text: "`/clear`, then start the new task in a fresh context.", right: true, why: "A new task deserves a clean context: faster, cheaper and no leftover confusion." },
          { text: "Just keep going in the same session.", why: "All the discount details would crowd the context for no benefit." },
          { text: "`/compact`.", why: "Compact keeps a summary of the old task. For a brand-new task, clear is better." },
        ],
      },
    ],
    done: "Continue to pick up, rewind a wrong turn, clear for a new task, compact when it gets long, and commit for real safety. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Which tool?",
    prompt: "Which command fits each situation?",
    buckets: [{ id: "continue", label: "--continue / --resume" }, { id: "rewind", label: "Rewind (Esc Esc)" }, { id: "clear", label: "/clear" }, { id: "compact", label: "/compact" }],
    items: [
      { text: "Your terminal crashed in the middle of a task.", bucket: "continue", why: "Pick the session back up where it was." },
      { text: "Claude went down a wrong path for the last few edits.", bucket: "rewind", why: "Go back to the last good checkpoint." },
      { text: "You're switching from fixing a bug to writing docs.", bucket: "clear", why: "A new task: start with a clean context." },
      { text: "A long, useful session is getting slow and close to full.", bucket: "compact", why: "Keep a summary, free up room, carry on." },
      { text: "You want last Tuesday's session, not today's.", bucket: "continue", why: "`--resume` lets you pick an older session." },
      { text: "You'd like to undo Claude's edit from two minutes ago.", bucket: "rewind", why: "Checkpoints track Claude's own edits." },
    ],
  },
  real: {
    command: "/academy:practice sessions-and-checkpoints",
    steps: [
      "In Claude Code, type `/academy:practice sessions-and-checkpoints`.",
      "In a second session you'll let Claude make a few edits, then rewind one with Esc Esc.",
      "Then you'll quit and bring the session back with `claude --continue`.",
    ],
  },
};
