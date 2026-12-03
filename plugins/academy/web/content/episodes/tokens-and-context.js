// Episode for "Tokens and context": The Endless Chat.
// This episode is the lesson's test. Every learn card is acted out in a scene, and every question
// says which cards it covers (tests check that none is missed). Everyone here is made up.

const BRIEF = { from: "you", text: "Brief: our brand never says \"cheap\". Budget: 20k. Key findings attached (2 pages). Write the spring sale slogan." };

export default {
  lesson: "tokens-and-context",
  title: "The Endless Chat",
  intro: "Marco from marketing has been talking to the same AI chat all day, writing the spring campaign. It's nearly the weekend. Watch closely: afterwards, you'll help the team work out what went wrong.",
  pass: 0.8,
  badge: { icon: "🪟", name: "Window Watcher" },
  set: [{ type: "desk", id: "marco-desk", x: 340 }, { type: "door" }],
  cast: {
    marco: { name: "Marco", role: "Marketing lead", look: { skin: "#d9a066", hair: "short", hairColor: "#4a2c1a", shirt: "#f2a33a", pants: "#2e3550" }, voice: { gender: "male", pitch: 1.05, rate: 1.08 } },
    ben: { name: "Ben", role: "IT support", look: { skin: "#8d5a3b", hair: "short", hairColor: "#1b1b1b", shirt: "#2fbf8f", pants: "#2e3550", glasses: true }, voice: { gender: "male", pitch: 0.95, rate: 1.05 } },
    lina: { name: "Lina", role: "Finance manager", look: { skin: "#f5d0b5", hair: "long", hairColor: "#c9852f", shirt: "#b25fd6", pants: "#2b2a44" }, voice: { gender: "female", pitch: 1.05, rate: 1.05 } },
  },
  beats: [
    { time: "17:05", do: [{ actor: "marco", at: 200, face: "right", pose: "type", mood: "thinking" }], narrate: "Friday, 17:05. Marco from marketing has been in the same AI chat since nine this morning, writing the new campaign." },
    { say: "marco", mood: "thinking", pose: "type", text: "One last thing. Write the final slogan for the spring sale.", screen: { kind: "chat", title: "AI assistant", lines: [{ from: "you", text: "Write the final slogan for the spring sale." }] } },
    { wait: 3000, screen: { kind: "chat", title: "AI assistant", lines: [{ from: "you", text: "Write the final slogan for the spring sale." }, { from: "ai", text: "**Cheap prices, cheerful spring!** Big savings for everyone." }] } },
    { say: "marco", screen: null, mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, camera: { zoom: 1.6, on: "marco" }, text: "CHEAP?! I told it at nine o'clock: our brand never, ever says cheap!", mark: "forgot-rule" },

    { camera: null, do: [{ actor: "ben", enter: "door", walk: 590, face: "left", pose: "idle", mood: "neutral" }] },
    { say: "ben", mood: "thinking", pose: "think", text: "Since nine? That chat must be enormous by now. How long is it?" },
    { say: "marco", mood: "worried", pose: "shrug", text: "Eight hours. And I pasted the whole three-hundred-page market report. Twice." },
    { say: "ben", mood: "neutral", pose: "explain", text: "Everything in that chat is its context: your messages, its answers, and that report. The model reads all of it again before every single reply.", mark: "context" },
    { say: "ben", mood: "thinking", pose: "point", text: "But the context window has a limit. Your nine o'clock rule doesn't fit any more, so the app dropped it. The model simply can't see it." },
    { say: "marco", mood: "sad", pose: "facepalm", fx: "sweat", text: "So it didn't ignore me. It just couldn't see my rule any more." },
    { say: "marco", mood: "thinking", pose: "think", text: "And why are its answers so vague today? This morning it was sharp!", mark: "vague" },
    { say: "ben", mood: "neutral", pose: "explain", text: "Three hundred pages buried your question. Give it the two pages that matter, not the whole report." },

    { do: [{ actor: "lina", enter: "door", walk: 770, face: "left", pose: "hips", mood: "angry" }], others: { ben: { face: "right" } } },
    { say: "lina", mood: "angry", pose: "hips", fx: "anger", bubble: "shout", shake: true, text: "Marco! Our AI bill this week is three times the usual. What happened?", others: { ben: { mood: "worried" } }, mark: "bill" },
    { say: "ben", mood: "neutral", pose: "explain", text: "It's counted in tokens: small chunks of text, about a word or part of a word each. With that report in the chat, every message Marco sent carried hundreds of thousands of them.", mark: "tokens" },
    { say: "marco", face: "right", mood: "worried", pose: "shrug", text: "So I paid to send the whole report again, every time I asked a question." },
    { say: "marco", mood: "thinking", pose: "think", text: "Fine, I'll start a new chat. It'll still remember everything from today, right?", mark: "new-chat" },
    { say: "ben", mood: "happy", pose: "explain", text: "No. A new chat starts empty. So begin it with a short brief: the brand rules, the budget, and only the pages you need." },

    {
      time: "17:40",
      narrate: "17:40. A new chat, with a short brief.",
      do: [{ actor: "marco", pose: "type", mood: "neutral", face: "right" }],
      screen: { kind: "chat", title: "AI assistant (new chat)", lines: [BRIEF, { from: "ai", text: "**Fresh looks, fair prices: spring starts here.**" }] },
    },
    { say: "marco", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "No cheap, right on brand, and it answered in seconds!", mark: "fresh" },
    { say: "lina", mood: "happy", pose: "cheer", text: "And a short chat costs a fraction. Keep it focused, Marco!", others: { ben: { mood: "happy", pose: "wave" } } },
    { narrate: "The end. The model only sees what's in its context window. Keep it focused, and start fresh with a short brief." },
  ],
  questions: [
    {
      mark: "tokens",
      covers: ["Text comes in tokens"],
      q: "Ben says the bill is counted in tokens. What is a token?",
      options: ["A coin you buy to use the AI", "A small chunk of text, often a word or part of a word", "One full page of text", "A password for the AI"],
      answer: 1,
      why: "Models read and write text as tokens: small chunks, often a word or part of one.",
      concept: "Tokens",
    },
    {
      mark: "context",
      covers: ["Context: everything it can see"],
      q: "What was in the context of Marco's long chat?",
      options: ["Only his latest message", "Only the AI's own answers", "Everything in the chat: his messages, its answers, and the report he pasted", "Every chat anyone at the company has ever had"],
      answer: 2,
      why: "The context is everything the model sees for a reply: instructions, the conversation so far and any attached files.",
      concept: "Context",
    },
    {
      mark: "forgot-rule",
      covers: ["The context window has a limit"],
      q: "Why did the AI write \"cheap\" after Marco banned the word at nine?",
      options: ["It ignored him on purpose", "The chat outgrew the context window, so the nine o'clock rule dropped out of view", "Its training says cheap is a good word", "He spelled the rule wrong"],
      answer: 1,
      why: "The window holds a limited number of tokens. In a very long chat, the oldest parts get dropped or squashed into a summary.",
      concept: "Context window",
    },
    {
      mark: "new-chat",
      covers: ["Why it \"forgets\""],
      q: "Will Marco's new chat remember everything from today?",
      options: ["No: a new chat starts with an empty context, so give it a short brief", "Yes: the AI remembers every chat you've had", "Only the important parts carry over automatically", "Only if he asks it to remember"],
      answer: 0,
      why: "The model doesn't remember. It only reads what's in the current context, so put what matters there.",
      concept: "Why it forgets",
    },
    {
      mark: "vague",
      covers: ["More isn't always better"],
      q: "Why were the answers vague after Marco pasted the whole report?",
      options: ["The report was too short", "AI gets tired in the afternoon", "He should have pasted it a third time", "The important parts were buried among things that didn't matter: give it only the relevant pages"],
      answer: 3,
      why: "More context isn't better context. Relevant beats complete.",
      concept: "Relevant context",
    },
    {
      mark: "bill",
      covers: ["Tokens cost time and money"],
      q: "Why did the AI bill triple?",
      options: ["Every message carried the huge report again, and cost is counted in the tokens sent and written", "AI prices go up on Fridays", "Lina's calculator is broken", "Long slogans cost more than short ones"],
      answer: 0,
      why: "Usage is measured in tokens, both in and out. A huge context costs more, and is slower, on every message.",
      concept: "Token cost",
    },
  ],
};
