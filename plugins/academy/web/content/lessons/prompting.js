// Lesson: Prompting: say what you mean (AI basics, lesson 3)

export default {
  id: "prompting",
  title: "Prompting: say what you mean",
  minutes: 12,
  learn: [
    { icon: "🎯", title: "Say the goal, not just the task", body: "\"Write an email\" is a task. \"Write a short, friendly reminder to a client whose invoice is two weeks late, so they pay without feeling accused\" is a **goal**. The model can only aim at what you tell it." },
    { icon: "🧾", title: "Give the context it can't guess", body: "Who is it for? What happened before? Which facts must it use? The model knows nothing about your situation except what you put in the **context**, so give it the background and the material." },
    { icon: "📏", title: "Set the constraints", body: "Say the **limits**: length, format, tone, language, and what to avoid. \"Under 120 words, no legal threats, end with a question\" removes a lot of guessing." },
    { icon: "🖼️", title: "Show an example", body: "One **example** of what good looks like beats a paragraph describing it. Paste last year's email that worked, and say \"in this style\"." },
    { icon: "🔁", title: "Iterate: it's a conversation", body: "The first answer is a **draft**. Say exactly what to change (\"shorter, warmer, drop the second paragraph\"), or ask it to ask *you* questions first when the task is fuzzy." },
  ],
  scene: {
    title: "From vague to clear",
    nodes: [
      { id: "vague", x: 110, y: 90, icon: "🤷", label: "\"Write an email\"" },
      { id: "ai", x: 320, y: 150, icon: "🧠", label: "AI model" },
      { id: "meh", x: 530, y: 90, icon: "📄", label: "generic answer" },
      { id: "clear", x: 110, y: 220, icon: "🎯", label: "goal + context", w: 140 },
      { id: "good", x: 530, y: 220, icon: "✨", label: "useful answer" },
    ],
    states: [
      { caption: "A vague request goes in.", mood: "think", show: ["vague", "ai"], arrows: ["vague>ai"], packet: { from: "vague", to: "ai", text: "write an email" } },
      { caption: "The model fills every gap with a guess, so you get something generic.", mood: "oops", show: ["vague", "ai", "meh"], arrows: ["vague>ai", "ai>meh"], bad: ["meh"], packet: { from: "ai", to: "meh", text: "Dear Sir or Madam…" } },
      { caption: "Now say the goal, give the context, set the limits, and show an example.", mood: "happy", show: ["clear", "ai"], hot: ["clear"], arrows: ["clear>ai"], packet: { from: "clear", to: "ai", text: "goal · facts · limits" } },
      { caption: "Fewer gaps means fewer guesses, and an answer that fits.", mood: "wow", show: ["clear", "ai", "good"], hot: ["good"], arrows: ["clear>ai", "ai>good"], packet: { from: "ai", to: "good", text: "Hi Sam, a quick…" } },
      { caption: "Still not right? Say what to change. Prompting is a conversation, not a single shot.", mood: "happy", show: ["clear", "ai", "good"], arrows: ["clear>ai", "ai>good", "good>ai"], note: { at: "good", text: "\"Shorter, and warmer\"" } },
    ],
  },
  try: {
    kind: "terminal",
    title: "Fix a prompt",
    intro: "A pretend AI chat. You need a reminder for a client whose invoice is late, and you want them to stay a happy client.",
    window: "AI assistant",
    steps: [
      {
        type: "choose",
        say: "Which request will get the best first draft?",
        options: [
          { text: "Write an email about the invoice.", why: "No goal, no audience, no tone: the model has to guess everything." },
          { text: "Write a short, friendly reminder to Sam at Northwind, whose invoice #212 is two weeks late. They're a valued client: no threats, under 120 words.", right: true, why: "Goal, audience, facts and limits, all in two sentences." },
          { text: "WRITE A REALLY GOOD EMAIL!!!", why: "Shouting adds pressure, not information." },
        ],
        output: [{ kind: "claude", text: "Hi Sam, hope all's well! A quick note that invoice #212 is now two weeks past its due date..." }],
      },
      {
        type: "editor",
        say: "Build a clear prompt: pick the most useful words for each blank.",
        file: "prompt",
        template: "Write a {{length}} reminder in a {{tone}} tone for {{audience}}.\nUse these facts: {{facts}}.\nMatch the style of {{example}}.",
        blanks: [
          { id: "length", options: ["long", "120-word", "good"], answer: "120-word", hint: "A number is a constraint. \"Good\" isn't." },
          { id: "tone", options: ["friendly", "normal", "any"], answer: "friendly", hint: "Say the tone you actually want." },
          { id: "audience", options: ["someone", "Sam, a valued client", "the reader"], answer: "Sam, a valued client", hint: "Who is it for? Be specific." },
          { id: "facts", options: ["invoice #212, due 1 March", "the usual", "whatever you know"], answer: "invoice #212, due 1 March", hint: "The model can't guess your facts. Give them." },
          { id: "example", options: ["something nice", "last year's reminder (pasted below)", "the internet"], answer: "last year's reminder (pasted below)", hint: "A real example beats a description." },
        ],
      },
      {
        type: "choose",
        say: "The draft is fine, but a bit stiff. What's the best next message?",
        options: [
          { text: "Try again.", why: "It doesn't know what was wrong, so it'll just guess differently." },
          { text: "Make it warmer and shorter: drop the second paragraph and end with a question.", right: true, why: "Specific feedback on what to change: that's iterating." },
          { text: "Start a new chat and paste the same prompt.", why: "You'd lose the draft and get another guess." },
        ],
        output: [{ kind: "claude", text: "Hi Sam! Just a friendly nudge on invoice #212 (due 1 March). Could you let me know when we can expect it?" }],
      },
    ],
    done: "Goal, context, constraints, an example, then specific feedback. That's prompting. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Vague or clear?",
    prompt: "Is each request clear enough to get a good first answer?",
    buckets: [{ id: "clear", label: "Clear" }, { id: "vague", label: "Too vague" }],
    items: [
      { text: "Summarise this report.", bucket: "vague", why: "For whom, how long, which parts matter?" },
      { text: "Summarise the attached report in 5 bullet points for our CEO, focusing on costs.", bucket: "clear", why: "Audience, length, format and focus." },
      { text: "Make it better.", bucket: "vague", why: "Better how? Shorter, warmer, more formal?" },
      { text: "Rewrite this in plain English for customers with no technical background, under 100 words.", bucket: "clear", why: "Audience, style and a length limit." },
      { text: "Write a slogan like these three (pasted below), for our spring sale, without the word \"cheap\".", bucket: "clear", why: "Examples, a goal and a constraint." },
      { text: "Tell me about marketing.", bucket: "vague", why: "No goal at all." },
    ],
  },
  real: {
    command: "/academy:practice prompting",
    steps: [
      "In Claude Code, type `/academy:practice prompting`.",
      "You'll ask for the same small thing twice, once vaguely and once clearly, and compare the results.",
      "Then you'll let Claude interview you before it writes anything.",
    ],
  },
};
