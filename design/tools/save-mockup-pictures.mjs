#!/usr/bin/env node
// Saves a picture of every screen in a website mockup page.
//
// Why: each mockup in design/mockups/<feature>/ needs pictures, so the change can be
// shown on its issue and linked from the mockup's index.md without opening the HTML.
//
// What it does: opens the mockup page in a browser, finds each screen (each
// <figure class="screen">), and saves it at its own width (1280 px laptop, 390 px phone),
// at double resolution so the pictures stay sharp.
//
// Run it from the repo root:
//   node design/tools/save-mockup-pictures.mjs design/mockups/<feature>/01-<name>.html
// It writes design/mockups/<feature>/png/01-<screen id>.png.
// First time only: cd design/tools && npm install && npx playwright install chromium
import { chromium } from 'playwright';
import { resolve, dirname, basename, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const file = resolve(process.argv[2] ?? '');
const prefix = basename(file).split('-')[0];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(file).href);
await page.addStyleTag({ content: '.row{display:block} .frame{width:auto!important;height:auto!important;overflow:visible!important}' });
for (const screen of await page.locator('figure.screen').all()) {
  const out = join(dirname(file), 'png', `${prefix}-${await screen.getAttribute('id')}.png`);
  await screen.locator('.frame > div').first().screenshot({ path: out });
  console.log(out);
}
await browser.close();
