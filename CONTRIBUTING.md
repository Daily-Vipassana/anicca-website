# Contributing to dailyvipassana.org

In Vipassana, seva, giving your time to serve others, is part of the practice. The Buddha taught that the gift of Dhamma is the highest gift. Helping others keep up their daily practice is one way to give it. Thank you for your seva.

This repo is the website. For the app, read the [app's guide](https://github.com/Daily-Vipassana/anicca-app/blob/main/CONTRIBUTING.md).

## 1. Pick an issue

Choose an open issue from https://github.com/Daily-Vipassana/anicca-website/issues. Comment on it before you start, so two people do not do the same work.

## 2. Make a mockup first

Any change people can see on the website starts with a mockup. Aman approves it on the issue before anyone changes `site/`. How to make one: [`.claude/skills/website-mockups/SKILL.md`](.claude/skills/website-mockups/SKILL.md).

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

It checks the HTML and runs the tests in `tests/`.

CI also compares each page, at laptop and phone width, with the saved pictures in `tests/screens/`. If you changed how a page looks, that check fails. Then:

1. On the pull request, open the failed check "Pages look the same as the saved pictures", go to its summary, and download `page-pictures` under Artifacts.
2. In `test-results/` inside it, look at the `-diff.png` pictures. The changes are marked in red. Make sure they are only the ones you meant.
3. Copy the pictures from `tests/screens/` inside it into `tests/screens/` in your branch, and push them.

## 5. Open a pull request

- Work on a branch. Never push to `main`.
- Fill in the pull request template.
- Link every issue the pull request solves with a line like `Fixes #12`. A check fails the pull request without one.
- Only Aman merges.

## Licence

The code is under the MIT NON-AI License, which forbids using it to train AI. Your contributions come under the same licence. See [LICENSE](LICENSE).
