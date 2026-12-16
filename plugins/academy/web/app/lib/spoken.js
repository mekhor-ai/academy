// Turn the HTML Mek shows into the words he says: no tags, no markdown marks, and characters that
// were escaped for the page (&#39;, &amp;, ...) back to themselves, so voices don't read the codes.
// Code and file names are spoken as plain words. Pure, so it's tested in Node.

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

export function spokenText(html) {
  return String(html)
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code) => {
      if (code[0] === "#") {
        const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
        return Number.isFinite(n) ? String.fromCodePoint(n) : m;
      }
      return NAMED[code.toLowerCase()] ?? m;
    })
    .replace(/[*`_]/g, "")
    .replace(/\.(json|md|js|env)\b/gi, " dot $1");
}
