// Lesson: Maps of your code (Context engineering, lesson 4)

export default {
  id: "maps",
  title: "Maps of your code",
  minutes: 13,
  learn: [
    { icon: "🔦", title: "Some facts are expensive to find", body: "Which service calls which? Where does customer data live? Working that out means reading many files, and an agent does it **again in every session**, because it remembers nothing." },
    { icon: "🗺️", title: "Write it down once: a map", body: "A **map** is that knowledge written down: a short document of how the system fits together, kept in the repository. The agent reads one file instead of fifty." },
    { icon: "🔭", title: "Pick the zoom level", body: "The **C4 model** zooms in four steps: the system and its users, the containers (apps, databases), the components inside one app, and the code. Give the reader the level the task needs." },
    { icon: "📝", title: "Diagrams as code", body: "Draw diagrams as **text** (for example Mermaid) in the repository, not as images. Text diagrams are versioned, reviewed in the same pull request, and readable by the agent." },
    { icon: "⚙️", title: "Generate, don't draw", body: "Maps go stale with every merge, and an agent trusts what it reads. So **generate** them from the code (routes, imports, database migrations) with a script, and regenerate often." },
  ],
  scene: {
    title: "A map that stays true",
    nodes: [
      { id: "code", x: 100, y: 150, icon: "📚", label: "the code" },
      { id: "script", x: 300, y: 70, icon: "⚙️", label: "map generator", w: 140 },
      { id: "map", x: 300, y: 230, icon: "🗺️", label: "map.md (Mermaid)", w: 150 },
      { id: "agent", x: 520, y: 150, icon: "✳️", label: "Claude" },
    ],
    states: [
      { caption: "Without a map, Claude reads dozens of files every session to learn how things connect.", mood: "oops", show: ["code", "agent"], arrows: ["agent>code"], packet: { from: "code", to: "agent", text: "reads 50 files…" } },
      { caption: "A map writes that knowledge down once, as text in the repository.", mood: "happy", show: ["code", "map", "agent"], arrows: ["map>agent"], hot: ["map"], packet: { from: "map", to: "agent", text: "orders → billing" } },
      { caption: "But a hand-drawn map goes stale with every merge, and Claude believes it.", mood: "oops", show: ["code", "map", "agent"], bad: ["map"], note: { at: "map", text: "calls a deleted service!" } },
      { caption: "So generate it from the code itself, with a script that reads routes, imports and migrations.", mood: "think", show: "*", arrows: ["code>script", "script>map"], hot: ["script"], packet: { from: "script", to: "map", text: "regenerated" } },
      { caption: "Regenerate on every merge, and the map stays true. Claude reads one file instead of fifty.", mood: "wow", show: "*", arrows: ["code>script", "script>map", "map>agent"] },
    ],
  },
  try: {
    kind: "terminal",
    title: "Make a map",
    intro: "A simulated project with three services.",
    project: "~/shop",
    steps: [
      {
        type: "choose",
        say: "A new teammate asks: what are our apps and databases, and how do they talk? Which C4 level answers that?",
        options: [
          { text: "Containers: the apps and databases, and how they connect.", right: true, why: "That's exactly the container level." },
          { text: "Code: every class and function.", why: "Far too detailed for that question." },
          { text: "Nothing: they should read the code.", why: "That's the expensive search a map saves." },
        ],
      },
      {
        type: "choose",
        say: "How should the map be stored?",
        options: [
          { text: "A nice PNG made in a drawing tool, emailed around.", why: "Images can't be reviewed line by line, and the agent can't easily read or update them." },
          { text: "A Mermaid diagram in `docs/map.md`, in the repository.", right: true, why: "Text: versioned, reviewed in pull requests, readable by the agent." },
          { text: "In someone's head.", why: "That's the problem a map solves." },
        ],
        output: [{ kind: "file", text: "Saved docs/map.md\n  web → orders → billing\n  orders → orders-db" }],
      },
      {
        type: "prompt",
        say: "Ask Claude to write a script that regenerates the map from the code.",
        suggestions: ["Write a script that generates docs/map.md from our routes and imports"],
        accept: ["script", "generat", "regenerat"],
        hint: "Ask for a script that generates the map.",
        output: [
          { kind: "tool", text: "Write(scripts/make-map.js)" },
          { kind: "ok", text: "✓ scripts/make-map.js reads routes and imports and rewrites docs/map.md" },
          { kind: "claude", text: "Run it after every merge (or in CI), so the map never goes stale." },
        ],
        after: "Don't ask for a map once: ask for the thing that makes the map.",
      },
    ],
    done: "Write expensive knowledge down, pick the right zoom level, keep diagrams as text, and generate them so they stay true. Now try it for real below.",
  },
  play: {
    kind: "sort",
    title: "Which zoom level?",
    prompt: "Which C4 level answers each question best?",
    buckets: [{ id: "context", label: "System context" }, { id: "containers", label: "Containers" }, { id: "components", label: "Components" }],
    items: [
      { text: "Who uses our shop, and which outside systems do we talk to?", bucket: "context", why: "The big picture: the system, its users and neighbours." },
      { text: "Which apps and databases do we run, and how do they connect?", bucket: "containers", why: "Apps, services and databases: the container level." },
      { text: "What are the main parts inside the orders service?", bucket: "components", why: "Inside one container: components." },
      { text: "Do we depend on an outside payment provider?", bucket: "context", why: "An outside system: context level." },
      { text: "Which service owns the customer database?", bucket: "containers", why: "Services and data stores: containers." },
      { text: "How do the cart and discount modules inside checkout work together?", bucket: "components", why: "Parts inside one app: components." },
    ],
  },
  real: {
    command: "/academy:practice maps",
    steps: [
      "In Claude Code, type `/academy:practice maps`.",
      "You'll ask Claude for a Mermaid map of a small practice project.",
      "Then for a script that regenerates the map, and you'll watch it update after a change.",
    ],
  },
};
