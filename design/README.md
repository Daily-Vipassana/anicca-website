# Design

- `system/` — the Anicca design system (colours, type, spacing, logo, sky art, Inter font). Same as the app's. `tokens.json` is the source of truth for colours; `site/index.html` uses the same values as CSS variables.
- `mockups/landing/` — the approved landing page and the "You're on the list" confirmation.
  - `index.html` / `index.md` — start here
  - `01-landing-page.html`, `02-after-joining-the-waitlist.html` — standalone pages, open in any browser
  - `png/` — images of each screen
  - `source/` — raw design canvas files, to reopen and edit in Claude Design

Change the mockup first, get Aman's approval, then change the page. Without access to the Claude Design canvas, copy an existing page instead: see step 5 of `.claude/skills/website-mockups/SKILL.md`.

- `tools/export.mjs` saves a canvas page as the files above. `tools/shots.mjs` saves pictures of a copied page.
