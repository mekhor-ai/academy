// Lesson: Choosing a model and effort (Context engineering, lesson 2)

export default {
  id: "models-and-effort",
  title: "Choosing a model and effort",
  minutes: 11,
  learn: [
    { icon: "⚖️", title: "Bigger isn't always better", body: "Larger models reason better on hard problems, but they're **slower and cost more**. Smaller models are fast and cheap, and plenty good for simple work." },
    { icon: "🎯", title: "Match the model to the task", body: "Renaming, formatting, simple edits: a **fast** model. A tricky bug, a design decision, code that touches money or security: the **most capable** one." },
    { icon: "🧠", title: "Effort: how hard it thinks", body: "Many models can **think longer** before answering. More effort helps on hard problems; on routine work it just adds time and cost." },
    { icon: "🔀", title: "Switch any time", body: "In Claude Code, `/model` switches models mid-session. Subagents can use a smaller model for simple jobs, while your main session uses a bigger one." },
    { icon: "📏", title: "Measure, don't guess", body: "Not sure? Run the same task with two settings and compare the **quality, the time and the cost**. Let results decide, not habits." },
  ],
  scene: {
    title: "The right model for the job",
    nodes: [
      { id: "task1", x: 100, y: 80, icon: "✏️", label: "rename a variable", w: 150 },
      { id: "task2", x: 100, y: 220, icon: "🐛", label: "race-condition bug", w: 160 },
      { id: "fast", x: 470, y: 80, icon: "⚡", label: "fast model" },
      { id: "big", x: 470, y: 220, icon: "🧠", label: "most capable model", w: 160 },
    ],
    states: [
      { caption: "A simple rename. The most capable model at maximum effort would be slow and costly overkill.", mood: "think", show: ["task1", "big"], arrows: ["task1>big"], bad: ["big"], packet: { from: "task1", to: "big", text: "💸 slow and costly", bad: true } },
      { caption: "A fast model does it in seconds, just as well.", mood: "happy", show: ["task1", "fast"], arrows: ["task1>fast"], hot: ["fast"], packet: { from: "task1", to: "fast", text: "done in 3s" } },
      { caption: "A nasty concurrency bug on a small model: confident, quick, and wrong.", mood: "oops", show: ["task2", "fast"], arrows: ["task2>fast"], bad: ["fast"], packet: { from: "task2", to: "fast", text: "wrong fix", bad: true } },
      { caption: "That's a job for the most capable model, thinking harder.", mood: "wow", show: ["task2", "big"], arrows: ["task2>big"], hot: ["big"], packet: { from: "task2", to: "big", text: "found the race" } },
      { caption: "Match the model and the effort to the task, and measure when you're not sure.", mood: "happy", show: "*", arrows: ["task1>fast", "task2>big"], note: { at: "big", text: "/model to switch" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Pick the model",
    intro: "A simulated day of tasks. Choose the right setting for each.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Rename `calc` to `calculateTotal` across 12 files. Which setting?",
        options: [
          { text: "The most capable model, maximum effort.", why: "Correct result, but slow and costly for a mechanical change." },
          { text: "A fast model, normal effort.", right: true, why: "Simple, mechanical work: fast and cheap is plenty." },
          { text: "No model: do it by hand.", why: "You could, but a fast model does it in seconds." },
        ],
      },
      {
        type: "choose",
        say: "Payments sometimes go through twice, and only under load. Which setting?",
        options: [
          { text: "A fast model, quick answer.", why: "Hard, subtle and about money: a quick guess is risky." },
          { text: "The most capable model, with more effort to think it through.", right: true, why: "Tricky, high-stakes problems deserve the strongest reasoning." },
          { text: "Whatever model was used last time.", why: "Habit isn't a reason. Match the task." },
        ],
        output: [{ kind: "claude", text: "Found it: two workers can read the same pending payment before either marks it as sent." }],
      },
      {
        type: "choose",
        say: "Your team argues about which model to use for writing tests. How do you settle it?",
        options: [
          { text: "Pick the most expensive, it must be best.", why: "Price isn't proof." },
          { text: "Run the same task with both and compare quality, time and cost.", right: true, why: "Measure, don't guess." },
          { text: "Ask the loudest person.", why: "Volume isn't evidence either." },
        ],
      },
    ],
    done: "Fast models for simple work, the most capable for hard and high-stakes work, more effort only where it pays, and measure when unsure. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Fast or most capable?",
    prompt: "Which model fits each task best?",
    buckets: [{ id: "fast", label: "Fast model" }, { id: "big", label: "Most capable model" }],
    items: [
      { text: "Fix the spelling in 30 comments.", bucket: "fast", why: "Mechanical and low risk." },
      { text: "Design how two services should share customer data.", bucket: "big", why: "A design decision with long-lasting effects." },
      { text: "Format a JSON file.", bucket: "fast", why: "Simple and checkable." },
      { text: "Find why a security check can be bypassed.", bucket: "big", why: "Subtle and high-stakes." },
      { text: "Summarise yesterday's commits for stand-up.", bucket: "fast", why: "Quick, routine summarising." },
      { text: "Untangle a bug that only appears under heavy load.", bucket: "big", why: "Hard reasoning about timing." },
    ],
  },
  real: {
    command: "/academy:practice models-and-effort",
    steps: [
      "In Claude Code, type `/academy:practice models-and-effort`.",
      "In a second session you'll check your model with `/model` and switch it.",
      "Then you'll run the same small task twice and compare speed and quality.",
    ],
  },
};
