# Contributing to dailyvipassana.org

Thank you for helping. This repo is the website. For the app, read the [app's guide](https://github.com/Daily-Vipassana/anicca-app/blob/main/CONTRIBUTING.md).

## 1. Pick an issue

Choose an open issue from https://github.com/Daily-Vipassana/anicca-website/issues. Comment on it before you start, so two people do not do the same work.

## 2. Make a mockup first

Any change people can see on the website starts with a mockup. Aman approves it on the issue before anyone changes `site/`. How to make one: [`.claude/skills/website-mockups/SKILL.md`](.claude/skills/website-mockups/SKILL.md), step 5.

## 3. Turn on the commit check

Install gitleaks (https://github.com/gitleaks/gitleaks#installing; on a Mac: `brew install gitleaks`), then run this once in your copy of the repo:

```bash
git config core.hooksPath scripts/hooks
```

From then on, every commit is checked. A commit that adds a password, a key or a token is stopped.

## 4. Make the change

```bash
npm ci
npm run serve
```

Open http://localhost:4173 to see the page.

> [!NOTE]
> The waitlist form sends signups only on dailyvipassana.org. Locally it shows "You're on the list" but sends nothing.

Before you open a pull request, run:

```bash
npx playwright install chromium   # first time only
npm run check
```

It checks the HTML and runs the waitlist form tests in `tests/`.

## 5. Open a pull request

- Work on a branch. Never push to `main`.
- Fill in the pull request template.
- Link every issue the pull request solves with a line like `Fixes #12`. A check fails the pull request without one.
- Only Aman merges.

## Licence

The code is under the MIT NON-AI License, which forbids using it to train AI. Your contributions come under the same licence. See [LICENSE](LICENSE).
