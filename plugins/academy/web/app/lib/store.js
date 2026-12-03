import { emptyProgress } from "./progress.js";

const KEY = "mekhor-academy:progress";

export function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.version === 1) return { ...emptyProgress(), ...saved };
  } catch {
    // Private mode or a broken value: start fresh rather than fail.
  }
  return emptyProgress();
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: the session still works, it just won't be remembered.
  }
}

export function reset() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to do */
  }
}
