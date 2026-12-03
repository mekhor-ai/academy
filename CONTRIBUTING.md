# Contributing to mekhor Academy

Thank you for helping people learn. The most useful contributions, roughly in order:

1. **A new lesson** from the "coming soon" list in `plugins/academy/web/content/curriculum.js`.
2. **A fix** to something wrong, unclear or out of date in an existing lesson.
3. **A new game type or scene** that makes an idea click.
4. **Translations**: open an issue first so we can agree how to structure them.

## Before you start

Open an issue (or comment on one) saying which lesson you'll write, so two people don't write the
same one. Read [CLAUDE.md](CLAUDE.md): it has the lesson layout and the editorial rules.

## Writing a lesson

A lesson is one JavaScript file that exports plain data: cards, a scene id, a "try it", a game,
a practice command, plus a cartoon episode (the lesson's test) in `content/episodes/`. Copy `plugins/academy/web/content/lessons/hooks.js` and change it.
Then add the scene, the coach guide in `plugins/academy/practice/`, and register the lesson
(the steps are in CLAUDE.md).

Good lessons:

- teach **one** idea well, and show it before explaining the details
- work for someone new to AI and still teach a developer something
- end with practice that runs for real in Claude Code

## Checking your work

```bash
npm test                                   # must pass
npm start                                  # go through your lesson in the browser
claude plugin validate plugins/academy     # if you changed the plugin
```

Then run your lesson's practice for real: install the plugin from your clone
(`claude plugin marketplace add ./`) and type `/academy:practice <your-lesson>`.

## Pull requests

- One lesson or fix per pull request.
- Say how you checked it (the template asks).
- A maintainer reviews every pull request. Only maintainers can merge.

By contributing, you agree that your contribution is licensed under the [MIT licence](LICENSE).
