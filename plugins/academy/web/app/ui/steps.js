// The five lesson steps. Each render function fills `root` and calls `done(message?)` once the
// learner has finished that step (which records it, awards XP, and has Mek offer the next step).
// Feedback comes from Mek, the walking guide, so it never pushes the page down.
import { h, md, mdEl, svgEl, wait, copyText, reducedMotion } from "./dom.js";
import { mek, mekSays } from "./mascot.js";
import { say as mekSay } from "./guide.js";
import { cheer, oops } from "./voices.js";
import { SCENES } from "../scenes/index.js";
import { flowScene } from "../scenes/flow.js";
import { train, predict, sample, tokenize, detokenize } from "../lib/tinymodel.js";
import { accepts, wrongBlanks, templateParts } from "../lib/terminal.js";
import { tokenize as cxTokenize, fitWindow, reply } from "../lib/context.js";

// ---------- Learn: a short deck of cards ----------

export function renderLearn(root, lesson, done) {
  const cards = lesson.learn;
  let at = 0;
  const card = h("div", { class: "learn-card", "aria-live": "polite" });
  const dots = h("div", { class: "dots" });
  const prev = h("button", { class: "btn ghost", onclick: () => go(at - 1) }, "Back");
  const next = h("button", { class: "btn primary", onclick: () => go(at + 1) }, "Next");

  function go(i) {
    if (i >= cards.length) return done();
    at = Math.max(0, i);
    const c = cards[at];
    card.replaceChildren(
      h("div", { class: "learn-icon", "aria-hidden": "true" }, c.icon),
      h("h3", {}, c.title),
      mdEl("p", c.body),
    );
    card.classList.remove("enter");
    void card.offsetWidth;
    card.classList.add("enter");
    dots.replaceChildren(...cards.map((_, i) => h("span", { class: `dot${i === at ? " on" : i < at ? " seen" : ""}` })));
    prev.disabled = at === 0;
    next.textContent = at === cards.length - 1 ? "I've got it" : "Next";
  }

  root.append(h("div", { class: "learn" }, card, h("div", { class: "learn-nav" }, prev, dots, next)));
  // The arrow keys flip the cards too.
  const keys = (e) => {
    if (!root.isConnected) return document.removeEventListener("keydown", keys);
    if (e.target.closest?.("input, textarea, select")) return;
    if (e.key === "ArrowRight") go(at + 1);
    if (e.key === "ArrowLeft") go(at - 1);
  };
  document.addEventListener("keydown", keys);
  go(0);
}

// ---------- See it: an animated scene with captions ----------

export function renderSee(root, lesson, done) {
  const scene = typeof lesson.scene === "object" ? flowScene(lesson.scene, { portrait: window.innerWidth <= 640 }) : SCENES[lesson.scene];
  const svg = svgEl(scene.markup);
  // One Mek on screen: the guide in the corner narrates each moment of the scene in his bubble.
  const caption = h("p", { class: "visually-hidden", "aria-live": "polite" });
  const dots = h("div", { class: "dots" });
  let step = 0;
  let timer = null;
  let playing = !reducedMotion();

  const play = h("button", { class: "btn ghost", onclick: () => setPlaying(!playing) });
  const back = h("button", { class: "btn ghost", "aria-label": "Previous", onclick: () => show(step - 1, true) }, "◀");
  const fwd = h("button", { class: "btn ghost", "aria-label": "Next", onclick: () => show(step + 1, true) }, "▶");

  function setPlaying(on) {
    playing = on;
    play.textContent = on ? "Pause" : step === scene.steps.length - 1 ? "Replay" : "Play";
    clearTimeout(timer);
    if (on) {
      if (step === scene.steps.length - 1) show(0);
      else schedule();
    }
  }
  // Give Mek time to finish speaking before the next moment (longer lines, longer pause).
  const pause = () => Math.max(4200, 1200 + scene.steps[step].caption.length * 62);
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!root.isConnected) return;
      if (step < scene.steps.length - 1) {
        show(step + 1);
        schedule();
      } else setPlaying(false);
    }, pause());
  }
  function show(i, manual) {
    step = Math.max(0, Math.min(scene.steps.length - 1, i));
    scene.apply(svg, step);
    const { caption: text, mood } = scene.steps[step];
    caption.textContent = text;
    dots.replaceChildren(...scene.steps.map((_, j) => h("span", { class: `dot${j === step ? " on" : j < step ? " seen" : ""}` })));
    if (step === scene.steps.length - 1) {
      // The last line and the way on, in one bubble.
      done(text);
      if (manual) setPlaying(false);
    } else {
      mekSay(text, { mood });
      if (manual && playing) schedule();
    }
    play.textContent = playing ? "Pause" : step === scene.steps.length - 1 ? "Replay" : "Play";
  }

  root.append(
    h("div", { class: "scene" },
      h("h3", { class: "scene-title" }, scene.title),
      h("div", { class: "scene-stage" }, svg),
      caption,
      h("div", { class: "scene-nav" }, back, play, dots, fwd),
    ),
  );
  show(0);
  setPlaying(playing);
}

// ---------- Try it: the tiny language model ----------

export function renderTinyModel(root, lesson, done) {
  const cfg = lesson.try;
  let model = train(cfg.corpus);
  const finished = new Set();
  let picks = 0;

  const input = h("input", { class: "tm-input", type: "text", value: cfg.starters[0], "aria-label": "Text so far", spellcheck: "false" });
  const predictions = h("div", { class: "tm-preds", "aria-live": "polite" });
  const temp = h("input", { type: "range", min: "0", max: "1.5", step: "0.1", value: "0.7", "aria-label": "Temperature" });
  const tempValue = h("output", { class: "tm-temp" }, "0.7");
  const runs = h("div", { class: "tm-runs" });
  const taskList = h("ul", { class: "tasks" });
  const note = h("div", { class: "tm-note", "aria-live": "polite" });
  const write = h("button", { class: "btn primary", onclick: () => letItWrite() }, "Let it write");

  function tick(id) {
    if (finished.has(id)) return;
    finished.add(id);
    renderTasks();
    if (finished.size === cfg.tasks.length) {
      done(md(cfg.done));
    }
  }
  function renderTasks() {
    taskList.replaceChildren(
      ...cfg.tasks.map((t) => h("li", { class: finished.has(t.id) ? "done" : "" }, h("span", { class: "check", "aria-hidden": "true" }, finished.has(t.id) ? "✓" : ""), h("span", { html: md(t.text) }))),
    );
  }
  function refresh() {
    const words = tokenize(input.value);
    const last = words[words.length - 1];
    const options = predict(model, input.value, 5);
    if (!options.length) {
      if (last && !model.vocabulary.has(last)) {
        predictions.replaceChildren(h("p", { class: "tm-empty", html: `It never read <strong>${md(last)}</strong>, so it has nothing to predict. Real models have read far more, but the same limit applies to anything they never saw.` }));
        tick("unknown");
      } else {
        predictions.replaceChildren(h("p", { class: "tm-empty" }, last ? "Nothing ever followed that in what it read. A dead end." : "Type a few words to start."));
      }
      write.disabled = true;
      return;
    }
    write.disabled = false;
    predictions.replaceChildren(
      h("p", { class: "tm-hint" }, "What comes next? Click a word to add it:"),
      ...options.map((o) =>
        h("button", { class: "tm-pred", onclick: () => { input.value = detokenize([...tokenize(input.value), o.word]); picks++; if (picks >= 3) tick("pick"); refresh(); } },
          h("span", { class: "tm-word" }, o.word === "." ? "(full stop)" : o.word),
          h("span", { class: "tm-track" }, h("span", { class: "tm-fill", style: `width:${Math.round(o.p * 100)}%` })),
          h("span", { class: "tm-p" }, `${Math.round(o.p * 100)}%`),
        ),
      ),
    );
  }
  // Writes three versions at once from the same start, so the effect of temperature is visible:
  // at 0 all three match, higher up they drift apart.
  async function letItWrite() {
    const t = Number(temp.value);
    write.disabled = true;
    const versions = [0, 1, 2].map(() => ({ words: tokenize(input.value), done: false }));
    const lines = versions.map((v) => h("li", {}, detokenize(v.words)));
    const group = h("div", { class: "tm-run enter" }, h("div", { class: "tm-run-temp" }, `Temperature ${t}: three versions`), h("ol", {}, lines));
    runs.prepend(group);
    for (let step = 0; step < 16 && versions.some((v) => !v.done); step++) {
      versions.forEach((v, i) => {
        if (v.done) return;
        const next = sample(predict(model, detokenize(v.words), Infinity), t);
        if (!next) return void (v.done = true);
        v.words.push(next);
        if (next === ".") v.done = true;
        lines[i].textContent = detokenize(v.words);
      });
      await wait(110);
    }
    write.disabled = false;
    const texts = versions.map((v) => detokenize(v.words));
    const allSame = texts.every((x) => x === texts[0]);
    if (t <= 0.05) {
      tick("cold");
      mekSay("All three are identical. At temperature 0 it always takes the most likely word, so the same start always gives the same text.", { mood: "think" });
    } else if (t >= 0.8) {
      tick("hot");
      mekSay(allSame
        ? "These three happen to match: this tiny model hasn't read much, so it has few choices. Press again and watch them drift apart."
        : "Different every time. At a higher temperature, less likely words get picked more often.", { mood: "wow" });
    }
  }

  const corpusBox = h("textarea", { class: "tm-corpus", rows: "6", "aria-label": "Training text" }, cfg.corpus);
  const retrain = h("button", { class: "btn ghost", onclick: () => {
    model = train(corpusBox.value);
    retrainNote.textContent = `Trained on ${model.size} words. Try a start from your own text.`;
    refresh();
  } }, "Train it on this text");
  const retrainNote = h("span", { class: "muted" });

  input.addEventListener("input", refresh);
  temp.addEventListener("input", () => (tempValue.textContent = temp.value));

  root.append(
    h("div", { class: "try" },
      mdEl("p", cfg.intro, { class: "lead" }),
      h("div", { class: "tm" },
        h("div", { class: "tm-main" },
          h("div", { class: "chips" }, h("span", { class: "muted" }, "Start with:"), ...cfg.starters.map((s) => h("button", { class: "chip", onclick: () => { input.value = s; refresh(); } }, s))),
          input,
          predictions,
          h("div", { class: "tm-controls" },
            h("label", { class: "tm-temp-label" }, "Temperature", temp, tempValue),
            write,
          ),
          runs,
          note,
          h("details", { class: "tm-train" }, h("summary", {}, "Train it on your own text"), corpusBox, h("div", { class: "row" }, retrain, retrainNote)),
        ),
        h("aside", { class: "tm-side" }, h("h4", {}, "Your experiments"), taskList),
      ),
    ),
  );
  renderTasks();
  refresh();
}

// ---------- Try it: a simulated Claude Code session ----------

export function renderTerminal(root, lesson, done) {
  const cfg = lesson.try;
  const screen = h("div", { class: "term-body", "aria-live": "polite" });
  const task = h("div", { class: "term-task", "aria-live": "polite" });
  const controls = h("div", { class: "term-controls" });
  let at = 0;

  const line = (kind, text) => {
    const icons = { tool: "●", warn: "⚠", block: "⛔", ok: "✓", claude: "", you: ">", file: "✎" };
    screen.append(h("div", { class: `term-line ${kind}` }, icons[kind] ? h("span", { class: "term-icon" }, icons[kind]) : null, h("span", { html: md(text) })));
    screen.scrollTop = screen.scrollHeight;
  };

  async function playOutput(output) {
    for (const o of output) {
      await wait(o.kind === "claude" ? 650 : 450);
      line(o.kind, o.text);
    }
  }

  const continueAction = () => ({ label: at === cfg.steps.length - 1 ? "Finish ▶" : "Continue ▶", onClick: () => { at++; showStep(); } });

  function showStep() {
    if (at >= cfg.steps.length) {
      task.replaceChildren(h("span", { class: "term-stepno" }, "✓ All steps done"));
      controls.replaceChildren();
      done(md(cfg.done || "Nicely done."));
      return;
    }
    const step = cfg.steps[at];
    task.replaceChildren(h("span", { class: "term-stepno" }, `Step ${at + 1} of ${cfg.steps.length}`), h("span", { class: "term-say", html: md(step.say) }));
    if (step.type === "prompt") showPrompt(step);
    else if (step.type === "choose") showChoose(step);
    else showEditor(step);
  }

  function showPrompt(step) {
    const input = h("input", { class: "term-input", type: "text", placeholder: "Type to Claude, then press Enter", "aria-label": "Message to Claude" });
    const hint = h("p", { class: "term-hint", "aria-live": "polite" });
    const send = async () => {
      if (!accepts(step, input.value)) {
        hint.textContent = step.hint || "Not quite what this step needs. Try one of the suggestions below.";
        return;
      }
      const text = input.value.trim();
      controls.replaceChildren();
      line("you", text);
      await playOutput(step.output);
      mekSay(md(step.after || "Done."), { mood: step.output.some((o) => o.kind === "warn") ? "oops" : "wow", near: screen, actions: [continueAction()] });
    };
    input.addEventListener("keydown", (e) => e.key === "Enter" && send());
    controls.replaceChildren(
      h("div", { class: "term-prompt" }, h("span", { class: "term-caret" }, ">"), input, h("button", { class: "btn primary", onclick: send }, "Send")),
      h("div", { class: "chips" }, ...step.suggestions.map((s) => h("button", { class: "chip", onclick: () => { input.value = s; input.focus(); } }, s))),
      hint,
    );
    input.focus({ preventScroll: true });
  }

  // Pick what to do in a situation. Wrong picks explain why and let you try again.
  function showChoose(step) {
    const feedback = h("div", { class: "ch-feedback", "aria-live": "polite" });
    const buttons = step.options.map((o, i) => h("button", { class: "option", onclick: () => pick(i) }, h("span", { class: "option-key" }, "ABCD"[i]), h("span", { html: md(o.text) })));
    async function pick(i) {
      const o = step.options[i];
      if (!o.right) {
        buttons[i].classList.add("wrong");
        buttons[i].disabled = true;
        mekSay(`<strong>${oops()}</strong> ${md(o.why)}`, { mood: "oops", near: buttons[i] });
        return;
      }
      buttons.forEach((b) => (b.disabled = true));
      buttons[i].classList.add("right");
      if (step.output) await playOutput(step.output);
      mekSay(`<strong>${cheer()}</strong> ${md(o.why)}`, { mood: "wow", near: buttons[i], actions: [continueAction()] });
    }
    controls.replaceChildren(h("div", { class: "ch-options" }, buttons), feedback);
  }

  function showEditor(step) {
    const chosen = {};
    const selects = {};
    const code = h("pre", { class: "code" });
    for (const part of templateParts(step.template)) {
      if (typeof part === "string") code.append(part);
      else {
        const b = step.blanks.find((x) => x.id === part.blank);
        const sel = h("select", { class: "blank", "aria-label": `Choose ${b.id}` }, h("option", { value: "" }, "choose…"), ...b.options.map((o) => h("option", { value: o }, o)));
        sel.addEventListener("change", () => { chosen[b.id] = sel.value; sel.classList.remove("wrong"); });
        selects[b.id] = sel;
        code.append(sel);
      }
    }
    const feedback = h("div", { class: "term-hint", "aria-live": "polite" });
    const check = h("button", { class: "btn primary", onclick: () => {
      const wrong = wrongBlanks(step, chosen);
      if (wrong.length) {
        wrong.forEach((id) => selects[id].classList.add("wrong"));
        const b = step.blanks.find((x) => x.id === wrong[0]);
        mekSay(`<strong>${oops()}</strong> ${md(b.hint)}`, { mood: "oops", near: selects[wrong[0]] });
        return;
      }
      Object.values(selects).forEach((s) => { s.disabled = true; s.classList.add("right"); });
      line("file", `Saved \`${step.file}\``);
      mekSay(`<strong>${cheer()}</strong> That's exactly right.`, { mood: "wow", near: check, actions: [continueAction()] });
    } }, "Check");
    controls.replaceChildren(h("div", { class: "editor" }, h("div", { class: "editor-tab" }, step.file), code), h("div", { class: "row" }, check), feedback);
  }

  root.append(
    h("div", { class: "try" },
      mdEl("p", cfg.intro, { class: "lead" }),
      task,
      h("div", { class: "term" },
        h("div", { class: "term-bar" }, h("span", { class: "term-dots", "aria-hidden": "true" }, h("i"), h("i"), h("i")), h("span", {}, cfg.window || `claude · ${cfg.project}`)),
        screen,
      ),
      controls,
    ),
  );
  line("claude", cfg.window ? "Hi! How can I help today?" : "Welcome to Claude Code. What should we work on?");
  showStep();
}

// ---------- Play: sort each item into the right bucket ----------

export function renderSort(root, lesson, done) {
  const game = lesson.play;
  let order = shuffle([...game.items]);
  let at = 0;
  let score = 0;
  const stage = h("div", { class: "sort-stage", "aria-live": "polite" });
  const scoreEl = h("span", { class: "pill" });

  function show() {
    scoreEl.textContent = `${score} / ${order.length}`;
    if (at >= order.length) {
      const great = score >= order.length - 1;
      stage.replaceChildren(
        h("div", { class: "sort-score" }, h("strong", {}, `${score} of ${order.length}`), " sorted correctly"),
        h("div", { class: "row" }, h("button", { class: "btn ghost", onclick: () => { order = shuffle([...game.items]); at = 0; score = 0; show(); } }, "Play again")),
      );
      done(`${great ? "Brilliant!" : "Good effort!"} You sorted <strong>${score} of ${order.length}</strong> correctly.`);
      return;
    }
    const item = order[at];
    const buttons = game.buckets.map((b) =>
      h("button", { class: "bucket", onclick: () => answer(b.id) }, b.label),
    );
    const feedback = h("div", { class: "sort-feedback" });
    stage.replaceChildren(
      h("div", { class: "sort-progress" }, `${at + 1} of ${order.length}`),
      mdEl("div", item.text, { class: "sort-card enter" }),
      h("div", { class: "buckets" }, buttons),
      feedback,
    );
    function answer(id) {
      const right = id === item.bucket;
      if (right) score++;
      buttons.forEach((b, i) => {
        b.disabled = true;
        if (game.buckets[i].id === item.bucket) b.classList.add("right");
        else if (game.buckets[i].id === id) b.classList.add("wrong");
      });
      const chosen = buttons[game.buckets.findIndex((b) => b.id === id)];
      mekSay(`<strong>${right ? cheer() : oops()}</strong> ${md(item.why)}`, { mood: right ? "wow" : "oops", near: chosen, actions: [{ label: at === order.length - 1 ? "See my score ▶" : "Next ▶", onClick: () => { at++; show(); } }] });
      scoreEl.textContent = `${score} / ${order.length}`;
    }
  }

  root.append(h("div", { class: "play" }, h("div", { class: "play-head" }, mdEl("p", game.prompt, { class: "lead" }), scoreEl), stage));
  show();
}

// ---------- Play: put the steps in order ----------

export function renderOrder(root, lesson, done) {
  const game = lesson.play;
  const stage = h("div", { class: "order-stage", "aria-live": "polite" });
  function round() {
    const shuffled = game.items.map((text, i) => ({ text, i })).sort(() => Math.random() - 0.5);
    if (shuffled.every((x, k) => x.i === k)) shuffled.reverse();
    const picked = [];
    const buttons = shuffled.map((item) => {
      const b = h("button", { class: "order-item", onclick: () => pick(item, b) }, h("span", { class: "order-no" }, ""), h("span", { html: md(item.text) }));
      return b;
    });
    const feedback = h("div", { class: "sort-feedback" });
    stage.replaceChildren(h("p", { class: "muted" }, "Click the steps in the order they happen."), h("div", { class: "order-list" }, buttons), feedback);
    function pick(item, b) {
      if (b.classList.contains("picked")) return;
      picked.push(item);
      b.classList.add("picked");
      b.querySelector(".order-no").textContent = picked.length;
      if (picked.length < game.items.length) return;
      const right = picked.filter((p, k) => p.i === k).length;
      buttons.forEach((btn, k) => {
        btn.disabled = true;
        const pos = picked.indexOf(shuffled[k]);
        btn.classList.add(shuffled[k].i === pos ? "right" : "wrong");
      });
      const all = right === game.items.length;
      feedback.replaceChildren(
        all ? null : h("p", { class: "order-answer-title" }, "The right order:"),
        all ? null : h("ol", { class: "order-answer" }, game.items.map((t) => h("li", { html: md(t) }))),
        all ? null : h("p", { class: "muted", html: md(game.why || "") }),
        h("div", { class: "row" }, h("button", { class: "btn ghost", onclick: round }, "Play again")),
      );
      done(all
        ? `<strong>${cheer()}</strong> Perfect order. ${md(game.why || "")}`
        : `<strong>${right} of ${game.items.length} in the right place.</strong> The right order is shown on the page.`);
    }
  }
  root.append(h("div", { class: "play" }, mdEl("p", game.prompt, { class: "lead" }), stage));
  round();
}

// ---------- Try it: a context window that fills up ----------

export function renderContext(root, lesson, done) {
  const cfg = lesson.try;
  let messages = [];
  let freshChat = false;
  const finished = new Set();
  const list = h("div", { class: "cx-chat", "aria-live": "polite" });
  const meter = h("div", { class: "cx-meter", "aria-hidden": "true" });
  const meterLabel = h("span", { class: "cx-meter-label" });
  const tokenView = h("div", { class: "cx-tokens" });
  const input = h("input", { class: "term-input", type: "text", placeholder: "Type a message, or pick one below", "aria-label": "Message to the AI" });
  const note = h("div", { class: "tm-note", "aria-live": "polite" });
  const taskList = h("ul", { class: "tasks" });

  function tick(id) {
    if (finished.has(id)) return;
    finished.add(id);
    taskList.replaceChildren(...cfg.tasks.map((t) => h("li", { class: finished.has(t.id) ? "done" : "" }, h("span", { class: "check", "aria-hidden": "true" }, finished.has(t.id) ? "✓" : ""), h("span", { html: md(t.text) }))));
    if (finished.size === cfg.tasks.length) {
      done(md(cfg.done));
    }
  }

  function render() {
    const { kept, used } = fitWindow(messages, cfg.capacity);
    list.replaceChildren(
      ...(messages.length ? [] : [h("p", { class: "muted cx-empty" }, "An empty chat. The window is empty too.")]),
      ...messages.map((m, i) => h("div", { class: `cx-msg ${m.who}${kept.has(i) ? "" : " dropped"}` },
        h("span", { class: "cx-who" }, m.who === "you" ? "You" : "AI"),
        h("span", { class: "cx-text" }, m.text),
        h("span", { class: "cx-count" }, `${cxTokenize(m.text).length} tokens`),
        kept.has(i) ? null : h("span", { class: "cx-out" }, "🙈 Outside the window: the AI can't see this any more"),
      )),
    );
    meter.replaceChildren(...messages.map((m, i) => (kept.has(i) ? h("span", { class: `cx-seg ${m.who}`, style: `width:${(cxTokenize(m.text).length / cfg.capacity) * 100}%` }) : null)).filter(Boolean));
    meterLabel.textContent = `${used} of ${cfg.capacity} tokens used`;
    list.scrollTop = list.scrollHeight;
    if (messages.some((_, i) => !kept.has(i))) tick("overflow");
  }

  function send(text) {
    text = text.trim();
    if (!text) return;
    messages.push({ who: "you", text });
    tokenView.replaceChildren(h("span", { class: "muted small" }, "Your message as tokens: "), ...cxTokenize(text).map((t) => h("span", { class: "cx-tok" }, t)));
    tick("tokens");
    const { kept } = fitWindow(messages, cfg.capacity);
    const answer = reply(text, messages.filter((_, i) => kept.has(i)).map((m) => m.text));
    messages.push({ who: "ai", text: answer.text });
    const toldName = messages.some((m) => m.who === "you" && /my name is/i.test(m.text));
    if (answer.fact === "name" && !answer.knew && toldName) {
      tick("forgot");
      mekSay("You did tell it your name, but that message has dropped out of the window. It can only use what it can see.", { mood: "oops" });
    } else if (answer.fact === "name" && answer.knew && freshChat) {
      tick("fresh");
      if (finished.size < cfg.tasks.length) mekSay("A short, focused chat: your name is right there in the window, so it knows.", { mood: "happy" });
    }
    input.value = "";
    render();
  }

  input.addEventListener("keydown", (e) => e.key === "Enter" && send(input.value));
  const newChat = h("button", { class: "btn ghost", onclick: () => {
    messages = [];
    freshChat = true;
    tokenView.replaceChildren();
    mekSay("A new chat starts with an empty window. Give it only what matters for the task.", { mood: "happy" });
    render();
  } }, "🗒️ New chat");

  root.append(
    h("div", { class: "try" },
      mdEl("p", cfg.intro, { class: "lead" }),
      h("div", { class: "tm" },
        h("div", { class: "tm-main" },
          h("div", { class: "cx-window-head" }, h("strong", {}, "Context window"), meterLabel),
          meter,
          list,
          tokenView,
          h("div", { class: "term-prompt" }, h("span", { class: "term-caret" }, ">"), input, h("button", { class: "btn primary", onclick: () => send(input.value) }, "Send")),
          h("div", { class: "chips" }, cfg.chips.map((c) => h("button", { class: "chip", title: c, onclick: () => send(c) }, c.length > 34 ? `${c.slice(0, 32)}…` : c))),
          h("div", { class: "row" }, newChat),
          note,
        ),
        h("aside", { class: "tm-side" }, h("h4", {}, "Your experiments"), taskList),
      ),
    ),
  );
  taskList.replaceChildren(...cfg.tasks.map((t) => h("li", {}, h("span", { class: "check", "aria-hidden": "true" }), h("span", { html: md(t.text) }))));
  render();
}

// ---------- Do it for real in Claude Code ----------

// Optional, folded away: the academy works fully in the browser, and this is extra practice for
// people who have Claude Code. AI basics lessons also work in the free claude.ai app.
export function renderReal(lesson, track) {
  const real = lesson.real;
  const copy = h("button", { class: "btn ghost small", onclick: (e) => copyText(real.command, e.currentTarget) }, "Copy");
  return h("details", { class: "real" },
    h("summary", { class: "real-head" }, h("span", { class: "real-badge" }, "Optional"), h("strong", {}, "Have Claude Code? Practise this for real"), h("span", { class: "real-chevron", "aria-hidden": "true" }, "▾")),
    h("div", { class: "real-body" },
      h("p", { class: "muted small" }, "Everything in this lesson works right here in your browser. If you use Claude Code, this command runs a guided practice in your own session:"),
      h("div", { class: "cmd" }, h("code", {}, real.command), copy),
      h("ol", {}, real.steps.map((s) => mdEl("li", s))),
      h("p", { class: "small", html: `Questions about this lesson? In Claude Code, type <code>/academy:tutor ${lesson.id}</code>.` }),
      track === "basics" ? h("p", { class: "small muted" }, "No Claude Code? These experiments also work in the free ", h("a", { href: "https://claude.ai", target: "_blank", rel: "noopener" }, "claude.ai ↗"), " app.") : null,
      h("p", { class: "small" },
        real.link ? h("a", { href: real.link.href, target: "_blank", rel: "noopener" }, `${real.link.label} ↗`) : null,
        real.link ? " · " : null,
        h("a", { href: "https://code.claude.com/docs", target: "_blank", rel: "noopener" }, "What Claude Code is, and how to get it ↗"),
      ),
    ),
  );
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
