import { test } from "node:test";
import assert from "node:assert/strict";
import { spokenText } from "../plugins/academy/web/app/lib/spoken.js";
import { md } from "../plugins/academy/web/app/ui/dom.js";

test("Mek says apostrophes and other escaped characters, not their codes", () => {
  assert.equal(spokenText(md("Let's go, it's Sam's turn")), "Let's go, it's Sam's turn");
  assert.equal(spokenText("Tom &amp; Jerry say &quot;hi&quot; &lt;3 &#x27;ok&#x27;"), "Tom & Jerry say \"hi\" <3 'ok'");
  assert.equal(spokenText(md("Don't \"quote\" me & <b>")), "Don't \"quote\" me & <b>");
});

test("tags and markdown marks are dropped, file names read as words", () => {
  assert.equal(spokenText("<strong>Nailed it!</strong> Open `notes.md`"), "Nailed it! Open notes dot md");
  assert.equal(spokenText("Unknown &zzz; stays"), "Unknown &zzz; stays");
});
