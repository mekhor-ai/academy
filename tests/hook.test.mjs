// Runs the real practice hook through sh, with the JSON Claude Code would send.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../plugins/academy/hooks/practice-guard.sh", import.meta.url));

function run(command, cwd = "/home/learner/mekhor-academy-practice/hooks", tool = "Bash") {
  const input = JSON.stringify({ session_id: "s", cwd, hook_event_name: "PreToolUse", tool_name: tool, tool_input: { command } });
  return spawnSync("sh", [script], { input, encoding: "utf8" });
}

test("blocks deleting data/ in the practice folder", () => {
  for (const cmd of ["rm -rf build data", "cd ~/mekhor-academy-practice/hooks && rm -rf build data", "rm -r ./data/", "rm -f -r data", "Remove-Item -Recurse build, data"]) {
    const r = run(cmd);
    assert.equal(r.status, 2, cmd);
    assert.match(r.stderr, /data\/ folder is protected/);
  }
});

test("allows everything else in the practice folder", () => {
  for (const cmd of ["rm -rf build", "ls data", "cat data/orders.csv", "rm -rf ~/mekhor-academy-practice/hooks", "mkdir -p data"]) {
    assert.equal(run(cmd).status, 0, cmd);
  }
});

test("never acts outside the practice folder", () => {
  assert.equal(run("rm -rf build data", "/home/learner/my-real-project").status, 0);
});

test("fails open on input it can't read", () => {
  const r = spawnSync("sh", [script], { input: "not json", encoding: "utf8" });
  assert.equal(r.status, 0);
});
