// Lesson: Parallel work with worktrees (Scaling up, lesson 3)

export default {
  id: "parallel-work",
  title: "Parallel work with worktrees",
  minutes: 12,
  learn: [
    { icon: "💥", title: "Two agents, one folder", body: "Run two Claude sessions in the **same folder** on different tasks and they trip over each other: one edits a file the other is halfway through, tests run against a mix of both changes, and nobody knows whose bug it is." },
    { icon: "🌳", title: "Git worktrees", body: "A **worktree** is an extra folder with a different branch of the same repository checked out. No stashing, no switching branches: each task gets its own folder, sharing one git history." },
    { icon: "✳️", title: "Claude Code + worktrees", body: "Start a session in its own worktree with `claude --worktree <name>` (or `-w`; leave out the name and Claude picks one). Each session works in its own folder on its own branch, side by side." },
    { icon: "🛰️", title: "Background sessions", body: "Long tasks can run in the **background** while you work on something else; the **agent view** (`claude agents`) shows every background session on one screen, so you can check in on each one." },
    { icon: "🧹", title: "Keep them short-lived", body: "Use parallel work for **independent** tasks. Merge each branch when it's done, then remove its worktree. Long-lived parallel branches drift apart and end in painful merges." },
  ],
  scene: {
    title: "One repo, three folders",
    nodes: [
      { id: "repo", x: 110, y: 150, icon: "📚", label: "one repository", w: 150 },
      { id: "w1", x: 400, y: 60, icon: "🩹", label: "hotfix worktree", w: 150 },
      { id: "w2", x: 400, y: 150, icon: "✨", label: "feature worktree", w: 160 },
      { id: "w3", x: 400, y: 240, icon: "🧽", label: "refactor worktree", w: 160 },
      { id: "main", x: 575, y: 150, icon: "🌿", label: "main" },
    ],
    states: [
      { caption: "Three tasks, one folder: the sessions overwrite each other's changes.", mood: "oops", show: ["repo"], bad: ["repo"], note: { at: "repo", text: "who changed cart.js?!" } },
      { caption: "Instead, give each task its own worktree: its own folder and branch, one shared history.", mood: "happy", show: ["repo", "w1", "w2", "w3"], arrows: ["repo>w1", "repo>w2", "repo>w3"] },
      { caption: "Each Claude session works in its own folder, side by side, without collisions.", mood: "wow", show: ["repo", "w1", "w2", "w3"], hot: ["w1", "w2", "w3"], note: { at: "w2", text: "claude --worktree feature" } },
      { caption: "The hotfix is done first: merge it, and remove its worktree.", mood: "happy", show: ["repo", "w1", "w2", "w3", "main"], arrows: ["w1>main"], packet: { from: "w1", to: "main", text: "merged ✓" } },
      { caption: "Independent tasks, short-lived worktrees, merged as soon as they're done.", mood: "happy", show: ["repo", "w2", "w3", "main"], arrows: ["w2>main", "w3>main"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Three tasks at once",
    intro: "A simulated afternoon: a hotfix, a feature and a refactor, all at the same time.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "You want three Claude sessions working at the same time. How?",
        options: [
          { text: "Three terminals in the same project folder.", why: "They'll edit the same files and break each other's work." },
          { text: "One worktree per task, each with its own Claude session.", right: true, why: "Separate folders and branches, one shared history." },
          { text: "One session, three tasks in one long message.", why: "That's one task done three times worse." },
        ],
      },
      {
        type: "prompt",
        say: "Start a Claude session for the hotfix in its own worktree.",
        suggestions: ["claude --worktree hotfix"],
        accept: ["--worktree", "-w"],
        hint: "Use `claude --worktree <name>` (or `-w`).",
        output: [
          { kind: "ok", text: "✓ Created worktree ../shop-api-hotfix on branch hotfix" },
          { kind: "claude", text: "Working in the hotfix worktree. What's the bug?" },
        ],
        after: "Its own folder, its own branch. Now the other two can run side by side.",
      },
      {
        type: "choose",
        say: "The hotfix is merged. What happens to its worktree?",
        options: [
          { text: "Keep it forever, just in case.", why: "Old worktrees drift from main and clutter your disk." },
          { text: "Remove it: short-lived worktrees, merged and cleaned up.", right: true, why: "Merge and remove: no drifting branches." },
          { text: "Start a new feature in it.", why: "Start fresh from main instead, in a new worktree." },
        ],
        output: [{ kind: "ok", text: "✓ git worktree remove ../shop-api-hotfix" }],
      },
    ],
    done: "One worktree per independent task, a session in each, background work you can check on, and clean up when merged. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Parallel or not?",
    prompt: "Should these run in parallel worktrees?",
    buckets: [{ id: "yes", label: "Parallel worktrees" }, { id: "no", label: "Better one at a time" }],
    items: [
      { text: "An urgent hotfix while a feature is half done.", bucket: "yes", why: "Independent, and the hotfix can't wait." },
      { text: "Two tasks that both rewrite the same file.", bucket: "no", why: "They'd collide when merging. Do them in sequence." },
      { text: "A docs update and an unrelated bug fix.", bucket: "yes", why: "Independent work, separate folders." },
      { text: "Step 2 of a plan that depends on step 1.", bucket: "no", why: "Dependent steps go in order." },
      { text: "Three independent small features for the same release.", bucket: "yes", why: "Side by side, merged one by one." },
      { text: "A refactor that touches every file in the project.", bucket: "no", why: "It would conflict with everything else in flight." },
    ],
  },
  real: {
    command: "/academy:practice parallel-work",
    steps: [
      "In Claude Code, type `/academy:practice parallel-work`.",
      "You'll create two worktrees of a practice repository and see they're separate folders.",
      "Then you'll start a session in one with `claude --worktree`, merge it and clean up.",
    ],
  },
};
