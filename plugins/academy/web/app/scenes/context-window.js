// Scene: tokens, and a context window that fills up until the oldest message falls out.

const X0 = 130; // left edge inside the window
const BLOCKS = {
  instr: { label: "instructions", w: 108, cls: "b-instr" },
  name: { label: "\"My name is Sam\"", w: 132, cls: "b-name" },
  report: { label: "report.pdf", w: 118, cls: "b-file" },
  chat: { label: "chat", w: 62, cls: "b-chat" },
  more: { label: "more chat", w: 92, cls: "b-chat" },
  ask: { label: "\"What's my name?\"", w: 140, cls: "b-ask" },
};

// Each state lists the blocks in view, left to right; `out` is a block falling out of the window.
const STATES = [
  { caption: "A model reads text as tokens: small chunks, often a word or part of one. \"Unbelievable\" could be three.", mood: "happy", chips: true, show: [] },
  { caption: "The context window is everything the model can see at once. It holds a fixed number of tokens.", mood: "think", show: [] },
  { caption: "Its instructions, your messages, its answers and any files you attach all fill it up.", mood: "happy", show: ["instr", "name", "report", "chat"] },
  { caption: "More chat arrives, and the window is full. The oldest message drops out, and the model can't see it any more.", mood: "oops", show: ["instr", "report", "chat", "more"], out: "name" },
  { caption: "Now you ask \"What's my name?\" Your name isn't in the window, so the model can't know it. That's \"forgetting\".", mood: "think", show: ["instr", "report", "chat", "more"], bubble: "I don't know your name.", out: "name" },
  { caption: "The fix: a fresh window with only what matters. Smaller, faster, cheaper, and it knows your name.", mood: "wow", show: ["instr", "name", "ask"], bubble: "Your name is Sam!", good: true },
];

export default {
  title: "The context window",
  steps: STATES.map((s) => ({ caption: s.caption, mood: s.mood })),
  markup: `<svg viewBox="0 0 640 300" class="scene-svg" role="img" aria-label="Messages filling a context window">
    <g class="sc-chips">
      <text x="320" y="70" class="sc-sentence" text-anchor="middle">"Unbelievable"</text>
      <text x="320" y="104" class="sc-label" text-anchor="middle">becomes tokens</text>
      ${[["un", 214, 62], ["believ", 286, 92], ["able", 388, 70]].map(([t, x, w]) => `<rect x="${x}" y="128" width="${w}" height="44" rx="10" class="sc-chip"/><text x="${x + w / 2}" y="157" class="sc-chip-text" text-anchor="middle">${t}</text>`).join("")}
    </g>
    <g class="sc-window sc-hidden">
      <text x="${X0}" y="104" class="sc-label">context window</text>
      <text x="598" y="104" class="sc-label sc-meter" text-anchor="end"></text>
      <rect x="${X0 - 10}" y="114" width="490" height="78" rx="14" class="sc-frame"/>
      ${Object.entries(BLOCKS).map(([id, b]) => `<g class="sc-block ${b.cls}" data-id="${id}" style="opacity:0"><rect x="0" y="126" width="${b.w}" height="54" rx="9"/><text x="${b.w / 2}" y="158" text-anchor="middle">${b.label}</text></g>`).join("")}
      <g class="sc-say sc-hidden"><rect x="360" y="216" width="236" height="44" rx="12" class="sc-reply-box"/><text x="478" y="243" class="sc-reply-text" text-anchor="middle"></text></g>
    </g>
  </svg>`,
  apply(svg, step) {
    const s = STATES[step];
    svg.querySelector(".sc-chips").classList.toggle("sc-hidden", !s.chips);
    svg.querySelector(".sc-window").classList.toggle("sc-hidden", !!s.chips);
    let x = X0;
    let used = 0;
    for (const g of svg.querySelectorAll(".sc-block")) {
      const id = g.dataset.id;
      const at = s.show.indexOf(id);
      g.classList.toggle("good", !!s.good);
      if (at >= 0) {
        const left = X0 + s.show.slice(0, at).reduce((sum, b) => sum + BLOCKS[b].w + 6, 0);
        g.style.transform = `translate(${left}px, 0px)`;
        g.style.opacity = "1";
        g.classList.remove("falling");
      } else if (s.out === id) {
        g.style.transform = `translate(${X0 - 140}px, 90px) rotate(-14deg)`;
        g.style.opacity = "0";
        g.classList.add("falling");
      } else {
        g.style.transform = `translate(${X0 + 520}px, 0px)`;
        g.style.opacity = "0";
      }
    }
    for (const id of s.show) used += BLOCKS[id].w + 6;
    x = Math.round((used / 470) * 100);
    svg.querySelector(".sc-meter").textContent = s.show.length ? `${Math.min(100, x)}% full` : "empty";
    const say = svg.querySelector(".sc-say");
    say.classList.toggle("sc-hidden", !s.bubble);
    say.querySelector("text").textContent = s.bubble || "";
  },
};
