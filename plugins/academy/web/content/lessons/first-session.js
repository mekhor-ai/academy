// Lesson: Your first session (Claude Code fundamentals, lesson 1)

export default {
  id: "first-session",
  title: "Your first session",
  minutes: 12,
  learn: [
    { icon: "📦", title: "Install and sign in", body: "Install Claude Code, open a terminal, and type `claude`. The first time, you sign in with a Claude plan or an API key. That's the whole setup." },
    { icon: "📁", title: "Start in the right folder", body: "Claude Code works on the folder you start it in. Open a terminal **in your project**, then run `claude`, and it can read that project. Start it somewhere else and it's looking at the wrong files." },
    { icon: "🔍", title: "Ask about the code first", body: "Before changing anything, ask: *explain how this project is organised*. Claude reads the files to answer, and you both start from the same picture." },
    { icon: "🎯", title: "Then one small, clear task", body: "Give one change at a time, and say how to check it: *add a test for the discount rule, then make it pass*. Small tasks are easy to review and easy to undo." },
    { icon: "✋", title: "Review before you accept", body: "Claude asks before it edits files or runs commands. **Read what it proposes.** You can say no and tell it what you want instead. You're the reviewer, not a button-clicker." },
  ],
  scene: {
    title: "A good first session",
    nodes: [
      { id: "term", x: 100, y: 150, icon: "⌨️", label: "terminal in project", w: 150 },
      { id: "claude", x: 320, y: 150, icon: "✳️", label: "Claude Code" },
      { id: "code", x: 540, y: 80, icon: "📁", label: "your project" },
      { id: "you", x: 540, y: 230, icon: "🙂", label: "you review" },
    ],
    states: [
      { caption: "Open a terminal in your project folder and type claude.", mood: "happy", show: ["term", "claude"], arrows: ["term>claude"], packet: { from: "term", to: "claude", text: "$ claude" } },
      { caption: "First, ask it to explain the project. It reads the files to answer.", mood: "think", show: ["term", "claude", "code"], arrows: ["claude>code", "code>claude"], hot: ["code"], packet: { from: "code", to: "claude", text: "reads README, src/…" } },
      { caption: "Then one small task, with a way to check it.", mood: "happy", show: ["term", "claude", "code"], arrows: ["term>claude"], packet: { from: "term", to: "claude", text: "add a test for X" } },
      { caption: "Before it edits or runs anything, it asks you.", mood: "wow", show: "*", arrows: ["claude>you"], hot: ["you"], packet: { from: "claude", to: "you", text: "Edit cart.js? [y/n]" } },
      { caption: "You read the change, then accept, or say no and redirect. You stay the reviewer.", mood: "happy", show: "*", arrows: ["you>claude", "claude>code"], note: { at: "you", text: "read it, then decide" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Your first session",
    intro: "A simulated first session in a small online-shop project.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "You've just installed Claude Code. Where should you start it?",
        options: [
          { text: "In your home folder, so it can see everything.", why: "It would look at the wrong files, and far too many of them." },
          { text: "In a terminal opened in the project folder (`cd shop-api`, then `claude`).", right: true, why: "Claude Code works on the folder you start it in." },
          { text: "It doesn't matter where.", why: "It does: the starting folder is the project it works on." },
        ],
      },
      {
        type: "prompt",
        say: "Start by asking Claude to explain the project.",
        suggestions: ["Explain how this project is organised"],
        accept: ["explain", "organis", "organiz", "overview", "how does", "what is", "structure"],
        hint: "Ask it to explain the project first.",
        output: [
          { kind: "tool", text: "Read(README.md)" },
          { kind: "tool", text: "Read(src/cart.js)" },
          { kind: "claude", text: "It's a small shop API: `src/cart.js` holds the basket and discount rules, `test/` has the tests, and `npm test` runs them." },
        ],
        after: "Now you both share the same picture of the project.",
      },
      {
        type: "choose",
        say: "Claude proposes an edit to `src/cart.js` and asks for permission. What do you do?",
        options: [
          { text: "Accept without reading. It knows best.", why: "You're the reviewer. Accepting blindly is how surprises happen." },
          { text: "Read the proposed change, then accept, or say no and explain what you want instead.", right: true, why: "The permission prompt is your moment to review." },
          { text: "Close the terminal to be safe.", why: "You'd lose the session. Just say no and redirect." },
        ],
        output: [{ kind: "ok", text: "✓ Edited src/cart.js · ✓ npm test: 12 passed" }],
      },
    ],
    done: "Right folder, explain first, small task, review each change. That's a good first session. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Good first task?",
    prompt: "Is this a good task for a first session with Claude Code?",
    buckets: [{ id: "good", label: "Good first task" }, { id: "big", label: "Too big or too vague" }],
    items: [
      { text: "Explain how the payment module works.", bucket: "good", why: "Reading and explaining is a safe, useful start." },
      { text: "Rewrite the whole app in a new framework.", bucket: "big", why: "Huge, hard to review, impossible to undo calmly." },
      { text: "Add a test for the discount rule, then make it pass.", bucket: "good", why: "Small, with a built-in check." },
      { text: "Fix everything that's wrong.", bucket: "big", why: "No goal, no limit, no way to check it." },
      { text: "Rename the function `calc` to `calculateTotal` everywhere.", bucket: "good", why: "Small, clear and easy to verify." },
      { text: "Make the code better.", bucket: "big", why: "Better how? Too vague to review." },
    ],
  },
  real: {
    command: "/academy:practice first-session",
    steps: [
      "In Claude Code, type `/academy:practice first-session`.",
      "Claude sets up a tiny project. In a second terminal, you'll start your own session inside it.",
      "Then you'll ask for an explanation, give one small task, and review the change before accepting.",
    ],
  },
};
