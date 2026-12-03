// The episode player: plays a scripted cartoon (walking, gestures, faces, speech bubbles, a zoomed
// screen, camera moves and voices), then asks questions about it, each over a flashback of the
// moment it's about. Calls finish(correct, total) when done.
import { h, md, reducedMotion } from "../ui/dom.js";
import { W, H, FLOOR, officeMarkup } from "./set.js";
import { actorMarkup, setMood, setPose, setFx, setFacing } from "./rig.js";
import { rankedVoices, cheer, oops } from "../ui/voices.js";

const WALK_SPEED = 300; // units per second
const OFF_LEFT = -140;
const OFF_RIGHT = W + 140;
const DOOR_X = 875;

// ---------- voices (the browser's own text-to-speech; nothing is sent anywhere) ----------

// The most natural voices first; each character of the same gender gets the next-best voice, so
// the cast doesn't all sound alike.
function pickVoice(gender, index) {
  const list = rankedVoices(gender);
  return list.length ? list[index % list.length] : null;
}

// How a character's mood colours their voice: faster and higher when shocked or angry, slower and
// lower when sad or worried.
const MOOD_TONE = {
  shocked: [1.07, 1.08], angry: [1.04, 1.07], happy: [1.04, 1.03], laugh: [1.07, 1.05],
  sad: [0.95, 0.92], worried: [0.97, 0.95], thinking: [0.98, 0.93], neutral: [1, 1],
};

// startAt: "questions" skips the playback (for a retry after a missed pass mark).
// resume: { beat } or { q, correct } picks up where the learner left off; onSpot(spot) reports
// the current spot as it changes, so it can be saved.
export function renderEpisode(root, episode, { sound, onSound, finish, startAt, resume, onSpot }) {
  const castIds = Object.keys(episode.cast);
  const beats = episode.beats;
  let soundOn = sound !== false && "speechSynthesis" in window;
  let token = 0;
  let at = 0;
  let playing = false;
  let phase = "intro"; // intro | playing | paused | questions | done

  // ---------- DOM ----------
  const stage = h("div", { class: "ep-stage" });
  const bubbles = h("div", { class: "ep-bubbles" });
  const screen = h("div", { class: "ep-screen hidden" });
  const caption = h("div", { class: "ep-caption hidden" });
  const flash = h("div", { class: "ep-flash hidden" }, "⏪ Flashback");
  const bigPlay = h("button", { class: "ep-bigplay", onclick: () => play() },
    h("span", { class: "ep-bigplay-icon" }, "▶"),
    h("strong", {}, `Play episode`),
    h("small", {}, soundOn ? "With voices: turn your sound on" : "Sound off"),
  );
  const progress = h("span", { class: "ep-progress" }, h("span"));
  const playBtn = h("button", { class: "btn ghost small", onclick: () => (playing ? pause() : play()) }, "▶ Play");
  const soundBtn = h("button", { class: "btn ghost small", onclick: () => toggleSound(), title: "Voices on or off" });
  const restartBtn = h("button", { class: "btn ghost small", onclick: () => restart() }, "↺ Restart");
  const skipBtn = h("button", { class: "btn ghost small", onclick: () => skipLine() }, "⏭ Skip line");
  const controls = h("div", { class: "ep-controls" }, playBtn, skipBtn, restartBtn, progress, soundBtn);
  // Questions and results open ON the episode, over a blurred scene. "Show the moment" unblurs
  // the flashback for a look, then "Back to the question" returns.
  const card = h("div", { class: "ep-card", role: "dialog", "aria-label": "Questions about the episode" });
  const peekBack = h("button", { class: "btn small primary ep-peek-back", onclick: () => stage.classList.remove("peek") }, "↩ Back to the question");
  const questions = h("div", { class: "ep-overlay" }, card, peekBack);
  const drawSound = () => (soundBtn.textContent = soundOn ? "🔊 Voices on" : "🔇 Voices off");
  drawSound();

  let svg;
  let world;
  const actors = {};
  const voices = {};

  function build() {
    stage.querySelector("svg")?.remove();
    svg = new DOMParser().parseFromString(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="ep-svg" role="img" aria-label="${episode.title}"><g class="world">${officeMarkup(episode.set)}${castIds.map((id) => actorMarkup(id, episode.cast[id])).join("")}</g></svg>`,
      "image/svg+xml",
    ).documentElement;
    svg = document.importNode(svg, true);
    stage.prepend(svg);
    world = svg.querySelector(".world");
    for (const id of castIds) {
      actors[id] = svg.querySelector(`.actor[data-id="${id}"]`);
      actors[id].dataset.x = String(OFF_LEFT);
      setPose(actors[id], "idle");
    }
    bubbles.replaceChildren();
    screen.classList.add("hidden");
    caption.classList.add("hidden");
    camera(null, true);
  }

  // ---------- actors ----------

  function place(actor, x, instant) {
    actor.dataset.x = String(x);
    actor.style.transition = instant ? "none" : actor.style.transition;
    actor.style.transform = `translate(${x}px, ${FLOOR}px)`;
    actor.style.opacity = "1";
    // Make the browser apply this position now, so a walk that follows starts from here (the door)
    // rather than from wherever the actor was before (the top-left corner, at first).
    void actor.getBoundingClientRect();
  }

  // Walk to x; returns the time it takes in ms.
  function walk(actor, x, instant) {
    const from = Number(actor.dataset.x);
    if (instant || reducedMotion()) {
      place(actor, x, true);
      return 0;
    }
    const ms = (Math.abs(x - from) / WALK_SPEED) * 1000;
    if (!actor.dataset.facingLocked) setFacing(actor, x < from ? "left" : "right");
    actor.style.opacity = "1";
    actor.style.transition = `transform ${ms}ms linear`;
    actor.classList.add("walking");
    actor.dataset.x = String(x);
    actor.style.transform = `translate(${x}px, ${FLOOR}px)`;
    setTimeout(() => actor.classList.remove("walking"), ms);
    return ms;
  }

  function actorDo(a, instant) {
    const actor = actors[a.actor];
    let ms = 0;
    if (a.enter) place(actor, a.enter === "left" ? OFF_LEFT : a.enter === "door" ? DOOR_X : OFF_RIGHT, true);
    if (a.at != null) place(actor, a.at, true);
    if (a.walk != null) ms = walk(actor, a.walk, instant);
    if (a.exit) ms = walk(actor, a.exit === "left" ? OFF_LEFT : a.exit === "door" ? DOOR_X : OFF_RIGHT, instant);
    // Face the given way once the walk ends (or straight away).
    if (a.face) {
      if (ms) setTimeout(() => setFacing(actor, a.face), ms);
      else setFacing(actor, a.face);
    }
    setMood(actor, a.mood);
    setPose(actor, a.pose);
    if (a.fx !== undefined) setFx(actor, instant ? null : a.fx);
    return ms;
  }

  // ---------- camera, screen, bubbles ----------

  function camera(cam, instant) {
    let transform = "";
    if (cam) {
      const z = cam.zoom || 1.5;
      const x = cam.on ? Number(actors[cam.on].dataset.x) : cam.x ?? W / 2;
      const tx = Math.min(0, Math.max(W - W * z, W / 2 - x * z));
      const ty = (H - H * z) * 0.8;
      transform = `translate(${tx}px, ${ty}px) scale(${z})`;
    }
    world.style.transition = instant ? "none" : "transform 0.8s ease";
    world.style.transform = transform;
  }

  function showScreen(s) {
    svg.querySelectorAll(".monitor").forEach((m) => (m.dataset.state = s ? s.kind : "idle"));
    if (!s) return screen.classList.add("hidden");
    screen.className = `ep-screen ${s.kind}`;
    const lines = (s.lines || []).map((l) =>
      s.kind === "chat"
        ? h("div", { class: `ep-msg ${l.from}` }, h("span", { class: "ep-msg-who" }, l.from === "ai" ? "AI assistant" : l.from === "you" ? "You" : l.from), h("span", { html: md(l.text) }))
        : h("div", { class: `ep-term ${l.kind || ""}`, html: md(l.text) }),
    );
    screen.replaceChildren(h("div", { class: "ep-screen-bar" }, h("i"), h("i"), h("i"), h("span", {}, s.title || "")), h("div", { class: "ep-screen-body" }, lines));
  }

  function bubble(who, text, kind = "talk") {
    bubbles.replaceChildren();
    if (!who) return;
    const person = episode.cast[who];
    const b = h("div", { class: `ep-bubble ${kind}`, "data-for": who },
      h("span", { class: "ep-bubble-name", style: `--tag:${person.look.shirt}` }, person.name),
      h("span", { html: md(text) }));
    bubbles.append(b);
    positionBubbles();
  }

  // Bubbles sit just above the speaker's head, but always stay inside the frame: when the camera
  // is close and there's no room above, the bubble sits at the top edge without a tail.
  function positionBubbles() {
    const s = stage.getBoundingClientRect();
    for (const b of bubbles.children) {
      const head = actors[b.dataset.for]?.querySelector(".head")?.getBoundingClientRect();
      if (!head || !s.width) continue;
      const half = b.offsetWidth / 2;
      const cx = head.left + head.width / 2 - s.left;
      const left = Math.min(s.width - half - 8, Math.max(half + 8, cx));
      const wanted = head.top - s.top - b.offsetHeight - 20;
      const top = Math.max(8, wanted);
      b.style.left = `${left}px`;
      b.style.top = `${top}px`;
      b.style.setProperty("--tail", `${Math.min(90, Math.max(10, 50 + ((cx - left) / b.offsetWidth) * 100))}%`);
      b.classList.toggle("no-tail", wanted < 8);
    }
  }
  // Keep bubbles over heads while people walk and the camera moves. Stops (and silences the
  // voices) once the learner leaves the page.
  function follow() {
    if (!stage.isConnected) {
      token++;
      window.speechSynthesis?.cancel();
      return;
    }
    positionBubbles();
    requestAnimationFrame(follow);
  }

  // ---------- timing and voice ----------

  function sleep(ms, t) {
    return new Promise((resolve) => {
      const end = Date.now() + ms;
      (function check() {
        if (t !== token || Date.now() >= end) return resolve();
        setTimeout(check, 40);
      })();
    });
  }

  const perGender = {};
  function speak(text, who, t, mood) {
    const plain = text.replace(/[*`_]/g, "");
    const estimate = 900 + plain.length * 52;
    if (!soundOn) return sleep(estimate, t);
    return new Promise((resolve) => {
      const synth = window.speechSynthesis;
      const u = new SpeechSynthesisUtterance(plain);
      const cfg = (who && episode.cast[who]?.voice) || { pitch: 1, rate: 1 };
      const key = who || "narrator";
      if (!(key in voices)) {
        const g = cfg.gender || "any";
        perGender[g] = (perGender[g] ?? -1) + 1;
        voices[key] = pickVoice(cfg.gender, perGender[g]);
      }
      if (voices[key]) u.voice = voices[key];
      const [p, r] = MOOD_TONE[mood] || MOOD_TONE.neutral;
      u.pitch = (cfg.pitch ?? 1) * p;
      u.rate = (cfg.rate ?? 1) * r;
      let done = false;
      const finish = () => {
        if (!done) {
          done = true;
          resolve();
        }
      };
      u.onend = finish;
      u.onerror = finish;
      synth.cancel();
      setTimeout(() => (t === token ? synth.speak(u) : finish()), 60);
      sleep(estimate + 5000, t).then(finish);
      (function watch() {
        if (done) return;
        if (t !== token) {
          synth.cancel();
          return finish();
        }
        setTimeout(watch, 80);
      })();
    });
  }

  // ---------- running beats ----------

  async function run(beat, instant, t) {
    let ms = 0;
    if (beat.time) svg.querySelector(".ep-time").textContent = beat.time;
    if (beat.do) for (const a of beat.do) ms = Math.max(ms, actorDo(a, instant));
    if (beat.others) for (const [id, o] of Object.entries(beat.others)) actorDo({ actor: id, ...o }, instant);
    if (beat.screen !== undefined) showScreen(beat.screen);
    if (beat.camera !== undefined) camera(beat.camera, instant);
    if (beat.shake && !instant && !reducedMotion()) {
      stage.classList.remove("shake");
      void stage.offsetWidth;
      stage.classList.add("shake");
    }
    if (beat.say) {
      actorDo({ actor: beat.say, mood: beat.mood, pose: beat.pose, fx: beat.fx ?? null, face: beat.face }, instant);
      castIds.forEach((id) => actors[id].classList.toggle("talking", id === beat.say && !instant));
      caption.classList.add("hidden");
      bubble(beat.say, beat.text, beat.bubble);
      // While anyone talks, people at keyboards stop typing and listen, hands resting.
      svg.classList.add("dialogue");
      if (!instant) {
        if (ms) await sleep(Math.min(ms, 600), t);
        await speak(beat.text, beat.say, t, beat.mood || actors[beat.say].dataset.mood);
        actors[beat.say].classList.remove("talking");
      }
    } else if (beat.narrate) {
      bubble(null);
      svg.classList.add("dialogue");
      caption.classList.remove("hidden");
      caption.replaceChildren(h("span", { html: md(beat.narrate) }));
      if (!instant) await speak(beat.narrate, null, t);
    } else if (!instant) {
      svg.classList.remove("dialogue");
      await sleep(ms || beat.wait || 700, t);
    }
  }

  async function loop() {
    const t = ++token;
    while (t === token && at < beats.length) {
      progress.firstChild.style.width = `${(at / beats.length) * 100}%`;
      await run(beats[at], false, t);
      if (t !== token) return;
      at++;
      if (at < beats.length) onSpot?.({ beat: at });
    }
    if (t === token && at >= beats.length) {
      progress.firstChild.style.width = "100%";
      ended();
    }
  }

  let resumed = false;
  function play() {
    if (phase === "questions" || phase === "done") return;
    bigPlay.remove();
    // Resuming mid-episode: rebuild the scene as it was at that beat, then play on from there.
    if (!resumed && at === 0 && resume?.beat > 0) {
      resumed = true;
      stage.classList.add("instant");
      for (let j = 0; j < Math.min(resume.beat, beats.length); j++) run(beats[j], true, token);
      requestAnimationFrame(() => stage.classList.remove("instant"));
      at = Math.min(resume.beat, beats.length - 1);
    }
    phase = "playing";
    playing = true;
    stage.classList.remove("paused");
    playBtn.textContent = "❚❚ Pause";
    loop();
  }

  function pause() {
    playing = false;
    phase = "paused";
    stage.classList.add("paused");
    token++;
    window.speechSynthesis?.cancel();
    castIds.forEach((id) => actors[id].classList.remove("talking"));
    playBtn.textContent = "▶ Play";
  }

  function skipLine() {
    if (!playing) return;
    token++;
    window.speechSynthesis?.cancel();
    at++;
    loop();
  }

  function restart() {
    token++;
    window.speechSynthesis?.cancel();
    card.replaceChildren();
    stage.classList.remove("quizzing", "peek", "paused");
    flash.classList.add("hidden");
    controls.hidden = false;
    build();
    at = 0;
    phase = "playing";
    playing = true;
    playBtn.textContent = "❚❚ Pause";
    loop();
  }

  function toggleSound() {
    soundOn = !soundOn && "speechSynthesis" in window;
    if (!soundOn) window.speechSynthesis?.cancel();
    drawSound();
    onSound?.(soundOn);
  }

  // Rebuild the scene exactly as it was at beat i, without animation.
  function flashback(i) {
    token++;
    window.speechSynthesis?.cancel();
    build();
    stage.classList.add("instant");
    for (let j = 0; j <= i; j++) run(beats[j], true, token);
    requestAnimationFrame(() => stage.classList.remove("instant"));
    castIds.forEach((id) => actors[id].classList.remove("talking"));
    flash.classList.remove("hidden");
  }

  // ---------- after the episode: questions ----------

  function ended() {
    playing = false;
    phase = "questions";
    controls.hidden = true;
    bubble(null);
    stage.classList.add("quizzing");
    const total = episode.questions.length;
    const resuming = resume?.q != null && resume.q < total;
    let q = resuming ? resume.q : 0;
    let correct = resuming ? resume.correct || 0 : 0;

    function ask() {
      if (q < total) onSpot?.({ q, correct });
      if (q >= total) {
        phase = "done";
        flash.classList.add("hidden");
        card.replaceChildren();
        stage.classList.remove("peek");
        // The result also opens on the episode: finish() hands back a way to show it there.
        return finish(correct, total, (node) => {
          stage.classList.add("quizzing");
          card.replaceChildren(node);
        });
      }
      const question = episode.questions[q];
      const mark = beats.findIndex((b) => b.mark === question.mark);
      flashback(mark < 0 ? beats.length - 1 : mark);
      const options = question.options.map((o, i) =>
        h("button", { class: "option", onclick: () => pick(i) }, h("span", { class: "option-key" }, "ABCD"[i]), h("span", { html: md(o) })));
      const feedback = h("div", { class: "quiz-feedback" });
      stage.classList.remove("peek");
      card.replaceChildren(
        h("div", { class: "quiz-progress" }, h("span", {}, `Question ${q + 1} of ${total} about the episode`), h("button", { class: "btn small ghost ep-peek", onclick: () => stage.classList.add("peek") }, "⏪ Show the moment")),
        h("h3", { class: "quiz-q", html: md(question.q) }),
        h("div", { class: "options" }, options),
        feedback,
      );
      function pick(i) {
        const right = i === question.answer;
        if (right) correct++;
        options.forEach((b, j) => {
          b.disabled = true;
          if (j === question.answer) b.classList.add("right");
          else if (j === i) b.classList.add("wrong");
        });
        feedback.replaceChildren(
          h("p", { class: "st-verdict" }, h("strong", {}, `${right ? cheer() : oops()} `), h("span", { html: md(question.why) })),
          question.concept ? h("span", { class: "tag concept" }, `Concept: ${question.concept}`) : null,
          h("div", { class: "row" }, h("button", { class: "btn primary", onclick: () => { q++; ask(); } }, q === total - 1 ? "See my result" : "Next question")),
        );
      }
    }

    onSpot?.({ q, correct });
    if (resuming) return ask();
    card.replaceChildren(
      h("div", { class: "ep-ended" },
        h("strong", {}, "🎬 That's the episode!"),
        h("span", { class: "muted" }, `Now ${total} questions about what happened. Each one replays the moment it's about.`),
        h("button", { class: "btn primary", onclick: ask }, "Start the questions"),
      ),
    );
  }

  // Video-style controls sit on the picture and show on hover (or a tap on touch screens), and stay
  // visible while paused.
  controls.classList.add("on-video");
  stage.classList.add("paused");
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    stage.classList.add("show-controls");
    clearTimeout(stage.hideTimer);
    stage.hideTimer = setTimeout(() => stage.classList.remove("show-controls"), 3000);
  });
  stage.append(bubbles, screen, caption, flash, bigPlay, controls, questions);
  root.append(h("div", { class: "episode" }, stage));
  build();
  requestAnimationFrame(follow);
  if (startAt === "questions") {
    bigPlay.remove();
    ended();
  }
  // Voices load asynchronously in some browsers.
  window.speechSynthesis?.getVoices();
}
