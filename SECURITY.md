# Security policy

mekhor Academy installs a hook and skills into learners' Claude Code, and runs a small local web
server, so security reports matter to us.

## Reporting a vulnerability

Please **don't open a public issue**. Report it privately through GitHub:
**Security → Report a vulnerability** on this repository. Include what's affected, how to
reproduce it, and the impact you see.

We aim to acknowledge reports within 5 working days and to agree on a fix and disclosure date with
you.

## In scope

- The practice hook (`plugins/academy/hooks/`): anything that makes it act outside the practice
  folder, block normal work, or run something it shouldn't
- The local server (`plugins/academy/scripts/serve.mjs`): it must serve only the web app, only on
  127.0.0.1
- Skills or coach guides that could lead Claude to change files outside the practice folder
- The web app: script injection through lesson content or the training-text box

## Supported versions

Only the latest release receives fixes.
