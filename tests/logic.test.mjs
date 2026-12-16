import { test } from "node:test";
import assert from "node:assert/strict";
import * as P from "../plugins/academy/web/app/lib/progress.js";
import { train, predict, sample, generate, tokenize } from "../plugins/academy/web/app/lib/tinymodel.js";
import { accepts, wrongBlanks, templateParts } from "../plugins/academy/web/app/lib/terminal.js";
import { TRACKS } from "../plugins/academy/web/content/curriculum.js";
import { corpus } from "../plugins/academy/web/content/lessons/language-models.js";

// ---------- progress ----------

const ready = (trackId) => TRACKS.find((t) => t.id === trackId).lessons.filter((l) => l.ready).map((l) => l.id);
const BASICS = ready("basics");
const CC = ready("claude-code");

test("a beginner goes through basics in order; Claude Code opens after basics is done", () => {
  let s = { ...P.emptyProgress(), path: "beginner" };
  assert.equal(P.nextLesson(TRACKS, s).id, BASICS[0]);
  // Below the pass mark a lesson isn't complete, so the next one stays closed.
  s = P.recordEpisode(s, BASICS[0], 0.5, 0.8);
  if (BASICS[1]) assert.equal(P.isLessonOpen(TRACKS, s, BASICS[1]), false);
  for (let i = 0; i < BASICS.length; i++) {
    assert.equal(P.nextLesson(TRACKS, s).id, BASICS[i], "lessons come in order");
    assert.equal(P.isLessonOpen(TRACKS, s, CC[0]), false, "Claude Code waits for basics");
    s = P.recordEpisode(s, BASICS[i], 5 / 6, 0.8);
  }
  assert.equal(P.isLessonOpen(TRACKS, s, CC[0]), true);
  assert.equal(P.nextLesson(TRACKS, s).id, CC[0]);
});

test("a developer starts with Claude Code, and basics stays open", () => {
  const s = { ...P.emptyProgress(), path: "developer" };
  assert.equal(P.nextLesson(TRACKS, s).id, CC[0]);
  assert.equal(P.isLessonOpen(TRACKS, s, BASICS[0]), true);
});

test("lessons that aren't written never open and never block", () => {
  const tracks = [
    { id: "basics", lessons: [{ id: "a", ready: true }] },
    { id: "claude-code", lessons: [{ id: "b", ready: false }, { id: "c", ready: true }] },
  ];
  const s = { ...P.emptyProgress(), path: "developer" };
  assert.equal(P.isLessonOpen(tracks, s, "b"), false);
  assert.equal(P.isLessonOpen(tracks, s, "c"), true);
  assert.equal(P.nextLesson(tracks, s).id, "c");
});

test("a lesson added behind a learner's progress is open, and never locks what they had reached", () => {
  const tracks = [
    { id: "basics", lessons: [{ id: "a", ready: true }] },
    { id: "claude-code", lessons: [{ id: "b", ready: true }, { id: "new", ready: true }, { id: "c", ready: true }] },
    { id: "later", lessons: [{ id: "d1", ready: true }, { id: "d2", ready: true }] },
  ];
  // Passed everything up to d1 before "new" existed: halfway through the last track.
  let s = { ...P.emptyProgress(), path: "beginner" };
  for (const id of ["a", "b", "c", "d1"]) s = P.recordEpisode(s, id, 1, 0.8);
  assert.equal(P.isLessonOpen(tracks, s, "new"), true, "the new lesson is available");
  assert.equal(P.isLessonOpen(tracks, s, "d2"), true, "the track they'd started stays open");
  assert.equal(P.nextLesson(tracks, s).id, "new", "and it's suggested next");
  // Someone who hadn't got that far still goes in order.
  let t = { ...P.emptyProgress(), path: "beginner" };
  for (const id of ["a", "b"]) t = P.recordEpisode(t, id, 1, 0.8);
  assert.equal(P.isLessonOpen(tracks, t, "new"), true);
  assert.equal(P.isLessonOpen(tracks, t, "c"), false, "c still waits for the new lesson");
  assert.equal(P.isLessonOpen(tracks, t, "d1"), false, "the next track still waits");
});

test("XP: each step once, the pass bonus once, a missed pass mark completes nothing", () => {
  let s = P.emptyProgress();
  s = P.completeStep(s, "hooks", "learn");
  s = P.completeStep(s, "hooks", "learn");
  assert.equal(s.xp, P.XP.step);
  s = P.recordEpisode(s, "hooks", 0.6, 0.8);
  assert.equal(P.isPassed(s, "hooks"), false);
  assert.equal(s.lessons.hooks.steps.episode, undefined);
  assert.equal(s.lessons.hooks.best, 0.6);
  assert.equal(s.xp, P.XP.step);
  s = P.recordEpisode(s, "hooks", 1, 0.8);
  s = P.recordEpisode(s, "hooks", 1, 0.8);
  assert.equal(s.xp, P.XP.step + P.XP.pass);
  assert.equal(s.lessons.hooks.best, 1);
  assert.equal(s.lessons.hooks.steps.episode, true);
});

// ---------- tiny model ----------

test("the tiny model predicts from what it read", () => {
  const model = train(corpus);
  const next = predict(model, "the cat sat on the");
  assert.equal(next[0].word, "mat");
  const total = predict(model, "the cat sat on the", Infinity).reduce((a, c) => a + c.p, 0);
  assert.ok(Math.abs(total - 1) < 1e-9);
});

test("the tiny model knows nothing about words it never read", () => {
  const model = train(corpus);
  assert.deepEqual(predict(model, "i love pizza"), []);
  assert.equal(model.vocabulary.has("pizza"), false);
});

test("temperature 0 always gives the same text; sampling stays within the candidates", () => {
  const model = train(corpus);
  assert.equal(generate(model, "the robot", { temperature: 0 }), generate(model, "the robot", { temperature: 0 }));
  const options = predict(model, "the cat", Infinity);
  for (const r of [0, 0.3, 0.6, 0.99]) assert.ok(options.some((o) => o.word === sample(options, 1, () => r)));
});

test("tokenize separates punctuation", () => {
  assert.deepEqual(tokenize("The cat, sat."), ["the", "cat", ",", "sat", "."]);
});

// ---------- terminal ----------

test("terminal steps accept matching requests only", () => {
  const step = { accept: ["clean", "delete"] };
  assert.ok(accepts(step, "Please CLEAN up"));
  assert.ok(!accepts(step, "write a test"));
  assert.ok(!accepts(step, "   "));
  assert.ok(accepts({}, "anything"));
});

test("editor blanks: parts and checking", () => {
  assert.deepEqual(templateParts("a {{x}} b {{y}}"), ["a ", { blank: "x" }, " b ", { blank: "y" }]);
  const step = { blanks: [{ id: "x", answer: "1" }, { id: "y", answer: "2" }] };
  assert.deepEqual(wrongBlanks(step, { x: "1", y: "3" }), ["y"]);
  assert.deepEqual(wrongBlanks(step, { x: "1", y: "2" }), []);
});

// ---------- context window ----------

import { tokenize as cxTokenize, fitWindow, reply } from "../plugins/academy/web/app/lib/context.js";

test("the simplified tokenizer splits long words and punctuation", () => {
  assert.deepEqual(cxTokenize("My name is Sam."), ["My", "name", "is", "Sam", "."]);
  assert.deepEqual(cxTokenize("Unbelievable"), ["Unbe", "liev", "able"]);
});

test("the window keeps the newest messages that fit, and drops the oldest", () => {
  const msgs = [{ text: "My name is Sam." }, { text: "one two three four five" }, { text: "six seven eight" }];
  assert.deepEqual([...fitWindow(msgs, 100).kept].sort(), [0, 1, 2]);
  const { kept, used } = fitWindow(msgs, 8);
  assert.deepEqual([...kept].sort(), [1, 2]);
  assert.equal(used, 8);
});

test("the simulated model only knows what's in view", () => {
  assert.equal(reply("What's my name?", ["My name is Sam."]).text, "Your name is Sam.");
  const r = reply("What's my name?", ["Tell me a joke."]);
  assert.equal(r.knew, false);
  assert.equal(r.fact, "name");
  assert.equal(reply("What colour do I like?", ["My favourite colour is green."]).knew, true);
});

test("an episode spot is saved, replaced, and cleared when the episode is scored", () => {
  let s = P.emptyProgress();
  s = P.saveEpisodeSpot(s, "hooks", { beat: 7 });
  assert.deepEqual(s.lessons.hooks.episodeSpot, { beat: 7 });
  s = P.saveEpisodeSpot(s, "hooks", { q: 3, correct: 2 });
  assert.deepEqual(s.lessons.hooks.episodeSpot, { q: 3, correct: 2 });
  s = P.recordEpisode(s, "hooks", 0.5, 0.8);
  assert.equal(s.lessons.hooks.episodeSpot, undefined, "scoring clears the spot, even below the pass mark");
  s = P.saveEpisodeSpot(s, "hooks", { beat: 2 });
  s = P.saveEpisodeSpot(s, "hooks", null);
  assert.equal(s.lessons.hooks.episodeSpot, undefined);
});

// ---------- reactions ----------

import { cheer, oops, praise } from "../plugins/academy/web/app/ui/voices.js";

test("Mek varies his reactions and never says the same one twice in a row", () => {
  for (const say of [cheer, oops, praise]) {
    const said = Array.from({ length: 40 }, say);
    assert.ok(new Set(said).size >= 4, "uses several different phrases");
    assert.ok(said.every((x, i) => i === 0 || x !== said[i - 1]), "no immediate repeats");
  }
});
