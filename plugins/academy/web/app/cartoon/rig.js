// Cartoon characters: an SVG rig with arms, legs, faces and effects that the episode player moves.
// Local coordinates: feet at (0,0), head centre near (2,-198), about 240 units tall, in a
// three-quarter view facing right. The player only relies on the class names (.body, .arm-l/-r
// .arm-rot, .leg-l/-r .leg-rot, .head, .face, .mouth, .fx), so the drawing can change freely.
//
// A look: { skin, hair, hairColor, shirt, pants, top, accent, build, eyes, beard, glasses,
//           lashes, skirt, shoes }
//   hair:  short | side | long | bun | ponytail | curly | bald | buzz
//   top:   tee | polo | shirt | blazer | hoodie | cardigan | blouse
//   build: slim | average | broad      beard: stubble | full | goatee | moustache

// Arm angles in degrees [left, right]; 0 hangs straight down, positive turns clockwise on screen.
export const POSES = {
  idle: [8, -8],
  wave: [8, -150],
  point: [8, -92],
  cheer: [160, -160],
  panic: [150, -150],
  facepalm: [8, 140],
  shrug: [58, -58],
  hips: [34, -34],
  type: [-46, -56], // both hands forward on the keyboard
  phone: [8, 166],
  think: [8, 124],
  explain: [40, -70],
};

const ANIMATED = { wave: "anim-wave", panic: "anim-panic", type: "anim-type", cheer: "anim-cheer" };
const FX = { shout: "❗", sweat: "💧", question: "❓", idea: "💡", anger: "💢", sparkle: "✨", alarm: "🚨" };

const INK = "#2a1d33";
const LOOKS = new Map();

// Lighten (amt > 0) or darken (amt < 0) a #rgb or #rrggbb colour.
export function shade(hex, amt) {
  const n = parseInt(hex.replace("#", "").replace(/^(.)(.)(.)$/, "$1$1$2$2$3$3"), 16);
  const ch = (v) => Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(ch);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

const BUILD = { slim: [26, 21], average: [30, 24], broad: [35, 28] };
const SHOULDER = -156;
const HIP = -96;

// ---------- face ----------

const EYE_L = [-5, -200];
const EYE_R = [18, -200];

// One eye. `inner` is +1 when the inner corner is to the right.
function eye([cx, cy], kind, look, inner) {
  const iris = look.eyes || "#5b3a24";
  const skin = look.skin;
  if (kind === "smile") return `<path d="M${cx - 6} ${cy + 1} Q${cx} ${cy - 5} ${cx + 6} ${cy + 1}" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const wide = kind === "wide";
  const ry = wide ? 5.8 : 4.4;
  const [dx, dy] = kind === "up" ? [1.6, -1.4] : [0.8, 0];
  const r = wide ? 2.7 : 3.3;
  let out = `<ellipse cx="${cx}" cy="${cy}" rx="6.2" ry="${ry}" fill="#fbf8f4"/>
    <circle cx="${cx + dx}" cy="${cy + dy}" r="${r}" fill="${iris}"/>
    <circle cx="${cx + dx}" cy="${cy + dy}" r="${r * 0.5}" fill="#160f1c"/>
    <circle cx="${cx + dx + 1.2}" cy="${cy + dy - 1.3}" r="1" fill="#fff"/>`;
  // Lids: a skin-coloured shape over the top of the eye sets the expression.
  const o = cx - inner * 7; // outer corner x
  const i = cx + inner * 7; // inner corner x
  if (kind === "narrow") out += `<path d="M${o} ${cy - 3.5} L${i} ${cy - 0.8} L${i} ${cy - 8} L${o} ${cy - 8}Z" fill="${skin}"/><path d="M${o} ${cy - 3.5} L${i} ${cy - 0.8}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  else if (kind === "droop") out += `<path d="M${o} ${cy - 0.8} L${i} ${cy - 3.8} L${i} ${cy - 8} L${o} ${cy - 8}Z" fill="${skin}"/><path d="M${o} ${cy - 0.8} L${i} ${cy - 3.8}" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  else out += `<path d="M${cx - 6.8} ${cy - 0.5} Q${cx} ${cy - ry - 2.6} ${cx + 6.8} ${cy - 1}" stroke="${INK}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
  if (look.lashes) out += `<path d="M${o} ${cy - 1} l${-inner * 2.6} -2.2 M${o + inner * 2} ${cy - 3} l${-inner * 1.6} -2.6" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>`;
  // A soft crease under the eye adds depth.
  out += `<path d="M${cx - 4} ${cy + ry + 1.8} q4 1.4 8 0" stroke="rgba(0,0,0,.12)" stroke-width="1.2" fill="none"/>`;
  return out;
}

const FACES = {
  neutral: { eyes: "open", brows: [[-12, -210, 0], [12, -211, 0]], mouth: "flat" },
  happy: { eyes: "smile", brows: [[-12, -212, -2], [12, -213, -2]], mouth: "smile" },
  laugh: { eyes: "smile", brows: [[-12, -214, -3], [12, -215, -3]], mouth: "laugh" },
  shocked: { eyes: "wide", brows: [[-12, -217, -4], [12, -218, -4]], mouth: "o" },
  angry: { eyes: "narrow", brows: [[-12, -209, 8], [12, -209, -8]], mouth: "frown" },
  sad: { eyes: "droop", brows: [[-12, -209, -6], [12, -209, 6]], mouth: "sad" },
  worried: { eyes: "droop", brows: [[-12, -211, -7], [12, -211, 7]], mouth: "wavy" },
  thinking: { eyes: "up", brows: [[-12, -210, 0], [12, -215, -3]], mouth: "smirk" },
};

// A brow at (x, y) running 12 units right, tilted by `t` (positive = right end lower).
function brow([x, y, t], color) {
  return `<path d="M${x} ${y + 1} Q${x + 6} ${y - 2.6} ${x + 12} ${y + t * 0.5} L${x + 12} ${y + t * 0.5 + 2.4} Q${x + 6} ${y} ${x} ${y + 3.4}Z" fill="${color}"/>`;
}

function mouthMarkup(kind, look) {
  const lip = shade(look.skin, -0.38);
  const line = (d) => `<path d="${d}" stroke="${lip}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  switch (kind) {
    case "smile":
      return `<path d="M0 -180 Q9 -170 19 -180 Q9 -176 0 -180Z" fill="#fff" stroke="${lip}" stroke-width="1.8" stroke-linejoin="round"/>`;
    case "laugh":
      return `<path d="M-1 -181 H20 Q19 -166 9.5 -166 Q0 -166 -1 -181Z" fill="#6b2433" stroke="${lip}" stroke-width="1.6"/><path d="M0 -180.5 H19 V-177.5 H0Z" fill="#fff"/><ellipse cx="10" cy="-169" rx="5" ry="2.4" fill="#e0727f"/>`;
    case "o":
      return `<ellipse cx="9" cy="-174" rx="5" ry="7" fill="#5a1f2c" stroke="${lip}" stroke-width="1.6"/>`;
    case "frown":
      return line("M1 -175 Q9 -181 18 -175");
    case "sad":
      return line("M2 -174 Q9 -180 17 -174");
    case "wavy":
      return line("M1 -177 q4 -3 8 0 q4 3 9 0");
    case "smirk":
      return line("M3 -177 Q11 -175 17 -180");
    default:
      return line("M1 -178 Q9 -176.5 17 -178");
  }
}

export function faceMarkup(mood, look = { skin: "#e8b48f", hairColor: "#3b2216" }) {
  const f = FACES[mood] || FACES.neutral;
  const browColor = shade(look.hairColor || "#3b2216", look.hair === "bald" ? -0.1 : -0.2);
  const eyes = eye(EYE_L, f.eyes, look, 1) + eye(EYE_R, f.eyes, look, -1);
  return `<g class="eyes${f.eyes === "smile" ? "" : " blinks"}">${eyes}</g>
    ${brow(f.brows[0], browColor)}${brow(f.brows[1], browColor)}
    <g class="mouth">${mouthMarkup(f.mouth, look)}</g>`;
}

// ---------- hair ----------

function hairBack(style, c) {
  if (style === "long") return `<path d="M-27 -200 C-31 -230 -12 -242 4 -242 C23 -242 35 -228 33 -200 L35 -150 C28 -144 20 -146 15 -152 L-20 -152 C-28 -146 -33 -152 -31 -160Z" fill="${shade(c, -0.15)}"/>`;
  if (style === "ponytail") return `<path d="M-18 -222 C-38 -214 -42 -184 -34 -158 C-30 -150 -24 -152 -24 -160 C-30 -182 -26 -204 -12 -214Z" fill="${shade(c, -0.1)}"/>`;
  if (style === "bun") return `<circle cx="-4" cy="-240" r="12" fill="${c}"/><path d="M-12 -244 q8 -6 16 0 M-13 -238 q9 -5 18 0" stroke="${shade(c, -0.25)}" stroke-width="1.4" fill="none"/>`;
  if (style === "curly") return `<g fill="${shade(c, -0.12)}">${[[-24, -214], [-28, -198], [-24, -182], [30, -212], [32, -196], [-14, -232], [2, -238], [18, -234]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}</g>`;
  return "";
}

function hairFront(style, c) {
  const hi = `stroke="rgba(255,255,255,.22)" stroke-width="2.2" fill="none" stroke-linecap="round"`;
  const strand = `stroke="${shade(c, -0.25)}" stroke-width="1.2" fill="none" stroke-linecap="round"`;
  switch (style) {
    case "long":
      return `<path d="M-25 -196 C-27 -226 -10 -240 5 -240 C23 -240 33 -226 31 -204 C24 -220 10 -226 -3 -220 C-12 -214 -17 -206 -20 -186Z" fill="${c}"/>
        <path d="M-12 -230 q12 -8 26 -4" ${hi}/><path d="M-6 -222 q-8 8 -12 26 M6 -224 q-10 4 -16 14" ${strand}/>`;
    case "side":
      return `<path d="M-25 -196 C-28 -224 -12 -240 5 -240 C22 -240 32 -228 31 -206 C27 -214 22 -219 14 -220 C6 -214 -6 -214 -14 -210 L-18 -192 C-22 -192 -24 -194 -25 -196Z" fill="${c}"/>
        <path d="M-4 -233 q14 -6 28 2" ${hi}/><path d="M-10 -226 q14 -6 30 -2" ${strand}/>`;
    case "buzz":
      return `<path d="M-24 -198 C-26 -224 -10 -236 4 -236 C20 -236 30 -224 29 -207 C22 -216 12 -221 2 -220 C-8 -219 -14 -212 -17 -204 L-19 -194Z" fill="${c}" opacity=".85"/>`;
    case "bald":
      return `<path d="M-23 -190 C-25 -204 -23 -212 -19 -216 L-15 -206 C-16 -200 -16 -194 -18 -186Z" fill="${c}"/><ellipse cx="6" cy="-226" rx="10" ry="4" fill="rgba(255,255,255,.22)" transform="rotate(-12 6 -226)"/>`;
    case "curly":
      return `<g fill="${c}">${[[-20, -222], [-8, -230], [6, -232], [20, -226], [28, -214], [-24, -206]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>
        <g ${strand}>${[[-20, -222], [-8, -230], [6, -232], [20, -226]].map(([x, y]) => `<path d="M${x - 4} ${y + 2} q4 -5 8 0"/>`).join("")}</g>`;
    case "bun":
    case "ponytail":
      return `<path d="M-24 -198 C-26 -224 -10 -238 4 -238 C21 -238 31 -226 30 -207 C24 -219 12 -224 1 -222 C-9 -220 -15 -212 -18 -203 L-20 -192Z" fill="${c}"/>
        <path d="M-10 -230 q12 -7 26 -2" ${hi}/><path d="M-4 -230 q-8 6 -12 18 M8 -231 q-4 6 -6 14" ${strand}/>`;
    default: // short
      return `<path d="M-25 -197 C-27 -224 -11 -239 4 -239 C21 -239 32 -227 30 -206 C27 -214 20 -220 9 -220 C-2 -219 -10 -214 -15 -205 L-18 -192 C-22 -193 -24 -195 -25 -197Z" fill="${c}"/>
        <path d="M-6 -232 q12 -6 26 0" ${hi}/><path d="M0 -226 q8 -3 16 -1 M-12 -220 q4 -6 10 -8" ${strand}/>`;
  }
}

function beardMarkup(kind, c) {
  if (kind === "stubble") return `<path d="M-18 -186 C-14 -170 -4 -164 4 -164 C14 -164 22 -172 26 -186 C22 -178 16 -172 9 -171 C2 -171 -10 -176 -18 -186Z" fill="${c}" opacity=".3"/>`;
  if (kind === "full") return `<path d="M-19 -190 C-17 -168 -6 -158 4 -158 C16 -158 25 -168 27 -190 C24 -184 22 -180 20 -182 C16 -186 2 -186 -2 -182 C-6 -178 -14 -180 -19 -190Z" fill="${c}"/><path d="M0 -181 Q9 -184 18 -181" stroke="${shade(c, -0.3)}" stroke-width="2" fill="none"/>`;
  if (kind === "goatee") return `<path d="M2 -173 C3 -164 15 -164 16 -173 C12 -170 6 -170 2 -173Z M1 -182 Q9 -186 18 -182 L17 -180 Q9 -183 2 -180Z" fill="${c}"/>`;
  if (kind === "moustache") return `<path d="M0 -181 Q9 -187 19 -181 Q15 -178 9 -180 Q4 -178 0 -181Z" fill="${c}"/>`;
  return "";
}

// ---------- body ----------

function arm(side, look, sw) {
  const top = look.top || "shirt";
  const short = top === "tee" || top === "polo";
  const sleeve = look.shirt;
  const dark = shade(sleeve, -0.18);
  const skin = look.skin;
  const x = side === "l" ? -(sw - 5) : sw - 5;
  const fore = short
    ? `<path d="M-6.5 22 H6.5 L6 64 H-6Z" fill="${skin}" class="ol"/><path d="M-8 2 Q-8 -2 0 -2 Q8 -2 8 2 L8 24 H-8Z" fill="${sleeve}" class="ol"/><path d="M-8 21 H8" stroke="${dark}" stroke-width="2"/>`
    : `<path d="M-8 2 Q-8 -2 0 -2 Q8 -2 8 2 L7.5 36 H-7.5Z" fill="${sleeve}" class="ol"/><path d="M-7.5 33 H7.5 L6.5 64 H-6.5Z" fill="${sleeve}" class="ol"/>
       <path d="M-1 36 q2 6 0 12" stroke="${dark}" stroke-width="1.3" fill="none"/>
       ${top === "blazer" ? `<rect x="-6" y="61" width="12" height="4" fill="#f4f1ea"/>` : `<rect x="-6.8" y="59" width="13.6" height="5" rx="1.5" fill="${dark}"/>`}`;
  const hand = `<ellipse cx="0" cy="71" rx="6.4" ry="8" fill="${skin}" class="ol"/><ellipse cx="5" cy="67" rx="2.6" ry="5" fill="${skin}" class="ol" transform="rotate(-24 5 67)"/>
    <path d="M-3 74 h5" stroke="rgba(0,0,0,.15)" stroke-width="1"/>`;
  return `<g class="arm arm-${side}" transform="translate(${x} ${SHOULDER + 4})"><g class="arm-rot">${fore}${hand}</g></g>`;
}

function leg(side, look) {
  const skirt = Boolean(look.skirt);
  const pants = look.pants || "#3d3a5c";
  const shoe = look.shoes || "#2b2230";
  const w = skirt ? [7, 6] : [10, 7.5];
  const x = side === "l" ? -11 : 11;
  return `<g class="leg leg-${side}" transform="translate(${x} ${HIP})"><g class="leg-rot">
    <path d="M${-w[0]} 0 H${w[0]} L${w[1]} 86 H${-w[1]}Z" fill="${pants}" class="ol"/>
    ${skirt ? "" : `<path d="M1 6 L1.5 84" stroke="${shade(pants, -0.25)}" stroke-width="1.2"/>`}
    <path d="M-9 84 H6 Q19 85 21 92 Q22 96 17 96 H-10 Q-12 96 -12 92Z" fill="${shoe}" class="ol"/>
    <path d="M-12 93 H21" stroke="${shade(shoe, 0.35)}" stroke-width="1.6"/>
  </g></g>`;
}

function torso(look, sw, hw) {
  const c = look.shirt;
  const dark = shade(c, -0.2);
  const accent = look.accent || "#f4f1ea";
  const S = SHOULDER;
  const body = `M${-sw + 7} ${S} Q${-sw} ${S + 1} ${-sw} ${S + 12} L${-hw} ${HIP + 6} Q0 ${HIP + 10} ${hw} ${HIP + 6} L${sw} ${S + 12} Q${sw} ${S + 1} ${sw - 7} ${S} Q0 ${S - 6} ${-sw + 7} ${S}Z`;
  const shadow = `<path d="M${-sw} ${S + 12} L${-hw} ${HIP + 6} Q${-hw + 8} ${HIP + 8} ${-hw + 12} ${HIP + 8} L${-sw + 10} ${S + 14}Z" fill="rgba(0,0,0,.13)"/>`;
  const folds = `<path d="M-8 ${S + 30} q6 4 14 2 M-4 ${HIP - 10} q8 3 16 0" stroke="rgba(0,0,0,.12)" stroke-width="1.4" fill="none"/>`;
  const belt = `<rect x="${-hw}" y="${HIP - 2}" width="${hw * 2}" height="6" fill="${shade(look.pants || "#3d3a5c", -0.3)}"/><rect x="-4" y="${HIP - 2}" width="8" height="6" rx="1" fill="none" stroke="#c9b27a" stroke-width="1.5"/>`;
  let detail = "";
  switch (look.top) {
    case "tee":
      detail = `<path d="M-10 ${S - 2} Q1 ${S + 9} 12 ${S - 2}" stroke="${dark}" stroke-width="3" fill="none"/>`;
      break;
    case "polo":
      detail = `<path d="M-11 ${S - 3} L-2 ${S + 8} L-6 ${S - 3}Z M13 ${S - 3} L4 ${S + 8} L8 ${S - 3}Z" fill="${shade(c, 0.12)}" class="ol"/><path d="M1 ${S + 2} V${S + 20}" stroke="${dark}" stroke-width="1.5"/><circle cx="1" cy="${S + 10}" r="1.4" fill="${dark}"/><circle cx="1" cy="${S + 17}" r="1.4" fill="${dark}"/>${belt}`;
      break;
    case "blazer":
      detail = `<path d="M-9 ${S - 3} L1 ${S + 34} L11 ${S - 3}Z" fill="#f4f1ea"/>
        <path d="M-2 ${S + 2} L1 ${S + 6} L4 ${S + 2} L3 ${S + 26} L1 ${S + 30} L-1 ${S + 26}Z" fill="${accent}"/>
        <path d="M-12 ${S - 3} L-3 ${S + 16} L1 ${S + 40} M14 ${S - 3} L5 ${S + 16} L1 ${S + 40}" stroke="${dark}" stroke-width="2.2" fill="none"/>
        <circle cx="4" cy="${S + 46}" r="1.8" fill="${dark}"/><path d="M${hw - 12} ${S + 40} h9" stroke="${dark}" stroke-width="1.6"/>`;
      break;
    case "hoodie":
      detail = `<path d="M-16 ${S - 2} Q1 ${S + 14} 18 ${S - 2} Q14 ${S - 10} 1 ${S - 9} Q-12 ${S - 10} -16 ${S - 2}Z" fill="${dark}"/>
        <path d="M-3 ${S + 6} v18 M6 ${S + 6} v16" stroke="#f4f1ea" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M-14 ${HIP - 26} H16 L19 ${HIP - 4} H-17Z" fill="none" stroke="${dark}" stroke-width="1.8"/>
        <path d="M${-hw} ${HIP + 2} Q0 ${HIP + 6} ${hw} ${HIP + 2}" stroke="${dark}" stroke-width="4" fill="none"/>`;
      break;
    case "cardigan":
      detail = `<path d="M-8 ${S - 2} L1 ${S + 30} L10 ${S - 2}Z" fill="${accent}"/>
        <path d="M-10 ${S - 2} L1 ${S + 32} L1 ${HIP + 8} M12 ${S - 2} L3 ${S + 32} L3 ${HIP + 8}" stroke="${dark}" stroke-width="2" fill="none"/>
        ${[S + 40, S + 50, HIP - 4].map((y) => `<circle cx="-2" cy="${y}" r="1.6" fill="${dark}"/>`).join("")}`;
      break;
    case "blouse":
      detail = `<path d="M-9 ${S - 2} L1 ${S + 14} L11 ${S - 2}" stroke="${dark}" stroke-width="2.4" fill="none"/>
        <path d="M-6 ${S + 22} q7 5 14 0" stroke="rgba(0,0,0,.12)" stroke-width="1.4" fill="none"/>`;
      break;
    default: // collared button-up shirt
      detail = `<path d="M-11 ${S - 3} L-1 ${S + 10} L-4 ${S - 4}Z M13 ${S - 3} L3 ${S + 10} L6 ${S - 4}Z" fill="${shade(c, 0.15)}" class="ol"/>
        <path d="M1 ${S + 6} V${HIP - 2}" stroke="${dark}" stroke-width="1.4"/>
        ${[S + 16, S + 28, S + 40, S + 52].map((y) => `<circle cx="3.5" cy="${y}" r="1.3" fill="${dark}"/>`).join("")}
        <path d="M${sw - 16} ${S + 14} h10 v10 h-10z" fill="none" stroke="${dark}" stroke-width="1.3"/>${belt}`;
  }
  const skirt = look.skirt
    ? `<path d="M${-hw - 1} ${HIP} L${-hw - 8} ${HIP + 44} Q0 ${HIP + 50} ${hw + 8} ${HIP + 44} L${hw + 1} ${HIP}Z" fill="${look.skirt}" class="ol"/><path d="M-6 ${HIP + 6} l-3 36 M8 ${HIP + 6} l3 36" stroke="rgba(0,0,0,.14)" stroke-width="1.4"/>`
    : "";
  return `<path d="${body}" fill="${c}" class="ol"/>${shadow}${folds}${detail}${skirt}`;
}

function head(look) {
  const skin = look.skin;
  const style = look.hair || "short";
  const c = look.hairColor || "#3b2216";
  const shadowSkin = shade(skin, -0.16);
  const glasses = look.glasses
    ? `<g fill="rgba(200,225,255,.16)" stroke="${INK}" stroke-width="1.8"><rect x="-13" y="-207" width="16" height="13" rx="4.5"/><rect x="10" y="-207" width="16" height="13" rx="4.5"/></g>
       <path d="M3 -202 q3.5 -2.5 7 0 M-13 -202 L-21 -199" stroke="${INK}" stroke-width="1.8" fill="none"/>
       <path d="M-9 -205 l4 -1 M14 -205 l4 -1" stroke="rgba(255,255,255,.6)" stroke-width="1.4"/>`
    : "";
  return `<g class="head">
    ${hairBack(style, c)}
    <ellipse cx="-21" cy="-196" rx="6" ry="9" fill="${skin}" class="ol"/><path d="M-22 -201 q4 4 0 9" stroke="${shadowSkin}" stroke-width="1.6" fill="none"/>
    <path d="M-23 -200 C-23 -222 -10 -232 3 -232 C17 -232 28 -222 28 -202 C28 -186 24 -176 16 -169 C11 -165 6 -164 2 -164 C-6 -164 -14 -170 -18 -177 C-22 -184 -23 -192 -23 -200Z" fill="${skin}" class="ol"/>
    <path d="M-23 -200 C-23 -190 -20 -180 -14 -172 C-16 -184 -16 -196 -12 -210 C-18 -210 -23 -206 -23 -200Z" fill="rgba(0,0,0,.08)"/>
    <ellipse cx="-6" cy="-186" rx="5" ry="3" fill="rgba(255,110,110,.16)"/><ellipse cx="22" cy="-186" rx="4" ry="3" fill="rgba(255,110,110,.16)"/>
    <path d="M14 -199 Q20 -190 17 -186 Q14 -184 11 -186" stroke="${shadowSkin}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${beardMarkup(look.beard, c)}
    <g class="face">${faceMarkup("neutral", look)}</g>
    ${hairFront(style, c)}
    ${glasses}
  </g>`;
}

export function actorMarkup(id, c) {
  const look = { top: "shirt", build: "average", ...c.look };
  LOOKS.set(id, look);
  const [sw, hw] = BUILD[look.build] || BUILD.average;
  // Each person blinks on their own rhythm.
  const blink = `--blink-delay:${((id.length * 0.7) % 3.5).toFixed(1)}s`;
  return `<g class="actor" data-id="${id}" style="opacity:0;${blink}">
    <ellipse cx="2" cy="1" rx="44" ry="7" class="shadow"/>
    <g class="facing"><g class="body">
      ${leg("l", look)}${leg("r", look)}
      ${arm("l", look, sw)}
      <path d="M-7 -172 H9 V-150 H-7Z" fill="${look.skin}"/><path d="M-7 -170 Q1 -162 9 -170 V-164 Q1 -158 -7 -164Z" fill="rgba(0,0,0,.16)"/>
      ${torso(look, sw, hw)}
      ${arm("r", look, sw)}
      ${head(look)}
    </g></g>
    <text class="fx" x="0" y="-256" text-anchor="middle"></text>
  </g>`;
}

export function setMood(actor, mood) {
  if (!mood || actor.dataset.mood === mood) return;
  actor.dataset.mood = mood;
  actor.querySelector(".face").innerHTML = faceMarkup(mood, LOOKS.get(actor.dataset.id));
}

export function setPose(actor, pose) {
  if (!pose) return;
  const [l, r] = POSES[pose] || POSES.idle;
  actor.querySelector(".arm-l .arm-rot").style.transform = `rotate(${l}deg)`;
  actor.querySelector(".arm-r .arm-rot").style.transform = `rotate(${r}deg)`;
  for (const cls of Object.values(ANIMATED)) actor.classList.remove(cls);
  if (ANIMATED[pose]) actor.classList.add(ANIMATED[pose]);
}

export function setFx(actor, fx) {
  const el = actor.querySelector(".fx");
  el.textContent = fx ? FX[fx] || fx : "";
  el.classList.remove("pop");
  if (fx) {
    void el.getBoundingClientRect();
    el.classList.add("pop");
  }
}

export function setFacing(actor, dir) {
  if (!dir) return;
  actor.dataset.facing = dir;
  actor.querySelector(".facing").style.transform = dir === "left" ? "scaleX(-1)" : "";
}
