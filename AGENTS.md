# AGENTS.md

Rules for any AI agent or person working on **dailyvipassana.org**, the landing page for the Anicca app.
Owner: Aman (`@dalmia`). The app itself lives in a separate repo, [anicca-app](https://github.com/Daily-Vipassana/anicca-app).

## What this is

The landing page (`site/index.html`) with a waitlist form, the privacy policy (`site/privacy/index.html`, served at `/privacy`) and the changelog (`site/changelog/index.html`, served at `/changelog`). No framework, no build step.

The changelog is written by a workflow in anicca-app (`.github/workflows/changelog.yml`): every pull request merged there adds one line and pushes it straight to `main` here. Fixing a line by hand is fine: keep each one as an `<li>` under its month, right below `<!-- changelog lines -->`, where the workflow adds new ones.
Every merge to `main` deploys to GitHub Pages at https://dailyvipassana.org.

## Design and copy

- The design system is in `design/system/` (tokens, Inter, the dawn/dusk skies, the diya logo).
  Colours here are CSS variables at the top of `index.html` and must match `design/system/tokens.json`.
- The approved mockups are in `design/mockups/landing/`. **Mockup first, always:** every visible change starts in the Claude Design canvas, gets Aman's approval, and is saved under `design/mockups/` (skill: `.claude/skills/website-mockups`). Then change the page.
- Calm and spiritual, never gamified. **Do not mention goals, scores or competition.**
- Very few words. No full stops on one-liners. Plain words, no jargon.
- The unofficial line appears once, centred in the footer: "Unofficial. Not affiliated with Dhamma.org".
- App screenshots in `site/assets/screens/` come from the approved app mockups (WebP, 780×1688).

## Waitlist

- The form asks for an email and the visitor's phone (Android or iPhone). On a phone the choice is hidden and filled in from the phone; on a laptop a Mac starts on iPhone, anything else on Android.
- `site/waitlist.js` posts both to a Google Form (`WAITLIST.formId`, `WAITLIST.entryId`, `WAITLIST.deviceEntryId`). Both questions are required there, so a missing one makes Google drop the signup. Responses go to Aman's Google Sheet, and Google emails him on every signup.

## Checks (CI runs them on every PR)

| Command | Does |
|---|---|
| `npm run validate` | Valid HTML |
| lychee (CI only) | No broken links |
| Mockup check (CI only) | A PR that changes `site/` must also change `design/mockups/` (override label `no-mockup-needed`, only Aman adds it) |

After a merge, check the live page on a phone and a laptop.

## Git

- Branch, open a PR, wait for green checks. Never push to `main`. Only Aman merges.
- Commit messages in the imperative.
