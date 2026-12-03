// Episode for "Under the hood": Where Did My Data Go? Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "under-the-hood",
  title: "Where Did My Data Go?",
  intro: "A big new client asks for a security review before signing. Their first question: what happens to our data when your team uses AI? Ravi has until Friday to answer. Watch closely: afterwards, you'll help him get it right.",
  pass: 0.8,
  badge: { icon: "🔧", name: "Mechanic" },
  set: [{ type: "desk", id: "ben-desk", x: 340 }, { type: "door" }],
  cast: cast("ravi", "ben", "grace"),
  beats: [
    { time: "09:00", do: [{ actor: "ben", at: 200, face: "right", pose: "type", mood: "thinking" }, { actor: "ravi", at: 600, face: "left", pose: "hips", mood: "worried" }], narrate: "Wednesday, 9:00. The client's security questionnaire has forty questions. The first one is about AI." },
    { say: "ravi", mood: "worried", pose: "hips", text: "Ben, they ask what Claude Code keeps on our machines. Do we even know?" },
    { say: "ben", mood: "neutral", pose: "explain", text: "In each person's home folder, in dot claude: their settings, plugins, personal memory, and the transcripts of their sessions. That's how sessions can be resumed.", mark: "local" },
    { say: "ravi", mood: "thinking", pose: "think", text: "Transcripts. So those are private data too. Noted." },
    { do: [{ actor: "grace", enter: "door", walk: 780, face: "left", pose: "idle", mood: "thinking" }], others: { ravi: { face: "right" } } },
    { say: "grace", mood: "thinking", pose: "explain", text: "Can we promise them that none of their code ever leaves our laptops?", mark: "leaves" },
    { say: "ben", mood: "neutral", pose: "shrug", text: "No. To answer, the model must see the context: prompts, code it reads, command output. That goes to the model provider. Optional extras like telemetry we can switch off." },
    { say: "grace", mood: "worried", pose: "think", text: "And is it kept? Used for training?", mark: "terms" },
    { say: "ravi", face: "left", mood: "neutral", pose: "explain", text: "That depends on our plan and its terms. We're on a business plan, so I'll quote its data terms exactly, not guess." },
    { say: "ben", mood: "thinking", pose: "think", text: "One problem: two developers set their own settings to skip all permission questions. How do we stop that across the company?", mark: "layers" },
    { say: "ravi", mood: "neutral", pose: "point", text: "Managed settings. The organisation's layer sits on top of user, project and local settings, and it can't be overridden." },
    { say: "grace", face: "left", mood: "thinking", pose: "think", text: "Last question: the client's real customer data. How do we keep it from going anywhere?", mark: "minimum" },
    { say: "ben", mood: "happy", pose: "type", text: "Deny reading the data folder and the secrets, use the sandbox, switch off non-essential traffic. What never enters the context can never leave.", screen: { kind: "terminal", title: "managed settings", lines: [{ text: "deny: Read(./data/**), Read(./.env) · sandbox: on · non-essential traffic: off", kind: "ok" }] } },
    { say: "grace", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "Clear, honest answers. Send the questionnaire!", others: { ravi: { mood: "happy", pose: "cheer" }, ben: { mood: "happy" } } },
    { narrate: "The end. Know what's stored locally, how settings layer, what leaves your machine, your plan's terms, and how to keep sensitive data out of the context." },
  ],
  questions: [
    { mark: "local", covers: ["What lives on your machine"], q: "What does Claude Code keep in each person's home folder?", options: ["Nothing at all", "Settings, plugins, personal memory and session transcripts", "A copy of every website visited", "The company's database"], answer: 1, why: "~/.claude holds settings, plugins, memory and transcripts: private data worth knowing about.", concept: "Local data" },
    { mark: "leaves", covers: ["What leaves your machine"], q: "Why couldn't Grace promise that no code ever leaves the laptops?", options: ["The model must see the context to answer, so what it reads goes to the model provider", "Ben uploads everything", "Laptops are always online", "Claude copies the whole disk"], answer: 0, why: "Context goes to the provider; optional extras like telemetry can be switched off.", concept: "Data flow" },
    { mark: "terms", covers: ["Data rules depend on your account"], q: "How did Ravi answer whether data is kept or used for training?", options: ["\"Never, guaranteed\"", "\"Always\"", "He'd quote the data terms of their actual plan, not guess", "He didn't answer"], answer: 2, why: "Retention and training use depend on the plan and its terms.", concept: "Plan terms" },
    { mark: "layers", covers: ["Settings come in layers"], q: "How can the company stop developers from skipping all permission questions?", options: ["Ask them nicely", "Delete their settings every morning", "Use a bigger model", "Managed settings: the organisation's layer, on top of all others, can't be overridden"], answer: 3, why: "User, project, local and managed: the more specific wins, and managed sits on top.", concept: "Settings layers" },
    { mark: "minimum", covers: ["A minimum-data setup"], q: "How did Ben keep the client's real data from going anywhere?", options: ["Deny reading data and secrets, sandbox, non-essential traffic off", "A strong password on the laptop", "Asking Claude to forget it", "Working only at night"], answer: 0, why: "What never enters the context can never leave your machine.", concept: "Minimum data" },
  ],
};
