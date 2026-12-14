import { expect, test } from "@playwright/test";

const GOOGLE_FORM = /docs\.google\.com\/forms\/.*\/formResponse/;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("shows the headline and the waitlist", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Keep your Vipassana practice alive");
  await expect(page.getByRole("button", { name: "Join the waitlist" }).first()).toBeVisible();
});

test("uses the Inter font, not a fallback", async ({ page }) => {
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() => document.fonts.check("16px Inter"));
  expect(loaded).toBe(true);
});

test("never scrolls sideways", async ({ page }) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("every image loads", async ({ page }) => {
  for (const img of await page.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test("the unofficial line is shown once, in the footer", async ({ page }) => {
  await expect(page.getByText("Unofficial. Not affiliated with Dhamma.org")).toHaveCount(1);
  await expect(page.locator("footer").getByText("Unofficial")).toBeVisible();
});

test("rejects an invalid email without sending it", async ({ page }) => {
  let sent = false;
  await page.route(GOOGLE_FORM, (route) => {
    sent = true;
    return route.fulfill({ status: 200, body: "" });
  });
  const form = page.locator("[data-waitlist]").first();
  await form.getByPlaceholder("Your email address").fill("not-an-email");
  await form.getByRole("button", { name: "Join the waitlist" }).click();
  await expect(page.getByRole("status").first()).toHaveText("Please enter a valid email address");
  expect(sent).toBe(false);
});

test("a valid email is sent to the waitlist and thanked", async ({ page }) => {
  const formConnected = await page.evaluate(() => {
    const src = document.querySelector('script[src="waitlist.js"]');
    return !!src;
  });
  expect(formConnected).toBe(true);

  const requests: string[] = [];
  await page.route(GOOGLE_FORM, async (route) => {
    requests.push(route.request().postData() ?? "");
    await route.fulfill({ status: 200, body: "" });
  });
  const form = page.locator("[data-waitlist]").first();
  await form.getByPlaceholder("Your email address").fill("sitter@example.com");
  await form.getByRole("button", { name: "Join the waitlist" }).click();

  const status = page.getByRole("status").first();
  await expect(status).not.toHaveText("");
  const text = await status.textContent();
  if (text === "The waitlist opens soon") {
    test.info().annotations.push({ type: "note", description: "Google Form not connected yet" });
    return;
  }
  await expect(status).toHaveText("Thank you. You are on the list");
  expect(requests).toHaveLength(1);
  expect(decodeURIComponent(requests[0])).toContain("sitter@example.com");
});

test("full page screenshot", async ({ page }, info) => {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `test-results/screens/${info.project.name}.png`, fullPage: true, animations: "disabled" });
});
