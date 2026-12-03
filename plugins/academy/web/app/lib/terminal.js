// Checks for the simulated terminal ("Try it"). Pure, so lessons can be tested without a browser.

// Does what the learner typed satisfy this step? `accept` is a list of words or phrases; any one
// of them anywhere in the input counts. An empty list accepts anything that isn't blank.
export function accepts(step, input) {
  const text = String(input || "").trim().toLowerCase();
  if (!text) return false;
  const accept = step.accept || [];
  return accept.length === 0 || accept.some((a) => text.includes(a.toLowerCase()));
}

// For an editor step: which blanks are filled in wrongly (empty list = all correct).
export function wrongBlanks(step, chosen) {
  return (step.blanks || []).filter((b) => chosen[b.id] !== b.answer).map((b) => b.id);
}

// Split an editor template into text and blank parts: "a {{x}} b" -> ["a ", {blank:"x"}, " b"].
export function templateParts(template) {
  const parts = [];
  const re = /\{\{(\w+)\}\}/g;
  let last = 0;
  let m;
  while ((m = re.exec(template))) {
    if (m.index > last) parts.push(template.slice(last, m.index));
    parts.push({ blank: m[1] });
    last = re.lastIndex;
  }
  if (last < template.length) parts.push(template.slice(last));
  return parts;
}
