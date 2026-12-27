// The home page at laptop and phone width, compared with the saved pictures in tests/screens/.
// Not the changelog or privacy pages. The app adds a changelog line with every change, so its picture failed on every PR.
// After a change you meant to make, save new pictures: see CONTRIBUTING.md.
import { test, expect } from "@playwright/test";
import { open } from "./serve.mjs";

const PAGES = { home: "" };
const SIZES = { laptop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };

for (const [name, path] of Object.entries(PAGES)) {
  for (const [size, viewport] of Object.entries(SIZES)) {
    test(`the ${name} page looks the same on a ${size}`, async ({ browser }) => {
      const { page } = await open(browser, "https://dailyvipassana.org/" + path, { viewport });
      // Hide the cookie bar, and load the pictures that normally wait until you scroll to them.
      await page.evaluate(async () => {
        document.querySelector("[data-cookie-bar]")?.setAttribute("hidden", "");
        const images = [...document.images];
        for (const image of images) image.loading = "eager";
        await Promise.all(images.map((image) => image.decode().catch(() => {})));
        await document.fonts.ready;
      });
      await expect(page).toHaveScreenshot(`${name}-${size}.png`, { fullPage: true });
    });
  }
}
