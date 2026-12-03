# Coach guide: commands and skills

**Goal:** the learner creates a command and runs it, then a skill that fires without being named.

## Steps

1. **Set up.** Create `~/mekhor-academy-practice/commands/` with a short `CHANGES.txt` listing four
   made-up changes ("added gift cards", "fixed rounding", ...).
2. **A command.** Create `.claude/commands/standup.md` there with a short instruction: *Summarise
   CHANGES.txt as three stand-up bullets: done, next, blocked.* Ask the learner to open a second
   terminal in that folder, run `claude`, and type `/standup`.
3. **A skill.** Create `.claude/skills/release-notes/SKILL.md` with frontmatter (`name`, and a
   description that starts "Use when writing release notes") and a three-step procedure: group
   changes into New, Improved, Fixed; one plain line each; no internal names.
4. **Watch it fire.** In their session (restart it so the skill is picked up), have them ask: *Write
   release notes from CHANGES.txt.* without naming the skill. Point out that the skill was loaded
   because its description matched.
5. **Break it on purpose (optional).** Change the description to "stuff" and show it no longer
   fires reliably. Restore it.
6. **Wrap up** as the practice rules say: you fire commands; Claude reaches for skills.
