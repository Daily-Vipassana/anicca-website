# AGENTS.md

Rules for any AI agent or person working on **dailyvipassana.org**, the landing page for the Anicca app.
Owner: Aman (`@dalmia`). The app itself lives in the private repo `dalmia/strava-for-vipassana`.

## What this is

One static page (`site/index.html`) with a waitlist form. No framework, no build step.
Every merge to `main` deploys to GitHub Pages at https://dailyvipassana.org.

## Design and copy

- The design system is the app's: `design/system/` in the app repo (tokens, Inter, the dawn/dusk skies, the diya logo).
  Colours here are CSS variables at the top of `index.html` and must match those tokens.
- The approved mockup is `design/mockups/landing/` in the app repo. Change the mockup first, get Aman's approval, then change the page.
- Calm and spiritual, never gamified. **Do not mention streaks, goals, scores or competition.**
- Very few words. No full stops on one-liners. Plain words, no jargon.
- The unofficial line appears once, centred in the footer: "Unofficial. Not affiliated with Dhamma.org".
- App screenshots in `site/assets/screens/` come from the approved app mockups (WebP, 780×1688).

## Waitlist

- The form only asks for an email.
- `site/waitlist.js` posts it to a Google Form (`WAITLIST.formId`, `WAITLIST.entryId`). Responses go to Aman's Google Sheet, and Google emails him on every signup.
- Never add trackers, analytics or third-party scripts.

## Checks (CI runs them on every PR)

| Command | Does |
|---|---|
| `npm run validate` | Valid HTML |
| `npm test` | Playwright in Chromium, WebKit (Safari, iPhone) and Firefox; desktop, Android and iPhone sizes |
| lychee (CI only) | No broken links |

Add or update a test in `tests/site.spec.ts` for every change in behaviour.

## Git

- Branch, open a PR, wait for green checks. Never push to `main`. Only Aman merges.
- Commit messages in the imperative.
