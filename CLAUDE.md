# mekhor Academy: maintainer guide

A free course in AI and Claude Code, shipped as a Claude Code plugin (`plugins/academy/`) plus a
static web app (`plugins/academy/web/`). Everything lives inside the plugin folder, because an
installed plugin can only read its own files.

## Layout

- `web/index.html`, `web/app/`: the app. Plain ES modules, no framework, no build step.
  - `app/lib/`: pure logic (progress, tiny model, terminal checks). Tested in Node.
  - `app/ui/`: rendering. `steps.js` renders the five lesson steps.
  - `app/scenes/`: one animated SVG scene per lesson, registered in `scenes/index.js`.
- `web/content/curriculum.js`: every track and lesson, in order, and the six `STEPS`.
  `ready: true` means written.
- `web/content/lessons/<id>.js`: one file per written lesson, registered in `lessons/index.js`.
- `web/content/episodes/<lesson>.js`: the lesson's cartoon episode, registered in
  `episodes/index.js`. An episode is a set (desks, door), a cast (look and voice) and beats:
  `do` (place, walk, enter or exit; pose, mood, facing, effect), `say` (a line with mood, pose,
  `bubble: talk|shout|think`, `shake`, `camera`), `narrate`, `screen` (a zoomed chat or terminal),
  `time` (the wall clock), and `mark` (a moment a question replays). Then `questions`, each with
  the `mark` it's about. Poses, moods and effects are listed in `app/cartoon/rig.js`.
- `app/ui/guide.js`: Mek, the walking guide at the bottom of the screen. Feedback and "next"
  buttons go through `say(html, { mood, near, actions })` rather than into the page, so learners
  don't scroll to find them. During episodes he steps aside (`away()`).
- `app/lib/rewards.js`: rank titles, stars, lesson badges (Gold or Silver) and the share text. `app/ui/share.js`
  draws the share card and opens LinkedIn. `app/cartoon/` is the episode engine: `rig.js` (the
  characters), `set.js` (the office), `player.js` (timeline, bubbles, camera, voices, flashbacks).
- `skills/`: `start`, `practice`, `tutor`. `practice/<id>.md`: the coach guide for each lesson.
- `hooks/`: the practice guard. It must stay scoped to `~/mekhor-academy-practice/` and fail open.
- `scripts/serve.mjs`: the local server (127.0.0.1 only).

## Adding a lesson

Building blocks, so a lesson is mostly content:
- **See it:** a hand-drawn scene in `app/scenes/` (string id), or a data-driven `flow` scene written
  inline in the lesson (`nodes`, `states` with `show`, `hot`, `bad`, `arrows`, `packet`, `note`).
- **Try it:** `terminal` (steps of type `prompt`, `editor` with blanks, or `choose`), `tiny-model`, or
  `context`.
- **Play:** `sort` (buckets) or `order` (put steps in sequence).
- **Episode cast:** pick from the recurring cast in `content/episodes/cast.js`.
- After adding files, run `python scripts/register.py`: it regenerates the lesson and episode
  registries in curriculum order and marks the lesson ready.

1. Write `web/content/lessons/<id>.js` (copy an existing one for the shape): `learn` cards,
   `scene`, `try` (`tiny-model` or `terminal`), `play` (`sort`), `real`. Then its
   episode (below).
2. Add a scene in `web/app/scenes/` and register it.
3. Write the coach guide `practice/<id>.md`.
4. Run `python scripts/register.py` (registers the lesson and episode, and marks it ready).
5. `npm test`, then go through the lesson in the browser (`npm start`) as a beginner would.

## Writing an episode

1. Write `web/content/episodes/<lesson>.js` (copy an existing one) and register it.
2. A story with a problem, a reaction, an explanation and a fix: people shout, panic and celebrate.
   Every question is about a moment in the episode (`mark`) and an idea from this lesson or earlier.
3. Vary where the right answer sits, and make every wrong option a mistake people really make.
4. Watch it through in the browser, with voices on.

## Editorial rules

- **Easy before hard.** Tracks and lessons run from simplest to most advanced, and a lesson may
  only rely on ideas taught before it. Place a new lesson where its prerequisites are already met.
- **Two audiences, one lesson.** Every card must make sense to someone new to AI. Depth for
  developers goes in the tutor, the practice guide and the "For real" step, not in jargon.
- **Short.** A learn card is one idea in at most three sentences. Cut anything that doesn't
  prevent a real misunderstanding.
- **True.** A wrong claim is worse than a missing one. Check Claude Code facts against
  https://code.claude.com/docs, or leave them out. Concepts stay evergreen; exact flags and paths
  belong only where a lesson needs them.
- **Our own words.** Never copy prose, slides, exercises or examples from the official docs or
  other courses. Topics may overlap; the explanations, examples and stories must be ours.
- **Never fake a real run.** Simulators are labelled as simulated. Practice guides tell the coach
  to show what really happened.
- **Kind feedback.** Wrong answers get an explanation and a hint, never just "wrong".

## Independence

mekhor Academy is a standalone project. Nothing in it may name or describe any employer, client or
their systems. Examples use neutral names (`shop-api`, `orders`, made-up data).

## Checks

- `npm test`: content completeness (every lesson, episode question, blank and coach guide; every learn card covered by an episode question), unlock
  rules, the tiny model, and the real hook script run through `sh`.
- `claude plugin validate plugins/academy` must pass.
- Changing a coach guide or the hook: run `/academy:practice <lesson>` for real.
