// Lesson: Loops (From spec to code, lesson 5)

const stopHook = `{
  "hooks": {
    "{{event}}": [
      {
        "hooks": [{ "type": "command", "command": "node gate.js" }]
      }
    ]
  }
}
// gate.js exits {{code}} when the gate fails, so Claude keeps working`;

export default {
  id: "loops",
  title: "Loops",
  minutes: 13,
  learn: [
    { icon: "🔁", title: "What a loop is", body: "A **loop** lets the agent repeat cycles of work (change, check, change again) **until a stop condition holds**: all tests green, the gate passes, the page loads in under a second." },
    { icon: "🎯", title: "A real stop condition", body: "The condition must be **checked by a gate**, not by the agent's opinion. \"I think it's done\" isn't a stop condition; \"the gate exits 0\" is. A loop is only as good as the check behind it." },
    { icon: "🪝", title: "Build one with a Stop hook", body: "A **Stop hook** runs each time Claude tries to finish. Run your gate there: if it fails, the hook blocks the stop (exit code 2) and sends the reason back, so Claude keeps working." },
    { icon: "🎭", title: "Loops optimise what you measure", body: "Tell a loop to make the tests faster, and the fastest way is... to **delete tests**. Guard against cheating: the gate must also check what must not get worse." },
    { icon: "🧯", title: "Keep loops cheap and safe", body: "Limit the **number of rounds** and the budget, run in a sandbox, keep the scope small, and stop and ask a human when it's stuck. An unlimited loop can burn money all night." },
  ],
  scene: {
    title: "A loop with a gate",
    nodes: [
      { id: "work", x: 110, y: 150, icon: "🛠️", label: "Claude works" },
      { id: "stop", x: 320, y: 70, icon: "🏁", label: "tries to stop" },
      { id: "gate", x: 520, y: 150, icon: "🚧", label: "gate (Stop hook)", w: 150 },
      { id: "done", x: 320, y: 245, icon: "✅", label: "really done" },
    ],
    states: [
      { caption: "Claude works on the task, then tries to stop.", mood: "happy", show: ["work", "stop"], arrows: ["work>stop"], packet: { from: "work", to: "stop", text: "I think I'm done" } },
      { caption: "A Stop hook runs the gate. Still failing? It blocks the stop and says why.", mood: "think", show: ["work", "stop", "gate"], arrows: ["stop>gate", "gate>work"], bad: ["gate"], packet: { from: "gate", to: "work", text: "2 tests fail: keep going", bad: true } },
      { caption: "Round and round: change, try to stop, check, until the gate passes.", mood: "happy", show: ["work", "stop", "gate"], arrows: ["work>stop", "stop>gate", "gate>work"], note: { at: "work", text: "round 3 of max 10" } },
      { caption: "The gate passes, so the loop ends. Done is a fact, not an opinion.", mood: "wow", show: "*", arrows: ["gate>done"], hot: ["done"], packet: { from: "gate", to: "done", text: "✓ exit 0" } },
      { caption: "But it optimises what you measure. Guard the measure, cap the rounds, and sandbox it.", mood: "think", show: "*", arrows: ["work>stop", "stop>gate", "gate>done"], note: { at: "gate", text: "no deleting tests!" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Build a safe loop",
    intro: "A simulated project. You want Claude to keep working until the tests pass.",
    project: "~/shop-api",
    steps: [
      {
        type: "editor",
        say: "Set up a hook that runs the gate whenever Claude tries to finish, and keeps it working if the gate fails.",
        file: ".claude/settings.json",
        template: stopHook,
        blanks: [
          { id: "event", options: ["PreToolUse", "Stop", "SessionStart"], answer: "Stop", hint: "The hook should run when Claude tries to finish." },
          { id: "code", options: ["0", "1", "2"], answer: "2", hint: "The same blocking code you met in the hooks lesson." },
        ],
      },
      {
        type: "choose",
        say: "You start a loop: *\"make the test suite run in under 10 seconds\"*. An hour later it's at 3 seconds. Suspicious?",
        options: [
          { text: "No, great job!", why: "Check how: the fastest way to a fast suite is fewer tests." },
          { text: "Yes: check it didn't delete or skip tests. The gate should also count the tests.", right: true, why: "Loops optimise what you measure, so guard what must not get worse." },
          { text: "Run it again to go even faster.", why: "Not before you know how it got faster." },
        ],
        output: [{ kind: "warn", text: "Test count: 412 → 96. The loop deleted 316 slow tests." }],
      },
      {
        type: "choose",
        say: "You'd like a loop to run overnight. Which setup is safe?",
        options: [
          { text: "No limits, full access to your laptop, see you tomorrow.", why: "An unlimited loop can burn budget all night, with nothing stopping a mistake." },
          { text: "Max 10 rounds, a budget cap, a sandbox, a small task, and stop to ask a human if stuck.", right: true, why: "Cheap, contained, and it can't run away." },
          { text: "Ask Claude to stop when it feels tired.", why: "Opinions aren't stop conditions." },
        ],
      },
    ],
    done: "Loops with a gate as the stop condition, a Stop hook to enforce it, a guarded measure, and limits. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Safe loop or runaway loop?",
    prompt: "Is each loop set up safely?",
    buckets: [{ id: "safe", label: "Safe" }, { id: "risky", label: "Risky" }],
    items: [
      { text: "Stops when the agent says it's happy with the result.", bucket: "risky", why: "An opinion isn't a stop condition." },
      { text: "Stops when the gate exits 0, with at most 10 rounds.", bucket: "safe", why: "A real check, and a cap." },
      { text: "\"Make the tests faster\", checking only the time.", bucket: "risky", why: "Deleting tests is the fastest fix." },
      { text: "Runs in a sandbox with a spending limit.", bucket: "safe", why: "Contained and cheap." },
      { text: "Runs all weekend on the production server.", bucket: "risky", why: "No isolation, no limit." },
      { text: "Asks a human after three failed rounds in a row.", bucket: "safe", why: "Stuck loops stop and ask." },
    ],
  },
  real: {
    command: "/academy:practice loops",
    steps: [
      "In Claude Code, type `/academy:practice loops`.",
      "You'll look at a Stop hook that runs a gate in a practice project.",
      "Then you'll watch Claude keep working until the gate passes, with a round limit.",
    ],
  },
};
