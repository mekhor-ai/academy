import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STEPS } from "../plugins/academy/web/content/curriculum.js";
import { LESSONS } from "../plugins/academy/web/content/lessons/index.js";
import { EPISODES } from "../plugins/academy/web/content/episodes/index.js";
import { RANKS, rankFor, starsFor, badgeFor, shareText, linkedInUrl } from "../plugins/academy/web/app/lib/rewards.js";

// The rig module is browser-free text, so poses and moods can be checked by reading it.
const rig = readFileSync(new URL("../plugins/academy/web/app/cartoon/rig.js", import.meta.url), "utf8");
const block = (name) => rig.slice(rig.indexOf(`const ${name} = {`), rig.indexOf("};", rig.indexOf(`const ${name} = {`)));
const POSES = [...block("POSES").matchAll(/^\s+(\w+):/gm)].map((m) => m[1]);
const MOODS = [...block("FACES").matchAll(/^\s+(\w+):/gm)].map((m) => m[1]);
const FX = [...block("FX").matchAll(/(\w+):/g)].map((m) => m[1]);

test("every lesson ends with an episode step", () => {
  assert.equal(STEPS.at(-1).id, "episode");
});

test("every written lesson has exactly one episode", () => {
  assert.deepEqual(Object.keys(EPISODES).sort(), Object.keys(LESSONS).sort());
});

for (const ep of Object.values(EPISODES)) {
  test(`episode "${ep.title}" is well formed`, () => {
    assert.ok(ep.title && ep.intro && ep.beats.length > 8);
    const cast = Object.keys(ep.cast);
    for (const c of Object.values(ep.cast)) assert.ok(c.name && c.role && c.look?.skin && c.look?.shirt, `cast member ${c.name}`);

    const placed = new Set();
    const marks = new Set();
    for (const beat of ep.beats) {
      const moves = [...(beat.do || []), ...Object.entries(beat.others || {}).map(([actor, o]) => ({ actor, ...o }))];
      for (const a of moves) {
        assert.ok(cast.includes(a.actor), `unknown actor ${a.actor}`);
        if (a.at != null || a.enter) placed.add(a.actor);
        if (a.pose) assert.ok(POSES.includes(a.pose), `unknown pose ${a.pose}`);
        if (a.mood) assert.ok(MOODS.includes(a.mood), `unknown mood ${a.mood}`);
        if (a.fx) assert.ok(FX.includes(a.fx), `unknown effect ${a.fx}`);
      }
      if (beat.say) {
        assert.ok(placed.has(beat.say), `${beat.say} speaks before being on stage: "${beat.text}"`);
        assert.ok(beat.text);
        if (beat.pose) assert.ok(POSES.includes(beat.pose), `unknown pose ${beat.pose}`);
        if (beat.mood) assert.ok(MOODS.includes(beat.mood), `unknown mood ${beat.mood}`);
        if (beat.fx) assert.ok(FX.includes(beat.fx), `unknown effect ${beat.fx}`);
        if (beat.bubble) assert.ok(["talk", "shout", "think"].includes(beat.bubble));
      }
      if (beat.camera?.on) assert.ok(placed.has(beat.camera.on), `camera on ${beat.camera.on} before they're on stage`);
      if (beat.screen) assert.ok(["chat", "terminal"].includes(beat.screen.kind) && beat.screen.lines.length);
      if (beat.mark) {
        assert.ok(!marks.has(beat.mark), `duplicate mark ${beat.mark}`);
        marks.add(beat.mark);
      }
    }

    // The episode is the lesson's test: a pass mark, enough questions, and every learn card covered.
    assert.ok(ep.pass > 0 && ep.pass <= 1, "a pass mark");
    assert.ok(ep.questions.length >= 5, "at least 5 questions");
    const cards = LESSONS[ep.lesson].learn.map((c) => c.title);
    const covered = new Set(ep.questions.flatMap((q) => q.covers || []));
    for (const c of covered) assert.ok(cards.includes(c), `question covers unknown card "${c}"`);
    for (const c of cards) assert.ok(covered.has(c), `learn card "${c}" isn't tested by any question in the episode`);
    for (const q of ep.questions) {
      assert.ok(q.covers?.length, `question "${q.q}" says which learn cards it covers`);
      assert.ok(marks.has(q.mark), `question "${q.q}" points at a missing moment "${q.mark}"`);
      assert.ok(q.answer >= 0 && q.answer < q.options.length && q.why, q.q);
      assert.equal(new Set(q.options).size, q.options.length, `distinct options: ${q.q}`);
    }
    assert.ok(new Set(ep.questions.map((q) => q.answer)).size >= 3, "right answers are spread over at least 3 positions");
  });
}

// ---------- rewards ----------

test("ranks rise with XP and the ladder is in order", () => {
  for (let i = 1; i < RANKS.length; i++) assert.ok(RANKS[i].xp > RANKS[i - 1].xp);
  assert.equal(rankFor(0).title, RANKS[0].title);
  assert.equal(rankFor(RANKS[1].xp).level, 2);
  assert.equal(rankFor(RANKS[1].xp - 1).level, 1);
  const top = rankFor(99999);
  assert.equal(top.next, null);
  assert.equal(top.progress, 1);
});

test("stars and episode titles follow the score", () => {
  assert.equal(starsFor(1, 0.8), 3);
  assert.equal(starsFor(0.83, 0.8), 2);
  assert.equal(starsFor(0.5, 0.8), 1);
  const badge = { icon: "🪝", name: "Guardrail Smith" };
  assert.equal(badgeFor(badge, 1).level, "Gold");
  assert.equal(badgeFor(badge, 5 / 6).level, "Silver");
  assert.equal(badgeFor(badge, 1).name, "Guardrail Smith");
});

test("share text names the achievement and links the academy", () => {
  const rank = rankFor(160);
  const lesson = shareText({ kind: "lesson", title: "Hooks", correct: 6, total: 6, rank });
  assert.match(lesson, /Hooks/);
  assert.match(lesson, /6\/6/);
  assert.match(lesson, /github\.com\/mekhor-ai\/academy/);
  const withBadge = shareText({ kind: "lesson", title: "Hooks", correct: 6, total: 6, rank, badge: badgeFor({ icon: "🪝", name: "Guardrail Smith" }, 1) });
  assert.match(withBadge, /Guardrail Smith \(Gold\)/);
  assert.match(shareText({ kind: "rank", rank }), new RegExp(rank.title));
  const url = new URL(linkedInUrl(lesson));
  assert.equal(url.hostname, "www.linkedin.com");
  assert.equal(url.searchParams.get("text"), lesson);
});

import { XP_PER_LESSON } from "../plugins/academy/web/app/lib/rewards.js";
import { XP } from "../plugins/academy/web/app/lib/progress.js";
import { STEPS as ALL_STEPS } from "../plugins/academy/web/content/curriculum.js";

test("finishing every lesson earns exactly the top rank", () => {
  assert.equal(XP_PER_LESSON, (ALL_STEPS.length - 1) * XP.step + XP.pass, "XP_PER_LESSON matches the real rewards");
  const total = Object.keys(LESSONS).length * XP_PER_LESSON;
  assert.equal(rankFor(total).title, RANKS.at(-1).title);
  assert.ok(rankFor(total - 1).title !== RANKS.at(-1).title, "the top rank needs the whole course");
});

test("every lesson has its own badge, and no badge shares a name with another badge or a rank", () => {
  const names = Object.values(EPISODES).map((ep) => ep.badge?.name);
  for (const [id, ep] of Object.entries(EPISODES)) assert.ok(ep.badge?.icon && ep.badge?.name, `${id} has a badge`);
  assert.equal(new Set(names).size, names.length, "badge names are unique");
  for (const r of RANKS) assert.ok(!names.includes(r.title), `badge clashes with rank ${r.title}`);
});

test("every episode draws its set and cast completely, in every mood", async () => {
  const { officeMarkup } = await import("../plugins/academy/web/app/cartoon/set.js");
  const { actorMarkup, faceMarkup } = await import("../plugins/academy/web/app/cartoon/rig.js");
  const moods = ["neutral", "happy", "laugh", "shocked", "angry", "sad", "worried", "thinking"];
  for (const [id, ep] of Object.entries(EPISODES)) {
    const cast = Object.entries(ep.cast);
    const out = officeMarkup(ep.set) + cast.map(([k, c]) => actorMarkup(k, c)).join("") + moods.map((m) => cast.map(([, c]) => faceMarkup(m, c.look)).join("")).join("");
    assert.ok(!/undefined|NaN/.test(out), `${id} draws something incomplete`);
  }
});
