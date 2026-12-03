// Mek, the academy's guide: a small robot whose face follows the mood of the moment.

const EYES = {
  happy: `<path d="M35 52 q6 -8 12 0" /><path d="M53 52 q6 -8 12 0" />`,
  neutral: `<circle cx="41" cy="50" r="4.5" class="mek-fill" /><circle cx="59" cy="50" r="4.5" class="mek-fill" />`,
  think: `<circle cx="41" cy="50" r="4.5" class="mek-fill" /><path d="M54 50 h10" />`,
  oops: `<path d="M37 46 l8 8 M45 46 l-8 8" /><path d="M55 46 l8 8 M63 46 l-8 8" />`,
  wow: `<circle cx="41" cy="50" r="6" /><circle cx="59" cy="50" r="6" />`,
};

export function mekMarkup(mood = "happy", size = 72, x, y) {
  const pos = x != null ? ` x="${x}" y="${y}"` : "";
  return `<svg class="mek mek-${mood}" viewBox="0 0 100 100" width="${size}" height="${size}"${pos} aria-hidden="true">
    <line x1="50" y1="12" x2="50" y2="26" class="mek-antenna" />
    <circle cx="50" cy="10" r="5" class="mek-light" />
    <rect x="9" y="44" width="10" height="18" rx="5" class="mek-ear" />
    <rect x="81" y="44" width="10" height="18" rx="5" class="mek-ear" />
    <rect x="16" y="24" width="68" height="58" rx="24" class="mek-body" />
    <rect x="25" y="36" width="50" height="30" rx="15" class="mek-visor" />
    <g class="mek-eyes">${EYES[mood] || EYES.happy}</g>
    <path d="M42 74 q8 5 16 0" class="mek-mouth" />
  </svg>`;
}

export function mek(mood, size) {
  const wrap = document.createElement("span");
  wrap.className = "mek-wrap";
  wrap.innerHTML = mekMarkup(mood, size);
  return wrap;
}

// Mek with a speech bubble.
export function mekSays(html, mood = "happy") {
  const box = document.createElement("div");
  box.className = "mek-says";
  box.append(mek(mood, 56));
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = html;
  box.append(bubble);
  return box;
}
