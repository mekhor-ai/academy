// Episode for "Maps of your code": Where Does This Even Go? Everyone here is made up.
import { cast } from "./cast.js";

export default {
  lesson: "maps",
  title: "Where Does This Even Go?",
  intro: "Ravi, the CTO, has noticed something: every Claude session on the team starts with twenty minutes of reading files, just to work out how the services connect. Watch closely: afterwards, you'll help draw a map that stays true.",
  pass: 0.8,
  badge: { icon: "🗺️", name: "Mapmaker" },
  set: [{ type: "desk", id: "priya-desk", x: 340 }, { type: "door" }],
  cast: cast("priya", "ravi", "sam"),
  beats: [
    { time: "11:00", do: [{ actor: "priya", at: 200, face: "right", pose: "type", mood: "worried" }], narrate: "Tuesday, 11:00. Priya asks Claude to add a field to customer orders. First, it starts exploring." },
    { say: "priya", mood: "worried", pose: "type", text: "Twenty minutes, fifty files read, and it's still working out which service owns orders. Like every session.", screen: { kind: "terminal", title: "~/shop", lines: [{ text: "● Read ● Read ● Read ● Read ● Read … (50 files)", kind: "tool" }] }, mark: "expensive" },
    { do: [{ actor: "ravi", enter: "door", walk: 600, face: "left", pose: "idle", mood: "thinking" }], screen: null },
    { say: "ravi", mood: "thinking", pose: "explain", text: "It remembers nothing between sessions, so it rediscovers the whole system every time. Write that knowledge down once: a map, in the repository.", mark: "map" },
    { do: [{ actor: "sam", enter: "door", walk: 770, face: "left", pose: "cheer", mood: "happy" }], others: { ravi: { face: "right" } } },
    { say: "sam", mood: "laugh", pose: "cheer", fx: "sparkle", text: "Already done! I drew a gorgeous diagram of every class and every function. It's a PNG. Two hundred boxes!", mark: "png" },
    { say: "ravi", mood: "neutral", pose: "explain", text: "Two problems. Every class is the code level: too much for the question which service owns orders. That's the container level: apps, databases, and how they connect.", mark: "zoom" },
    { say: "priya", face: "right", mood: "neutral", pose: "point", text: "And a PNG can't be reviewed in a pull request, or read easily by Claude. Write it as text, as a Mermaid diagram in the repository." },
    { time: "16:00", narrate: "Three weeks later.", do: [{ actor: "priya", pose: "type", mood: "worried", face: "right" }] },
    { say: "priya", mood: "shocked", pose: "panic", bubble: "shout", fx: "shout", shake: true, text: "Claude just sent orders to the old billing service! We deleted it two weeks ago!", mark: "stale" },
    { say: "sam", mood: "sad", pose: "facepalm", fx: "sweat", text: "The map still shows it. Nobody updated the map after the merge." },
    { say: "ravi", mood: "thinking", pose: "explain", text: "Maps go stale, and the agent trusts what it reads. Don't draw the map: generate it from the code, with a script that reads the routes, imports and migrations.", mark: "generate" },
    { say: "sam", mood: "happy", pose: "type", text: "Asked Claude to write the generator. It runs after every merge now.", screen: { kind: "terminal", title: "~/shop", lines: [{ text: "✓ scripts/make-map.js → docs/map.md (regenerated)", kind: "ok" }, { text: "web → orders → billing-v2 · orders → orders-db", kind: "" }] } },
    { say: "priya", screen: null, mood: "laugh", pose: "cheer", fx: "sparkle", text: "One file instead of fifty, and always true. New sessions start working in seconds.", others: { ravi: { mood: "happy", pose: "cheer" }, sam: { mood: "happy" } } },
    { narrate: "The end. Write expensive knowledge down as a map, at the right zoom level, as text, and generate it so it never goes stale." },
  ],
  questions: [
    { mark: "expensive", covers: ["Some facts are expensive to find"], q: "Why did every session start with twenty minutes of reading?", options: ["The code was badly formatted", "Working out how services connect takes many file reads, and the agent repeats it every session", "Priya asked it to read everything", "The laptop was slow"], answer: 1, why: "Some knowledge is expensive to rediscover, and agents remember nothing between sessions.", concept: "Expensive knowledge" },
    { mark: "map", covers: ["Write it down once: a map"], q: "What did Ravi propose?", options: ["Buy faster laptops", "Use a bigger model", "Write the knowledge down once, as a map kept in the repository", "Stop using Claude"], answer: 2, why: "A map lets the agent read one file instead of fifty.", concept: "Maps" },
    { mark: "zoom", covers: ["Pick the zoom level"], q: "\"Which service owns orders?\" Which zoom level answers that?", options: ["Containers: the apps and databases, and how they connect", "Code: every class and function", "None", "The colour of the boxes"], answer: 0, why: "C4 zooms from system context to containers, components and code. Pick the level the question needs.", concept: "C4 levels" },
    { mark: "png", covers: ["Diagrams as code"], q: "What was the other problem with Sam's PNG?", options: ["PNGs are too colourful", "It was too small", "It had no title", "An image can't be reviewed in a pull request or easily read by the agent: text diagrams can"], answer: 3, why: "Diagrams as code (like Mermaid) are versioned, reviewed and readable.", concept: "Diagrams as code" },
    { mark: "generate", covers: ["Generate, don't draw"], q: "How did they stop the map going stale again?", options: ["A reminder to update it", "A script that regenerates the map from the code after every merge", "Deleting the map", "Asking Sam to be careful"], answer: 1, why: "Generate maps from the code itself, and regenerate often.", concept: "Generated maps" },
  ],
};
