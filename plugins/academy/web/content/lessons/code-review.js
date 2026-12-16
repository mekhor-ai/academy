// Lesson: Code review with Claude (From spec to code, lesson 5)

export default {
  id: "code-review",
  title: "Code review with Claude",
  minutes: 12,
  learn: [
    { icon: "👀", title: "A second pair of eyes", body: "**Code review** means someone other than the author reads a change before it ships. The author sees what they *meant* to write; a reviewer sees what's actually there. When an agent writes the code, review matters more, not less." },
    { icon: "🧠", title: "Fresh eyes, own context", body: "Don't ask the session that wrote the code whether it's good: it already believes it is. `/code-review` (or `/review`) runs the review in a **separate subagent with its own context**, so it reads the change without the author's assumptions." },
    { icon: "🎚️", title: "Pick the depth", body: "With no target, `/code-review` reviews your branch and uncommitted changes; you can also name a pull request, a branch or a file. Add a level: `low` reports only what it's most sure of, higher levels look wider. `ultra` runs a deep review in the cloud, billed separately, so save it for changes that really matter." },
    { icon: "⚖️", title: "Findings are claims", body: "A finding is a claim to **check**, not a verdict to obey. Prove a real bug with a failing test, then fix it; push back on a false alarm with a reason. You decide what ships." },
    { icon: "🔁", title: "Make it routine", body: "Review every change the same way: `--comment` posts the findings on the pull request, and a team can have Claude review every pull request automatically. Gates check what can be measured; review catches what can't, like logic, edge cases and whether the change does what the ticket asked." },
  ],
  scene: {
    title: "A review with fresh eyes",
    nodes: [
      { id: "author", x: 90, y: 90, icon: "✍️", label: "author session" },
      { id: "change", x: 90, y: 230, icon: "📄", label: "the change" },
      { id: "reviewer", x: 300, y: 160, icon: "🔍", label: "reviewer (own context)", w: 150 },
      { id: "claim", x: 510, y: 90, icon: "🐞", label: "finding: real bug" },
      { id: "alarm", x: 510, y: 230, icon: "❔", label: "finding: false alarm", w: 140 },
    ],
    states: [
      { caption: "The author session wrote the change, and it's sure the change is right.", mood: "happy", show: ["author", "change"], arrows: ["author>change"], packet: { from: "author", to: "change", text: "looks great!" } },
      { caption: "A reviewer with its own context reads only the change, without the author's assumptions.", mood: "think", show: ["author", "change", "reviewer"], arrows: ["change>reviewer"], hot: ["reviewer"], packet: { from: "change", to: "reviewer", text: "diff" } },
      { caption: "It reports a finding: a 100% coupon makes the total negative.", mood: "wow", show: ["author", "change", "reviewer", "claim"], arrows: ["change>reviewer", "reviewer>claim"], hot: ["claim"], packet: { from: "reviewer", to: "claim", text: "total < 0?" } },
      { caption: "And another one that, once you check the code, turns out to be wrong.", mood: "oops", show: ["author", "change", "reviewer", "claim", "alarm"], arrows: ["reviewer>alarm"], bad: ["alarm"], packet: { from: "reviewer", to: "alarm", text: "rounding?", bad: true } },
      { caption: "Findings are claims: prove the real one with a failing test, push back on the false alarm. You decide.", mood: "happy", show: "*", arrows: ["author>change", "change>reviewer", "reviewer>claim", "reviewer>alarm"], note: { at: "reviewer", text: "/code-review" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Review a change",
    intro: "A simulated project: you just added coupon discounts, and the tests pass.",
    project: "~/shop-api",
    steps: [
      {
        type: "prompt",
        say: "Ask for a review of your changes, by a reviewer with fresh eyes.",
        suggestions: ["/code-review"],
        accept: ["/code-review", "/review", "review"],
        hint: "Type /code-review.",
        output: [
          { kind: "tool", text: "Agent(code review · own context)" },
          { kind: "warn", text: "1 · orders/discount.js:14 · a 100% coupon makes the order total negative" },
          { kind: "warn", text: "2 · orders/discount.js:22 · rounding may lose a cent on large orders" },
        ],
        after: "Two findings, from a reviewer that didn't write the code. Now, are they true?",
      },
      {
        type: "choose",
        say: "Finding 1: a 100% coupon makes the total negative. What do you do first?",
        options: [
          { text: "Apply a fix straight away: the reviewer said so.", why: "Maybe it's right, but you haven't checked. Findings are claims, not orders." },
          { text: "Ignore it: the tests pass.", why: "The tests may simply not cover that case. That's exactly what review is for." },
          { text: "Prove it: ask for a test with a 100% coupon, watch it fail, then fix the code.", right: true, why: "A failing test turns a claim into a fact, and keeps it fixed." },
        ],
        output: [{ kind: "warn", text: "test: 100% coupon → expected total 0, got -4.99 (fails)" }],
      },
      {
        type: "choose",
        say: "Finding 2: rounding may lose a cent. You check: all prices are stored as whole cents, so nothing is ever rounded. What now?",
        options: [
          { text: "Push back with the reason: prices are whole cents, so the finding doesn't apply. Dismiss it.", right: true, why: "A false alarm, answered with evidence. You decide what ships." },
          { text: "Change the code anyway, to keep the reviewer happy.", why: "Changing correct code adds risk for no benefit." },
          { text: "Stop using review: it was wrong once.", why: "One false alarm doesn't cancel a real bug caught. Check each finding." },
        ],
      },
      {
        type: "choose",
        say: "Next week a big change to payments goes out before a holiday sale. Which review fits?",
        options: [
          { text: "`/code-review low`, as fast as possible.", why: "Low only reports what it's most sure of. For high stakes, look wider." },
          { text: "`/code-review ultra`: a deep review in the cloud. It's billed separately, and this change is worth it.", right: true, why: "Save the deepest review for the changes where a missed bug costs the most." },
          { text: "No review: the tests pass.", why: "Passing tests only prove what they test." },
        ],
      },
    ],
    done: "A reviewer with fresh eyes, findings checked before acting, and the depth matched to the risk. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Gate or review?",
    prompt: "Which one would catch it: an automatic quality gate, or a code review?",
    buckets: [{ id: "gate", label: "A quality gate" }, { id: "review", label: "A code review" }],
    items: [
      { text: "A test that used to pass now fails.", bucket: "gate", why: "Measurable and automatic: a gate catches it every time." },
      { text: "A 100% coupon makes the total negative, and no test covers it.", bucket: "review", why: "Nothing measures it yet: a reader has to notice the edge case." },
      { text: "A type error in the new code.", bucket: "gate", why: "The type check is a deterministic gate." },
      { text: "The change does something different from what the ticket asked.", bucket: "review", why: "Only someone who reads the change and the ticket can see it." },
      { text: "Complexity went up compared with main.", bucket: "gate", why: "A ratchet gate measures it." },
      { text: "A new endpoint forgets to check who is logged in.", bucket: "review", why: "A missing check is easy to miss in tests, and easy to spot when reading." },
    ],
  },
  real: {
    command: "/academy:practice code-review",
    steps: [
      "In Claude Code, type `/academy:practice code-review`.",
      "You'll make a small change with a hidden bug, then run a real `/code-review` on it.",
      "Then you'll check each finding: prove the real ones with a test, and push back on any false alarm.",
    ],
  },
};
