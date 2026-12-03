// Lesson: Commands and skills (Claude Code fundamentals, lesson 5)

const skillTemplate = `---
name: release-notes
description: {{description}}
---

1. Collect the merged pull requests since the last tag.
2. Group them: New, Improved, Fixed.
3. Write one plain-English line per change. {{detail}}`;

export default {
  id: "commands-and-skills",
  title: "Commands and skills",
  minutes: 12,
  learn: [
    { icon: "⌨️", title: "Commands: prompts you reuse", body: "Typing the same long instruction every day? Save it as a **command**: a Markdown file in `.claude/commands/` becomes `/its-name`. You type `/review`, and the whole instruction runs." },
    { icon: "🎒", title: "Skills: know-how on demand", body: "A **skill** is a folder with a `SKILL.md`: a description of when to use it, and the procedure. Claude **loads it by itself** when a task matches, so the know-how is there exactly when it's needed." },
    { icon: "🎯", title: "The description is the trigger", body: "A skill's description decides when it fires. Write it as *\"Use when…\"*, naming the situations: *\"Use when writing release notes or after a release is tagged\"*. A vague description means it never fires." },
    { icon: "🪶", title: "Keep skills lean", body: "The `SKILL.md` body is a short procedure, with the traps you've hit before. Long references go in extra files the skill opens **only if needed**, so they don't fill the context." },
    { icon: "⚖️", title: "Command or skill?", body: "**You** fire a command when you decide. **Claude** reaches for a skill when the situation calls for it. Repeated instruction: command. Procedure or domain knowledge: skill." },
  ],
  scene: {
    title: "Command vs skill",
    nodes: [
      { id: "you", x: 90, y: 90, icon: "🙂", label: "you" },
      { id: "cmd", x: 300, y: 90, icon: "⌨️", label: "/review" },
      { id: "claude", x: 300, y: 225, icon: "✳️", label: "Claude" },
      { id: "skill", x: 530, y: 225, icon: "🎒", label: "release-notes skill", w: 160 },
      { id: "task", x: 90, y: 225, icon: "📝", label: "\"write the notes\"", w: 140 },
    ],
    states: [
      { caption: "A command is fired by you: type /review and a saved instruction runs.", mood: "happy", show: ["you", "cmd", "claude"], arrows: ["you>cmd", "cmd>claude"], packet: { from: "cmd", to: "claude", text: "full review checklist" } },
      { caption: "A skill waits. Claude only sees its short description: \"Use when writing release notes\".", mood: "think", show: ["claude", "skill"], note: { at: "skill", text: "Use when writing release notes" } },
      { caption: "A matching task comes in…", mood: "happy", show: ["claude", "skill", "task"], arrows: ["task>claude"], packet: { from: "task", to: "claude", text: "write the notes" } },
      { caption: "…and Claude loads the skill by itself, procedure and all.", mood: "wow", show: ["claude", "skill", "task"], arrows: ["skill>claude"], hot: ["skill"], packet: { from: "skill", to: "claude", text: "procedure loaded" } },
      { caption: "You fire commands; Claude reaches for skills. A clear \"Use when…\" description is what makes skills fire.", mood: "happy", show: "*", arrows: ["you>cmd", "cmd>claude", "skill>claude"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Make a command and a skill",
    intro: "A simulated project where people keep repeating themselves.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Every morning, each developer pastes the same 15-line code review checklist. What should it become?",
        options: [
          { text: "A command, `/review`, saved in `.claude/commands/review.md`.", right: true, why: "An instruction you repeat and fire yourself: that's a command." },
          { text: "A hook.", why: "Hooks are for things that must happen every time automatically, not a checklist you run on demand." },
          { text: "A longer paste.", why: "That's the problem, not the fix." },
        ],
        output: [{ kind: "file", text: "Saved `.claude/commands/review.md` · type /review to run it" }],
      },
      {
        type: "editor",
        say: "Now a skill for writing release notes. Pick the description and detail that make it fire and work well.",
        file: ".claude/skills/release-notes/SKILL.md",
        template: skillTemplate,
        blanks: [
          { id: "description", options: ["Release notes stuff.", "Use when writing release notes or after a release is tagged.", "A skill."], answer: "Use when writing release notes or after a release is tagged.", hint: "The description is the trigger: say when to use it." },
          { id: "detail", options: ["Paste the full API documentation here.", "For the style, see examples.md (open it only if needed).", "Be good."], answer: "For the style, see examples.md (open it only if needed).", hint: "Keep the body lean: big references go in extra files loaded only when needed." },
        ],
      },
      {
        type: "prompt",
        say: "Ask Claude to write the release notes, without naming the skill.",
        suggestions: ["Write the release notes for version 2.4"],
        accept: ["release", "notes", "changelog"],
        hint: "Ask for the release notes.",
        output: [
          { kind: "tool", text: "Skill(release-notes)" },
          { kind: "claude", text: "**New:** gift cards. **Improved:** faster checkout. **Fixed:** discount rounding." },
        ],
        after: "You never mentioned the skill. Its description matched, so Claude loaded it by itself.",
      },
    ],
    done: "Commands for instructions you repeat, skills for know-how Claude reaches for, and a clear \"Use when…\" to make them fire. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Command, skill or CLAUDE.md?",
    prompt: "What's the best home for each?",
    buckets: [{ id: "command", label: "Command" }, { id: "skill", label: "Skill" }, { id: "memory", label: "CLAUDE.md" }],
    items: [
      { text: "A checklist you run before every pull request, when you decide.", bucket: "command", why: "You fire it, on demand." },
      { text: "The step-by-step way your team writes database migrations, with helper scripts.", bucket: "skill", why: "A procedure Claude should reach for whenever migrations come up." },
      { text: "\"The tests run with `npm run test:unit`.\"", bucket: "memory", why: "A short fact every session needs." },
      { text: "\"Summarise today's commits for stand-up.\"", bucket: "command", why: "A repeated instruction you trigger." },
      { text: "Your company's rules for writing to customers, with examples.", bucket: "skill", why: "Domain know-how, loaded when writing to customers." },
      { text: "\"Never edit files in `gen/`.\"", bucket: "memory", why: "A short, always-relevant convention." },
    ],
  },
  real: {
    command: "/academy:practice commands-and-skills",
    steps: [
      "In Claude Code, type `/academy:practice commands-and-skills`.",
      "You'll create a `/standup` command in a practice project and run it.",
      "Then a small skill, and you'll watch it fire without being named.",
    ],
  },
};
