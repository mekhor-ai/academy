// Lesson: Plugins and marketplaces (AI for your whole team, lesson 2)

export default {
  id: "plugins",
  title: "Plugins and marketplaces",
  minutes: 12,
  learn: [
    { icon: "🎁", title: "Package the setup", body: "A **plugin** bundles a setup into one installable package: commands, skills, agents, hooks and MCP servers. Instead of copying files between projects, you install the plugin." },
    { icon: "🏪", title: "Marketplaces", body: "A **marketplace** is a catalogue of plugins, often just a git repository. Add it with `claude plugin marketplace add <repo>`, then install a plugin with `claude plugin install <plugin>@<marketplace>`." },
    { icon: "🚀", title: "One command for everyone", body: "A new teammate adds the team's marketplace and installs its plugin: the whole workflow in two commands, in every project. When the team improves it, everyone updates." },
    { icon: "🔍", title: "Trust what you install", body: "Plugins can run hooks and commands **on your machine**. Install from sources you trust, read what a plugin does before you add it, and prefer plugins that say clearly what they install." },
    { icon: "🏷️", title: "Version it", body: "Give your plugin **versions** and a changelog, so the team knows what changed and why, and can tell which version they're running." },
  ],
  scene: {
    title: "From marketplace to every laptop",
    nodes: [
      { id: "market", x: 110, y: 150, icon: "🏪", label: "team marketplace", w: 150 },
      { id: "plugin", x: 320, y: 150, icon: "🎁", label: "team plugin v1.3", w: 150 },
      { id: "a", x: 530, y: 60, icon: "🧑‍💻", label: "new hire" },
      { id: "b", x: 530, y: 150, icon: "👩‍💻", label: "Priya" },
      { id: "c", x: 530, y: 240, icon: "🧑‍💻", label: "Leo" },
    ],
    states: [
      { caption: "The team's setup lives in a plugin: commands, skills, agents, hooks, MCP servers.", mood: "happy", show: ["plugin"], hot: ["plugin"] },
      { caption: "The plugin is listed in a marketplace: a catalogue, often just a git repository.", mood: "happy", show: ["market", "plugin"], arrows: ["market>plugin"] },
      { caption: "A new hire adds the marketplace and installs the plugin: two commands, and they have the whole workflow.", mood: "wow", show: "*", arrows: ["market>plugin", "plugin>a"], packet: { from: "plugin", to: "a", text: "plugin install" } },
      { caption: "When the team improves it, everyone updates and gets the new version.", mood: "happy", show: "*", arrows: ["plugin>a", "plugin>b", "plugin>c"], note: { at: "plugin", text: "changelog: v1.3" } },
      { caption: "But plugins run on your machine: install from sources you trust, and read what they do.", mood: "think", show: "*", arrows: ["market>plugin"], note: { at: "market", text: "trusted source?" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Install the team plugin",
    intro: "A simulated first day. The team's whole setup is in a plugin.",
    project: "~",
    steps: [
      {
        type: "prompt",
        say: "First, add the team's marketplace. Type the command.",
        suggestions: ["claude plugin marketplace add https://github.com/example/team-plugins"],
        accept: ["marketplace add"],
        hint: "Use `claude plugin marketplace add` with the repository address.",
        output: [{ kind: "ok", text: "✓ Added marketplace: team-plugins (3 plugins)" }],
        after: "The catalogue is added. Now install the plugin from it.",
      },
      {
        type: "prompt",
        say: "Install the `shop-workflow` plugin from that marketplace.",
        suggestions: ["claude plugin install shop-workflow@team-plugins"],
        accept: ["plugin install"],
        hint: "Use `claude plugin install <plugin>@<marketplace>`.",
        output: [
          { kind: "ok", text: "✓ Installed shop-workflow v1.3" },
          { kind: "claude", text: "  adds: /review, /release-notes · skills: migrations · agents: security-reviewer · hooks: 2" },
        ],
        after: "Two commands, and the whole team workflow is on your machine.",
      },
      {
        type: "choose",
        say: "A stranger's plugin promises \"10x productivity\" and installs four hooks. What do you do?",
        options: [
          { text: "Install it right away, it sounds great.", why: "Hooks run commands on your machine. Check first." },
          { text: "Read what it installs (especially hooks and commands) and only add it if you trust the source.", right: true, why: "Plugins run on your machine: trust and read before you install." },
          { text: "Install it and see what happens.", why: "\"See what happens\" is how surprises happen." },
        ],
      },
    ],
    done: "Package the setup, share it through a marketplace, install in two commands, trust what you install, and version it. Now try it for real below.",
  },
  play: {
    kind: "order",
    title: "Ship a team plugin",
    prompt: "Put the life of a team plugin in order.",
    items: [
      "The team's commands, skills, hooks and agents work well in one project.",
      "They're packaged into a plugin, with a version number.",
      "The plugin is listed in the team's marketplace.",
      "A new teammate adds the marketplace and installs the plugin.",
      "The team improves the plugin and writes a changelog entry.",
      "Everyone updates and gets the new version.",
    ],
    why: "Package once, share through a marketplace, and improve it for everyone.",
  },
  real: {
    command: "/academy:practice plugins",
    steps: [
      "In Claude Code, type `/academy:practice plugins`.",
      "You'll look at the plugin you're using right now: this academy is one!",
      "Then you'll read what it installs, and how a marketplace lists it.",
    ],
  },
};
