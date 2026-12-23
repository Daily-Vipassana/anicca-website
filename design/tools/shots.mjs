#!/usr/bin/env node
// Saves a picture of every screen in a mockup page, at the screen's own width (1280 or 390 px), at 2x like export.mjs.
// Usage: node design/tools/shots.mjs design/mockups/<feature>/01-<name>.html
// Writes design/mockups/<feature>/png/01-<screen id>.png. Needs Playwright (see export.mjs).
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
