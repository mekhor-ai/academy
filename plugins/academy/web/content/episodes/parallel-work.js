// Episode for "Parallel work with worktrees": Three Tasks, One Afternoon. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "parallel-work",
  title: "Three Tasks, One Afternoon",
  intro: "Leo has a feature half done when an urgent bug comes in, and Priya wants a refactor finished by tonight. Three tasks, one afternoon. Watch closely: afterwards, you'll help him run them side by side.",
  pass: 0.8,
  badge: { icon: "🌳", name: "Branch Juggler" },
  set: [{ type: "desk", id: "leo-desk", x: 340 }, { type: "door" }],
  cast: cast("leo", "priya", "zoe"),
  beats: [
    { time: "13:00", do: [{ actor: "leo", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Wednesday, 13:00. Leo is halfway through the gift card feature." },
    { do: [{ actor: "zoe", enter: "door", walk: 600, face: "left", pose: "panic", mood: "shocked" }] },
    { say: "zoe", mood: "shocked", pose: "panic", bubble: "shout", shake: true, text: "Leo! Checkout is broken in production. We need a fix now!" },
    { say: "leo", mood: "happy", pose: "type", text: "No problem: I'll open a second Claude session in the same folder for the hotfix. Two at once!" },
    { time: "13:40", narrate: "Forty minutes later.", do: [{ actor: "leo", pose: "facepalm", mood: "sad" }] },
    { say: "leo", mood: "shocked", pose: "panic", fx: "shout", text: "The hotfix session overwrote my half-finished cart file, and the tests run against a mix of both! Whose bug is this?!", mark: "collision" },
    { do: [{ actor: "priya", enter: "door", walk: 780, face: "left", pose: "idle", mood: "thinking" }], others: { zoe: { face: "right" } } },
    { say: "priya", mood: "thinking", pose: "explain", text: "Two agents in one folder always trip over each other. Use git worktrees: an extra folder with another branch of the same repository. No stashing, no switching.", mark: "worktree" },
    { say: "priya", mood: "neutral", pose: "point", text: "Then start Claude in it with claude dash dash worktree hotfix. Each session gets its own folder and branch." },
    { say: "leo", mood: "happy", pose: "type", text: "Hotfix worktree, feature worktree, and one for Priya's refactor. Three sessions, side by side.", screen: { kind: "terminal", title: "worktrees", lines: [{ text: "../shop-api-hotfix   [hotfix]", kind: "ok" }, { text: "../shop-api-giftcard [giftcard]", kind: "ok" }, { text: "../shop-api-refactor [refactor]", kind: "ok" }] }, mark: "claude-w" },
    { say: "zoe", screen: null, mood: "thinking", pose: "think", text: "The refactor will take hours. Do you have to watch it the whole time?", mark: "background" },
    { say: "leo", mood: "neutral", pose: "explain", text: "It runs in the background. The agent view shows me what's running, and I check in when it needs me." },
    { time: "15:00", narrate: "15:00. The hotfix is done.", do: [{ actor: "leo", pose: "type", mood: "happy" }] },
    { say: "zoe", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Checkout fixed in production!" },
    { say: "priya", mood: "neutral", pose: "point", text: "Now merge it and remove that worktree. Keep them short-lived, or the branches drift apart and the merges get painful.", mark: "cleanup" },
    { say: "leo", mood: "laugh", pose: "cheer", text: "Hotfix merged and cleaned up, gift cards nearly done, refactor running. Three tasks, one afternoon!", others: { priya: { mood: "happy", pose: "cheer" }, zoe: { mood: "happy" } } },
    { narrate: "The end. One worktree per independent task, a session in each, background work you check on, and clean up when merged." },
  ],
  questions: [
    { mark: "collision", covers: ["Two agents, one folder"], q: "What went wrong with two sessions in the same folder?", options: ["Claude got confused about the time", "They edited the same files and the tests ran against a mix of both changes", "The internet was slow", "Nothing, it worked fine"], answer: 1, why: "Two agents in one folder trip over each other.", concept: "Collisions" },
    { mark: "worktree", covers: ["Git worktrees"], q: "What is a git worktree, as Priya explained it?", options: ["A backup of the repository", "A new repository", "An extra folder with another branch of the same repository checked out", "A type of commit"], answer: 2, why: "Separate folders and branches, one shared history: no stashing or switching.", concept: "Worktree" },
    { mark: "claude-w", covers: ["Claude Code + worktrees"], q: "How did Leo start a Claude session in its own worktree?", options: ["`claude --worktree <name>`", "`git stash`", "By copying the folder by hand", "`claude --continue`"], answer: 0, why: "`--worktree` (or `-w`) starts a session in its own worktree.", concept: "claude --worktree" },
    { mark: "background", covers: ["Background sessions"], q: "How could Leo avoid watching the long refactor all afternoon?", options: ["He couldn't", "Run it overnight on main", "Turn off the laptop", "Run it in the background, and check in through the agent view"], answer: 3, why: "Long tasks can run in the background while you do other work.", concept: "Background sessions" },
    { mark: "cleanup", covers: ["Keep them short-lived"], q: "Why did Priya want the hotfix worktree removed after merging?", options: ["Worktrees are expensive", "Keep them short-lived: old branches drift apart and make merges painful", "Zoe asked for it", "Git deletes them anyway"], answer: 1, why: "Independent tasks, merged and cleaned up as soon as they're done.", concept: "Short-lived" },
  ],
};
