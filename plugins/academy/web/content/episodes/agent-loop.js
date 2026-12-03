// Episode for "From chatbot to agent": The Assistant With Hands. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "agent-loop",
  title: "The Assistant With Hands",
  intro: "Ben from IT has to find which of the office laptops still need a security update, by lunchtime. Today the company tries a new AI agent. Watch closely: afterwards, you'll explain to the team what happened.",
  pass: 0.8,
  badge: { icon: "🔄", name: "Loop Spotter" },
  set: [{ type: "desk", id: "ben-desk", x: 340 }, { type: "door" }],
  cast: cast("ben", "nadia", "grace"),
  beats: [
    { time: "09:30", do: [{ actor: "ben", at: 200, face: "right", pose: "type", mood: "thinking" }], narrate: "Wednesday, 9:30. Ben has until lunch to find every laptop that still needs this month's security update." },
    { say: "ben", mood: "thinking", pose: "type", text: "Let's ask the chatbot first. Which of our laptops still need the update?", screen: { kind: "chat", title: "Chatbot", lines: [{ from: "you", text: "Which of our laptops still need the security update?" }, { from: "ai", text: "I can't see your devices. Typically, you could check your device management console, then…" }] } },
    { say: "ben", screen: null, mood: "sad", pose: "shrug", text: "Helpful advice, but it can't actually look. It only talks.", mark: "chatbot" },
    { do: [{ actor: "nadia", enter: "door", walk: 600, face: "left", pose: "idle", mood: "happy" }] },
    { say: "nadia", mood: "happy", pose: "explain", text: "Try the new agent IT set up. It can read the inventory file and run the update check itself." },
    {
      say: "ben", mood: "neutral", pose: "type", text: "Okay, agent: which laptops still need the security update?",
      screen: { kind: "terminal", title: "Agent", lines: [
        { text: "> Which laptops still need the security update?", kind: "you" },
        { text: "● Read(inventory.csv)", kind: "tool" },
        { text: "● Run(check-updates --all)", kind: "tool" },
        { text: "7 of 42 laptops are missing update 2026-11", kind: "warn" },
      ] },
      mark: "acts",
    },
    { say: "ben", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "It read the file, ran the check, and found seven. In twenty seconds!" },
    { say: "nadia", mood: "thinking", pose: "think", text: "But how? The AI model can't touch our files, can it?", mark: "loop" },
    { say: "ben", mood: "happy", pose: "explain", text: "The model only asks. The agent app runs the tool, adds the result to the context, and the model reads it and asks for the next step. Round and round until it's done." },
    { say: "nadia", mood: "neutral", pose: "think", text: "So who actually decides what happens?", mark: "who" },
    { say: "ben", mood: "neutral", pose: "point", text: "I set the goal and approve. The app runs things and enforces the rules. The model does the thinking." },

    { do: [{ actor: "grace", enter: "door", walk: 770, face: "left", pose: "hips", mood: "neutral" }], others: { nadia: { face: "right" } } },
    { say: "grace", mood: "happy", pose: "explain", text: "Great. Have it email all seven owners and restart their laptops right now." },
    {
      say: "ben", mood: "worried", pose: "type", text: "Restart everyone's laptop in the middle of the morning? Let's see what it does.",
      screen: { kind: "terminal", title: "Agent", lines: [
        { text: "● Wants to run: restart-devices --all-7 --now", kind: "tool" },
        { text: "⚠ Permission needed: this restarts 7 laptops.   [Allow] [Deny]", kind: "block" },
      ] },
      mark: "guardrail",
    },
    { say: "ben", screen: null, mood: "thinking", pose: "point", camera: { zoom: 1.4, on: "ben" }, text: "It stopped and asked first. Because it can act, the app makes it ask before anything risky." },
    { say: "grace", camera: null, mood: "worried", pose: "facepalm", fx: "sweat", text: "Right. People would lose their work. Email them now, restart tonight." },
    { say: "ben", mood: "happy", pose: "type", text: "Deny the restart, allow the emails. Done.", screen: { kind: "terminal", title: "Agent", lines: [{ text: "✓ Sent 7 emails: \"Your laptop will restart at 19:00 for an update\"", kind: "ok" }] } },
    { say: "nadia", screen: null, mood: "laugh", pose: "cheer", text: "A chatbot talks. An agent does. And the app keeps it in line.", others: { grace: { mood: "happy", pose: "cheer" }, ben: { mood: "happy" } } },
    { narrate: "The end. Tools turn a chatbot into an agent: the model asks, the app acts and checks permissions, and you stay in charge." },
  ],
  questions: [
    { mark: "chatbot", covers: ["A chatbot only talks"], q: "Why couldn't the first chatbot tell Ben which laptops needed updates?", options: ["It was broken that morning", "It had no tools: it could only talk, not look at the devices", "Ben asked too politely", "The laptops were switched off"], answer: 1, why: "Text in, text out: without tools, a chatbot can only guess or give general advice.", concept: "Chatbot" },
    { mark: "acts", covers: ["An agent can act"], q: "What made the second assistant an agent?", options: ["A friendlier tone", "A bigger screen", "Tools: it could read the file and run the update check itself", "It was paid more"], answer: 2, why: "Give a model tools and it can look things up and do things: that's an agent.", concept: "Agent" },
    { mark: "loop", covers: ["The agent loop"], q: "How did the agent get from Ben's question to the answer?", options: ["The model asked for a tool, the app ran it and added the result, and it repeated until done", "It already knew the answer from its training", "Ben ran each command himself", "It guessed seven"], answer: 0, why: "That's the agent loop: request, run, add the result, read, repeat.", concept: "Agent loop" },
    { mark: "who", covers: ["Who does what"], q: "In Ben's setup, which part actually does the thinking?", options: ["The app", "The laptops", "Ben's keyboard", "The model: it reads the context and replies with text or a tool request"], answer: 3, why: "You set the goal and approve; the app runs tools and enforces rules; the model thinks.", concept: "Who does what" },
    { mark: "guardrail", covers: ["Power needs guardrails"], q: "Why did the agent stop before restarting the laptops?", options: ["It got tired", "The app requires permission for risky actions, so a human decides", "Restarting is impossible for agents", "Grace changed her mind first"], answer: 1, why: "Because agents act, the app's permissions and approvals keep you in control.", concept: "Guardrails" },
  ],
};
