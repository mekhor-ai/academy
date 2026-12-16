<p align="center">
  <img src="plugins/academy/web/assets/logo.png" alt="mekhor AI" width="320">
</p>

<h1 align="center">mekhor Academy</h1>

<p align="center">
  <strong>Learn AI and Claude Code one small step at a time, with lessons, animations, games, tests and real practice in your own Claude Code.</strong>
</p>

<p align="center">
  <a href="https://github.com/mekhor-ai/academy/actions/workflows/ci.yml"><img src="https://github.com/mekhor-ai/academy/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-9b6dff" alt="MIT licence"></a>
  <img src="https://img.shields.io/badge/price-free-9b6dff" alt="Free">
  <img src="https://img.shields.io/badge/Claude%20Code-plugin-9b6dff" alt="Claude Code plugin">
</p>

<p align="center"><strong>▶ Start learning in your browser: <a href="https://mekhor-academy.vercel.app/">mekhor-academy.vercel.app</a></strong><br>Nothing to install, no sign-in. Your progress stays in your browser.</p>

---

Most people learn AI tools by trial and error: a prompt here, a blog post there, and a lot of
repeating themselves. mekhor Academy is a short course you take **inside the tool you're learning**.

It's for two kinds of learner:

- **New to AI?** Start at the very beginning: what a language model is, why it "forgets", how to
  ask for what you want.
- **A developer new to Claude Code?** Go straight to the Claude Code track: memory, skills,
  hooks, subagents, MCP and the workflows that make them pay off.

## How every lesson works

Five steps, each unlocking the next:

| Step | What you do |
|---|---|
| **Learn** | A few short cards, two or three minutes in all. |
| **See it** | An animated scene with Mek, the academy's guide, showing the idea in motion. |
| **Try it** | A safe simulator in the browser, then **the real thing**: one command runs the practice in your own Claude Code, in a separate practice folder. |
| **Play** | A quick game that checks you can apply the idea. |
| **Episode** | The test: a cartoon set in an office, then questions about it, each replaying its moment. Reach the pass mark to complete the lesson. |

### Every lesson ends with an episode

The last step of each lesson is a short **animated cartoon** set in an office. A cast acts out a
real-looking day at work, with voices: someone trusts a confident wrong answer, a folder gets deleted,
the boss storms in. Then come questions about what happened, each replaying its moment as a
flashback, and you decide which idea would have saved the day. Finishing the episode completes the
lesson.

### Rewards

- **XP** for every step and lesson, and **titles** as you level up through the course: Curious
  Visitor, AI Apprentice, Prompt Explorer, Context Keeper, Agent Wrangler, Workflow Architect, and
  Claude Code Master for finishing every lesson.
- **A badge for every lesson**, named after what you mastered (Hallucination Hunter, Guardrail Smith, Factory Builder…): Gold for a perfect episode, Silver for a pass. Collect them all on your profile.
- **Share** any achievement: a card image to download, a LinkedIn post with the text filled in,
  or text to paste into Slack.

Progress, XP and titles are saved in your browser. There's no account and no tracking, and
nothing is shared unless you post it.

## Get started

In Claude Code:

```bash
claude plugin marketplace add https://github.com/mekhor-ai/academy
claude plugin install academy@mekhor-academy
```

Then type **`/academy:start`**. It opens the academy in your browser.

| Command | What it does |
|---|---|
| `/academy:start` | Opens the academy (runs locally with Node 18+, or points you to the online version) |
| `/academy:practice <lesson>` | Hands-on practice for a lesson, for real, in a separate practice folder |
| `/academy:tutor <lesson>` | Ask Mek, the tutor, anything about a lesson |

No Claude Code? No problem: the academy is a website, and everything in it works in any browser.
The "For real" practice in Claude Code is an optional extra. (The online address will be added
here at launch.)

## The course

From easiest to hardest. Every lesson only uses ideas taught before it.

1. **AI basics**: what a language model is · tokens and context · prompting · from chatbot to agent
2. **Claude Code fundamentals**: your first session · sessions and checkpoints · permission modes
   and the sandbox · memory and rules · commands and skills · MCP · subagents · hooks
3. **Context engineering**: what's in your context · untrusted content · choosing a model and effort · tokens, caching
   and cost · maps of your code
4. **From spec to code**: specs before code · tests define done · the implementation loop ·
   quality gates · code review with Claude · loops
5. **AI for your whole team**: one shared setup · plugins and marketplaces
6. **Scaling up**: under the hood · learn from your own sessions · parallel work with worktrees ·
   beyond vanilla

All 29 lessons are ready, each with its own episode, from *The Policy That Never Was* (what a
language model is) to *The Factory Floor* (the software factory). The rest are on the way, and contributions are welcome.

## Run it from a clone

```bash
git clone https://github.com/mekhor-ai/academy
cd academy
npm start        # serves the academy on http://localhost:4790
npm test         # content checks, progress rules, the tiny model and the real hook
```

No dependencies and no build step: plain HTML, CSS and JavaScript.

### Hosting it

The web app in `plugins/academy/web` is a static site. `vercel.json` deploys it on Vercel as is
(import the repository; no build settings needed), and `.github/workflows/pages.yml` deploys it on
GitHub Pages. Once the site has its final address, make the `og:image` and `og:url` tags in
`index.html` absolute, so link previews show the image everywhere.

## Contributing

The best contribution is a lesson. [CONTRIBUTING.md](CONTRIBUTING.md) shows the shape of a lesson
file and how to test it, and [CLAUDE.md](CLAUDE.md) holds the editorial rules. Please follow the
[code of conduct](CODE_OF_CONDUCT.md).

## Author

Created and maintained by **Arman Hussain** · [LinkedIn](https://www.linkedin.com/in/arman-hussain-a2a91b118)

## Licence

[MIT](LICENSE) © 2026 Arman Hussain and contributors.

Unofficial: mekhor Academy is an independent course, not affiliated with or endorsed by Anthropic.
Claude and Claude Code are Anthropic's products.
