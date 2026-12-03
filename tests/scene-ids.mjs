// Scene modules import the mascot, which is browser-only, so tests read the scene ids from the
// index file instead of importing it.
import { readFileSync } from "node:fs";

const index = readFileSync(new URL("../plugins/academy/web/app/scenes/index.js", import.meta.url), "utf8");
export const SCENE_IDS = [...index.matchAll(/"([\w-]+)":/g)].map((m) => m[1]);
