// The context-window simulator for "Tokens and context". Pure, so it's tested in Node.

// A simplified tokenizer, to show the idea: short words are one token, longer words are split into
// pieces, and punctuation is its own token. Real tokenizers are learned from data and split text
// differently, but the principle is the same: text becomes a list of small chunks.
export function tokenize(text) {
  const out = [];
  for (const [w] of String(text).matchAll(/[A-Za-z']+|\d+|[^\sA-Za-z\d]/g)) {
    if (/^[A-Za-z']+$/.test(w) && w.length > 6) {
      for (let i = 0; i < w.length; i += 4) out.push(w.slice(i, i + 4));
    } else out.push(w);
  }
  return out;
}

// Which messages still fit in the window: walk back from the newest, keeping whole messages until
// the next one wouldn't fit. Everything older has dropped out of view.
export function fitWindow(messages, capacity) {
  const kept = new Set();
  let used = 0;
  for (let i = messages.length - 1; i >= 0; i--) {
    const n = tokenize(messages[i].text).length;
    if (used + n > capacity) break;
    used += n;
    kept.add(i);
  }
  return { kept, used };
}

const FACTS = [
  { key: "name", find: /\bmy name is ([A-Za-z]+)/i, ask: /\b(what'?s|what is)\s+my name\b/i, yes: (v) => `Your name is ${v}.`, no: "I don't know your name. It isn't in anything I can see right now." },
  { key: "colour", find: /\bfavou?rite colou?r is ([A-Za-z]+)/i, ask: /\bcolou?r\b.*\b(like|favou?rite)\b|\bfavou?rite colou?r\b/i, yes: (v) => `Your favourite colour is ${v}.`, no: "I don't know your favourite colour. Nothing I can see mentions it." },
];

// The simulated model's reply. It can only use what's inside the window, like a real model.
export function reply(question, visibleTexts) {
  const fact = FACTS.find((f) => f.ask.test(question));
  if (fact) {
    for (let i = visibleTexts.length - 1; i >= 0; i--) {
      const m = visibleTexts[i].match(fact.find);
      if (m) return { text: fact.yes(m[1]), knew: true, fact: fact.key };
    }
    return { text: fact.no, knew: false, fact: fact.key };
  }
  if (/\bjoke\b/i.test(question)) return { text: "Why did the cat sit on the computer? To keep an eye on the mouse!" };
  if (/\breport\b/i.test(question)) return { text: "Thanks. I've read the report." };
  if (FACTS.some((f) => f.find.test(question))) return { text: "Got it, I'll remember that while it's in view." };
  return { text: "Sure. What else would you like to know?" };
}
