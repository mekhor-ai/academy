// Episode for "What is a language model?": The Policy That Never Was.
// This episode is the lesson's test. Every learn card is acted out in a scene, and every question
// says which cards it covers (tests check that none is missed). Everyone here is made up.

const ASK = { from: "you", text: "What's the legal limit on remote-work days per week?" };

export default {
  lesson: "language-models",
  title: "The Policy That Never Was",
  intro: "Nadia from HR has 48 minutes to send a new policy to the whole company. Luckily, there's an AI assistant to help. Watch closely: afterwards, you'll help the team understand what went wrong.",
  pass: 0.8,
  badge: { icon: "🕵️", name: "Hallucination Hunter" },
  set: [{ type: "desk", id: "nadia-desk", x: 340 }, { type: "door" }],
  cast: {
    nadia: { name: "Nadia", role: "HR manager", look: { skin: "#e8b48f", hair: "long", hairColor: "#3b2216", shirt: "#e0675f" }, voice: { gender: "female", pitch: 1.15, rate: 1.05 } },
    ben: { name: "Ben", role: "IT support", look: { skin: "#8d5a3b", hair: "short", hairColor: "#1b1b1b", shirt: "#2fbf8f", pants: "#2e3550", glasses: true }, voice: { gender: "male", pitch: 0.95, rate: 1.05 } },
    grace: { name: "Grace", role: "CEO", look: { skin: "#f2cfb3", hair: "bun", hairColor: "#7a4a26", shirt: "#5b7cfa", pants: "#2b2a44" }, voice: { gender: "female", pitch: 0.85, rate: 1 } },
  },
  beats: [
    { time: "09:12", do: [{ actor: "nadia", at: 200, face: "right", pose: "type", mood: "neutral" }], narrate: "Monday, 9:12. Nadia from HR must send the new remote-work policy to all two hundred staff before ten o'clock." },
    { say: "nadia", mood: "thinking", pose: "think", text: "Writing this from scratch will take hours... I'll just ask the AI assistant." },
    { say: "nadia", mood: "neutral", pose: "type", text: "What's the legal limit on remote-work days per week?", screen: { kind: "chat", title: "AI assistant", lines: [ASK] } },
    { wait: 3200, screen: { kind: "chat", title: "AI assistant", lines: [ASK, { from: "ai", text: "By law, staff may work remotely **at most 3 days a week** (Remote Work Act 2019, section 4.2)." }] } },
    { say: "nadia", mood: "happy", pose: "cheer", fx: "sparkle", screen: null, text: "It even quotes the law! Copy, paste... and send to everyone. Done!" },

    { time: "09:47", narrate: "Thirty-five minutes later...", do: [{ actor: "nadia", pose: "type", mood: "happy" }] },
    { do: [{ actor: "ben", enter: "door", walk: 590, face: "left", pose: "phone", mood: "worried" }] },
    { say: "ben", mood: "worried", pose: "phone", text: "Nadia... Legal just called me. They can't find any Remote Work Act 2019. Anywhere." },
    { say: "nadia", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, camera: { zoom: 1.6, on: "nadia" }, text: "WHAT?! But it gave me the section number and everything!", mark: "made-up-law" },
    { say: "nadia", camera: null, mood: "worried", pose: "shrug", text: "How can it just make up a law? Doesn't it look things up?" },
    { say: "ben", mood: "thinking", pose: "explain", text: "No. It learned from a huge amount of text, and now it writes one small piece at a time, each time picking a likely next word. It predicts. It doesn't look anything up.", mark: "how-it-writes" },
    { say: "ben", mood: "neutral", pose: "point", text: "So a law name and a section number can sound perfectly right, and still be invented." },
    { say: "nadia", mood: "sad", pose: "facepalm", fx: "sweat", text: "And I sent it to two hundred people." },
    { say: "ben", mood: "happy", pose: "point", text: "Let's fix it. Ask again, but this time we check the answer." },
    { say: "nadia", mood: "worried", pose: "type", text: "Hang on. I asked the exact same question, and now it says two days, not three!", screen: { kind: "chat", title: "AI assistant", lines: [ASK, { from: "ai", text: "Employees may work remotely **up to 2 days a week**." }] }, mark: "two-answers" },
    { say: "ben", mood: "neutral", pose: "shrug", screen: null, text: "Same question, different answer. Each word is picked from odds, with a little chance in it. Fluent isn't the same as true." },

    { do: [{ actor: "grace", enter: "door", walk: 760, face: "left", pose: "hips", mood: "angry" }], others: { ben: { face: "right" } } },
    { say: "grace", mood: "angry", pose: "hips", fx: "anger", bubble: "shout", shake: true, text: "Nadia! Your email says holidays follow last year's rules. We changed them in March!", others: { ben: { mood: "worried" } } },
    { say: "nadia", mood: "worried", pose: "shrug", text: "The AI didn't know about the March change?", mark: "march" },
    { say: "ben", face: "left", mood: "thinking", pose: "explain", text: "It only knows what it read before its training cutoff, plus whatever we put in front of it. March isn't in there." },
    { say: "nadia", mood: "shocked", pose: "panic", text: "But I told it about March last week, in another chat!", mark: "memory" },
    { say: "ben", mood: "neutral", pose: "explain", text: "On its own, it remembers nothing between conversations. It only sees what's in the chat you're in right now." },

    {
      time: "10:30",
      narrate: "10:30. Take two. This time, Nadia attaches the real policy.",
      do: [{ actor: "nadia", pose: "type", mood: "neutral", face: "right" }],
      screen: { kind: "chat", title: "AI assistant", lines: [
        { from: "you", text: "📎 company-policy-2026.pdf. Using only this document: what are the remote-work and holiday rules?" },
        { from: "ai", text: "From the attached policy: up to **2 remote days** a week (page 3). Holiday rules were updated in **March** (page 5)." },
      ] },
    },
    { say: "nadia", mood: "happy", pose: "point", screen: null, text: "With the real document, it quotes the real pages. And this time I check before I hit send.", mark: "second-answer" },
    { say: "grace", mood: "happy", pose: "cheer", fx: "sparkle", text: "Good save. Send the correction, and teach that habit to the team.", others: { ben: { mood: "happy", pose: "wave" } } },
    { narrate: "The end. AI is a brilliant writer, but it predicts. Give it the facts, and check what matters.", others: { nadia: { pose: "cheer", mood: "laugh" } } },
  ],
  questions: [
    {
      mark: "how-it-writes",
      covers: ["AI that writes", "Its one job: what comes next"],
      q: "Ben explains how the assistant writes its answers. What does it actually do?",
      options: ["Looks each answer up in a database of facts", "Predicts the next small piece of text, again and again, from what it learned reading huge amounts of text", "Copies an answer someone wrote earlier", "Passes the question to a human expert"],
      answer: 1,
      why: "A language model learned from enormous amounts of text, and writes by predicting one small piece (a token) at a time.",
      concept: "How a language model writes",
    },
    {
      mark: "made-up-law",
      covers: ["Odds, not look-ups", "Sure, and still wrong"],
      q: "Why did the AI quote a law that doesn't exist?",
      options: ["It searched an old government database", "Nadia typed the question wrong", "It predicted text that sounded right: a hallucination", "The law was cancelled last week"],
      answer: 2,
      why: "It picks likely words; it doesn't look facts up. A confident, fluent answer can still be invented.",
      concept: "Hallucination",
    },
    {
      mark: "two-answers",
      covers: ["Why answers vary"],
      q: "Nadia asked the same question twice and got two different numbers. Why?",
      options: ["Each word is picked with a little chance (temperature), so answers can differ", "The AI changed its mind after talking to Ben", "The second answer is always the correct one", "Her internet connection was slow"],
      answer: 0,
      why: "That's sampling. Neither answer was checked against a source, so neither can be trusted yet.",
      concept: "Temperature and sampling",
    },
    {
      mark: "march",
      covers: ["What it knows, and when"],
      q: "Why didn't the AI know about the March holiday change?",
      options: ["It skips HR topics on purpose", "It only knows what it learned before its training cutoff, plus what it's given", "March changes are kept secret from AI", "It needed restarting"],
      answer: 1,
      why: "Anything after the training cutoff, or private to your company, has to be put in front of it.",
      concept: "Training cutoff",
    },
    {
      mark: "memory",
      covers: ["What it knows, and when"],
      q: "Nadia told the AI about March in another chat last week. Why didn't that help?",
      options: ["The AI forgot on purpose", "Last week's chat was deleted by IT", "On its own, a model remembers nothing between conversations: it only sees the current one", "It only remembers things typed in capital letters"],
      answer: 2,
      why: "Each conversation starts fresh. Apps can add memory by feeding notes back in, but the model itself doesn't remember.",
      concept: "Context",
    },
    {
      mark: "second-answer",
      covers: ["Sure, and still wrong"],
      q: "What made the second answer trustworthy?",
      options: ["Nadia asked more politely", "She asked it to sound more confident", "She typed in capital letters", "She gave it the real policy document, then checked the answer before sending"],
      answer: 3,
      why: "Give the model the facts, ask it to use them, and check what matters. That's the habit that saves the day.",
      concept: "Give it the facts",
    },
  ],
};
