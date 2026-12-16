// Lesson: Tokens, caching and cost (Context engineering, lesson 3)

export default {
  id: "caching-and-cost",
  title: "Tokens, caching and cost",
  minutes: 11,
  learn: [
    { icon: "🔁", title: "The repeated part", body: "Every message sends the whole context again: instructions, tools, `CLAUDE.md`, the conversation. Most of it is **exactly the same** as last time." },
    { icon: "🗃️", title: "Prompt caching", body: "So the provider **caches** the unchanged beginning of the context. Reading from the cache is much cheaper and faster than processing it fresh. Claude Code uses this automatically." },
    { icon: "🧱", title: "Keep the start stable", body: "The cache works from the **start** of the context. Change something near the top (a timestamp, today's date, generated output in `CLAUDE.md`) and everything after it must be processed fresh again." },
    { icon: "⏳", title: "Caches expire", body: "A cache lives for a few minutes after it was last used. After a long break, the first message pays full price to rebuild it. That's normal, but worth knowing." },
    { icon: "📈", title: "Watch the numbers", body: "Check your usage: how many tokens were sent, how many came **from the cache**, and how many were written. In Claude Code, `/usage` shows them (`/cost` is another name for it). The token counts and cost estimate are meant for pay-per-token users; on a subscription, the same screen shows how much of your plan you've used." },
  ],
  scene: {
    title: "The cached prefix",
    nodes: [
      { id: "stable", x: 150, y: 120, icon: "🧱", label: "stable start", w: 150 },
      { id: "new", x: 330, y: 120, icon: "💬", label: "new message", w: 130 },
      { id: "cache", x: 150, y: 245, icon: "🗃️", label: "cache", w: 120 },
      { id: "model", x: 520, y: 120, icon: "🧠", label: "model" },
    ],
    states: [
      { caption: "Each message sends the stable start (instructions, tools, CLAUDE.md) plus what's new.", mood: "happy", show: ["stable", "new", "model"], arrows: ["new>model"], packet: { from: "stable", to: "model", text: "everything again" } },
      { caption: "The stable start was processed last time, so it's served from the cache: cheaper and faster.", mood: "wow", show: "*", arrows: ["cache>stable", "new>model"], hot: ["cache"], packet: { from: "cache", to: "model", text: "cached ✓" } },
      { caption: "Now someone puts a live clock at the top of CLAUDE.md. The start changes every time…", mood: "oops", show: "*", bad: ["stable"], note: { at: "stable", text: "\"Updated 10:42:13\"" } },
      { caption: "…so the cache never matches, and every message pays full price for the whole context.", mood: "oops", show: "*", bad: ["cache"], packet: { from: "stable", to: "model", text: "💸 full price", bad: true } },
      { caption: "Keep the start stable, put what changes at the end, and watch your cached tokens.", mood: "happy", show: "*", hot: ["stable", "cache"], arrows: ["cache>stable", "new>model"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Find the cache breaker",
    intro: "A simulated project where costs suddenly went up.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Which line at the very top of CLAUDE.md breaks caching for every session?",
        options: [
          { text: "`Tests run with: npm run test:unit`", why: "It never changes, so it caches perfectly." },
          { text: "`Last updated: 2026-12-03 10:42:13 (written by a script on every run)`", right: true, why: "It changes every time, so nothing after it can be served from the cache." },
          { text: "`Never edit files in gen/`", why: "Stable text: cache-friendly." },
        ],
      },
      {
        type: "choose",
        say: "You need Claude to know today's date for a task. Where should it go?",
        options: [
          { text: "In your message, at the end of the context.", right: true, why: "What changes belongs at the end, after the stable, cached part." },
          { text: "At the top of CLAUDE.md, updated every hour.", why: "That breaks the cache for everything after it." },
          { text: "In every tool description.", why: "Same problem, everywhere." },
        ],
      },
      {
        type: "prompt",
        say: "Check the session's usage.",
        suggestions: ["/usage"],
        accept: ["/usage", "usage", "/cost", "cost"],
        hint: "Type /usage.",
        output: [
          { kind: "claude", text: "Input: 1.2M tokens · from cache: 1.1M · output: 38k" },
          { kind: "ok", text: "Most of the context was read from the cache: cheaper and faster." },
        ],
        after: "A healthy session: almost everything repeated was served from the cache.",
      },
    ],
    done: "Stable things first, changing things last, and an eye on your cached tokens. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Cache-friendly or not?",
    prompt: "Is each habit friendly to caching?",
    buckets: [{ id: "good", label: "Cache-friendly" }, { id: "bad", label: "Breaks the cache" }],
    items: [
      { text: "A short CLAUDE.md that rarely changes.", bucket: "good", why: "A stable start caches well." },
      { text: "A script that writes the current time into the top of CLAUDE.md.", bucket: "bad", why: "The start changes on every run." },
      { text: "Putting today's question at the end of your message.", bucket: "good", why: "Changing parts belong at the end." },
      { text: "Regenerating a long, slightly different summary into CLAUDE.md every hour.", bucket: "bad", why: "Every rewrite invalidates the cache after that point." },
      { text: "Keeping the same tools connected throughout a session.", bucket: "good", why: "Tool descriptions near the start stay the same." },
      { text: "Connecting and disconnecting tool servers between every message.", bucket: "bad", why: "The tool list near the top keeps changing." },
    ],
  },
  real: {
    command: "/academy:practice caching-and-cost",
    steps: [
      "In Claude Code, type `/academy:practice caching-and-cost`.",
      "You'll look at a session's usage and find the cached part.",
      "Then you'll inspect a practice CLAUDE.md and fix the line that breaks caching.",
    ],
  },
};
