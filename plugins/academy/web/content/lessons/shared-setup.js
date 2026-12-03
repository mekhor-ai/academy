// Lesson: One setup for everyone (AI for your whole team, lesson 1)

export default {
  id: "shared-setup",
  title: "One setup for everyone",
  minutes: 11,
  learn: [
    { icon: "🎲", title: "Personal prompts don't scale", body: "When every developer has their own prompts and habits, the team gets **ten different Claudes**: different results, the same mistakes rediscovered, and lessons that never spread." },
    { icon: "📦", title: "Commit the setup", body: "Put the team's setup **in the repository**: `CLAUDE.md`, `.claude/settings.json` (permissions and hooks), commands, skills and agents. Everyone who clones the project gets the same Claude." },
    { icon: "👤", title: "Personal stays personal", body: "Your own preferences go in your **home folder's** `.claude` (or local settings that aren't committed), not in the shared files. The project setup is about the project." },
    { icon: "🔍", title: "Review it like code", body: "Changes to the setup go through **pull requests**, like code. A new rule or hook affects everyone, so it deserves a second pair of eyes." },
    { icon: "🌱", title: "Grow it from real mistakes", body: "Start small. When the same mistake happens twice, add a rule, a skill or a hook for it. A setup grown from real problems stays short and useful." },
  ],
  scene: {
    title: "From ten Claudes to one setup",
    nodes: [
      { id: "repo", x: 320, y: 80, icon: "📦", label: "repo: .claude + CLAUDE.md", w: 210 },
      { id: "a", x: 120, y: 230, icon: "🧑‍💻", label: "Sam" },
      { id: "b", x: 320, y: 230, icon: "👩‍💻", label: "Priya" },
      { id: "c", x: 520, y: 230, icon: "🧑‍💻", label: "Leo" },
    ],
    states: [
      { caption: "Everyone has their own prompts and habits: three people, three different Claudes.", mood: "oops", show: ["a", "b", "c"], bad: ["a", "c"] },
      { caption: "Put the team's setup in the repository: memory, permissions, hooks, commands, skills, agents.", mood: "happy", show: "*", hot: ["repo"] },
      { caption: "Everyone who clones the project gets exactly the same setup.", mood: "wow", show: "*", arrows: ["repo>a", "repo>b", "repo>c"], packet: { from: "repo", to: "a", text: "git pull" } },
      { caption: "A change to the setup goes through a pull request, reviewed like code.", mood: "think", show: "*", arrows: ["b>repo"], packet: { from: "b", to: "repo", text: "PR: new hook" } },
      { caption: "Grow it from real mistakes: when something happens twice, add a rule for it.", mood: "happy", show: "*", arrows: ["repo>a", "repo>b", "repo>c"], note: { at: "repo", text: "small, shared, reviewed" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Share the setup",
    intro: "A simulated team of five, each with their own way of working.",
    project: "~/shop-api",
    steps: [
      {
        type: "choose",
        say: "Which of these should be committed to the repository?",
        options: [
          { text: "`.claude/settings.json` with the team's permissions and hooks.", right: true, why: "Team rules belong with the project, for everyone." },
          { text: "Your personal \"answer like a pirate\" preference.", why: "Personal taste goes in your home folder, not the shared repo." },
          { text: "Your API key.", why: "Never commit secrets." },
        ],
      },
      {
        type: "choose",
        say: "Leo wants to add a hook that blocks all `git push` commands. How should it get in?",
        options: [
          { text: "He commits it straight to main.", why: "It changes everyone's workflow: it deserves review." },
          { text: "Through a pull request, reviewed by the team.", right: true, why: "The setup is code that affects everyone. Review it like code." },
          { text: "He tells people on chat to add it themselves.", why: "Then half the team has it and half doesn't." },
        ],
        output: [{ kind: "claude", text: "PR #88: add a hook that blocks git push --force (narrowed after review)" }],
      },
      {
        type: "choose",
        say: "Priya wants to write a 50-rule setup on day one, just in case. Good idea?",
        options: [
          { text: "Yes, cover everything up front.", why: "Most rules would never matter, and the always-on ones cost context every session." },
          { text: "Start small, and add a rule when a real mistake happens twice.", right: true, why: "Grown from real problems, the setup stays short and useful." },
          { text: "No setup at all.", why: "Then everyone keeps reinventing it alone." },
        ],
      },
    ],
    done: "Commit the team's setup, keep personal things personal, review changes like code, and grow it from real mistakes. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Shared or personal?",
    prompt: "Should each go in the shared repository, or stay personal?",
    buckets: [{ id: "shared", label: "Shared (commit it)" }, { id: "personal", label: "Personal (don't commit)" }],
    items: [
      { text: "The command to run this project's tests.", bucket: "shared", why: "Everyone on the project needs it." },
      { text: "\"I like short answers.\"", bucket: "personal", why: "Your taste, not the team's." },
      { text: "A hook that blocks edits to `.env` files.", bucket: "shared", why: "A guardrail for everyone." },
      { text: "Your editor's colour theme.", bucket: "personal", why: "Nothing to do with the project." },
      { text: "The team's `/review` command.", bucket: "shared", why: "One checklist for the whole team." },
      { text: "A permission you use only for your own side experiments.", bucket: "personal", why: "Keep it in your local settings." },
    ],
  },
  real: {
    command: "/academy:practice shared-setup",
    steps: [
      "In Claude Code, type `/academy:practice shared-setup`.",
      "You'll look at what a practice project shares in `.claude/` and `CLAUDE.md`, and what stays personal.",
      "Then you'll propose one new rule the way a team would: as a reviewable change.",
    ],
  },
};
