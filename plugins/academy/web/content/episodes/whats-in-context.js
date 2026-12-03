// Episode for "What's in your context": The Slow Monday. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "whats-in-context",
  title: "The Slow Monday",
  intro: "Since last week, every Claude Code session on Priya's team feels sluggish, right from the first message. Nobody knows why. Watch closely: afterwards, you'll help find what's filling the window.",
  pass: 0.8,
  badge: { icon: "🧅", name: "Layer Peeler" },
  set: [{ type: "desk", id: "priya-desk", x: 340 }, { type: "door" }],
  cast: cast("priya", "leo", "sam"),
  beats: [
    { time: "09:20", do: [{ actor: "priya", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Monday, 9:20. Priya opens a fresh Claude Code session and asks a simple question. It takes ages." },
    { say: "priya", mood: "angry", pose: "type", fx: "anger", text: "A brand-new session, one short question, and it's already struggling. What's going on?" },
    { do: [{ actor: "leo", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }] },
    { say: "leo", mood: "thinking", pose: "explain", text: "Every reply, the model sees one big bundle: its instructions, every tool description, our CLAUDE.md, the chat, everything it's read. Let's see what's in yours.", mark: "bundle" },
    {
      say: "priya", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "Slash context... FORTY-EIGHT percent full before I've typed anything?!",
      screen: { kind: "terminal", title: "/context", lines: [{ text: "48% used · instructions 4% · tool descriptions 21% · CLAUDE.md 18% · messages 5%", kind: "warn" }] },
      mark: "slash-context",
    },
    { say: "leo", screen: null, mood: "neutral", pose: "point", text: "Three layers. Always loaded: instructions, tools, CLAUDE.md. On demand: skills, path rules, files. And what's made as you go: messages and tool output. Yours is stuffed before you start.", mark: "layers" },
    { do: [{ actor: "sam", enter: "door", walk: 770, face: "left", pose: "shrug", mood: "worried" }], others: { leo: { face: "right" } } },
    { say: "sam", mood: "worried", pose: "shrug", text: "That might be me. I pasted the whole API reference into CLAUDE.md last week. And I connected six tool servers, just in case." },
    { say: "priya", mood: "neutral", pose: "explain", text: "Everything always-on costs us in every single session. Move the API reference into a skill that loads when it's needed, and disconnect the servers we don't use.", mark: "curate" },
    { say: "sam", mood: "happy", pose: "type", text: "Done. Checking again...", screen: { kind: "terminal", title: "/context", lines: [{ text: "14% used before your first message", kind: "ok" }] } },
    { say: "priya", screen: null, mood: "happy", pose: "cheer", text: "Fourteen percent! And it's fast again." },
    { time: "15:00", narrate: "15:00. The same session, much later.", do: [{ actor: "priya", pose: "type", mood: "worried" }] },
    { say: "priya", mood: "worried", pose: "think", text: "Hmm, it's full again. All I did was run the test suite a few times.", mark: "output" },
    { say: "leo", mood: "thinking", pose: "explain", text: "Each run dumps four thousand lines of output into the context. Ask for just the failures, or send a subagent to read the log and report back." },
    { say: "sam", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Lean always-on layer, the rest on demand, and no giant logs. Got it!", others: { priya: { mood: "happy" }, leo: { mood: "happy", pose: "wave" } } },
    { narrate: "The end. Know what's in your context: check it with /context, keep what's always on lean, and watch out for big tool output." },
  ],
  questions: [
    { mark: "bundle", covers: ["Everything in one call"], q: "What does the model see for every reply, according to Leo?", options: ["Only your last message", "One bundle: instructions, tool descriptions, CLAUDE.md, the conversation and everything it has read", "Only the files you mention", "The whole internet"], answer: 1, why: "Everything goes into one call. That's why everything competes for the same window.", concept: "The bundle" },
    { mark: "slash-context", covers: ["See it with /context"], q: "How did Priya find out what was filling the window?", options: ["She guessed", "She asked IT", "She typed `/context`", "She restarted the laptop"], answer: 2, why: "/context shows what's using the window, and how much room is left.", concept: "/context" },
    { mark: "layers", covers: ["Three layers"], q: "Which of these is in the always-loaded layer?", options: ["Tool descriptions and CLAUDE.md", "A skill that matches the current task", "Your last message", "The test output from an hour ago"], answer: 0, why: "Instructions, tool descriptions and CLAUDE.md are always on; skills load on demand; messages and output are made as you go.", concept: "Layers" },
    { mark: "curate", covers: ["Curate what's always on"], q: "How did they get from 48% to 14%?", options: ["They bought a bigger plan", "They deleted CLAUDE.md completely", "They typed shorter messages", "They moved the API reference into an on-demand skill and disconnected unused tool servers"], answer: 3, why: "Keep the always-on layer lean; load the rest when needed.", concept: "Curating context" },
    { mark: "output", covers: ["Tool output adds up"], q: "Why did the session fill up again in the afternoon?", options: ["Each test run poured thousands of lines of output into the context", "The clock changed", "Sam reconnected the servers", "Claude got bored"], answer: 0, why: "Tool output is part of the context. Ask for summaries, or delegate big reads to a subagent.", concept: "Tool output" },
  ],
};
