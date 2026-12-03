// Episode for "Prompting": The Email That Started a War. Everyone here is made up.
import { cast } from "./cast.js";

const VAGUE = { from: "you", text: "Write an email about the late invoice." };

export default {
  lesson: "prompting",
  title: "The Email That Started a War",
  intro: "Lina from finance needs to chase a late payment from Northwind, their biggest client. She asks the AI assistant to write the email. Watch closely: afterwards, you'll help her work out what went wrong.",
  pass: 0.8,
  badge: { icon: "🎯", name: "Clear Communicator" },
  set: [{ type: "desk", id: "lina-desk", x: 340 }, { type: "door" }],
  cast: cast("lina", "nadia", "grace"),
  beats: [
    { time: "10:02", do: [{ actor: "lina", at: 200, face: "right", pose: "type", mood: "neutral" }], narrate: "Tuesday, 10:02. Northwind, the company's biggest client, is two weeks late paying an invoice. Lina from finance needs to chase it." },
    { say: "lina", mood: "neutral", pose: "type", text: "I'll keep it quick. Write an email about the late invoice.", screen: { kind: "chat", title: "AI assistant", lines: [VAGUE] }, mark: "vague" },
    { wait: 3200, screen: { kind: "chat", title: "AI assistant", lines: [VAGUE, { from: "ai", text: "**FINAL NOTICE.** Your account is seriously overdue. Failure to pay within 7 days will result in legal action." }] } },
    { say: "lina", screen: null, mood: "happy", pose: "cheer", text: "Firm and professional. Send!" },

    { time: "11:15", narrate: "An hour later...", do: [{ actor: "lina", pose: "type", mood: "happy" }] },
    { do: [{ actor: "grace", enter: "door", walk: 600, face: "left", pose: "phone", mood: "angry" }] },
    { say: "grace", mood: "angry", pose: "phone", bubble: "shout", fx: "anger", shake: true, camera: { zoom: 1.5, on: "grace" }, text: "LINA! Northwind's CEO just called me. Legal action?! They've been our client for ten years!" },
    { say: "lina", camera: null, mood: "shocked", pose: "panic", fx: "shout", text: "I only asked for an email about the invoice!" },
    { do: [{ actor: "nadia", enter: "door", walk: 760, face: "left", pose: "idle", mood: "thinking" }], others: { grace: { face: "right" } } },
    { say: "nadia", mood: "thinking", pose: "explain", text: "That's the problem. You gave it a task, but not the goal: get paid and keep a happy client.", mark: "goal" },
    { say: "nadia", mood: "neutral", pose: "point", text: "It didn't know Northwind is a ten-year client, or that this is the first reminder. It can't guess what you don't tell it.", mark: "context" },
    { say: "grace", mood: "worried", pose: "hips", text: "So how do we write the apology without making it worse?" },
    { say: "nadia", mood: "happy", pose: "explain", text: "Set the limits: short, warm, no threats, under a hundred words. And paste the reminder we sent last year. That one worked.", mark: "limits" },

    {
      time: "11:40",
      narrate: "11:40. Take two, with a proper prompt.",
      do: [{ actor: "lina", pose: "type", mood: "worried", face: "right" }],
      screen: { kind: "chat", title: "AI assistant", lines: [
        { from: "you", text: "Write a short, warm apology to Northwind's CEO, a client for ten years. Our reminder was far too harsh: no legal action is planned. Under 100 words. Match the style of last year's reminder (pasted below)." },
        { from: "ai", text: "Dear Ana, I'm sorry: our last email was far harsher than intended, and no action is planned..." },
      ] },
    },
    { say: "lina", screen: null, mood: "thinking", pose: "think", text: "Better. But it still sounds a bit stiff. Should I just press regenerate until I like it?", mark: "iterate" },
    { say: "nadia", mood: "neutral", pose: "explain", text: "Tell it what to change instead: warmer, and end by asking how we can help. The first answer is a draft." },
    { wait: 2600, screen: { kind: "chat", title: "AI assistant", lines: [{ from: "you", text: "Warmer please, and end by asking how we can help." }, { from: "ai", text: "...We truly value our ten years together. Is there anything we can do to make this easier?" }] } },
    { say: "grace", screen: null, mood: "happy", pose: "cheer", fx: "sparkle", text: "That's the one. Send it, and I'll call Ana myself.", others: { lina: { mood: "laugh", pose: "cheer" } } },
    { narrate: "The end. Say the goal, give the context, set the limits, show an example, and iterate with specific feedback." },
  ],
  questions: [
    { mark: "goal", covers: ["Say the goal, not just the task"], q: "Nadia says Lina gave a task but not a goal. What was the real goal?", options: ["Get paid, and keep a happy ten-year client", "Get an email out as fast as possible", "Sound as strict as possible", "Use fewer words than the AI"], answer: 0, why: "Say what you want to achieve, not just what to produce. The model aims at what you tell it.", concept: "Goal" },
    { mark: "context", covers: ["Give the context it can't guess"], q: "Why did the AI treat Northwind like a stranger?", options: ["It dislikes big clients", "It was never told they're a ten-year client getting a first reminder", "Lina's keyboard was broken", "AI always writes legal threats"], answer: 1, why: "The model only knows what's in the context. Background it can't guess has to be given.", concept: "Context" },
    { mark: "limits", covers: ["Set the constraints", "Show an example"], q: "Which addition did Nadia suggest to stop it going overboard again?", options: ["Ask the AI to try harder", "Send the email at night", "Limits (short, warm, no threats, under 100 words) plus last year's reminder as an example", "Use a different font"], answer: 2, why: "Constraints remove guesswork, and an example shows what good looks like.", concept: "Constraints and examples" },
    { mark: "iterate", covers: ["Iterate: it's a conversation"], q: "The second draft was close but stiff. What's the best move?", options: ["Press regenerate until something nicer appears", "Give up and write it by hand", "Start a new chat with the same prompt", "Tell it exactly what to change: warmer, end with an offer to help"], answer: 3, why: "Specific feedback turns a draft into the answer. Random retries are just new guesses.", concept: "Iterate" },
    { mark: "vague", covers: ["Say the goal, not just the task", "Set the constraints"], q: "Looking back at Lina's first request, what was missing?", options: ["Nothing: it was a perfect prompt", "Only a greeting", "The goal, the context and any limits: it was just a topic", "A question mark"], answer: 2, why: "\"An email about the late invoice\" is a topic. Everything important was left for the model to guess.", concept: "Vague prompts" },
  ],
};
