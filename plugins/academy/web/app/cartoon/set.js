// The sets for episodes: 960 x 540, people stand on y 470. An episode's `set` lists its props:
//   { type: "room", kind: "office" | "meeting" | "kitchen" }   (office when left out)
//   { type: "desk", id, x }   the workstation; its screen is the ".monitor" the player lights up
//   { type: "door" }          the door on the right, with its sign
// Everything is drawn in code, so it scales to any screen and needs no image files.

export const W = 960;
export const H = 540;
export const FLOOR = 470;

const OUTLINE = `stroke="rgba(40,30,50,.35)" stroke-width="1.4"`;

export function officeMarkup(props = []) {
  const room = props.find((p) => p.type === "room")?.kind || "office";
  const back = room === "meeting" ? meetingWall() : room === "kitchen" ? kitchenWall() : officeWall();
  const desks = props.filter((p) => p.type === "desk").map((d) => (room === "meeting" ? meetingTable(d) : room === "kitchen" ? barTable(d) : deskMarkup(d))).join("");
  const door = props.some((p) => p.type === "door");
  return `${defs()}<g clip-path="url(#ep-room)">
  <rect width="${W}" height="400" fill="url(#ep-wall)"/>
  ${back}
  ${clock()}
  ${pendant(room === "kitchen" ? 330 : 360)}${pendant(room === "kitchen" ? 650 : 690)}
  ${floor(room)}
  ${door ? doorMarkup() : ""}
  ${desks}
  <rect width="${W}" height="${H}" fill="url(#ep-vignette)" pointer-events="none"/></g>`;
}

function defs() {
  return `<defs>
    <clipPath id="ep-room"><rect width="${W}" height="${H}"/></clipPath>
    <linearGradient id="ep-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe9df"/><stop offset="1" stop-color="#ddd4c6"/></linearGradient>
    <linearGradient id="ep-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98c63"/><stop offset="1" stop-color="#85603f"/></linearGradient>
    <linearGradient id="ep-tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd7d6"/><stop offset="1" stop-color="#bcc6c4"/></linearGradient>
    <linearGradient id="ep-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5ec"/><stop offset=".7" stop-color="#cfe6f5"/><stop offset="1" stop-color="#f3e3cf"/></linearGradient>
    <linearGradient id="ep-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2a77b"/><stop offset="1" stop-color="#b3865c"/></linearGradient>
    <linearGradient id="ep-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9ced6"/><stop offset=".5" stop-color="#eef1f5"/><stop offset="1" stop-color="#b7bdc7"/></linearGradient>
    <linearGradient id="ep-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8ecf2" stop-opacity=".75"/><stop offset="1" stop-color="#b9d4de" stop-opacity=".55"/></linearGradient>
    <radialGradient id="ep-glow"><stop offset="0" stop-color="#fff3d1" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d1" stop-opacity="0"/></radialGradient>
    <radialGradient id="ep-vignette" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#1a1226" stop-opacity="0"/><stop offset="1" stop-color="#1a1226" stop-opacity=".38"/></radialGradient>
  </defs>`;
}

// ---------- shared pieces ----------

function windowMarkup(x, y, w, h) {
  const buildings = [[0.04, 0.5, 0.14], [0.2, 0.32, 0.16], [0.38, 0.56, 0.12], [0.52, 0.4, 0.17], [0.71, 0.62, 0.12], [0.85, 0.46, 0.13]];
  const city = buildings
    .map(([bx, by, bw]) => {
      const X = x + bx * w;
      const Y = y + by * h;
      const BW = bw * w;
      const lights = [];
      for (let r = Y + 8; r < y + h - 8; r += 12) for (let c = X + 5; c < X + BW - 6; c += 9) if ((r * 7 + c * 3) % 5 > 1) lights.push(`<rect x="${c.toFixed(1)}" y="${r.toFixed(1)}" width="4" height="5" fill="#fdf3c4" opacity=".75"/>`);
      return `<rect x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${BW.toFixed(1)}" height="${(y + h - Y).toFixed(1)}" fill="#7f93b3"/>${lights.join("")}`;
    })
    .join("");
  const slats = Array.from({ length: 7 }, (_, i) => `<rect x="${x}" y="${y + i * 9}" width="${w}" height="7" fill="#f4efe6"/><path d="M${x} ${y + i * 9 + 7} h${w}" stroke="rgba(0,0,0,.12)"/>`).join("");
  return `<g>
    <rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="3" fill="#f8f5ef" ${OUTLINE}/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ep-sky)"/>
    <ellipse cx="${x + w * 0.3}" cy="${y + h * 0.28}" rx="22" ry="7" fill="#fff" opacity=".7"/><ellipse cx="${x + w * 0.38}" cy="${y + h * 0.25}" rx="14" ry="6" fill="#fff" opacity=".7"/>
    ${city}
    ${slats}
    <path d="M${x + w / 2} ${y} V${y + h}" stroke="#f8f5ef" stroke-width="6"/>
    <path d="M${x + w - 14} ${y} V${y + 66}" stroke="#d9d0c2" stroke-width="1.5"/><circle cx="${x + w - 14}" cy="${y + 68}" r="2.5" fill="#d9d0c2"/>
    <rect x="${x - 16}" y="${y + h + 8}" width="${w + 32}" height="9" rx="2" fill="#f8f5ef" ${OUTLINE}/>
    <path d="M${x} ${y + h} L${x - 60} 470 L${x + w + 160} 470 L${x + w} ${y + h}Z" fill="#fff8e6" opacity=".07"/>
  </g>`;
}

function clock() {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    return `<path d="M${(480 + Math.sin(a) * 23).toFixed(1)} ${(78 - Math.cos(a) * 23).toFixed(1)} L${(480 + Math.sin(a) * 27).toFixed(1)} ${(78 - Math.cos(a) * 27).toFixed(1)}" stroke="#5a5266" stroke-width="${i % 3 ? 1.2 : 2.4}"/>`;
  }).join("");
  return `<g class="ep-clock"><circle cx="482" cy="81" r="33" fill="rgba(0,0,0,.08)"/><circle cx="480" cy="78" r="33" fill="#2f2a3a"/><circle cx="480" cy="78" r="29" fill="#fbf9f5"/>${ticks}
    <rect x="458" y="70" width="44" height="18" rx="3" fill="#ece6dc"/><text x="480" y="84" text-anchor="middle" class="ep-time">09:00</text></g>`;
}

function pendant(x) {
  return `<g><circle cx="${x}" cy="60" r="120" fill="url(#ep-glow)"/><path d="M${x} 0 V30" stroke="#3a3446" stroke-width="2"/>
    <path d="M${x - 26} 52 Q${x - 24} 30 ${x} 30 Q${x + 24} 30 ${x + 26} 52Z" fill="#2f2a3a"/><ellipse cx="${x}" cy="52" rx="26" ry="4" fill="#1f1b28"/><ellipse cx="${x}" cy="54" rx="12" ry="3" fill="#fff6d8"/></g>`;
}

function floor(room) {
  const planks = room === "kitchen"
    ? Array.from({ length: 13 }, (_, i) => `<path d="M${i * 80} 400 L${i * 80 - (i - 6) * 26} 540" stroke="rgba(0,0,0,.1)"/>`).join("") + [418, 444, 478, 520].map((y) => `<path d="M0 ${y} H${W}" stroke="rgba(0,0,0,.1)"/>`).join("")
    : [412, 428, 448, 472, 502, 536].map((y, i) => `<path d="M0 ${y} H${W}" stroke="rgba(0,0,0,.13)"/>${Array.from({ length: 7 }, (_, j) => `<path d="M${(j * 150 + i * 63) % W} ${y} v${[12, 16, 20, 24, 30, 34][i] ?? 20}" stroke="rgba(0,0,0,.1)"/>`).join("")}`).join("");
  const rug = room === "office" ? `<path d="M150 446 L560 446 L600 516 L110 516Z" fill="#5d5a86" opacity=".55"/><path d="M162 452 L550 452 L584 510 L126 510Z" fill="none" stroke="#e8dcc6" stroke-width="2" opacity=".5"/>` : "";
  return `<rect y="400" width="${W}" height="140" fill="${room === "kitchen" ? "#cdbfa9" : "url(#ep-floor)"}"/>${planks}${rug}
    <rect y="390" width="${W}" height="12" fill="#f8f5ef"/><path d="M0 402 H${W}" stroke="rgba(0,0,0,.18)"/>`;
}

function doorMarkup() {
  return `<g>
    <rect x="812" y="172" width="126" height="230" fill="#f8f5ef" ${OUTLINE}/>
    <rect x="822" y="182" width="106" height="218" fill="#9b7049"/>
    <path d="M822 182 h106 v218" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/>
    ${[200, 240, 280, 320, 360].map((y) => `<path d="M830 ${y} q48 6 92 0" stroke="rgba(0,0,0,.08)" fill="none"/>`).join("")}
    <rect x="838" y="196" width="18" height="120" rx="2" fill="url(#ep-glass)" stroke="#7a5638"/>
    <rect x="874" y="210" width="44" height="18" rx="3" fill="#2f2a3a"/><text x="896" y="223" text-anchor="middle" class="ep-sign">MEETING</text>
    <rect x="906" y="290" width="8" height="20" rx="3" fill="#cfd3da"/><rect x="896" y="296" width="20" height="5" rx="2.5" fill="url(#ep-steel)"/>
    <rect x="792" y="276" width="12" height="18" rx="2" fill="#fbf9f5" ${OUTLINE}/>
  </g>`;
}

function plant(x, y, s = 1) {
  const leaves = [[-34, -70], [-20, -96], [0, -108], [22, -94], [36, -66], [-10, -60], [14, -58]]
    .map(([dx, dy], i) => `<path d="M${x} ${y} Q${x + dx * 0.4 * s} ${y + dy * 0.6 * s} ${x + dx * s} ${y + dy * s} Q${x + dx * 0.7 * s} ${y + dy * 0.4 * s} ${x} ${y}Z" fill="${i % 2 ? "#4f8a5b" : "#3d7449"}"/>`)
    .join("");
  return `<g>${leaves}<path d="M${x - 20 * s} ${y} H${x + 20 * s} L${x + 15 * s} ${y + 44 * s} H${x - 15 * s}Z" fill="#d9cdbb" ${OUTLINE}/><path d="M${x - 20 * s} ${y + 6 * s} H${x + 20 * s}" stroke="rgba(0,0,0,.12)" stroke-width="2"/></g>`;
}

function frame(x, y, w, h, art) {
  return `<g><rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="rgba(0,0,0,.12)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#2f2a3a"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="#f6f1e7"/>${art}</g>`;
}

// ---------- rooms ----------

function officeWall() {
  return `<rect x="262" y="0" width="250" height="400" fill="#b8c7b5"/>
    ${windowMarkup(40, 72, 196, 170)}
    ${frame(292, 120, 78, 96, `<circle cx="331" cy="158" r="20" fill="#e0a458"/><path d="M304 204 Q320 176 338 196 T362 190 V204Z" fill="#4f7a6a"/>`)}
    ${frame(384, 140, 58, 76, `<rect x="396" y="152" width="34" height="22" fill="#c8504a" opacity=".8"/><rect x="396" y="178" width="22" height="26" fill="#3f6f9a" opacity=".8"/>`)}
    <g>
      <rect x="556" y="100" width="236" height="140" rx="4" fill="#fdfdfb" stroke="#b9bec8" stroke-width="5"/>
      <g stroke="#3f6f9a" stroke-width="2.2" fill="none" stroke-linecap="round">
        <rect x="578" y="122" width="46" height="26" rx="4"/><rect x="664" y="122" width="46" height="26" rx="4"/><rect x="620" y="184" width="46" height="26" rx="4"/>
        <path d="M624 135 H660 l-6 -4 M660 135 l-6 4 M687 148 L652 182 l1 -7 M652 182 l7 -1"/>
      </g>
      <path d="M582 130 h30 M670 130 h30 M626 192 h30" stroke="#c8504a" stroke-width="1.6"/>
      <rect x="730" y="116" width="26" height="26" fill="#ffe27a" transform="rotate(4 743 129)"/><rect x="752" y="150" width="26" height="26" fill="#ff9fb8" transform="rotate(-5 765 163)"/><rect x="728" y="180" width="26" height="26" fill="#9fd4ff" transform="rotate(3 741 193)"/>
      <rect x="600" y="240" width="150" height="7" rx="2" fill="#b9bec8"/><rect x="620" y="235" width="22" height="5" rx="2" fill="#c8504a"/><rect x="648" y="235" width="22" height="5" rx="2" fill="#3f6f9a"/>
    </g>
    <g>
      <rect x="600" y="312" width="180" height="80" rx="3" fill="#f3eee6" ${OUTLINE}/><path d="M690 316 V388" stroke="rgba(0,0,0,.15)"/>
      <rect x="676" y="346" width="3" height="14" rx="1.5" fill="#9aa0aa"/><rect x="701" y="346" width="3" height="14" rx="1.5" fill="#9aa0aa"/>
      <rect x="618" y="296" width="12" height="16" fill="#c8504a"/><rect x="631" y="292" width="10" height="20" fill="#3f6f9a"/><rect x="642" y="298" width="14" height="14" fill="#e0a458"/><rect x="657" y="294" width="9" height="18" fill="#4f7a6a"/>
      ${plant(748, 312, 0.55)}
    </g>
    ${plant(526, 352, 1)}`;
}

function meetingWall() {
  const bars = [52, 80, 64, 104, 92].map((v, i) => `<rect x="${78 + i * 34}" y="${222 - v}" width="22" height="${v}" rx="2" fill="${i === 3 ? "#e0a458" : "#7fb2e5"}"/>`).join("");
  return `<rect x="0" y="0" width="${W}" height="400" fill="#e6e0d6"/>
    <g><rect x="40" y="92" width="240" height="150" rx="6" fill="#16141c"/><rect x="48" y="100" width="224" height="134" rx="2" fill="#20263a"/>
      <text x="60" y="122" fill="#c9d6ee" font-size="11" font-family="system-ui, sans-serif" font-weight="700">Q3 review</text>${bars}
      <path d="M70 224 H262" stroke="#4b5878"/><rect x="150" y="242" width="20" height="10" fill="#16141c"/></g>
    <g>
      <rect x="540" y="60" width="260" height="332" fill="url(#ep-glass)"/>
      <g fill="#8d97a8" opacity=".45"><rect x="566" y="250" width="70" height="8"/><rect x="594" y="200" width="44" height="40" rx="3"/><circle cx="700" cy="236" r="12"/><rect x="686" y="250" width="28" height="60" rx="8"/><rect x="730" y="256" width="60" height="8"/></g>
      <rect x="540" y="196" width="260" height="34" fill="#f8f8f6" opacity=".7"/>
      ${[540, 627, 714, 800].map((x) => `<rect x="${x - 3}" y="60" width="6" height="332" fill="#9aa2ae"/>`).join("")}
      <rect x="537" y="56" width="266" height="6" fill="#9aa2ae"/>
    </g>
    ${plant(470, 352, 0.9)}`;
}

function kitchenWall() {
  const tiles = [];
  for (let y = 262; y < 330; y += 17) for (let x = 500; x < 820; x += 26) tiles.push(`<rect x="${x + ((y / 17) % 2) * 13}" y="${y}" width="26" height="17" fill="none" stroke="rgba(0,0,0,.08)"/>`);
  return `<rect x="0" y="0" width="${W}" height="400" fill="#e9e3d6"/>
    ${windowMarkup(180, 92, 130, 130)}
    <g>
      <rect x="40" y="140" width="112" height="252" rx="6" fill="url(#ep-steel)" ${OUTLINE}/><path d="M40 236 H152" stroke="rgba(0,0,0,.2)" stroke-width="2"/>
      <rect x="136" y="160" width="5" height="60" rx="2.5" fill="#8f96a2"/><rect x="136" y="252" width="5" height="80" rx="2.5" fill="#8f96a2"/>
      <rect x="62" y="176" width="18" height="18" fill="#ffe27a" transform="rotate(-4 71 185)"/>
    </g>
    <g>
      <rect x="500" y="262" width="300" height="68" fill="url(#ep-tile)"/>${tiles.join("")}
      ${[0, 1, 2, 3].map((i) => `<rect x="${500 + i * 75}" y="96" width="73" height="110" rx="3" fill="#f4efe6" ${OUTLINE}/><rect x="${500 + i * 75 + (i % 2 ? 8 : 60)}" y="176" width="4" height="20" rx="2" fill="#9aa0aa"/>`).join("")}
      <rect x="492" y="328" width="316" height="10" rx="2" fill="#5a5266"/>
      <rect x="500" y="338" width="300" height="54" fill="#f4efe6" ${OUTLINE}/>${[575, 650, 725].map((x) => `<path d="M${x} 340 V390" stroke="rgba(0,0,0,.14)"/>`).join("")}
      <path d="M652 328 v-26 q0 -10 10 -10 h8" stroke="url(#ep-steel)" stroke-width="5" fill="none"/>
      <g><rect x="532" y="270" width="44" height="58" rx="5" fill="#2f2a3a"/><rect x="540" y="280" width="28" height="12" rx="2" fill="#7fd4a8" opacity=".8"/><rect x="546" y="304" width="16" height="16" rx="2" fill="#fbf9f5"/><path d="M550 300 v4 M558 300 v4" stroke="#1f1b28" stroke-width="3"/></g>
      <g><ellipse cx="740" cy="322" rx="24" ry="7" fill="#e0a458"/><circle cx="730" cy="315" r="7" fill="#c8504a"/><circle cx="744" cy="313" r="7" fill="#e8c547"/><circle cx="754" cy="318" r="6" fill="#7fb24a"/></g>
    </g>`;
}

// ---------- furniture with the screen ----------

function steam(x, y) {
  return `<g class="ep-steam" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2" stroke-linecap="round"><path d="M${x - 3} ${y} q-4 -6 0 -11 q4 -5 0 -11"/><path d="M${x + 4} ${y - 2} q-4 -6 0 -10 q4 -5 0 -10"/></g>`;
}

function mug(x, y, color = "#fbf9f5") {
  return `<g><path d="M${x + 16} ${y + 5} q9 1 8 7 q-1 6 -8 5" stroke="${color}" stroke-width="3" fill="none"/><path d="M${x} ${y} H${x + 17} L${x + 15} ${y + 20} H${x + 2}Z" fill="${color}" ${OUTLINE}/>${steam(x + 8, y - 3)}</g>`;
}

function screen(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" class="monitor" data-state="idle"/>
    <path d="M${x} ${y} L${x + w * 0.42} ${y} L${x + w * 0.18} ${y + h} L${x} ${y + h}Z" fill="#fff" opacity=".06" pointer-events="none"/>`;
}

function deskMarkup(d) {
  const x = d.x;
  return `<g class="desk" data-id="${d.id}">
    <g><rect x="${x - 118}" y="312" width="60" height="74" rx="12" fill="#2f2a3a"/><rect x="${x - 112}" y="318" width="48" height="60" rx="9" fill="#3c3649"/></g>
    <g><path d="M${x - 112} 380 L${x - 98} 470 M${x + 112} 380 L${x + 98} 470" stroke="#3a3644" stroke-width="7" stroke-linecap="round"/><path d="M${x - 104} 432 H${x + 104}" stroke="#3a3644" stroke-width="4"/></g>
    <g><rect x="${x + 36}" y="392" width="66" height="74" rx="3" fill="#ece6dc" ${OUTLINE}/>${[402, 426, 450].map((y) => `<path d="M${x + 36} ${y + 12} H${x + 102}" stroke="rgba(0,0,0,.12)"/><rect x="${x + 60}" y="${y + 2}" width="18" height="3" rx="1.5" fill="#9aa0aa"/>`).join("")}</g>
    <rect x="${x - 124}" y="378" width="248" height="10" rx="2" fill="url(#ep-wood)"/><rect x="${x - 124}" y="386" width="248" height="6" fill="#9b7049"/>
    <rect x="${x - 7}" y="350" width="14" height="30" fill="#4a4556"/><path d="M${x - 32} 380 Q${x} 370 ${x + 32} 380Z" fill="#4a4556"/>
    <rect x="${x - 76}" y="268" width="152" height="92" rx="6" fill="#1d1b24"/><circle cx="${x}" cy="273" r="1.6" fill="#555"/>
    ${screen(x - 68, 276, 136, 76)}
    <rect x="${x - 52}" y="372" width="82" height="7" rx="2" fill="#e9e6ef" ${OUTLINE}/><path d="M${x - 48} 375 h74" stroke="rgba(0,0,0,.18)" stroke-dasharray="3 2"/>
    <ellipse cx="${x + 50}" cy="376" rx="7" ry="4" fill="#e9e6ef" ${OUTLINE}/>
    ${mug(x + 76, 358)}
    <g><path d="M${x - 108} 378 h20" stroke="#2f2a3a" stroke-width="4" stroke-linecap="round"/><path d="M${x - 98} 377 L${x - 104} 336 L${x - 80} 320" stroke="#2f2a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M${x - 86} 312 L${x - 66} 320 L${x - 74} 332Z" fill="#2f2a3a"/><path d="M${x - 70} 328 L${x - 60} 370 L${x - 92} 372Z" fill="#fff3d1" opacity=".25"/></g>
    <rect x="${x - 86}" y="372" width="28" height="6" rx="1" fill="#c8504a" transform="rotate(-6 ${x - 72} 375)"/>
    <g><rect x="${x + 102}" y="364" width="14" height="14" rx="2" fill="#d9cdbb"/><path d="M${x + 109} 364 q-6 -10 -2 -16 q4 6 2 16 q2 -12 8 -14 q0 8 -8 14" fill="#4f8a5b"/></g>
  </g>`;
}

function meetingTable(d) {
  const x = d.x;
  const chairs = [-150, 150].map((dx) => `<rect x="${x + dx - 24}" y="318" width="48" height="66" rx="10" fill="#2f2a3a"/><rect x="${x + dx - 18}" y="324" width="36" height="52" rx="7" fill="#3c3649"/>`).join("");
  return `<g class="desk" data-id="${d.id}">
    ${chairs}
    <path d="M${x - 190} 470 L${x - 170} 396 M${x + 190} 470 L${x + 170} 396" stroke="#3a3644" stroke-width="8" stroke-linecap="round"/>
    <path d="M${x - 210} 380 Q${x} 368 ${x + 210} 380 L${x + 214} 392 Q${x} 404 ${x - 214} 392Z" fill="url(#ep-wood)"/><path d="M${x - 214} 392 Q${x} 404 ${x + 214} 392" stroke="#9b7049" stroke-width="4" fill="none"/>
    <rect x="${x - 60}" y="288" width="120" height="82" rx="5" fill="#2a2833"/>
    ${screen(x - 54, 294, 108, 70)}
    <path d="M${x - 70} 370 H${x + 70} L${x + 78} 380 H${x - 78}Z" fill="#c9ced6" ${OUTLINE}/>
    ${mug(x + 110, 360, "#e8dfd2")}${mug(x - 150, 364, "#c8504a")}
    <rect x="${x + 140}" y="374" width="36" height="5" fill="#fbf9f5" transform="rotate(5 ${x + 158} 376)"/><rect x="${x - 120}" y="375" width="30" height="5" fill="#fbf9f5" transform="rotate(-4 ${x - 105} 377)"/>
    <ellipse cx="${x - 30}" cy="378" rx="14" ry="3.5" fill="#2f2a3a"/>
  </g>`;
}

function barTable(d) {
  const x = d.x;
  return `<g class="desk" data-id="${d.id}">
    <g><rect x="${x + 96}" y="356" width="44" height="8" rx="4" fill="#2f2a3a"/><path d="M${x + 118} 364 V466 M${x + 100} 466 H${x + 136}" stroke="#8f96a2" stroke-width="4"/></g>
    <path d="M${x} 386 V466 M${x - 44} 468 H${x + 44}" stroke="#3a3644" stroke-width="8" stroke-linecap="round"/>
    <path d="M${x - 120} 376 H${x + 120} Q${x + 126} 376 ${x + 126} 384 H${x - 126} Q${x - 126} 376 ${x - 120} 376Z" fill="#f4efe6" ${OUTLINE}/>
    <rect x="${x - 56}" y="290" width="112" height="78" rx="5" fill="#2a2833"/>
    ${screen(x - 50, 296, 100, 66)}
    <path d="M${x - 66} 368 H${x + 66} L${x + 72} 376 H${x - 72}Z" fill="#c9ced6" ${OUTLINE}/>
    ${mug(x + 84, 356)}
    <rect x="${x - 104}" y="368" width="26" height="8" rx="3" fill="#e0a458"/>
  </g>`;
}
