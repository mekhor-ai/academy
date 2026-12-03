// Lesson: What is a language model? (AI basics, lesson 1)
// Written for someone who has never thought about how AI works.

export const corpus = `the cat sat on the mat. the cat sat on the sofa. the cat sat on the mat and fell asleep.
the dog sat on the mat. the dog ran to the park. the dog ran to the door. the cat ran to the kitchen.
the cat likes fish. the cat likes the sun. the dog likes the park.
i like coffee in the morning. i like tea in the evening. i like coffee with milk. i like to read in the evening.
the robot writes code. the robot writes tests. the robot writes code in the morning.
the robot reads the code and finds a bug. the robot fixes the bug. the robot fixes the tests.
the sun is warm today. the sun is bright in the morning. the rain is cold today.
the park is quiet in the morning. the park is busy in the evening.
the code is clean. the code has a bug. the tests are green. the tests are red.
we drink coffee and write code. we fix the bug and run the tests.
the tests are green and the robot is happy. the cat is happy in the sun. the dog is happy in the park.`;

export default {
  id: "language-models",
  title: "What is a language model?",
  minutes: 12,
  learn: [
    {
      icon: "📚",
      title: "AI that writes",
      body: "When you chat with an AI assistant like Claude, you're talking to a **language model**: a program that learned from an enormous amount of text, such as books, websites and code.",
    },
    {
      icon: "➡️",
      title: "Its one job: what comes next",
      body: "Given the text so far, a language model predicts the most likely next piece of text (a **token**: a word or part of a word). It adds that piece, then predicts again. A whole answer is built this way, one small piece at a time.",
    },
    {
      icon: "🎲",
      title: "Odds, not look-ups",
      body: "For *\"The cat sat on the…\"* it might rate **mat** as very likely, **sofa** as possible and **moon** as unlikely, then pick from those odds. It doesn't look the answer up anywhere: it predicts what text usually comes next.",
    },
    {
      icon: "🫣",
      title: "Sure, and still wrong",
      body: "Because it predicts text that *sounds* right, a model can write a fluent, confident answer that is false. This is called a **hallucination**. The cure: give it the facts it needs, and check anything that matters.",
    },
    {
      icon: "🌡️",
      title: "Why answers vary",
      body: "There's a little chance in every pick, controlled by a setting called **temperature**. Ask the same question twice and you may get two different answers that are both fine.",
    },
    {
      icon: "🧠",
      title: "What it knows, and when",
      body: "A model learned from text up to a date, its **training cutoff**. On its own it remembers nothing between conversations: it only sees what's in front of it right now. Apps add memory by feeding notes back in. That \"what it can see\" is called **context**, and it's the next lesson.",
    },
  ],
  scene: "next-word",
  try: {
    kind: "tiny-model",
    title: "Play with a tiny language model",
    intro: "This is a real (very small) language model running in your browser. It learned from a few dozen simple sentences. Real models learned from billions of pages, but they work the same way: predict the next word, again and again.",
    corpus,
    starters: ["the cat", "the robot", "i like", "the tests are"],
    unknownExample: "pizza",
    tasks: [
      { id: "pick", text: "Build a sentence yourself: click a suggested word 3 times." },
      { id: "cold", text: "Set the temperature to 0 and press **Let it write**. Are the three versions the same?" },
      { id: "hot", text: "Turn the temperature up to 1 or more and press **Let it write** again. What changed?" },
      { id: "unknown", text: "Type a word it never read, like *pizza*. What can it predict?" },
    ],
    done: "You've seen the core of every language model: predictions from what it has read, a dial for randomness, and no idea about anything it never saw.",
  },
  play: {
    kind: "sort",
    title: "Fact or myth?",
    prompt: "Sort each statement about language models.",
    buckets: [
      { id: "fact", label: "Fact" },
      { id: "myth", label: "Myth" },
    ],
    items: [
      { text: "It builds an answer by predicting one piece of text at a time.", bucket: "fact", why: "That's the whole trick, repeated many times per answer." },
      { text: "It looks up every answer in a giant database of facts.", bucket: "myth", why: "It predicts likely text. Some apps add a search step, but the model itself predicts." },
      { text: "It can sound completely sure and still be wrong.", bucket: "fact", why: "Fluent isn't the same as true: that's a hallucination." },
      { text: "On its own, it remembers all your past conversations.", bucket: "myth", why: "It only sees what's in the current context. Memory features work by feeding notes back in." },
      { text: "The same question can get a different answer each time.", bucket: "fact", why: "There's some chance in each pick (temperature)." },
      { text: "It knows about events after its training cutoff.", bucket: "myth", why: "Not unless that information is given to it, for example through a web search tool." },
    ],
  },
  real: {
    command: "/academy:practice language-models",
    steps: [
      "In Claude Code, type `/academy:practice language-models`. Claude walks you through three small experiments.",
      "Ask for the same short story twice, in two fresh sessions, and compare. Different stories, same question: that's sampling.",
      "Ask about something made up and watch how a good model handles not knowing. (These experiments work in the claude.ai app too.)",
    ],
  },
};
