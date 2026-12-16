// A data-driven scene: boxes (nodes), arrows between them, and a message that travels along an
// arrow. A lesson describes it as plain data, and each state is one moment Mek narrates:
//
//   scene: {
//     title, nodes: [{ id, x, y, icon, label, w? }],          // x, y = centre, in a 640 x 300 box
//     states: [{ caption, mood, show: ["a", "b"] | "*", hot: ["a"], arrows: ["a>b"],
//                packet: { from: "a", to: "b", text, bad? }, note: { at: "b", text } }],
//   }
//
// On a phone a 640-wide diagram shrinks to half size and its labels become unreadable, so with
// { portrait: true } the same scene is drawn on its side: left-to-right becomes top-to-bottom.

const BOX_H = 70;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Where everything goes. Landscape: the 640 x 300 box the lessons are written in. Portrait: x and y
// swap, and the long axis is squeezed a little so the scene isn't taller than a phone screen.
export function flowLayout(def, { portrait = false } = {}) {
  const [X0, W, H] = portrait ? [-35, 375, 460] : [0, 640, 300];
  const place = (n) => (portrait ? { ...n, x: n.y, y: Math.round(n.x * 0.65 + 20) } : n);
  const nodes = Object.fromEntries(def.nodes.map((n) => [n.id, { w: 118, ...place(n) }]));
  if (portrait) spreadRows(Object.values(nodes), X0, W);
  return { X0, W, H, nodes, boxHeight: BOX_H };
}

// On its side, boxes that were stacked in a column end up in a row, closer together than they are
// wide. Where boxes in a row would overlap, spread the whole row evenly across the width (slimmer
// if needed), keeping their order.
function spreadRows(list, X0, W) {
  const rows = [];
  for (const n of [...list].sort((a, b) => a.y - b.y)) {
    const row = rows.find((r) => r.some((m) => Math.abs(m.y - n.y) < BOX_H));
    row ? row.push(n) : rows.push([n]);
  }
  const GAP = 8;
  for (const row of rows) {
    row.sort((a, b) => a.x - b.x);
    const clash = row.some((n, i) => i && row[i - 1].x + row[i - 1].w / 2 + GAP > n.x - n.w / 2);
    if (!clash) continue;
    const slot = (W - GAP * (row.length + 1)) / row.length;
    row.forEach((n, i) => {
      n.w = Math.min(n.w, slot);
      n.x = X0 + GAP + i * (slot + GAP) + slot / 2;
    });
  }
}

export function flowScene(def, { portrait = false } = {}) {
  const { X0, W, H, nodes } = flowLayout(def, { portrait });
  const pairs = [...new Set(def.states.flatMap((s) => s.arrows || []))];

  const arrowLine = (pair) => {
    const [a, b] = pair.split(">").map((id) => nodes[id]);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const pad = (n) => Math.min(n.w / 2, BOX_H / 2) + 10;
    const x1 = a.x + (dx / len) * pad(a);
    const y1 = a.y + (dy / len) * pad(a);
    const x2 = b.x - (dx / len) * pad(b);
    const y2 = b.y - (dy / len) * pad(b);
    return `<line class="fl-arrow" data-pair="${pair}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#fl-head)"/>`;
  };

  return {
    title: def.title,
    steps: def.states.map((s) => ({ caption: s.caption, mood: s.mood || "happy" })),
    markup: `<svg viewBox="${X0} 0 ${W} ${H}" class="scene-svg${portrait ? " portrait" : ""}" role="img" aria-label="${esc(def.title)}">
      <defs><marker id="fl-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" class="fl-head"/></marker></defs>
      ${pairs.map(arrowLine).join("")}
      ${Object.values(nodes).map((n) => `<g class="fl-node" data-id="${n.id}">
        <rect x="${n.x - n.w / 2}" y="${n.y - BOX_H / 2}" width="${n.w}" height="${BOX_H}" rx="14"/>
        <text x="${n.x}" y="${n.y - 4}" class="fl-icon" text-anchor="middle">${esc(n.icon || "")}</text>
        <text x="${n.x}" y="${n.y + 24}" class="fl-label" text-anchor="middle">${esc(n.label)}</text></g>`).join("")}
      <g class="fl-packet" style="opacity:0"><rect x="-70" y="-17" width="140" height="34" rx="10"/><text x="0" y="6" text-anchor="middle"></text></g>
      <g class="fl-note" style="opacity:0"><rect x="-110" y="-20" width="220" height="40" rx="12"/><text x="0" y="6" text-anchor="middle"></text></g>
    </svg>`,
    apply(svg, step) {
      const s = def.states[step];
      const show = s.show === "*" ? Object.keys(nodes) : s.show || [];
      for (const g of svg.querySelectorAll(".fl-node")) {
        g.classList.toggle("sc-hidden", !show.includes(g.dataset.id));
        g.classList.toggle("hot", (s.hot || []).includes(g.dataset.id));
        g.classList.toggle("bad", (s.bad || []).includes(g.dataset.id));
      }
      for (const line of svg.querySelectorAll(".fl-arrow")) line.classList.toggle("sc-hidden", !(s.arrows || []).includes(line.dataset.pair));

      const packet = svg.querySelector(".fl-packet");
      if (s.packet) {
        const a = nodes[s.packet.from];
        const b = nodes[s.packet.to];
        packet.querySelector("text").textContent = s.packet.text;
        packet.classList.toggle("bad", !!s.packet.bad);
        packet.style.transition = "none";
        packet.style.transform = `translate(${a.x}px, ${a.y - 52}px)`;
        packet.style.opacity = "1";
        void packet.getBoundingClientRect();
        packet.style.transition = "";
        packet.style.transform = `translate(${b.x}px, ${b.y - 52}px)`;
      } else packet.style.opacity = "0";

      const note = svg.querySelector(".fl-note");
      if (s.note) {
        const n = nodes[s.note.at];
        note.querySelector("text").textContent = s.note.text;
        const x = Math.min(X0 + W - 115, Math.max(X0 + 115, n.x));
        note.style.transform = `translate(${x}px, ${Math.min(H - 24, n.y + 66)}px)`;
        note.style.opacity = "1";
      } else note.style.opacity = "0";
    },
  };
}
