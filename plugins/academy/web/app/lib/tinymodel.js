// A tiny next-word model that runs in the browser. It counts which word follows which in the text
// it was trained on (and which word follows each pair of words), then predicts by those counts.
// Real language models are billions of times larger and work on tokens, not whole words, but
// the job is the same: given the text so far, predict what comes next.

export function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9'\s.,!?]/g, " ")
    .replace(/([.,!?])/g, " $1 ")
    .split(/\s+/)
    .filter(Boolean);
}

export function detokenize(words) {
  return words.join(" ").replace(/ ([.,!?])/g, "$1");
}

export function train(text) {
  const words = tokenize(text);
  const pairs = new Map();
  const triples = new Map();
  const add = (map, key, word) => {
    let counts = map.get(key);
    if (!counts) map.set(key, (counts = new Map()));
    counts.set(word, (counts.get(word) || 0) + 1);
  };
  for (let i = 1; i < words.length; i++) {
    add(pairs, words[i - 1], words[i]);
    if (i > 1) add(triples, `${words[i - 2]} ${words[i - 1]}`, words[i]);
  }
  return { pairs, triples, vocabulary: new Set(words), size: words.length };
}

// Candidates for the next word, most likely first, with probabilities that add up to 1.
// Uses the last two words when the model has seen them together, otherwise the last word.
export function predict(model, context, limit = 5) {
  const words = tokenize(context);
  const last = words[words.length - 1];
  const before = words[words.length - 2];
  const counts = (before && model.triples.get(`${before} ${last}`)) || model.pairs.get(last);
  if (!counts) return [];
  let total = 0;
  for (const n of counts.values()) total += n;
  return [...counts]
    .map(([word, n]) => ({ word, p: n / total }))
    .sort((a, b) => b.p - a.p || a.word.localeCompare(b.word))
    .slice(0, limit);
}

// Pick one candidate. Temperature 0 always takes the most likely word; higher values flatten
// the odds so less likely words get chosen more often.
export function sample(candidates, temperature, random = Math.random) {
  if (!candidates.length) return null;
  if (temperature <= 0.05) return candidates[0].word;
  const weights = candidates.map((c) => Math.pow(c.p, 1 / temperature));
  let r = random() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < candidates.length; i++) {
    r -= weights[i];
    if (r <= 0) return candidates[i].word;
  }
  return candidates[candidates.length - 1].word;
}

// Keep predicting until a full stop, a dead end, or `max` words.
export function generate(model, start, { temperature = 0.7, max = 20, random = Math.random } = {}) {
  const words = tokenize(start);
  for (let i = 0; i < max; i++) {
    const next = sample(predict(model, detokenize(words), Infinity), temperature, random);
    if (!next) break;
    words.push(next);
    if (next === ".") break;
  }
  return detokenize(words);
}
