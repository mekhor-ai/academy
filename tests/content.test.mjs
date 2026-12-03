// Every lesson must be complete and internally consistent, so a broken lesson never ships.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { TRACKS, allLessons } from "../plugins/academy/web/content/curriculum.js";
import { LESSONS } from "../plugins/academy/web/content/lessons/index.js";
import { SCENE_IDS } from "./scene-ids.mjs";
import { templateParts } from "../plugins/academy/web/app/lib/terminal.js";

const root = new URL("../plugins/academy/", import.meta.url);

test("lesson ids are unique across the curriculum", () => {
  const ids = allLessons().map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(TRACKS.map((t) => t.id)).size, TRACKS.length);
});

test("ready lessons and written lessons match exactly", () => {
  const ready = allLessons().filter((l) => l.ready).map((l) => l.id).sort();
  assert.deepEqual(Object.keys(LESSONS).sort(), ready);
  for (const [id, lesson] of Object.entries(LESSONS)) assert.equal(lesson.id, id);
});

for (const lesson of Object.values(LESSONS)) {
  test(`lesson "${lesson.id}" is complete`, () => {
    assert.ok(lesson.title && lesson.minutes > 0, "title and minutes");
    assert.ok(lesson.learn.length >= 3, "at least 3 learn cards");
    for (const card of lesson.learn) assert.ok(card.icon && card.title && card.body, `card "${card.title}"`);
    if (typeof lesson.scene === "object") {
      const ids = lesson.scene.nodes.map((n) => n.id);
      assert.ok(lesson.scene.title && lesson.scene.states.length >= 3, "a flow scene has a title and at least 3 states");
      for (const st of lesson.scene.states) {
        assert.ok(st.caption, "every state has a caption");
        const used = [...(st.show === "*" ? [] : st.show || []), ...(st.hot || []), ...(st.bad || []), ...(st.arrows || []).flatMap((p) => p.split(">")), ...(st.packet ? [st.packet.from, st.packet.to] : []), ...(st.note ? [st.note.at] : [])];
        for (const id of used) assert.ok(ids.includes(id), `scene uses unknown node "${id}"`);
      }
    } else assert.ok(SCENE_IDS.includes(lesson.scene), `scene "${lesson.scene}" exists`);

    const t = lesson.try;
    assert.ok(["tiny-model", "terminal", "context"].includes(t.kind), "known try kind");
    assert.ok(t.intro && t.done, "a try step has an intro and a closing message");
    if (t.kind === "terminal") {
      assert.ok(t.steps.length > 0);
      for (const step of t.steps) {
        if (step.type === "prompt") {
          assert.ok(step.say && step.output.length && step.suggestions.length, "prompt step has text, output and suggestions");
          assert.ok(step.suggestions.every((s) => step.accept.some((a) => s.toLowerCase().includes(a))), "every suggestion is accepted");
        } else if (step.type === "choose") {
          assert.ok(step.say && step.options.length >= 2, "a choose step has a question and options");
          assert.equal(step.options.filter((o) => o.right).length, 1, `exactly one right option: ${step.say}`);
          for (const o of step.options) assert.ok(o.text && o.why, `option explains itself: ${o.text}`);
        } else {
          assert.equal(step.type, "editor");
          const blanks = templateParts(step.template).filter((p) => typeof p !== "string").map((p) => p.blank);
          assert.deepEqual(blanks.sort(), step.blanks.map((b) => b.id).sort(), "template blanks match");
          for (const b of step.blanks) assert.ok(b.options.includes(b.answer) && b.hint, `blank "${b.id}" has its answer and a hint`);
        }
      }
    } else if (t.kind === "context") {
      assert.ok(t.capacity > 0 && t.chips.length && t.tasks.length, "context window has a size, chips and tasks");
    } else {
      assert.ok(t.corpus && t.starters.length && t.tasks.length, "tiny model has text, starters and tasks");
    }

    const play = lesson.play;
    assert.ok(["sort", "order"].includes(play.kind), "known game");
    if (play.kind === "order") {
      assert.ok(play.items.length >= 4 && play.prompt && play.why, "an order game has at least 4 steps, a prompt and an explanation");
    } else {
      const buckets = play.buckets.map((b) => b.id);
      assert.ok(play.items.length >= 4, "at least 4 items to sort");
      for (const item of play.items) assert.ok(buckets.includes(item.bucket) && item.why, `item "${item.text}"`);
    }

    assert.equal(lesson.quiz, undefined, "the episode is the test: lessons have no separate quiz");

    assert.ok(lesson.real.command.startsWith("/academy:practice "), "real practice command");
    const practice = lesson.real.command.split(" ")[1];
    assert.ok(existsSync(new URL(`practice/${practice}.md`, root)), `coach guide practice/${practice}.md exists`);
  });
}

test("every coach guide belongs to a written lesson", async () => {
  const { readdirSync } = await import("node:fs");
  for (const file of readdirSync(new URL("practice/", root))) {
    assert.ok(LESSONS[file.replace(/\.md$/, "")], `${file} has a lesson`);
  }
});

test("plugin manifests agree", () => {
  const plugin = JSON.parse(readFileSync(new URL(".claude-plugin/plugin.json", root), "utf8"));
  const market = JSON.parse(readFileSync(new URL("../../.claude-plugin/marketplace.json", root), "utf8"));
  assert.equal(market.plugins[0].name, plugin.name);
  assert.equal(market.plugins[0].source, "./plugins/academy");
});
