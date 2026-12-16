// Mek, the guide: an animated character fixed at the bottom of the screen. He walks to whatever
// he's talking about, talks in a speech bubble (and out loud when voices are on), and carries the
// next action as a button in his bubble, so learners don't scroll hunting for "Continue".
//
//   say(html, { mood, near: element, actions: [{ label, onClick | href, primary }], speak })
//   quiet()   hide the bubble          away()/back()   step aside during episodes
import { h, reducedMotion } from "./dom.js";
import { mekMarkup } from "./mascot.js";
import { rankedVoices, TONE } from "./voices.js";
import { spokenText } from "../lib/spoken.js";

// On phones (the same 640px breakpoint as the stylesheet) Mek is smaller and stays in his corner:
// walking across a narrow screen would put him on top of what the learner is reading.
const narrow = () => window.innerWidth <= 640;
const size = () => (narrow() ? 64 : 84);
let el;
let bubble;
let textEl;
let actionsEl;
let face;
let x = null;
let token = 0;
let soundOn = () => false;
let lastSay = null;
let wanderTimer = null;

export function initGuide({ sound }) {
  soundOn = sound;
  face = h("button", { class: "guide-mek", "aria-label": "Mek, your guide. Click to hear the last tip again.", onclick: () => lastSay && say(lastSay.html, { ...lastSay.opts, speak: false }) });
  textEl = h("div", { class: "guide-text" });
  actionsEl = h("div", { class: "guide-actions" });
  const close = h("button", { class: "guide-close", "aria-label": "Hide the tip", onclick: quiet }, "✕");
  bubble = h("div", { class: "guide-bubble", role: "status", "aria-live": "polite", hidden: true }, close, textEl, actionsEl);
  el = h("div", { class: "guide" }, bubble, face);
  document.body.append(el);
  setMood("happy");
  moveTo(home(), true);
  window.addEventListener("resize", () => moveTo(x ?? home(), true));
  // Enter or Space on the page triggers Mek's main action, when there is one and nothing else has focus.
  document.addEventListener("keydown", (e) => {
    if (bubble.hidden || (e.key !== "Enter" && e.key !== " ")) return;
    const t = e.target;
    if (t && t !== document.body && t.closest?.("input, textarea, select, button, a")) return;
    const main = actionsEl.querySelector(".btn.primary");
    if (main) {
      e.preventDefault();
      main.click();
    }
  });
  startWandering();
}

function home() {
  return Math.max(8, window.innerWidth - size() - (narrow() ? 10 : 24));
}

function setMood(mood) {
  face.innerHTML = mekMarkup(mood, size());
}

// Walk (glide, with a bob) to a horizontal position.
function moveTo(target, instant) {
  if (narrow()) target = home();
  const max = window.innerWidth - size() - 8;
  const nx = Math.max(8, Math.min(max, target));
  const from = x ?? nx;
  x = nx;
  if (instant || reducedMotion()) {
    el.style.transition = "none";
    el.style.transform = `translateX(${nx}px)`;
    void el.offsetWidth;
    el.style.transition = "";
    return;
  }
  el.classList.toggle("facing-left", nx < from);
  el.classList.add("walking");
  el.style.transform = `translateX(${nx}px)`;
  clearTimeout(moveTo.timer);
  moveTo.timer = setTimeout(() => el.classList.remove("walking"), 900);
  placeBubble();
}

// Keep the bubble on screen, above Mek.
function placeBubble() {
  const w = Math.min(380, window.innerWidth - 24);
  bubble.style.width = `${w}px`;
  const left = Math.max(12 - x, Math.min(window.innerWidth - 12 - w - x, size() / 2 - w / 2));
  bubble.style.left = `${left}px`;
  bubble.style.setProperty("--tail", `${Math.max(16, Math.min(w - 16, size() / 2 - left))}px`);
}

// Mek speaks with the most natural voice the browser has, in a tone that matches his mood.
// Code and file names are spoken as plain words.
function speak(text, mood) {
  if (!soundOn() || !("speechSynthesis" in window)) return;
  const spoken = spokenText(text);
  const u = new SpeechSynthesisUtterance(spoken);
  const voice = rankedVoices("male")[0] || rankedVoices()[0];
  if (voice) u.voice = voice;
  const tone = TONE[mood] || TONE.happy;
  u.pitch = tone.pitch;
  u.rate = tone.rate;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export async function say(html, opts = {}) {
  const { mood = "happy", near = null, actions = [], speak: aloud = true } = opts;
  lastSay = { html, opts };
  const ticket = ++token;
  el.classList.remove("away");
  if (near?.getBoundingClientRect) {
    let r = near.getBoundingClientRect();
    // Mek and his bubble live at the bottom of the screen. If the thing he's talking about is down
    // there, lift the page a little so it sits just above him instead of behind him.
    const zone = window.innerHeight - (size() + 170);
    if (r.bottom > zone) {
      window.scrollBy({ top: r.bottom - zone, behavior: reducedMotion() ? "auto" : "smooth" });
      r = { left: r.left, width: r.width };
    }
    moveTo(r.left + r.width / 2 - size() / 2);
  }
  setMood(mood);
  bubble.hidden = false;
  bubble.classList.toggle("has-actions", actions.length > 0);
  placeBubble();
  actionsEl.replaceChildren(
    ...actions.map((a) => {
      const run = () => {
        quiet();
        lastSay = null;
        a.onClick?.();
      };
      return a.href
        ? h("a", { class: `btn small ${a.primary === false ? "ghost" : "primary"}`, href: a.href, onclick: run }, a.label)
        : h("button", { class: `btn small ${a.primary === false ? "ghost" : "primary"}`, onclick: run }, a.label);
    }),
  );
  if (aloud) speak(html, mood);
  el.classList.add("talking");
  bubble.classList.remove("pop");
  void bubble.offsetWidth;
  bubble.classList.add("pop");
  // Type the words out (fast), then stop talking.
  const plain = html;
  if (reducedMotion()) textEl.innerHTML = plain;
  else {
    const tmp = document.createElement("div");
    tmp.innerHTML = plain;
    const full = tmp.textContent;
    for (let i = 0; i <= full.length && ticket === token; i += 3) {
      textEl.textContent = full.slice(0, i);
      await new Promise((r) => setTimeout(r, 12));
    }
    if (ticket === token) textEl.innerHTML = plain;
  }
  if (ticket === token) setTimeout(() => ticket === token && el.classList.remove("talking"), 500);
}

export function quiet() {
  token++;
  bubble.hidden = true;
  actionsEl.replaceChildren();
  el.classList.remove("talking");
  window.speechSynthesis?.cancel();
}

// During episodes the cast is on stage, so Mek steps aside.
export function away() {
  quiet();
  el.classList.add("away");
}

export function back() {
  el.classList.remove("away");
}

// On a new page, Mek forgets the last page's tip and walks back to his corner, so he doesn't sit
// on top of the content (or replay a button that belonged to another page).
export function goHome() {
  lastSay = null;
  moveTo(home());
}

// When idle, Mek wanders a little along the bottom of the screen.
function startWandering() {
  clearInterval(wanderTimer);
  wanderTimer = setInterval(() => {
    if (!bubble.hidden || el.classList.contains("away") || reducedMotion() || document.hidden || narrow()) return;
    const spot = home() - Math.random() * Math.min(260, window.innerWidth / 3);
    moveTo(spot);
  }, 14000);
}
