# AGENTS.md

Rules for any AI agent or person working on **dailyvipassana.org**, the landing page for the Anicca app.
Code owners: listed in `.github/CODEOWNERS`. The app itself lives in a separate repo, [anicca-app](https://github.com/Daily-Vipassana/anicca-app).

## What this is

The landing page (`site/index.html`) with a waitlist form, the privacy policy (`site/privacy/index.html`, served at `/privacy`) and the changelog (`site/changelog/index.html`, served at `/changelog`). No framework, no build step.

The changelog is written by a workflow in anicca-app (`.github/workflows/changelog.yml`): every pull request merged there adds one line and pushes it straight to `main` here. Fixing a line by hand is fine: keep each one as an `<li>` under its month, right below `<!-- changelog lines -->`, where the workflow adds new ones.
Every merge to `main` deploys to GitHub Pages at https://dailyvipassana.org.

## Design and copy

- The design system is in `design/system/` (tokens, Inter, the dawn/dusk skies, the diya logo).
  Colours here are CSS variables at the top of `index.html` and must match `design/system/tokens.json`.
- The approved mockups are in `design/mockups/landing/`. **Mockup first, always:** every visible change starts with a mockup (in Claude Design, or as an HTML page in Codex, Cursor or another tool), gets approved by one of the code owners, and is saved under `design/mockups/` (skill: `.claude/skills/website-mockups`). Then change the page.
- Calm and spiritual, never gamified. **Do not mention goals, scores or competition.**
- Very few words. No full stops on one-liners. Plain words, no jargon.
- The unofficial line appears once, centred in the footer: "Unofficial. Not affiliated with Dhamma.org".
- App screenshots in `site/assets/screens/` come from the approved app mockups (WebP, 780×1688).

## Waitlist

- The form asks for the visitor's phone (Android or iPhone) first. On a phone the choice is hidden and filled in from the phone; on a laptop a Mac starts on iPhone, anything else on Android.
- iPhone: the app is on the App Store, so the form shows Apple's "Download on the App Store" badge (`site/assets/app-store-badge.svg`) instead of the email box. Android: the form asks for an email to join the waitlist.
- `site/waitlist.js` posts both to a Google Form (`WAITLIST.formId`, `WAITLIST.entryId`, `WAITLIST.deviceEntryId`). Both questions are required there, so a missing one makes Google drop the signup. Responses go to the project's Google Sheet, and Google sends an email on every signup.
- The form sends only on dailyvipassana.org. Anywhere else (your computer, a preview) it shows "You're on the list" and sends nothing.

## Checks (CI runs them on every PR)

| Command | Does |
|---|---|
| `npm run validate` | Valid HTML |
| `npm test` | The tests in `tests/`, in a real browser. Pictures of the home page are compared with `tests/screens/` in CI only. First time: `npx playwright install chromium` |
| lychee (CI only) | No broken links |
| Mockup check (CI only) | A PR that changes `site/` must also change `design/mockups/` (override label `no-mockup-needed`, only the code owners add it) |
| Linked issue check (CI only) | The PR description links an issue, e.g. `Fixes #12` |
| Secrets check (CI only, gitleaks) | No secrets in the PR's commits |
| Commit check (`scripts/hooks/pre-commit`) | Stops a commit that adds a password, a key or a token. Turn it on once: `git config core.hooksPath scripts/hooks` (needs gitleaks) |

After a merge, check the live page on a phone and a laptop.

## Git

- Branch, open a PR, wait for green checks. Never push to `main`. Only the code owners merge.
- Before opening a PR, find every open issue it solves: `gh issue list --state open --search "<keywords>"`. Link each one in the description with `Fixes #<number>`.
- If no issue exists, create one first, then link it. Title: what changes and where, in plain words. Body: "What happens today", "What to build", "Notes", as in `.github/ISSUE_TEMPLATE/issue.md`.
- Fill in `.github/PULL_REQUEST_TEMPLATE.md`.
- How people outside the project contribute: `CONTRIBUTING.md`.
- Commit messages in the imperative.
