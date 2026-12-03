# Coach guide: maps of your code

**Goal:** the learner gets a Mermaid map of a small project, then a script that regenerates it.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/maps/` with three tiny "services" as folders
   (`web/`, `orders/`, `billing/`), each with an `index.js` that imports from another
   (`web` → `orders` → `billing`).
2. **A map.** Have the learner ask: *Draw a Mermaid map of how these services depend on each other,
   in docs/map.md.* Do it. Show the file and explain: text, reviewable, readable by an agent.
3. **A generator.** Have them ask: *Write scripts/make-map.js that rebuilds docs/map.md by reading
   the imports.* Write it (Node, no dependencies) and run it.
4. **Change and regenerate.** Add a fourth folder `email/` imported by `orders/`. Run the script
   again and show the map updated by itself.
5. **Wrap up** as the practice rules say: write expensive knowledge down, the right zoom level, text
   diagrams, generate don't draw.
