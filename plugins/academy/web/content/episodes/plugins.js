// Episode for "Plugins and marketplaces": The Week-Long Onboarding. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "plugins",
  title: "The Week-Long Onboarding",
  intro: "Omar has been setting up his Claude Code for four days, copying files from five projects and asking everyone for their settings. It's Thursday. Watch closely: afterwards, you'll help the team make onboarding a two-command job.",
  pass: 0.8,
  badge: { icon: "🎁", name: "Plugin Packager" },
  set: [{ type: "desk", id: "omar-desk", x: 340 }, { type: "door" }],
  cast: cast("omar", "priya", "ravi"),
  beats: [
    { time: "16:00", do: [{ actor: "omar", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Thursday, 16:00. Day four of Omar's onboarding, and he's still copying setup files from project to project." },
    { say: "omar", mood: "angry", pose: "facepalm", fx: "anger", text: "Commands from one repo, skills from another, hooks from Priya's laptop. Every project is slightly different!" },
    { do: [{ actor: "priya", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }] },
    { say: "priya", mood: "thinking", pose: "explain", text: "We should package all of it into one plugin: the commands, skills, agents, hooks and tool servers, as a single installable thing.", mark: "package" },
    { say: "omar", mood: "thinking", pose: "think", text: "And where do people get it from?" },
    { say: "priya", mood: "neutral", pose: "point", text: "From a marketplace: a catalogue of plugins, which is really just a git repository. You add it, then install the plugin from it.", mark: "market" },
    { time: "16:30", narrate: "16:30. Priya publishes the team plugin. Omar tries it.", do: [{ actor: "omar", pose: "type", mood: "neutral" }] },
    { say: "omar", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Two commands. Add the marketplace, install the plugin. Everything's here! Four days, versus one minute!", screen: { kind: "terminal", title: "~", lines: [{ text: "$ claude plugin marketplace add …/team-plugins", kind: "you" }, { text: "$ claude plugin install shop-workflow@team-plugins", kind: "you" }, { text: "✓ Installed shop-workflow v1.3", kind: "ok" }] }, mark: "two-commands" },
    { do: [{ actor: "ravi", enter: "door", walk: 780, face: "left", pose: "idle", mood: "thinking" }], screen: null, others: { priya: { face: "right" } } },
    { say: "ravi", mood: "thinking", pose: "explain", text: "Good. One more thing: Omar, what's that other plugin you installed this morning?" },
    { say: "omar", mood: "worried", pose: "shrug", text: "Some plugin from a forum. It promised ten times the productivity." },
    { say: "ravi", mood: "angry", pose: "hips", bubble: "shout", fx: "anger", shake: true, text: "It installs four hooks that run commands on your machine! Did you read what they do?", mark: "trust" },
    { say: "omar", mood: "sad", pose: "facepalm", fx: "sweat", text: "No... uninstalling it now." },
    { say: "priya", mood: "neutral", pose: "explain", text: "And our plugin gets a version number and a changelog. When we improve it, everyone updates and knows what changed.", mark: "version" },
    { say: "ravi", mood: "happy", pose: "cheer", fx: "sparkle", text: "Onboarding in one minute, from a source we trust, with every change written down.", others: { priya: { mood: "happy", pose: "cheer" }, omar: { mood: "happy" } } },
    { narrate: "The end. Package the setup as a plugin, share it through a marketplace, trust what you install, and version it." },
  ],
  questions: [
    { mark: "package", covers: ["Package the setup"], q: "What did Priya propose to end the copying?", options: ["A shared folder on a USB stick", "Package the whole setup (commands, skills, agents, hooks, tool servers) into one plugin", "A long wiki page", "Everyone uses Priya's laptop"], answer: 1, why: "A plugin bundles the setup into one installable package.", concept: "Plugins" },
    { mark: "market", covers: ["Marketplaces"], q: "What's a marketplace, as Priya explained it?", options: ["A shop that sells AI", "A catalogue of plugins, often just a git repository", "An app store on your phone", "A paid service only"], answer: 1, why: "Add it with `claude plugin marketplace add`, then install from it.", concept: "Marketplace" },
    { mark: "two-commands", covers: ["One command for everyone"], q: "How long did Omar's setup take with the plugin?", options: ["Four days", "Two commands: add the marketplace, install the plugin", "A full week", "It still isn't done"], answer: 1, why: "The whole team workflow, in every project, in two commands.", concept: "Easy onboarding" },
    { mark: "trust", covers: ["Trust what you install"], q: "Why was Ravi worried about the forum plugin?", options: ["It was too small", "It cost money", "It installs hooks that run commands on Omar's machine, and he hadn't read what they do", "It was in the wrong language"], answer: 2, why: "Plugins run on your machine. Trust the source and read before installing.", concept: "Trust" },
    { mark: "version", covers: ["Version it"], q: "Why give the team plugin a version number and a changelog?", options: ["So everyone knows what changed and which version they run", "Versions make it faster", "Git requires it", "To impress Ravi"], answer: 0, why: "Versions and a changelog make updates clear for the whole team.", concept: "Versioning" },
  ],
};
