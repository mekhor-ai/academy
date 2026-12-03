// Episode for "The implementation loop": The Big Bang Commit. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "implementation-loop",
  title: "The Big Bang Commit",
  intro: "Leo has a pull request to review from Sam: one commit, forty files, three thousand lines. He's been staring at it for an hour. Watch closely: afterwards, you'll help the team build in a way people can actually review.",
  pass: 0.8,
  badge: { icon: "👣", name: "Step Taker" },
  set: [{ type: "desk", id: "leo-desk", x: 340 }, { type: "door" }],
  cast: cast("leo", "sam", "priya"),
  beats: [
    { time: "11:00", do: [{ actor: "leo", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Thursday, 11:00. Leo is reviewing Sam's pull request: the whole gift card feature, in one go." },
    { say: "leo", mood: "angry", pose: "facepalm", fx: "sweat", text: "Forty files, one commit. Something broke the invoices, and I can't even tell which change did it.", mark: "big-bang" },
    { do: [{ actor: "sam", enter: "door", walk: 600, face: "left", pose: "shrug", mood: "worried" }] },
    { say: "sam", mood: "worried", pose: "shrug", text: "Claude wrote it all in twenty minutes. Isn't that the point?" },
    { say: "leo", mood: "neutral", pose: "explain", text: "Writing is fast. Checking is the slow part. Build in small steps: one change at a time, each with one command that checks it.", mark: "small" },
    { do: [{ actor: "priya", enter: "door", walk: 770, face: "left", pose: "idle", mood: "neutral" }], others: { sam: { face: "right" } } },
    { say: "priya", mood: "neutral", pose: "explain", text: "And after each step: run the tests, and if you accept it, commit it. Every step becomes a safe point to go back to.", mark: "commit" },
    { time: "14:00", narrate: "14:00. Sam starts again, step by step.", do: [{ actor: "sam", face: "right", pose: "idle", mood: "thinking" }] },
    { say: "leo", mood: "thinking", pose: "point", text: "Tests tell us if it works. Let's add a validator too: a subagent that checks each step against the spec.", mark: "validator" },
    { say: "sam", mood: "happy", pose: "explain", text: "Step one: gift card balance. Tests pass, the validator says it matches rule one. Accept, commit. Step two..." },
    { say: "sam", mood: "shocked", pose: "panic", fx: "shout", text: "Wait, Claude stopped! It says: the expiry test can't pass with this design. Should I change the test?", mark: "stop" },
    { say: "priya", mood: "happy", pose: "explain", text: "That's a stop condition, exactly as we agreed. A test needs changing, so it asks instead of guessing. Good." },
    { say: "leo", mood: "neutral", pose: "explain", text: "And it's your call, Sam: accept, ask for changes, or roll back. At every step.", mark: "decide" },
    { time: "17:00", narrate: "17:00. Five small, reviewed, committed steps.", do: [{ actor: "sam", pose: "cheer", mood: "happy" }] },
    { say: "priya", mood: "neutral", pose: "point", text: "One last thing: a final review of the whole branch, to see how the steps fit together." },
    { say: "leo", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Five commits I can actually read, and the invoices still work. That's a pull request I can approve!", others: { priya: { mood: "happy" }, sam: { mood: "laugh", pose: "cheer" } } },
    { narrate: "The end. Small steps, checked and committed one by one, a validator against the spec, stop conditions, and you deciding." },
  ],
  questions: [
    { mark: "big-bang", covers: ["Small steps"], q: "Why was Leo's review so hard?", options: ["Forty files in one commit: impossible to see which change broke the invoices", "The code was in another language", "Leo was tired", "The pull request was empty"], answer: 0, why: "Agents write fast; checking is the bottleneck. Small steps make checking possible.", concept: "Small steps" },
    { mark: "small", covers: ["Small steps"], q: "What does Leo say is the slow part when building with an agent?", options: ["Writing the code", "Checking it", "Installing tools", "Naming variables"], answer: 1, why: "So each step should come with one command that checks it.", concept: "Checking is the bottleneck" },
    { mark: "commit", covers: ["Check every step, commit every step"], q: "Why commit after every accepted step?", options: ["Commits are free", "Git requires it", "Each step becomes a safe point you can return to", "To look busy"], answer: 2, why: "Check, accept, commit: a trail of safe points.", concept: "Commit each step" },
    { mark: "validator", covers: ["A second reviewer"], q: "What question does the validator answer that the tests don't?", options: ["Is it fast?", "Who wrote it?", "Does it compile?", "Is this step what the spec says, not just does it work?"], answer: 3, why: "A validator subagent checks each step against the spec.", concept: "Validator" },
    { mark: "stop", covers: ["Stop conditions"], q: "Claude stopped and asked about the expiry test. What happened?", options: ["A crash", "An agreed stop condition fired: a test needed changing, so it asked instead of guessing", "It ran out of tokens", "It was lunchtime"], answer: 1, why: "Agree in advance when the agent must stop and ask.", concept: "Stop conditions" },
    { mark: "decide", covers: ["You decide"], q: "Who decides what happens at each step?", options: ["The validator", "Claude", "You: accept, ask for changes, or roll back, then a final review at the end", "Nobody, it's automatic"], answer: 2, why: "The loop keeps a human decision at every step.", concept: "You decide" },
  ],
};
