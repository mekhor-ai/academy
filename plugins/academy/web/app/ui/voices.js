// Voices and reactions: pick the most natural-sounding voice the browser offers, give it a tone
// that matches the mood, and vary the little reactions so Mek doesn't say the same word every time.

// Higher in this list = sounds more natural. Edge's "Natural"/"Neural" voices and Google's voices
// are far less robotic than the older system voices.
const NATURAL = [/natural/i, /neural/i, /online/i, /google/i, /samantha|aria|jenny|libby|sonia|ava|allison|serena/i, /guy|ryan|daniel|davis|tony|oliver|thomas/i];
const FEMALE = /female|zira|samantha|victoria|karen|susan|hazel|aria|jenny|libby|sonia|moira|tessa|fiona|ava|allison|serena|emma|michelle/i;
const MALE = /\bmale|david|daniel|alex|mark|george|guy|ryan|fred|james|thomas|oliver|davis|tony|christopher|eric|brian/i;

function score(v) {
  const i = NATURAL.findIndex((re) => re.test(v.name));
  return (i < 0 ? 100 : i) + (v.localService ? 0.5 : 0);
}

// English voices, most natural first; optionally only one gender (by name, a best guess).
export function rankedVoices(gender) {
  const all = (window.speechSynthesis?.getVoices() || []).filter((v) => /^en/i.test(v.lang)).sort((a, b) => score(a) - score(b));
  if (!gender) return all;
  const re = gender === "female" ? FEMALE : MALE;
  const picked = all.filter((v) => re.test(v.name) && !(gender === "male" && FEMALE.test(v.name)));
  return picked.length ? picked : all;
}

// The tone for each mood: a little brighter when excited, slower and softer when something went wrong.
export const TONE = {
  happy: { pitch: 1.05, rate: 1.0 },
  wow: { pitch: 1.12, rate: 1.04 },
  think: { pitch: 0.98, rate: 0.93 },
  oops: { pitch: 1.0, rate: 0.95 },
  neutral: { pitch: 1.0, rate: 0.98 },
};

const RIGHT = ["Cool!", "Awesome!", "That's right!", "Yes!", "Nailed it!", "Spot on!", "Exactly!", "Nice one!", "You got it!", "Perfect!"];
const WRONG = ["Ohh, you got it wrong.", "Tch, so close!", "Hmm, not this one.", "Oops, not quite.", "Nope, but good try.", "Ah, not quite.", "Close, but no."];
const DONE = ["Nice work!", "Great job!", "Well done!", "Look at you go!", "Brilliant!", "Smashed it!"];

let last = {};
function pick(kind, list) {
  let choice;
  do choice = list[Math.floor(Math.random() * list.length)];
  while (list.length > 1 && choice === last[kind]);
  last[kind] = choice;
  return choice;
}

export const cheer = () => pick("right", RIGHT);
export const oops = () => pick("wrong", WRONG);
export const praise = () => pick("done", DONE);
