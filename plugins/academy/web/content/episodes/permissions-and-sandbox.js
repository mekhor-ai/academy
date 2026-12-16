// Episode for "Permission modes and the sandbox": Yes to Everything. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "permissions-and-sandbox",
  title: "Yes to Everything",
  intro: "Omar is a contractor who joined the team on Monday. He's fast, and he finds Claude Code's questions annoying. Watch closely: afterwards, you'll help the team set it up safely.",
  pass: 0.8,
  badge: { icon: "🛡️", name: "Gatekeeper" },
  set: [{ type: "desk", id: "omar-desk", x: 340 }, { type: "door" }],
  cast: cast("omar", "priya", "leo"),
  beats: [
    { time: "10:40", do: [{ actor: "omar", at: 200, face: "right", pose: "type", mood: "neutral" }], narrate: "Wednesday, 10:40. Omar is fixing a bug in the payment service, and Claude keeps asking him questions." },
    { say: "omar", mood: "angry", pose: "type", fx: "anger", text: "Run the tests? Yes. Run the tests? Yes! Edit this file? YES! Why does it keep asking me?", mark: "asks" },
    { say: "omar", mood: "happy", pose: "type", text: "I'll just say yes to everything without reading. Much faster." },
    {
      wait: 3000,
      screen: { kind: "terminal", title: "~/payments", lines: [
        { text: "● Read(.env)", kind: "tool" },
        { text: "● Edit(pull-request.md): added a debug section with the database URL and password", kind: "warn" },
      ] },
    },
    { do: [{ actor: "priya", enter: "door", walk: 600, face: "left", pose: "panic", mood: "shocked" }], screen: null },
    { say: "priya", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, camera: { zoom: 1.5, on: "priya" }, text: "Omar! There's a database password in your pull request description!", mark: "leak" },
    { say: "omar", camera: null, mood: "sad", pose: "facepalm", fx: "sweat", text: "I just said yes to everything... It read the secrets file, and I never noticed." },
    { say: "priya", mood: "neutral", pose: "explain", text: "Rotate that password now. Then we fix the setup, so this can't happen again." },
    { say: "priya", mood: "thinking", pose: "point", text: "First: allow the safe, constant things, like running the tests, so it stops asking about them. And deny reading the env file, so it never can.", mark: "rules" },
    { do: [{ actor: "leo", enter: "door", walk: 770, face: "left", pose: "idle", mood: "neutral" }], others: { priya: { face: "right" } } },
    { say: "leo", mood: "thinking", pose: "explain", text: "And Omar, tomorrow you're exploring the old billing code. Use plan mode: shift tab. It reads and plans, and changes nothing until you approve.", mark: "plan" },
    { say: "omar", mood: "thinking", pose: "think", text: "What I really want is to let it run tests overnight without anyone clicking yes." },
    { say: "leo", mood: "neutral", pose: "explain", text: "Then do it somewhere isolated: a container with only this project and the test server. It can run freely there, and a mistake can't reach anything else. The sandbox catches slips, but it isn't a wall.", mark: "sandbox" },
    { say: "priya", mood: "happy", pose: "point", text: "That's the rule: give exactly the access the job needs. More freedom only with more isolation.", mark: "least" },
    {
      say: "omar", mood: "happy", pose: "type", text: "Rules are in. Let's see.",
      screen: { kind: "terminal", title: "~/payments", lines: [{ text: "● Bash(npm test)   ✓ allowed by rule", kind: "ok" }, { text: "⛔ Read(.env) denied by rule", kind: "block" }] },
    },
    { say: "omar", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "No more pointless questions, and no way to read the secrets!", others: { priya: { mood: "happy", pose: "cheer" }, leo: { mood: "happy" } } },
    { narrate: "The end. Read before you approve; allow what's safe, deny what's dangerous, plan before changing, and sandbox anything unattended." },
  ],
  questions: [
    { mark: "asks", covers: ["Claude asks before acting"], q: "Why did Claude Code keep asking Omar questions?", options: ["It was broken", "By default it asks before editing files or running commands, so you stay in control", "Omar's plan had run out", "It wanted to chat"], answer: 1, why: "Asking first is the default. The fix is good rules, not saying yes blindly.", concept: "Asking first" },
    { mark: "leak", covers: ["Claude asks before acting", "Least privilege"], q: "What actually caused the password to end up in the pull request?", options: ["Saying yes to everything without reading, with nothing denying access to secrets", "A virus", "Priya's fault", "Claude Code always shares passwords"], answer: 0, why: "Prompts only protect you if you read them, and secrets should be denied outright.", concept: "Approving blindly" },
    { mark: "rules", covers: ["Allow and deny rules"], q: "What did Priya set up to stop the noise and protect the secrets?", options: ["A bigger monitor", "A rule to deny all commands", "An allow rule for running tests and a deny rule for reading the env file", "Nothing, she just told Omar off"], answer: 2, why: "Allow safe routine, deny what must never happen: fewer prompts and more safety.", concept: "Allow and deny" },
    { mark: "plan", covers: ["Permission modes"], q: "Omar will explore unfamiliar billing code tomorrow. Which mode did Leo suggest?", options: ["Accept edits", "Skip every permission", "No mode, just be quick", "Plan mode: it reads and plans, and changes nothing until he approves"], answer: 3, why: "Shift+Tab switches modes; plan mode is made for exploring before changing.", concept: "Plan mode" },
    { mark: "sandbox", covers: ["The sandbox", "Least privilege"], q: "How can Omar safely let Claude run tests overnight without anyone clicking yes?", options: ["Turn off all questions on his laptop", "In a container with only the project and the test server", "Leave the office lights on", "Ask Claude to be careful"], answer: 1, why: "Freedom without isolation is a risk. In an isolated environment, mistakes can't spread.", concept: "Sandbox" },
  ],
};
