# Changelog

## Unreleased (0.2.0)

- Phones: See-it diagrams are drawn on their side (top to bottom) so their labels stay readable;
  Mek is smaller and stays in his corner instead of walking over the content, and his bubble
  stays on screen; nothing is wider than the screen (the context-window simulator was); buttons,
  the Back link, the bubble's close button and the temperature slider are big enough for a finger.
  A test checks that every scene fits its frame without overlapping boxes, on wide screens and
  phones. Two scenes had a box poking past the right edge on wide screens too.
- Progress: a lesson added behind a learner's progress is open straight away, and a track they had
  already started stays open, so new lessons never lock anyone out of where they were.
- New lesson: **Untrusted content** (Context engineering, after What's in your context), with its
  episode *The README That Wanted Our Keys* and a harmless real practice: prompt injection, where it
  hides, the dangerous mix (private data, untrusted content, a way out), permissions the text can't
  change, and reading every approval.
- Permission modes and the sandbox: the sandbox limits writes and asks before new sites, but it
  isn't a security wall; unattended work belongs in a container or a separate machine.
- New lesson: **Code review with Claude** (From spec to code, after Quality gates), with its episode
  *The Coupon That Paid Customers* and a real practice guide: a reviewer with fresh eyes
  (`/code-review`), picking the depth, checking findings before acting, and reviewing every change.
- The top rank, Claude Code Master, now needs every lesson in the course, so it moves as lessons are
  added.
- Fixed: Mek read apostrophes and other escaped characters aloud as their codes ("hash 39").
- Lessons checked against the current Claude Code docs:
  - Tokens, caching and cost: usage is shown by `/usage` (`/cost` is another name for it); the
    token counts and cost estimate are for pay-per-token users, while subscribers see plan usage.
  - Sessions and checkpoints: Esc twice works on an empty prompt, and changes made by shell
    commands aren't in checkpoints, so git stays the safety net.
  - Parallel work: the worktree name is optional; the agent view is opened with `claude agents`,
    and background sessions start with `claude --bg` or `/bg`.
  - Under the hood: the command line is one of the settings layers, and lists such as allowed
    commands are combined across layers.
  - Learn from your own sessions: what the `/insights` report covers.

## 0.1.0 (2026-12-06)

First version.

- Web app: welcome and starting point (new to AI, or new to Claude Code), a guided path, lessons
  in five steps that unlock in order (Learn, See it, Try it, Play, Episode), XP, progress
  saved in the browser.
- 27 lessons across six tracks, each with a narrated animation, a hands-on simulator, a real
  practice guide for Claude Code, a game and a cartoon episode: AI basics (4), Claude Code
  fundamentals (8), context engineering (4), from spec to code (5), AI for your whole team (2),
  scaling up (4).
- Curriculum of six tracks, ordered from easiest to hardest, from AI basics to scaling up.
- Cartoon episodes: every lesson ends with an animated office story (walking, gestures, faces,
  speech bubbles, a zoomed screen, camera moves and browser voices), then questions that replay
  each moment as a flashback. The detailed illustrated style has a cast of eleven, each with
  their own clothes, hair and features, blinking eyes and eight expressions, plus three rooms
  (open office, meeting room, kitchen), all drawn in code with no image files.
- Rewards: XP, seven rank titles, stars and a badge per lesson (Gold or Silver), and sharing (card image,
  LinkedIn post, text for Slack).
- Resuming: progress is saved after every step, and an unfinished episode offers to continue at the
  exact moment or question where the learner left. The local app always uses the same address
  (reusing a copy that's already running), so saved progress never seems to vanish.
- Mek the guide: an animated robot at the bottom of the screen who walks to whatever he's talking
  about, talks (with a voice, if voices are on), and carries the next action in his bubble, so there
  is less scrolling and clicking. He uses the most natural voice the browser offers, in a tone that
  follows his mood, and varies his reactions ("Cool!", "Nailed it!", "Tch, so close!"). One "Voices"
  switch in the menu covers Mek and the episode cast.
- Episodes play like a video: the controls sit on the picture and appear on hover (or a tap), and
  the questions and the result open on top of the blurred episode, with "Show the moment" to look
  at the flashback. No scrolling between watching and answering.
- Website-ready: works fully in any browser without Claude Code; the Claude Code practice is an
  optional, folded section; shared posts link to wherever the academy is hosted; link preview card;
  `vercel.json` for Vercel hosting; a compact lesson header with the steps pinned on screen.
- Claude Code plugin: `/academy:start`, `/academy:practice <lesson>`, `/academy:tutor <lesson>`,
  and a real practice hook scoped to the practice folder.
