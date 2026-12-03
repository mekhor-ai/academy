// Scene: how a language model writes, one word at a time.

const BARS_1 = [
  { word: "mat", p: 0.62 },
  { word: "sofa", p: 0.21 },
  { word: "roof", p: 0.09 },
  { word: "moon", p: 0.02 },
];
const BARS_2 = [
  { word: ".", p: 0.46 },
  { word: "and", p: 0.31 },
  { word: "while", p: 0.12 },
  { word: "because", p: 0.06 },
];

const STATES = [
  { caption: "A language model has read a huge amount of text: books, websites, code.", books: true, sentence: "", mood: "happy" },
  { caption: "You give it the start of a sentence.", sentence: "The cat sat on the", mood: "think" },
  { caption: "It rates every word that could come next. These are odds, not facts.", sentence: "The cat sat on the", bars: BARS_1, mood: "think" },
  { caption: "It picks one, usually a likely one, and adds it.", sentence: "The cat sat on the mat", bars: BARS_1, pick: 0, mood: "happy" },
  { caption: "Then it predicts again. This time it picked the second choice: that bit of chance is the temperature.", sentence: "The cat sat on the mat and", bars: BARS_2, pick: 1, mood: "wow" },
  { caption: "One piece at a time, a whole answer appears. It never looked anything up: it predicted.", sentence: "The cat sat on the mat and fell asleep.", mood: "happy" },
];

export default {
  title: "How a language model writes",
  steps: STATES.map((s) => ({ caption: s.caption, mood: s.mood })),
  markup: `<svg viewBox="0 0 640 300" class="scene-svg" role="img" aria-label="A language model predicting the next word">
    <rect x="22" y="104" width="96" height="96" rx="20" class="sc-actor" />
    <text x="70" y="160" class="sc-actor-icon" text-anchor="middle">🧠</text>
    <text x="70" y="222" class="sc-label" text-anchor="middle">AI model</text>
    <g class="sc-books">
      ${[0, 1, 2, 3, 4].map((i) => `<rect x="${150 + i * 26}" y="${70 - (i % 2) * 8}" width="20" height="${64 + (i % 2) * 8}" rx="3" class="sc-book b${i}" />`).join("")}
      <text x="212" y="160" class="sc-label" text-anchor="middle">billions of pages</text>
    </g>
    <rect x="140" y="28" width="470" height="52" rx="12" class="sc-card sc-sentence-box" />
    <text x="160" y="61" class="sc-sentence"></text>
    <g class="sc-bars"></g>
  </svg>`,
  apply(svg, step) {
    const s = STATES[step];
    svg.querySelector(".sc-books").classList.toggle("sc-hidden", !s.books);
    svg.querySelector(".sc-sentence-box").classList.toggle("sc-hidden", !s.sentence);
    const sentence = svg.querySelector(".sc-sentence");
    sentence.textContent = s.sentence ? `${s.sentence}${s.sentence.endsWith(".") ? "" : " …"}` : "";
    const bars = svg.querySelector(".sc-bars");
    bars.innerHTML = "";
    (s.bars || []).forEach((b, i) => {
      const y = 108 + i * 42;
      const picked = s.pick === i;
      bars.insertAdjacentHTML(
        "beforeend",
        `<text x="236" y="${y + 21}" class="sc-word${picked ? " picked" : ""}" text-anchor="end">${b.word === "." ? "(full stop)" : b.word}</text>
         <rect x="250" y="${y + 4}" width="340" height="24" rx="6" class="sc-track" />
         <rect x="250" y="${y + 4}" width="0" height="24" rx="6" class="sc-bar${picked ? " picked" : ""}" data-w="${Math.max(6, b.p * 340)}" />
         <text x="${258 + Math.max(6, b.p * 340)}" y="${y + 21}" class="sc-pct">${Math.round(b.p * 100)}%</text>`,
      );
    });
    requestAnimationFrame(() =>
      bars.querySelectorAll(".sc-bar").forEach((r) => r.setAttribute("width", r.dataset.w)),
    );
  },
};
