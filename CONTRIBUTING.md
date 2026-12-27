# Contributing Guide

Every Vipassana meditator learns that seva, giving your time to serve others, is an essential part of developing further in Dhamma. The Buddha taught that the gift of Dhamma is the highest gift. Helping others keep up their daily practice is one way to give it. Thank you for choosing to donate your time, effort and care.

This repository contains the code for the website. The code for the app is [here](https://github.com/Daily-Vipassana/anicca-app).

## 1. Pick an issue or create one

Choose an existing issue from the [Issues page](https://github.com/Daily-Vipassana/anicca-website/issues) that you want to take up or add a new issue suggesting a new feature or reporting a bug. Comment on it indicating your intent before you start, so two people do not do the same work.

## 2. Make a mockup first

Any change to the UI requires a mockup first, which is then reviewed and we suggest starting to build it only after it is approved to ensure the best use of your time. The repo already contains a [skill](.claude/skills/website-mockups/SKILL.md) for building a mockup that adheres to the app's design system which you can use with your preferred AI coding agent.

## 3. Set up pre-commit checks

Pre-commit checks run before you commit any code to the repository and flag any issues for you to resolve before committing.

Install `gitleaks` (https://github.com/gitleaks/gitleaks#installing). Then, run this once in your clone of the repo:

```bash
git config core.hooksPath scripts/hooks
```

## 4. Test changes locally

```bash
npm ci
npm run serve
```

Open http://localhost:4173 to see the page.

> [!NOTE]
> The waitlist form sends signups only on dailyvipassana.org. Locally it shows "You're on the list" but sends nothing.

## 5. Open a pull request

- Before you open a pull request, run:

  ```bash
  npx playwright install chromium   # first time only
  npm run check
  ```

  It checks the HTML and runs the tests.
  
- Always work on a branch. Never try to push to `main`.
- Fill the pull request (PR) template that is shown when you create a new PR.
- Link every issue the PR solves with a line like `Fixes #12`. A CI check fails the PR without one.

CI also compares the home page, at laptop and phone width, with the saved pictures in `tests/screens/`. If you changed how it looks, that check fails. Then:

1. On the PR, open the failed check "The home page looks the same as the saved pictures", go to its summary, and download `page-pictures` under Artifacts.
2. In `test-results/` inside it, look at the `-diff.png` pictures. The changes are marked in red. Make sure they are only the ones you meant.
3. Copy the pictures from `tests/screens/` inside it into `tests/screens/` in your branch, and push them.
