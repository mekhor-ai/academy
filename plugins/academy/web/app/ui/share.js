// Share an achievement: a card image to download, a LinkedIn post with the text filled in, and
// text to paste into Slack. Nothing is sent anywhere unless the learner clicks.
import { h, copyText } from "./dom.js";
import { shareText, linkedInUrl, SITE } from "../lib/rewards.js";

// Where people should land from a shared post: the website itself when the academy is hosted, or
// the repository when it's running on someone's own machine.
export function siteUrl() {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) || location.protocol === "file:";
  return local ? SITE : `${location.origin}${location.pathname.replace(/index\.html$/, "")}`;
}

// A Mek drawing with explicit colours, so it can be drawn onto a canvas.
function mekImage() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="220" height="220">
    <line x1="50" y1="12" x2="50" y2="26" stroke="#9b6dff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="10" r="5" fill="#5ee6c4"/>
    <rect x="9" y="44" width="10" height="18" rx="5" fill="#6c4cb3"/><rect x="81" y="44" width="10" height="18" rx="5" fill="#6c4cb3"/>
    <rect x="16" y="24" width="68" height="58" rx="24" fill="#9b6dff"/>
    <rect x="25" y="36" width="50" height="30" rx="15" fill="#17112b"/>
    <g stroke="#5ee6c4" stroke-width="4" stroke-linecap="round" fill="none"><path d="M35 52 q6 -8 12 0"/><path d="M53 52 q6 -8 12 0"/></g>
    <path d="M42 74 q8 5 16 0" stroke="#f3ecff" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  </svg>`;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// card: { eyebrow, headline, detail, badge, name }
export async function drawCard(canvas, card) {
  const W = 1200;
  const H = 627;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#1d1340");
  bg.addColorStop(1, "#0b0816");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(980, 120, 10, 980, 120, 520);
  glow.addColorStop(0, "rgba(155,109,255,.45)");
  glow.addColorStop(1, "rgba(155,109,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const font = (weight, size) => `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.fillStyle = "#b896ff";
  ctx.font = font(800, 30);
  ctx.fillText("mekhor Academy", 70, 92);

  ctx.fillStyle = "#5ee6c4";
  ctx.font = font(800, 26);
  ctx.fillText(card.eyebrow.toUpperCase(), 70, 190);

  ctx.fillStyle = "#ffffff";
  ctx.font = font(800, 58);
  const lines = wrap(ctx, card.headline, 760).slice(0, 3);
  lines.forEach((l, i) => ctx.fillText(l, 70, 262 + i * 68));

  const y = 262 + lines.length * 68 + 20;
  ctx.fillStyle = "#ffc857";
  ctx.font = font(800, 40);
  ctx.fillText(card.badge, 70, y);
  ctx.fillStyle = "#cfc6ee";
  ctx.font = font(500, 28);
  ctx.fillText(card.detail, 70, y + 50);

  const mek = await mekImage();
  if (mek) ctx.drawImage(mek, 880, 190, 240, 240);

  ctx.fillStyle = "rgba(255,255,255,.12)";
  ctx.fillRect(70, H - 92, W - 140, 2);
  ctx.fillStyle = "#cfc6ee";
  ctx.font = font(600, 24);
  ctx.fillText(card.name ? `${card.name} · ${new Date().toLocaleDateString()}` : new Date().toLocaleDateString(), 70, H - 46);
  ctx.textAlign = "right";
  ctx.fillText(siteUrl().replace(/^https?:\/\//, "").replace(/\/$/, ""), W - 70, H - 46);
  ctx.textAlign = "left";
}

// Opens the share panel. `info` is what shareText needs plus a `card` for the image.
export function openShare(info, getName) {
  const text = shareText({ ...info, site: siteUrl() });
  const canvas = h("canvas", { class: "share-canvas", "aria-label": "Your achievement card" });
  const nameInput = h("input", { type: "text", placeholder: "Your name on the card (optional)", value: getName() || "", maxlength: "40", "aria-label": "Name on the card" });
  const redraw = () => drawCard(canvas, { ...info.card, name: nameInput.value.trim() });
  nameInput.addEventListener("input", redraw);

  const copySlack = h("button", { class: "btn ghost", onclick: (e) => copyText(text, e.currentTarget) }, "Copy for Slack");
  const linkedIn = h("button", { class: "btn primary", onclick: async (e) => {
    await copyText(text, e.currentTarget);
    e.currentTarget.textContent = "Share on LinkedIn";
    window.open(linkedInUrl(text), "_blank", "noopener");
  } }, "Share on LinkedIn");
  const download = h("button", { class: "btn ghost", onclick: () => {
    const a = h("a", { href: canvas.toDataURL("image/png"), download: "mekhor-academy-achievement.png" });
    document.body.append(a);
    a.click();
    a.remove();
  } }, "Download image");

  const dialog = h("dialog", { class: "share" },
    h("div", { class: "share-head" }, h("h3", {}, "Share your achievement"), h("button", { class: "icon-btn", "aria-label": "Close", onclick: () => dialog.close() }, "✕")),
    canvas,
    nameInput,
    h("pre", { class: "share-text" }, text),
    h("div", { class: "row share-actions" }, linkedIn, copySlack, download),
    h("p", { class: "muted small" }, "LinkedIn opens with your post filled in (the text is also copied, in case it doesn't appear). For Slack, paste the text and attach the image. Nothing is shared unless you post it."),
  );
  dialog.addEventListener("close", () => {
    info.onName?.(nameInput.value.trim());
    dialog.remove();
  });
  document.body.append(dialog);
  dialog.showModal();
  redraw();
}
