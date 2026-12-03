// Episode for "One setup for everyone": Ten Developers, Ten Claudes. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "shared-setup",
  title: "Ten Developers, Ten Claudes",
  intro: "Ravi, the CTO, notices something odd: the same task, done by two developers with Claude, comes out completely different, and old mistakes keep coming back. Watch closely: afterwards, you'll help the team share one setup.",
  pass: 0.8,
  badge: { icon: "🤝", name: "Team Player" },
  set: [{ type: "room", kind: "meeting" }, { type: "desk", id: "priya-desk", x: 340 }, { type: "door" }],
  cast: cast("ravi", "priya", "omar"),
  beats: [
    { time: "10:00", do: [{ actor: "priya", at: 200, face: "right", pose: "type", mood: "worried" }, { actor: "ravi", at: 600, face: "left", pose: "hips", mood: "thinking" }], narrate: "Monday, 10:00. Ravi asked two developers for the same small change. He got two very different results." },
    { say: "ravi", mood: "thinking", pose: "hips", text: "Priya's version has tests and follows our naming. Omar's has neither, and it edited the generated files again. Same tool, same task!" },
    { say: "priya", mood: "worried", pose: "shrug", text: "Everyone has their own prompts and habits. We've got ten developers, so we've got ten different Claudes.", mark: "ten" },
    { do: [{ actor: "omar", enter: "door", walk: 780, face: "left", pose: "idle", mood: "neutral" }], others: { ravi: { face: "right" } } },
    { say: "omar", mood: "worried", pose: "shrug", text: "Nobody told me about the generated files. Or the naming. It's all in Priya's head, and in her personal settings." },
    { say: "ravi", face: "left", mood: "neutral", pose: "explain", text: "Then let's put the team's setup in the repository: the CLAUDE.md, the settings with permissions and hooks, the commands, the skills. Whoever clones the project gets the same Claude.", mark: "commit" },
    { say: "priya", mood: "thinking", pose: "think", text: "My own stuff too? I like very short answers, with no emojis.", mark: "personal" },
    { say: "ravi", mood: "neutral", pose: "point", text: "No. Personal preferences stay in your home folder. The shared setup is about the project, not anyone's taste." },
    { time: "15:00", narrate: "15:00. Omar has an idea.", do: [{ actor: "omar", pose: "type", mood: "happy" }] },
    { say: "omar", mood: "happy", pose: "explain", text: "I'll add a hook that blocks every git push, for safety! I'll just commit it straight to main." },
    { say: "priya", face: "right", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "Every push? That stops the whole team from working! Open a pull request first!", mark: "review" },
    { say: "ravi", face: "right", mood: "neutral", pose: "explain", text: "The setup changes everyone's day, so it gets reviewed like code. Maybe only block force pushes." },
    { say: "omar", mood: "thinking", pose: "think", text: "Should we write fifty rules now, to cover everything up front?", mark: "grow" },
    { say: "priya", mood: "happy", pose: "explain", text: "Start small. When the same mistake happens twice, add a rule for it. That's how it stays short and useful." },
    { say: "ravi", mood: "laugh", pose: "cheer", fx: "sparkle", text: "One setup, shared and reviewed. Ten developers, one Claude.", others: { priya: { mood: "happy", pose: "cheer" }, omar: { mood: "happy" } } },
    { narrate: "The end. Commit the team's setup, keep personal things personal, review changes like code, and grow it from real mistakes." },
  ],
  questions: [
    { mark: "ten", covers: ["Personal prompts don't scale"], q: "Why did the same task come out so differently?", options: ["Claude was random that day", "Everyone had their own prompts and habits: ten developers, ten different Claudes", "Omar's laptop was slower", "The task was unclear"], answer: 1, why: "Personal setups don't scale: results differ and lessons never spread.", concept: "Personal prompts" },
    { mark: "commit", covers: ["Commit the setup"], q: "What did Ravi propose?", options: ["A training course", "Ban Claude for juniors", "Put the team's setup in the repository, so everyone who clones it gets the same", "A weekly meeting"], answer: 2, why: "CLAUDE.md, settings, hooks, commands, skills and agents, committed with the project.", concept: "Shared setup" },
    { mark: "personal", covers: ["Personal stays personal"], q: "Where should Priya's \"short answers, no emojis\" preference go?", options: ["In her home folder's settings, not the shared files", "In the shared CLAUDE.md", "In a hook", "Nowhere"], answer: 0, why: "The shared setup is about the project; taste stays personal.", concept: "Personal settings" },
    { mark: "review", covers: ["Review it like code"], q: "What was wrong with Omar committing his hook straight to main?", options: ["Hooks can't be committed", "Nothing", "It was too short", "A setup change affects everyone, so it should go through a reviewed pull request"], answer: 3, why: "Review setup changes like code: here, review would narrow it to force pushes.", concept: "Review" },
    { mark: "grow", covers: ["Grow it from real mistakes"], q: "Should the team write fifty rules up front?", options: ["Yes, cover everything", "No: start small and add a rule when a real mistake happens twice", "Only on Fridays", "Only if Claude agrees"], answer: 1, why: "A setup grown from real problems stays short and useful.", concept: "Grow it" },
  ],
};
