// Lesson: Quality gates (From spec to code, lesson 4)

export default {
  id: "quality-gates",
  title: "Quality gates",
  minutes: 12,
  learn: [
    { icon: "🚧", title: "A gate is a check that decides", body: "A **quality gate** is an automatic check with a yes-or-no answer: tests, a type check, a linter, a complexity limit. The work only moves on when the gate says yes." },
    { icon: "🎲", title: "Deterministic beats noisy", body: "A good gate gives **the same answer for the same code**, every time. A flaky gate that sometimes fails for no reason teaches everyone, people and agents, to ignore it." },
    { icon: "🔩", title: "Ratchet, not threshold", body: "A **threshold** says \"at least 80% coverage\". A **ratchet** says \"never worse than before\": compare against a baseline, and fail on any step backwards. Quality can only go up." },
    { icon: "🔢", title: "Clear exit codes", body: "Make the gate's answer unmistakable: exit **0** for pass, **1** for a real regression, **2** when the check itself broke. An agent (or a hook) can act on that." },
    { icon: "📐", title: "Spec the gate", body: "\"How will the agent know it's done?\" is a design question. Answer it in the spec, and treat the gate like any other software: write down what it checks, then build it." },
  ],
  scene: {
    title: "A ratchet gate",
    nodes: [
      { id: "change", x: 90, y: 150, icon: "✏️", label: "a change" },
      { id: "gate", x: 300, y: 150, icon: "🚧", label: "the gate" },
      { id: "base", x: 300, y: 260, icon: "📏", label: "baseline" },
      { id: "pass", x: 520, y: 80, icon: "✅", label: "exit 0: pass" },
      { id: "fail", x: 520, y: 220, icon: "⛔", label: "exit 1: worse", w: 130 },
    ],
    states: [
      { caption: "A change arrives at the gate.", mood: "happy", show: ["change", "gate"], arrows: ["change>gate"], packet: { from: "change", to: "gate", text: "complexity 12" } },
      { caption: "A ratchet gate compares it with the baseline: the score before the change.", mood: "think", show: ["change", "gate", "base"], arrows: ["base>gate"], hot: ["base"], packet: { from: "base", to: "gate", text: "baseline 14" } },
      { caption: "Better than before: exit 0, it passes, and the baseline tightens.", mood: "wow", show: ["change", "gate", "base", "pass"], arrows: ["gate>pass"], hot: ["pass"], packet: { from: "gate", to: "pass", text: "12 ≤ 14 ✓" } },
      { caption: "Another change makes things worse than the baseline: exit 1, blocked.", mood: "oops", show: ["change", "gate", "base", "fail"], arrows: ["gate>fail"], bad: ["fail"], packet: { from: "gate", to: "fail", text: "16 > 12 ✗", bad: true } },
      { caption: "Same code, same answer, every time. That's a gate people and agents can trust.", mood: "happy", show: "*", arrows: ["change>gate", "base>gate", "gate>pass", "gate>fail"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Design a gate",
    intro: "A simulated project whose code keeps getting more tangled.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Your test suite fails one run in five, for no real reason. What happens to it as a gate?",
        options: [
          { text: "Nothing, flaky is fine.", why: "People and agents learn to ignore it, and then real failures slip through." },
          { text: "It loses all trust. Fix or quarantine the flaky tests so the gate is deterministic.", right: true, why: "Same code, same answer: that's what makes a gate worth obeying." },
          { text: "Run it five times and take the best result.", why: "That hides real failures as well as fake ones." },
        ],
      },
      {
        type: "choose",
        say: "The code is very complex today. Which rule raises quality without blocking everyone on day one?",
        options: [
          { text: "Threshold: complexity must be under 10 everywhere, starting now.", why: "Everything fails at once, so people switch the gate off." },
          { text: "Ratchet: compare with today's baseline; any change that makes it worse fails.", right: true, why: "Never worse than before: quality can only go up, step by step." },
          { text: "No rule: hope it improves.", why: "It won't by itself." },
        ],
      },
      {
        type: "choose",
        say: "The gate script crashed because the analysis tool isn't installed. What should it return?",
        options: [
          { text: "Exit 0, pass. Don't block people.", why: "A broken gate that passes hides every problem." },
          { text: "Exit 2: the check itself failed, which is different from a regression (exit 1).", right: true, why: "Clear exit codes let an agent or a hook act correctly." },
          { text: "Exit 1, like any failure.", why: "Then a missing tool looks like bad code. Keep the meanings separate." },
        ],
        output: [{ kind: "warn", text: "gate: analysis tool not found (exit 2)" }],
      },
    ],
    done: "Deterministic checks, a ratchet against a baseline, and exit codes that say exactly what happened. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Good gate or bad gate?",
    prompt: "Would each check make a trustworthy gate?",
    buckets: [{ id: "good", label: "Trustworthy gate" }, { id: "bad", label: "Untrustworthy gate" }],
    items: [
      { text: "Unit tests that always give the same result for the same code.", bucket: "good", why: "Deterministic: safe to obey." },
      { text: "A performance test that depends on how busy the shared server is.", bucket: "bad", why: "Noisy: the same code can pass or fail." },
      { text: "\"Complexity must never increase compared with main.\"", bucket: "good", why: "A ratchet: quality only goes up." },
      { text: "A check that passes silently when its tool is missing.", bucket: "bad", why: "A broken gate that says yes hides everything." },
      { text: "A type check with exit 0 for pass and 1 for errors.", bucket: "good", why: "Deterministic, with clear exit codes." },
      { text: "\"Someone eyeballs it if they have time.\"", bucket: "bad", why: "Not automatic, not consistent." },
    ],
  },
  real: {
    command: "/academy:practice quality-gates",
    steps: [
      "In Claude Code, type `/academy:practice quality-gates`.",
      "You'll spec a tiny gate together, then build it as a script with a baseline.",
      "Then you'll make a change worse on purpose and watch the gate block it.",
    ],
  },
};
