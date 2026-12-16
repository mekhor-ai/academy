import { test } from "node:test";
import assert from "node:assert/strict";
import { flowLayout } from "../plugins/academy/web/app/scenes/flow.js";
import { LESSONS } from "../plugins/academy/web/content/lessons/index.js";

// Every data-driven scene must fit its frame without boxes on top of each other, both on a wide
// screen and drawn on its side for a phone.
const flows = Object.values(LESSONS).filter((l) => typeof l.scene === "object");

for (const portrait of [false, true]) {
  test(`every flow scene fits its frame, ${portrait ? "portrait (phone)" : "landscape"}`, () => {
    assert.ok(flows.length > 10);
    for (const lesson of flows) {
      const { X0, W, H, nodes, boxHeight } = flowLayout(lesson.scene, { portrait });
      const boxes = Object.values(nodes).map((n) => ({ id: n.id, l: n.x - n.w / 2, r: n.x + n.w / 2, t: n.y - boxHeight / 2, b: n.y + boxHeight / 2 }));
      for (const b of boxes) {
        assert.ok(b.l >= X0 - 1 && b.r <= X0 + W + 1 && b.t >= -1 && b.b <= H + 1, `${lesson.id}: "${b.id}" is outside the frame`);
      }
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const [a, c] = [boxes[i], boxes[j]];
        const overlap = a.l < c.r - 2 && c.l < a.r - 2 && a.t < c.b - 2 && c.t < a.b - 2;
        assert.ok(!overlap, `${lesson.id}: "${a.id}" and "${c.id}" overlap`);
      }
    }
  });
}
