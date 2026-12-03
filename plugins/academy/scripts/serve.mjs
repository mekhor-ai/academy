#!/usr/bin/env node
// Serves the academy web app on this machine only (127.0.0.1) and opens it in the browser.
// No dependencies. Usage: node serve.mjs [--port 4790] [--no-open]
//
// The browser keeps a learner's progress per address, port included, so the academy always uses
// the SAME address. If it's already running there, we reuse it instead of starting a second copy
// on another port (which would make the progress look lost). If something else holds the port,
// we stop with a clear message rather than quietly moving.
import { createServer, get } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, join, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const ROOT = resolve(fileURLToPath(new URL("../web/", import.meta.url)));
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
};
const HEALTH = "/__mekhor-academy";

const args = process.argv.slice(2);
const portArg = args.indexOf("--port");
const port = portArg >= 0 ? Number(args[portArg + 1]) : 4790;
const shouldOpen = !args.includes("--no-open");
const url = `http://localhost:${port}/`;

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (path === HEALTH) {
      res.writeHead(200, { "content-type": "application/json" });
      return res.end(JSON.stringify({ app: "mekhor-academy" }));
    }
    const file = resolve(join(ROOT, path === "/" ? "index.html" : path));
    if (file !== ROOT && !file.startsWith(ROOT + sep)) throw new Error("outside");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream", "cache-control": "no-cache" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("Not found");
  }
});

// Is the academy already answering on this port?
function academyRunning() {
  return new Promise((done) => {
    const req = get({ host: "127.0.0.1", port, path: HEALTH, timeout: 1500 }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => done(body.includes("mekhor-academy")));
    });
    req.on("error", () => done(false));
    req.on("timeout", () => {
      req.destroy();
      done(false);
    });
  });
}

server.once("error", async (err) => {
  if (err.code !== "EADDRINUSE") {
    console.error(`Could not start the academy: ${err.message}`);
    process.exit(1);
  }
  if (await academyRunning()) {
    console.log(`mekhor Academy is already running at ${url}`);
    console.log("Opening it. Your progress is right where you left it.");
    if (shouldOpen) openBrowser(url);
    process.exit(0);
  }
  console.error(`Port ${port} is being used by another program.`);
  console.error("The academy always uses the same address, so your saved progress stays visible.");
  console.error(`Close the other program and try again, or start the academy with --port <number> (progress saved at ${url} won't show at a different address).`);
  process.exit(1);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`mekhor Academy is running at ${url}`);
  console.log("Leave this running while you learn. Stop it with Ctrl+C. Your progress is saved in your browser.");
  if (shouldOpen) openBrowser(url);
});

function openBrowser(target) {
  const [cmd, cmdArgs] =
    process.platform === "win32" ? ["cmd", ["/c", "start", "", target]]
    : process.platform === "darwin" ? ["open", [target]]
    : ["xdg-open", [target]];
  try {
    spawn(cmd, cmdArgs, { stdio: "ignore", detached: true }).on("error", () => {}).unref();
  } catch {
    /* the URL is printed above; the learner can open it by hand */
  }
}
