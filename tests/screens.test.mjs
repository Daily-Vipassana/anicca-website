// Each page at laptop and phone width, compared with the saved pictures in tests/screens/.
// After a change you meant to make, save new pictures: see CONTRIBUTING.md.
import { test, expect } from "@playwright/test";
import { open } from "./serve.mjs";

const PAGES = { home: "", privacy: "privacy/", changelog: "changelog/" };
const SIZES = { laptop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };

for (const [name, path] of Object.entries(PAGES)) {
  for (const [size, viewport] of Object.entries(SIZES)) {
    test(`the ${name} page looks the same on a ${size}`, async ({ browser }) => {
      const { page } = await open(browser, "https://dailyvipassana.org/" + path, { viewport });
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${name}-${size}.png`, { fullPage: true });
    });
  }
}
