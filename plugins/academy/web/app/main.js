// mekhor Academy: the app shell. Hash routes:
//   #/                      home: what to do now, and your path
//   #/welcome               choose a starting point
//   #/lesson/<id>/<step>    a lesson step (learn | see | try | play | test | episode)
//   #/me                    rank, titles and achievements
import { TRACKS, STEPS, findLesson } from "../content/curriculum.js";
import { LESSONS } from "../content/lessons/index.js";
import { EPISODES } from "../content/episodes/index.js";
import * as P from "./lib/progress.js";
import { RANKS, rankFor, starsFor, stars, badgeFor } from "./lib/rewards.js";
import { load, save, reset } from "./lib/store.js";
import { h } from "./ui/dom.js";
import { mek, mekSays } from "./ui/mascot.js";
import { renderLearn, renderSee, renderTinyModel, renderTerminal, renderContext, renderSort, renderOrder, renderReal } from "./ui/steps.js";
import { renderEpisode } from "./cartoon/player.js";
import { openShare } from "./ui/share.js";
import { initGuide, say as mekSay, quiet, away, back, goHome } from "./ui/guide.js";
import { praise } from "./ui/voices.js";

let state = load();
const app = document.getElementById("app");

function setState(next) {
  const before = rankFor(state.xp);
  state = next;
  save(state);
  renderHeader();
  const after = rankFor(state.xp);
  if (after.level > before.level) rankUp(after);
}

const setName = (name) => setState({ ...state, name });

// ---------- Header, toast ----------

function renderHeader() {
  const rank = rankFor(state.xp);
  const el = document.getElementById("xp");
  el.replaceChildren(h("span", { "aria-hidden": "true" }, rank.icon), h("span", { class: "rank-name" }, rank.title), h("strong", {}, `${state.xp} XP`));
  el.title = "Your rank and experience points";
}

function toast(content, ms = 6000) {
  const t = h("div", { class: "toast", role: "status" }, content);
  document.body.append(t);
  setTimeout(() => t.classList.add("out"), ms);
  setTimeout(() => t.remove(), ms + 400);
}

function rankUp(rank) {
  celebrate();
  toast(h("div", { class: "toast-body" },
    h("span", { class: "toast-icon" }, rank.icon),
    h("div", {}, h("strong", {}, "New rank!"), h("div", {}, rank.title)),
    h("button", { class: "btn small primary", onclick: () => shareRank() }, "Share"),
  ), 8000);
}

function shareRank() {
  const rank = rankFor(state.xp);
  openShare({ kind: "rank", rank, card: { eyebrow: "New rank", headline: rank.title, badge: `${rank.icon} Level ${rank.level} of ${RANKS.length}`, detail: `${state.xp} XP earned` }, onName: setName }, () => state.name);
}

function setupMenu() {
  const button = document.getElementById("menu-button");
  const menu = document.getElementById("menu");
  const resetBtn = document.getElementById("reset");
  let armed = false;
  button.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    armed = false;
    resetBtn.textContent = "Reset my progress";
  });
  document.addEventListener("click", (e) => {
    if (!menu.hidden && !menu.contains(e.target) && e.target !== button) {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }
  });
  // One switch for every voice: Mek and the episode cast.
  const voices = document.getElementById("voices");
  const drawVoices = () => (voices.textContent = state.sound !== false ? "🔊 Voices: on" : "🔇 Voices: off");
  drawVoices();
  voices.addEventListener("click", () => {
    setState({ ...state, sound: state.sound === false });
    if (state.sound === false) window.speechSynthesis?.cancel();
    drawVoices();
  });
  document.getElementById("change-path").addEventListener("click", () => {
    menu.hidden = true;
    location.hash = "#/welcome";
  });
  resetBtn.addEventListener("click", () => {
    if (!armed) {
      armed = true;
      resetBtn.textContent = "Click again: this clears everything";
      return;
    }
    reset();
    state = load();
    renderHeader();
    menu.hidden = true;
    location.hash = "#/welcome";
  });
}

// ---------- Routing ----------

function route() {
  const [, view, id, step] = location.hash.split("/");
  window.scrollTo(0, 0);
  document.getElementById("menu").hidden = true;
  window.speechSynthesis?.cancel();
  quiet();
  back();
  goHome();
  if (view === "welcome" || !state.path) return welcome();
  if (view === "lesson") return lessonView(id, step);
  if (view === "me") return profile();
  return home();
}

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

// ---------- Welcome ----------

function welcome() {
  document.title = "Welcome · mekhor Academy";
  away(); // the big Mek in the middle welcomes them; one Mek on screen at a time
  const choose = (path) => {
    setState({ ...state, path });
    go("#/");
  };
  const option = (path, emoji, title, text) =>
    h("button", { class: `path-card${state.path === path ? " chosen" : ""}`, onclick: () => choose(path) },
      h("span", { class: "path-emoji", "aria-hidden": "true" }, emoji),
      h("strong", {}, title),
      h("span", {}, text),
    );
  app.replaceChildren(
    h("section", { class: "welcome" },
      mek("wow", 120),
      h("h1", {}, "Welcome to mekhor Academy"),
      h("p", { class: "lead" }, "Learn AI and Claude Code one small step at a time. Every lesson ends with a cartoon episode set in an office, where you help the team out of trouble."),
      h("h2", { class: "welcome-q" }, "Where would you like to start?"),
      h("div", { class: "paths" },
        option("beginner", "🌱", "I'm new to AI", "Start from the very beginning: what AI is and how it works."),
        option("developer", "🛠️", "I use AI, but I'm new to Claude Code", "Go straight to Claude Code. The basics stay open whenever you want them."),
      ),
      h("p", { class: "muted small" }, "You can change this any time from the menu. Your progress stays in this browser only."),
    ),
  );
}

// ---------- Home: what to do now, and your path ----------

function lessonStatus(lesson) {
  if (P.isPassed(state, lesson.id)) return "done";
  if (!lesson.ready) return "soon";
  return P.isLessonOpen(TRACKS, state, lesson.id) ? "open" : "locked";
}

function firstUnfinishedStep(id) {
  const steps = state.lessons[id]?.steps || {};
  return (STEPS.find((s) => !steps[s.id]) || STEPS[0]).id;
}

function lessonNode(lesson, status, number) {
  const best = state.lessons[lesson.id];
  const note = status === "done"
    ? `${stars(starsFor(best.best, EPISODES[lesson.id].pass))}  ·  ${badgeFor(EPISODES[lesson.id].badge, best.best).label}`
    : status === "locked" ? "Finish the lesson above first" : `${LESSONS[lesson.id].minutes} min · ends with a cartoon episode`;
  const body = [
    h("span", { class: "node-dot", "aria-hidden": "true" }, status === "done" ? "✓" : status === "locked" ? "🔒" : number),
    h("span", { class: "node-text" }, h("strong", {}, lesson.title), h("small", {}, note)),
    status === "current" ? h("span", { class: "btn primary small node-go" }, "Start") : null,
  ];
  const href = `#/lesson/${lesson.id}/${status === "done" ? "learn" : firstUnfinishedStep(lesson.id)}`;
  return h("li", { class: `node ${status} lesson` },
    ["current", "open", "done"].includes(status) ? h("a", { href }, body) : h("div", { "aria-disabled": "true" }, body));
}

function home() {
  document.title = "mekhor Academy";
  const next = P.nextLesson(TRACKS, state);
  const fresh = state.xp === 0;
  const started = next && Object.keys(state.lessons[next.id]?.steps || {}).length > 0;

  // 1. One message and one button: what to do now.
  const message = !next
    ? "You've finished everything that's ready. New lessons are on the way!"
    : fresh
      ? "Hi, I'm Mek! Learning here is one small step at a time. Your first lesson is ready."
      : started ? "Welcome back! Let's pick up where you left off." : "Nice work. Your next lesson is ready.";
  const nextHref = next ? `#/lesson/${next.id}/${firstUnfinishedStep(next.id)}` : "#/";
  setTimeout(() => mekSay(message, { mood: "happy", actions: next ? [{ label: started ? "Continue ▶" : "Start ▶", href: nextHref }] : [] }), 400);
  const top = h("section", { class: "now" },
    next
      ? h("a", { class: "now-card", href: `#/lesson/${next.id}/${firstUnfinishedStep(next.id)}` },
          h("span", { class: "eyebrow" }, started ? "Continue" : "Next lesson"),
          h("strong", { class: "now-title" }, next.title),
          h("span", { class: "muted" }, next.summary),
          h("span", { class: "btn primary" }, started ? "Continue" : "Start"),
        )
      : null,
  );

  // 2. The path: only lessons that exist, the current track open, other tracks folded.
  const current = TRACKS.find((t) => next && t.lessons.some((l) => l.id === next.id)) || TRACKS[0];
  const tracks = TRACKS.map((track, ti) => {
    let n = 0;
    const nodes = [];
    let soon = 0;
    for (const lesson of track.lessons) {
      if (!lesson.ready) {
        soon++;
        continue;
      }
      const status = next && lesson.id === next.id ? "current" : lessonStatus(lesson);
      nodes.push(lessonNode(lesson, status, ++n));
    }
    if (soon) {
      nodes.push(h("li", { class: "node soon more" }, h("div", {},
        h("span", { class: "node-dot", "aria-hidden": "true" }, "…"),
        h("span", { class: "node-text" }, h("small", {}, "More lessons coming soon")),
      )));
    }
    const ready = track.lessons.filter((l) => l.ready);
    const passed = ready.filter((l) => P.isPassed(state, l.id)).length;
    const status = !ready.length ? "Coming soon" : passed === ready.length ? "✓ Done" : `${passed} of ${ready.length} done`;
    const heading = [h("span", { class: "track-no" }, `${ti + 1}`), h("span", { class: "track-name" }, track.title), h("span", { class: "track-status" }, status)];
    if (track === current) {
      return h("section", { class: "track-open" }, h("h2", { class: "track-line" }, heading), h("p", { class: "muted track-aud" }, track.audience), h("ol", { class: "path" }, nodes));
    }
    if (!ready.length) return h("div", { class: "track-fold empty" }, h("div", { class: "track-line" }, heading));
    return h("details", { class: "track-fold" }, h("summary", { class: "track-line" }, heading), h("ol", { class: "path" }, nodes));
  });

  app.replaceChildren(top, h("section", { class: "journey" }, h("h2", { class: "journey-title" }, "Your path"), tracks));
}

// ---------- Profile: rank, titles, achievements ----------

function profile() {
  document.title = "My progress · mekhor Academy";
  const rank = rankFor(state.xp);
  const nameInput = h("input", { type: "text", value: state.name || "", placeholder: "Your name (for share cards)", maxlength: "40", "aria-label": "Your name" });
  nameInput.addEventListener("change", () => setName(nameInput.value.trim()));
  const lessons = Object.entries(state.lessons).filter(([id, l]) => l.passed && LESSONS[id] && EPISODES[id]);

  app.replaceChildren(
    h("section", { class: "profile" },
      h("a", { class: "back", href: "#/" }, "← Back"),
      h("div", { class: "rank-card" },
        h("span", { class: "rank-icon", "aria-hidden": "true" }, rank.icon),
        h("div", { class: "rank-info" },
          h("span", { class: "eyebrow" }, `Level ${rank.level} of ${RANKS.length}`),
          h("h1", {}, rank.title),
          h("div", { class: "rank-bar", role: "progressbar", "aria-valuenow": Math.round(rank.progress * 100), "aria-valuemin": "0", "aria-valuemax": "100" }, h("span", { style: `width:${Math.round(rank.progress * 100)}%` })),
          h("p", { class: "muted" }, rank.next ? `${state.xp} XP · ${rank.next.xp - state.xp} XP to ${rank.next.icon} ${rank.next.title}` : `${state.xp} XP · the highest rank!`),
        ),
        h("button", { class: "btn primary", onclick: shareRank }, "Share my rank"),
      ),
      h("label", { class: "name-row" }, h("span", {}, "Name on your share cards"), nameInput),
      h("h2", {}, "Titles"),
      h("ol", { class: "ladder" },
        RANKS.map((r, i) => h("li", { class: state.xp >= r.xp ? "earned" : "" },
          h("span", { class: "ladder-icon" }, r.icon),
          h("strong", {}, r.title),
          h("span", { class: "muted" }, i === 0 ? "Start" : `${r.xp} XP`),
        )),
      ),
      h("h2", {}, `Badges: ${lessons.length} of ${Object.keys(EPISODES).length}`),
      h("p", { class: "muted small" }, "Every lesson has its own badge. A perfect episode makes it Gold."),
      h("ol", { class: "ladder badges" },
        Object.entries(EPISODES).map(([lid, ep]) => {
          const got = state.lessons[lid]?.passed;
          const b = badgeFor(ep.badge, state.lessons[lid]?.best || 0);
          return h("li", { class: got ? "earned" : "", title: LESSONS[lid].title },
            h("span", { class: "ladder-icon" }, ep.badge.icon),
            h("strong", {}, ep.badge.name),
            h("span", { class: "muted" }, got ? `${b.medal} ${b.level}` : LESSONS[lid].title),
          );
        }),
      ),
      h("h2", {}, "Achievements"),
      lessons.length
        ? h("div", { class: "achievements" },
            lessons.map(([id, l]) => {
              const ep = EPISODES[id];
              const total = ep.questions.length;
              const correct = Math.round(l.best * total);
              const b = badgeFor(ep.badge, l.best);
              return h("div", { class: "achievement" },
                h("span", { class: "stars" }, stars(starsFor(l.best, ep.pass))),
                h("strong", {}, LESSONS[id].title),
                h("span", { class: "muted" }, `${b.label} · ${correct}/${total}`),
                h("button", { class: "btn small ghost", onclick: () => shareLesson(id, correct, total) }, "Share"),
              );
            }),
          )
        : h("p", { class: "muted" }, "Complete a lesson to collect your first achievement."),
    ),
  );
}

function shareLesson(id, correct, total) {
  const lesson = LESSONS[id];
  const ep = EPISODES[id];
  const b = badgeFor(ep.badge, correct / total);
  openShare({
    kind: "lesson", title: lesson.title, correct, total, rank: rankFor(state.xp), badge: b,
    card: { eyebrow: "Lesson complete", headline: lesson.title, badge: `${b.icon} ${b.name}  ${b.medal}`, detail: `${b.level} badge · ${correct} of ${total} right in "${ep.title}"` },
    onName: setName,
  }, () => state.name);
}

// ---------- A lesson ----------

function lessonView(id, stepId) {
  const meta = findLesson(id);
  const lesson = LESSONS[id];
  if (!meta || !lesson || !(P.isLessonOpen(TRACKS, state, id) || P.isPassed(state, id))) return go("#/");

  // Steps open in order: the furthest you can go is the first step not yet finished.
  // Once the lesson is complete, every step stays open for review.
  const furthest = () => {
    if (P.isPassed(state, id)) return STEPS.length - 1;
    const first = STEPS.findIndex((s) => !state.lessons[id]?.steps?.[s.id]);
    return first === -1 ? STEPS.length - 1 : first;
  };
  const asked = Math.max(0, STEPS.findIndex((s) => s.id === stepId));
  if (asked > furthest()) return go(`#/lesson/${id}/${STEPS[furthest()].id}`);
  const index = asked;
  const step = STEPS[index];
  const track = TRACKS.find((t) => t.id === meta.track);
  document.title = `${lesson.title} · mekhor Academy`;

  const tabs = h("nav", { class: "steps", "aria-label": "Lesson steps" });
  const drawTabs = () => {
    const reach = furthest();
    tabs.replaceChildren(
      ...STEPS.map((s, i) => {
        const done = !!state.lessons[id]?.steps?.[s.id];
        const cls = `step-tab${i === index ? " current" : ""}${done ? " done" : ""}${i > reach ? " locked" : ""}`;
        const inner = [h("span", { class: "step-dot", "aria-hidden": "true" }, done ? "✓" : i > reach ? "🔒" : i + 1), h("span", {}, s.id === "episode" ? `🎬 ${s.label}` : s.label)];
        return i > reach
          ? h("span", { class: cls, "aria-disabled": "true", title: "Finish the step before this one first" }, inner)
          : h("a", { class: cls, href: `#/lesson/${id}/${s.id}`, "aria-current": i === index ? "step" : null }, inner);
      }),
    );
  };
  drawTabs();

  // "Next" is disabled until this step is finished.
  const nextStep = STEPS[index + 1];
  const stepDone = () => !!state.lessons[id]?.steps?.[step.id] || P.isPassed(state, id);
  const nextLink = nextStep
    ? h("a", { class: `btn ${stepDone() ? "primary" : "ghost disabled"}`, href: `#/lesson/${id}/${nextStep.id}`, "aria-disabled": stepDone() ? null : "true", title: stepDone() ? null : "Finish this step to continue" }, `Next: ${nextStep.label} →`)
    : null;
  nextLink?.addEventListener("click", (e) => {
    if (!stepDone()) e.preventDefault();
  });
  const complete = (message) => {
    setState(P.completeStep(state, id, step.id));
    drawTabs();
    if (nextLink) {
      nextLink.className = "btn primary";
      nextLink.removeAttribute("aria-disabled");
      nextLink.removeAttribute("title");
    }
    if (nextStep) {
      const extra = step.id === "try" && lesson.real ? " Have Claude Code? You can also practise this for real, below." : "";
      mekSay(`${message ? `${message} ` : `${praise()} `}${extra} Next up: <strong>${nextStep.id === "episode" ? "the episode" : nextStep.label}</strong>.`, {
        mood: "wow",
        actions: [{ label: `Next: ${nextStep.label} ▶`, href: `#/lesson/${id}/${nextStep.id}` }],
      });
    }
  };

  const body = h("div", { class: "step-body" });
  app.replaceChildren(
    h("article", { class: "lesson" },
      h("header", { class: "lesson-head" },
        h("a", { class: "back", href: "#/" }, "← Back"),
        h("span", { class: "eyebrow" }, track.title),
        h("h1", {}, lesson.title),
      ),
      tabs,
      body,
      h("footer", { class: "lesson-foot" },
        index > 0 ? h("a", { class: "btn ghost", href: `#/lesson/${id}/${STEPS[index - 1].id}` }, `← ${STEPS[index - 1].label}`) : h("span"),
        nextLink || h("span"),
      ),
    ),
  );

  if (step.id === "learn") renderLearn(body, lesson, () => { complete(); go(`#/lesson/${id}/see`); });
  else if (step.id === "see") renderSee(body, lesson, complete);
  else if (step.id === "try") {
    if (lesson.try.kind === "tiny-model") renderTinyModel(body, lesson, complete);
    else if (lesson.try.kind === "context") renderContext(body, lesson, complete);
    else renderTerminal(body, lesson, complete);
    if (lesson.real) body.append(renderReal(lesson, meta.track));
  } else if (step.id === "play") (lesson.play.kind === "order" ? renderOrder : renderSort)(body, lesson, complete);
  else {
    away();
    renderEpisodeStep(body, id, drawTabs);
  }
}

// The episode is the lesson's test: watch, answer, get a score. Reach the pass mark and the lesson
// is complete; fall short and you can retry the questions straight away, or watch it again first.
function renderEpisodeStep(body, id, drawTabs, startAt, resume) {
  const episode = EPISODES[id];
  const total = episode.questions.length;
  const needed = Math.ceil(episode.pass * total);
  body.replaceChildren();

  // Came back to an unfinished episode? Offer to continue where they left off.
  const spot = state.lessons[id]?.episodeSpot;
  if (!startAt && !resume && spot && (spot.beat > 0 || spot.q != null)) {
    const where = spot.q != null
      ? `You stopped at question ${spot.q + 1} of ${total}.`
      : `You stopped ${Math.round((spot.beat / episode.beats.length) * 100)}% of the way through the episode.`;
    body.append(h("div", { class: "quiz-result resume-card" },
      mek("happy", 88),
      h("h3", {}, "Welcome back!"),
      h("p", {}, where),
      h("div", { class: "row center" },
        h("button", { class: "btn primary", onclick: () => renderEpisodeStep(body, id, drawTabs, spot.q != null ? "questions" : undefined, spot) }, "Continue where I left off"),
        h("button", { class: "btn ghost", onclick: () => { setState(P.saveEpisodeSpot(state, id, null)); renderEpisodeStep(body, id, drawTabs, undefined, { beat: 0 }); } }, "Start the episode over"),
      ),
    ));
    return;
  }

  if (startAt !== "questions") {
    body.append(h("div", { class: "ep-intro" }, mekSays(`${episode.intro} Get ${needed} of ${total} right to complete the lesson.`, "wow"),
      h("div", { class: "cast" }, Object.values(episode.cast).map((p) => h("span", { class: "cast-chip", style: `--tag:${p.look.shirt}` }, h("strong", {}, p.name), ` ${p.role}`)))));
  }
  renderEpisode(body, episode, {
    sound: state.sound,
    startAt,
    resume,
    onSpot: (where) => setState(P.saveEpisodeSpot(state, id, where)),
    onSound: (on) => setState({ ...state, sound: on }),
    // showOnEpisode(node) opens the result on the episode itself, so nobody has to scroll for it.
    finish: (correct, _total, showOnEpisode = (node) => body.append(node)) => {
      const score = correct / total;
      const passed = score >= episode.pass;
      const first = passed && !P.isPassed(state, id);
      setState(P.recordEpisode(state, id, score, episode.pass));
      drawTabs();
      body.querySelector(".ep-intro")?.remove();
      if (!passed) {
        showOnEpisode(h("div", { class: "quiz-result fail lesson-complete" },
          mek("think", 96),
          h("h3", {}, "Almost there"),
          h("p", {}, `${correct} of ${total} right. You need ${needed} to complete the lesson.`),
          h("div", { class: "row center" },
            h("button", { class: "btn primary", onclick: () => renderEpisodeStep(body, id, drawTabs, "questions") }, "Try the questions again"),
            h("button", { class: "btn ghost", onclick: () => renderEpisodeStep(body, id, drawTabs) }, "Watch the episode again"),
          ),
        ));
        return;
      }
      if (first) celebrate();
      const b = badgeFor(episode.badge, score);
      const next = P.nextLesson(TRACKS, state);
      back();
      mekSay(next ? "Brilliant! Ready for the next one?" : "Brilliant! That's every lesson done.", {
        mood: "wow",
        actions: next ? [{ label: `Next lesson: ${next.title} ▶`, href: `#/lesson/${next.id}/learn` }] : [{ label: "Back to my path ▶", href: "#/" }],
      });
      showOnEpisode(
        h("div", { class: "quiz-result pass lesson-complete" },
          h("span", { class: "big-icon badge-icon" }, b.icon, h("span", { class: "badge-medal" }, b.medal)),
          h("p", { class: "result-stars" }, stars(starsFor(score, episode.pass))),
          h("h3", {}, `Lesson complete! New badge: ${b.name}`),
          h("p", { class: "muted small" }, b.level === "Gold" ? "🥇 Gold: a perfect episode." : "🥈 Silver. Get every question right for Gold: you can replay the episode any time."),
          h("p", {}, `${correct} of ${total} right in "${episode.title}".${first ? ` +${P.XP.pass} XP` : ""}`),
          h("div", { class: "row center" },
            next ? h("a", { class: "btn primary", href: `#/lesson/${next.id}/learn` }, `Next lesson: ${next.title} →`) : h("a", { class: "btn primary", href: "#/" }, "Back to my path"),
            h("button", { class: "btn ghost", onclick: () => shareLesson(id, correct, total) }, "Share"),
          ),
        ),
      );
    },
  });
}

function celebrate() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const layer = h("div", { class: "confetti", "aria-hidden": "true" });
  for (let i = 0; i < 60; i++) {
    layer.append(h("i", { style: `left:${Math.random() * 100}%;animation-delay:${Math.random() * 0.4}s;--hue:${[262, 168, 45, 330][i % 4]}` }));
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 2600);
}

setupMenu();
renderHeader();
initGuide({ sound: () => state.sound !== false });
window.addEventListener("hashchange", route);
route();
