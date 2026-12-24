---
name: website-mockups
description: Before any visible change to dailyvipassana.org (layout, section, copy, colour, image, form behaviour), make a mockup of it (in Claude Design, or as an HTML page in Codex, Cursor or another tool) and save it in design/mockups/. Use for every website feature or copy change, before touching site/.
---

# Website mockups first

Every change to `site/` that people can see starts with a mockup saved in this repo.

## 0. Read first

- `design/system/design-system.md` and `design/system/tokens.json`: the only colours, fonts, sizes and components to use
- `AGENTS.md`: tone and copy rules (calm, spiritual, never gamified; very few words; no full stops on one-liners)
- The mockup pages in `design/mockups/`, opened in a browser. They are the current pages, written in HTML, and show how the design system is used. `design/mockups/landing/01-landing-page.html` is the main page.

## 1. Make the mockup

Start from a copy of the closest existing mockup page, don't redesign from scratch:

```bash
mkdir -p design/mockups/<feature>/png
cp design/mockups/privacy/01-flow-1.html design/mockups/<feature>/01-<what-it-shows>.html
```

For the main page, copy `design/mockups/landing/01-landing-page.html`.

- **Claude Design:** build the mockup there from the copy, then save it back to the file above as HTML.
- **Codex, Cursor or another tool:** edit the copy directly.

Each screen is one `<figure class="screen">`. The laptop screen is 1280 px wide and the phone screen is 390 px wide. Change both. For several options, add one screen per option, titled plainly ("Option A · …").

## 2. Check the mockup

- [ ] Only token colours. Inter everywhere. High contrast, no grey text on grey.
- [ ] Copy is short and plain, with no full stops on one-liners. No streaks, goals or scores.
- [ ] Nothing new that wasn't asked for.
- [ ] The section blends into its neighbours (no hard background jumps).
- [ ] It works at 390 px wide as well as 1280 px.

## 3. Save it in the repo

1. Save a picture of every screen into `png/`:

   ```bash
   cd design/tools && npm install && npx playwright install chromium && cd ../..   # first time only
   node design/tools/save-mockup-pictures.mjs design/mockups/<feature>/01-<what-it-shows>.html
   ```

2. Write `design/mockups/<feature>/index.md` like `design/mockups/privacy/index.md`: a title, a link to the page and one link per picture.
3. Post the pictures on the issue.

## 4. Then change the site

- Make `site/` match the mockup exactly: same copy, same images, same order.
- Put the mockup and the site change in the same PR, and link `design/mockups/<feature>/index.md` in the PR description.
- CI fails a PR that changes `site/` without a change under `design/mockups/`, unless it has the label `no-mockup-needed` (for fixes nobody can see).
