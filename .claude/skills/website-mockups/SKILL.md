---
name: website-mockups
description: Before any visible change to dailyvipassana.org (layout, section, copy, colour, image, form behaviour), mock it up (in the Claude Design canvas, or by copying an existing mockup page in design/mockups/), get Aman's approval, and save the approved mockup in design/mockups/. Use for every website feature or copy change, before touching site/.
---

# Website mockups first

No change to `site/` that people can see until Aman has approved a mockup of it, and that mockup is saved in this repo.

There are two ways to make the mockup:

- **The Claude Design canvas** (steps 1 to 4). Only for people who can open Aman's canvas.
- **A copy of an existing mockup page** (step 6). For everyone else.

## 0. Read first

- `AGENTS.md`: tone and copy rules (calm, spiritual, never gamified; very few words; no full stops on one-liners)
- `design/system/design-system.md` and `design/system/tokens.json`: the only colours, fonts and sizes to use
- `design/mockups/landing/index.html`: the current approved page. Start from it, don't redesign from scratch.

## 1. Mock it up in the Claude Design canvas

The canvas is a Claude Design artifact: **"Strava for Vipassana — v1 flows"** (https://claude.ai/artifact/GhtAVJTYxEAjvK5uJ52pwK). The website lives on its page **"Landing page · 3 ideas"** (board `L1Phone.dc.html` is the approved page). The waitlist confirmation is on **"Waitlist: after signing up"** (board `W1Toast.dc.html`).

- **Small change** (copy, one section): edit the existing board `L1Phone.dc.html`.
- **New idea or several options:** add new boards next to it, one board per option, 1280 px wide, titled plainly ("Option A · …"). For phone layout, add a 390 px board.
- Reuse the app screens with `<dc-import name="SHome|SPlayer|SDetail" …>`, as the current board does.
- Fonts: load Inter with the Google Fonts `<link>` in `<helmet>`, as the existing boards do. Never rely on a system font.
- Edit with the artifact tools: read the board first, use small text edits for small changes, and always pass the live version as the base. Never overwrite boards you didn't change.

## 2. Self-review before showing Aman

- [ ] Only token colours. Inter everywhere. High contrast, no grey text on grey.
- [ ] Copy is short and plain, with no full stops on one-liners. No streaks, goals or scores.
- [ ] Nothing new that wasn't asked for.
- [ ] The section blends into its neighbours (no hard background jumps).
- [ ] It works at 390 px wide as well as 1280 px.

## 3. Get approval

Tell Aman which canvas page and board to look at, in one or two lines. If you made options, list them as A/B/C with one line each and your pick. Change things until he says yes.

## 4. Save the approved mockup in the repo

Download the canvas files you need (`canvas.json` plus the `*.dc.html` boards, including any imported blocks) into one folder, trim `canvas.json` to just those boards, then export:

```bash
cd design/tools && npm install && npx playwright install chromium   # first time only
node design/tools/export.mjs --source <folder> --page landing --blocks blocks --out design/mockups/<feature>
```

- `<feature>` is `landing` when the main page changes. For a new page or flow, use a new short name.
- The export writes standalone HTML, `png/`, `index.md`/`index.html` and `source/`. Open `index.html` and check every image.
- Add at the top of `index.md`: `Approved by Aman on YYYY-MM-DD`.

## 5. Then change the site

- Make `site/` match the approved mockup exactly: same copy, same images, same order.
- Put the mockup and the site change in the same PR, and link `design/mockups/<feature>/index.md` in the PR description.
- CI fails a PR that changes `site/` without a change under `design/mockups/`. Only Aman can override it, with the label `no-mockup-needed` (for fixes nobody can see).

## 6. The other way: copy an existing mockup page

Use this when you cannot open the canvas.

1. Find the issue for the change. Copy the closest page from `design/mockups/` into a new folder named after the change:

   ```bash
   mkdir -p design/mockups/<feature>/png
   cp design/mockups/privacy/01-flow-1.html design/mockups/<feature>/01-<what-it-shows>.html
   ```

   For the main page, copy `design/mockups/landing/01-landing-page.html`.
2. Open the copy in a browser and edit it in a text editor. Each screen is one `<figure class="screen">`. The laptop screen is 1280 px wide and the phone screen is 390 px wide. Change both the laptop screen and the phone screen. Follow the checklist in step 2.
3. Save a picture of every screen into `png/`:

   ```bash
   cd design/tools && npm install && npx playwright install chromium && cd ../..   # first time only
   node design/tools/shots.mjs design/mockups/<feature>/01-<what-it-shows>.html
   ```

4. Write `design/mockups/<feature>/index.md` like `design/mockups/privacy/index.md`: a title, a link to the page and one link per picture.
5. Post the pictures on the issue and ask Aman to approve them. Change things until he says yes.
6. Add `Approved by Aman on YYYY-MM-DD` at the top of `index.md`, then go to step 5.
