// Episode for "Your first session": Day One. Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "first-session",
  title: "Day One",
  intro: "It's Sam's first day as a developer, and the team uses Claude Code. Leo is supposed to show Sam the ropes, but he's in a meeting until eleven. Watch closely: afterwards, you'll help Sam get it right.",
  pass: 0.8,
  badge: { icon: "🌅", name: "Day One Developer" },
  set: [{ type: "desk", id: "sam-desk", x: 340 }, { type: "door" }],
  cast: cast("sam", "leo", "priya"),
  beats: [
    { time: "09:05", do: [{ actor: "sam", at: 200, face: "right", pose: "type", mood: "happy" }], narrate: "Monday, 9:05. Sam's first day. The laptop is set up and Claude Code is installed. How hard can it be?" },
    { say: "sam", mood: "happy", pose: "type", text: "Okay: open a terminal, type claude, sign in. Done! I'm in.", mark: "install" },
    {
      say: "sam", mood: "thinking", pose: "type", text: "Claude, where's the checkout code?",
      screen: { kind: "terminal", title: "~ (home folder)", lines: [{ text: "> Where's the checkout code?", kind: "you" }, { text: "I don't see a project here. This looks like your home folder: Downloads, Pictures, Documents…", kind: "" }] },
      mark: "folder",
    },
    { say: "sam", screen: null, mood: "worried", pose: "shrug", text: "Huh? It can't find the project." },
    { do: [{ actor: "priya", enter: "door", walk: 600, face: "left", pose: "idle", mood: "happy" }] },
    { say: "priya", mood: "happy", pose: "explain", text: "You started it in your home folder. It works on the folder you start it in. Go into the shop project first, then type claude." },
    { say: "sam", mood: "happy", pose: "type", text: "Got it. Now I'm in the project. Let's be ambitious: Claude, rewrite the whole checkout to be faster!", mark: "too-big" },
    { say: "priya", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "Whoa, whoa! On your first morning? You haven't even seen the code yet!" },
    { say: "priya", mood: "neutral", pose: "explain", text: "Ask it to explain the project first. Then give it one small task, with a way to check it.", mark: "explain-first" },
    {
      say: "sam", mood: "thinking", pose: "type", text: "Claude, explain how the checkout is organised.",
      screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "> Explain how the checkout is organised.", kind: "you" }, { text: "● Read(src/checkout/README.md)", kind: "tool" }, { text: "Checkout has three parts: cart, discounts and payment. Tests live in test/checkout.", kind: "" }] },
    },
    { say: "sam", screen: null, mood: "happy", pose: "point", text: "Okay, small task: add a test for the ten percent discount, then make it pass." },

    { time: "11:05", narrate: "11:05. Leo's back from his meeting.", do: [{ actor: "leo", enter: "door", walk: 770, face: "left", pose: "idle", mood: "happy" }], others: { priya: { face: "right" } } },
    {
      say: "sam", mood: "happy", pose: "type", text: "Look Leo, it keeps asking me things, so I just press yes. Yes, yes, yes!",
      screen: { kind: "terminal", title: "~/shop-api", lines: [{ text: "Claude wants to edit src/checkout/payment.js   [Yes] [No]", kind: "block" }, { text: "> yes", kind: "you" }] },
      mark: "review",
    },
    { say: "leo", screen: null, mood: "shocked", pose: "panic", camera: { zoom: 1.5, on: "leo" }, fx: "shout", text: "Wait! Why is it editing payment? You asked for a discount test!" },
    { say: "leo", camera: null, mood: "neutral", pose: "explain", text: "Those questions are your moment to review. Read what it wants to do. If it's wrong, say no and tell it what you want instead." },
    { say: "sam", mood: "worried", pose: "type", text: "No: stay in the discount files. Okay, now it's only touching discounts." },
    { say: "priya", mood: "happy", pose: "cheer", fx: "sparkle", text: "Right folder, explain first, small task, review every change. Welcome to the team, Sam!", others: { leo: { mood: "happy", pose: "wave" }, sam: { mood: "laugh", pose: "cheer" } } },
    { narrate: "The end. A good first session: start in the project, ask first, keep tasks small, and read before you accept." },
  ],
  questions: [
    { mark: "install", covers: ["Install and sign in"], q: "What did Sam need to do to start using Claude Code?", options: ["Install it, run `claude` in a terminal and sign in", "Write a configuration file by hand", "Ask IT for a special laptop", "Restart the computer twice"], answer: 0, why: "Install, type `claude`, sign in with a plan or API key: that's the setup.", concept: "Setup" },
    { mark: "folder", covers: ["Start in the right folder"], q: "Why couldn't Claude find the checkout code at first?", options: ["The code was deleted", "Claude was still loading", "Sam started it in the home folder, not the project folder", "Checkout code is secret"], answer: 2, why: "Claude Code works on the folder you start it in.", concept: "Starting folder" },
    { mark: "too-big", covers: ["Then one small, clear task"], q: "What was wrong with \"rewrite the whole checkout to be faster\"?", options: ["Nothing, it's a great first task", "It's huge and vague: hard to review, hard to check, hard to undo", "It was too polite", "Claude can't write code"], answer: 1, why: "Small, clear tasks with a way to check them are easy to review and undo.", concept: "Small tasks" },
    { mark: "explain-first", covers: ["Ask about the code first"], q: "What did Priya suggest Sam do before changing anything?", options: ["Read every file by hand", "Ask Claude to explain how the project is organised", "Delete the old tests", "Wait for Leo"], answer: 1, why: "Asking for an explanation first gives you and Claude the same picture.", concept: "Explain first" },
    { mark: "review", covers: ["Review before you accept"], q: "Claude asked to edit `payment.js` and Sam said yes without reading. What should Sam do instead?", options: ["Always say yes: it's faster", "Uninstall Claude Code", "Turn off all questions", "Read what it proposes, and say no and redirect if it's not what was asked"], answer: 3, why: "Permission prompts are where you review. Read first, then decide.", concept: "Review" },
  ],
};
