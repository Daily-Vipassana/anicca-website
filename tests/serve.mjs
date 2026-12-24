// Serves site/ for any address, so a test can open a page as dailyvipassana.org
// without going online. Signups sent to Google Forms are recorded, not sent.
// Every other outside request is blocked. Nothing leaves the computer.
import { readFile } from "node:fs/promises";

const SITE = new URL("../site/", import.meta.url);
const TYPES = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml", png: "image/png", webp: "image/webp", woff2: "font/woff2" };

export async function open(browser, address, options = {}) {
  const context = await browser.newContext(options);
  const sent = [];
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === new URL(address).origin) {
      const path = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
      try {
        const body = await readFile(new URL("." + path, SITE));
        return await route.fulfill({ body, contentType: TYPES[path.split(".").pop()] ?? "application/octet-stream" });
      } catch {
        return route.fulfill({ status: 404 });
      }
    }
    if (url.hostname === "docs.google.com") {
      sent.push(new URLSearchParams(route.request().postData()));
      return route.fulfill({ status: 200 });
    }
    return route.abort();
  });
  const page = await context.newPage();
  await page.goto(address);
  return { page, sent };
}
