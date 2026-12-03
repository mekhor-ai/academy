// Lesson: Tokens and context (AI basics, lesson 2)
// Builds on lesson 1 (a model predicts text, and only knows what it's given).

const REPORT = "Here is the full market report: sales grew in spring, prices rose in summer, competitors launched three products, customers asked for faster delivery, and the outlook for next year depends on supply costs.";

export default {
  id: "tokens-and-context",
  title: "Tokens and context",
  minutes: 12,
  learn: [
    {
      icon: "🧩",
      title: "Text comes in tokens",
      body: "A model doesn't read letters or whole sentences. It reads and writes **tokens**: small chunks of text, often a word or part of a word. *Unbelievable* might be three tokens: *un*, *believ*, *able*.",
    },
    {
      icon: "👀",
      title: "Context: everything it can see",
      body: "The **context** is everything the model sees when it writes a reply: its instructions, the whole conversation so far (your messages and its answers), and any files you attached.",
    },
    {
      icon: "🪟",
      title: "The context window has a limit",
      body: "The **context window** is the most the model can see at once, measured in tokens. It's big, but not endless. In a very long chat, the oldest parts no longer fit: apps drop them or squash them into a summary.",
    },
    {
      icon: "🫥",
      title: "Why it \"forgets\"",
      body: "The model doesn't remember. For every reply it reads the context again from the top. If something isn't in the context (it scrolled out, it was in another chat, or you never shared it), the model simply can't use it.",
    },
    {
      icon: "🎯",
      title: "More isn't always better",
      body: "Pasting everything \"just in case\" can make answers worse: the important part gets buried among things that don't matter. Give it what's **relevant** to the task, and start a fresh chat for a new task.",
    },
    {
      icon: "💸",
      title: "Tokens cost time and money",
      body: "Limits and prices are counted in tokens: what you send **and** what it writes back. A huge context is slower and costs more on every single message. Focused context is faster and cheaper.",
    },
  ],
  scene: "context-window",
  try: {
    kind: "context",
    title: "Fill a context window",
    intro: "A pretend chat with a very small context window, so you can watch it fill up. Real windows are thousands of times bigger, but they work the same way.",
    capacity: 60,
    chips: [
      "My name is Sam.",
      "My favourite colour is green.",
      REPORT,
      "Tell me a joke about cats.",
      "What's my name?",
      "What colour do I like?",
    ],
    tasks: [
      { id: "tokens", text: "Send a message and look at its **tokens**." },
      { id: "overflow", text: "Keep chatting until a message drops **out of the window**." },
      { id: "forgot", text: "Ask *What's my name?* once your name has dropped out." },
      { id: "fresh", text: "Start a **new chat**, give only what matters, and ask again." },
    ],
    done: "That's context in a nutshell: the model only sees what's in the window. Keep the window focused on what matters, and start fresh when the task changes.",
  },
  play: {
    kind: "sort",
    title: "Can it see it?",
    prompt: "You're chatting with an AI assistant. Can it use each of these right now?",
    buckets: [
      { id: "yes", label: "In its context" },
      { id: "no", label: "It can't see it" },
    ],
    items: [
      { text: "A document you attached to this chat a minute ago.", bucket: "yes", why: "Attached files are part of the context." },
      { text: "Something you told it in a different chat last week.", bucket: "no", why: "Each chat has its own context. Another chat isn't in it." },
      { text: "Your company wiki, which you never shared with it.", bucket: "no", why: "If it wasn't given to it, it isn't in the context." },
      { text: "Your previous message in this same, short chat.", bucket: "yes", why: "The conversation so far is in the context." },
      { text: "The very first message of a chat so long it no longer fits.", bucket: "no", why: "It dropped out of the context window (or was squashed into a summary)." },
      { text: "The app's own instructions to the model.", bucket: "yes", why: "Instructions are part of what the model sees for every reply." },
      { text: "What you meant, but didn't actually type.", bucket: "no", why: "It only sees what's written. Say what you mean." },
    ],
  },
  real: {
    command: "/academy:practice tokens-and-context",
    steps: [
      "In Claude Code, type `/academy:practice tokens-and-context`. Claude guides you through a short experiment.",
      "In a second window you'll start a fresh session, look at what fills its context with the `/context` command, then tell it something and watch the context grow.",
      "Then you'll clear the session with `/clear` and see that what you told it is gone.",
    ],
  },
};
