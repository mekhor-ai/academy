// The local server keeps one address, so a learner's saved progress never seems to vanish.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../plugins/academy/scripts/serve.mjs", import.meta.url));
const PORT = 47000 + Math.floor(Math.random() * 1000);

function run(port, wait = 1500) {
  return new Promise((done) => {
    const p = spawn(process.execPath, [script, "--port", String(port), "--no-open"]);
    let out = "";
    p.stdout.on("data", (c) => (out += c));
    p.stderr.on("data", (c) => (out += c));
    const timer = setTimeout(() => done({ p, out, running: true }), wait);
    p.on("exit", (code) => {
      clearTimeout(timer);
      done({ p, out, code, running: false });
    });
  });
}

test("a second start reuses the running academy instead of moving to another port", async () => {
  const first = await run(PORT);
  assert.equal(first.running, true, first.out);
  try {
    const second = await run(PORT);
    assert.equal(second.code, 0, second.out);
    assert.match(second.out, /already running at http:\/\/localhost:\d+\//);
    assert.match(second.out, new RegExp(String(PORT)));
  } finally {
    first.p.kill();
  }
});

test("if another program holds the port, it stops with a clear message instead of moving", async () => {
  const other = createServer().listen(PORT + 1, "127.0.0.1");
  await new Promise((r) => other.once("listening", r));
  try {
    const r = await run(PORT + 1, 6000);
    assert.equal(r.code, 1);
    assert.match(r.out, /being used by another program/);
  } finally {
    other.close();
  }
});
