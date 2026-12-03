# academy (Claude Code plugin)

mekhor Academy teaches AI and Claude Code step by step. Each lesson has five parts: short
learning cards, an animated scene, a simulator followed by real practice in your own Claude Code,
a game, and a cartoon episode with questions that completes the lesson.

## Commands

- `/academy:start` opens the academy in your browser. It runs locally with Node 18+, and otherwise
  points you to the online version.
- `/academy:practice <lesson>` runs a lesson's hands-on practice in this Claude Code session. Files
  live only in `~/mekhor-academy-practice/<lesson>/`.
- `/academy:tutor <lesson>` answers your questions about a lesson in plain language.

## What it installs

- Three skills: `start`, `practice` and `tutor`.
- One `PreToolUse` hook (`hooks/practice-guard.sh`) for the hooks lesson. It blocks deleting the
  practice `data/` folder, and **only** inside `~/mekhor-academy-practice/`. Anywhere else it exits
  at once and changes nothing.

The web app stores progress in your browser only. Nothing is sent anywhere.

Source, issues and the full README: https://github.com/mekhor-ai/academy
