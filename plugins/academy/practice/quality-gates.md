# Coach guide: quality gates

**Goal:** the learner specs and builds a tiny ratchet gate with clear exit codes, and sees it block
a change that makes things worse.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/gates/` with a few `.js` files. One function should
   have some long `if` chains.
2. **Spec the gate together.** Agree in three lines: it measures something simple (for example, the
   longest function in lines), compares with `baseline.json`, exits 0 if not worse, 1 if worse, 2 if
   it can't run.
3. **Build it.** Write `gate.js` (Node, no dependencies) and create the baseline by running it once
   with a `--save` flag. Run it: exit 0.
4. **Make it worse.** Add lines to the longest function. Run the gate: exit 1, with a one-line reason.
   Undo the change.
5. **Break the gate.** Point it at a folder that doesn't exist: exit 2, "the check itself failed".
6. **Wrap up** as the practice rules say: deterministic, ratchet, clear exit codes, spec the gate.
