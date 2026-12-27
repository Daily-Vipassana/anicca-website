// The waitlist form in site/waitlist.js, run in a real browser.
import { test, expect } from "@playwright/test";
import { open } from "./serve.mjs";

const LIVE = "https://dailyvipassana.org/";
const LOCAL = "http://localhost:4173/";
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 Chrome/130 Safari/537.36";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36";

const form = (page) => page.locator("[data-waitlist]").first();
const message = (page) => page.locator("[data-waitlist] + *").first();

test("on dailyvipassana.org a signup is sent with the email and the phone", async ({ browser }) => {
  const { page, sent } = await open(browser, LIVE, { userAgent: WINDOWS });
  await form(page).locator("input[type=email]").fill("  sam@example.com ");
  await form(page).getByRole("button").click();
  await expect(message(page)).toContainText("You're on the list");
  expect(sent).toHaveLength(1);
  expect(sent[0].get("entry.1998757039")).toBe("sam@example.com");
  expect(sent[0].get("entry.1373344732")).toBe("Android");
  await expect(form(page).locator("input[type=email]")).toHaveValue("");
});

test("anywhere else the form says you are on the list but sends nothing", async ({ browser }) => {
  const { page, sent } = await open(browser, LOCAL, { userAgent: WINDOWS });
  await form(page).locator("input[type=email]").fill("sam@example.com");
  await form(page).getByRole("button").click();
  await expect(message(page)).toContainText("You're on the list");
  expect(sent).toHaveLength(0);
});

test("a wrong email is not sent and asks for a valid one", async ({ browser }) => {
  const { page, sent } = await open(browser, LIVE, { userAgent: WINDOWS });
  for (const email of ["", "sam", "sam@example", "sam @example.com"]) {
    await form(page).locator("input[type=email]").fill(email);
    await form(page).getByRole("button").click();
    await expect(message(page)).toContainText("Please enter a valid email address");
  }
  expect(sent).toHaveLength(0);
});

test("if sending fails the visitor is asked to try again and keeps the email", async ({ browser }) => {
  const { page } = await open(browser, LIVE, { userAgent: WINDOWS });
  await page.route("https://docs.google.com/**", (route) => route.abort());
  await form(page).locator("input[type=email]").fill("sam@example.com");
  await form(page).getByRole("button").click();
  await expect(message(page)).toContainText("Something went wrong, please try again");
  await expect(form(page).locator("input[type=email]")).toHaveValue("sam@example.com");
  await expect(form(page).getByRole("button")).toBeEnabled();
});

test("on a phone the Android or iPhone choice is hidden and filled in from the phone", async ({ browser }) => {
  const { page, sent } = await open(browser, LIVE, { userAgent: ANDROID });
  await expect(form(page).locator(".device")).toBeHidden();
  await expect(form(page).locator(".store")).toBeHidden();
  await form(page).locator("input[type=email]").fill("sam@example.com");
  await form(page).getByRole("button").click();
  await expect(message(page)).toContainText("You're on the list");
  expect(sent[0].get("entry.1373344732")).toBe("Android");
});

test("on a laptop the choice is shown, with iPhone picked on a Mac and Android otherwise", async ({ browser }) => {
  for (const [userAgent, picked] of [[MAC, "IPhone"], [WINDOWS, "Android"]]) {
    const { page } = await open(browser, LIVE, { userAgent });
    await expect(form(page).locator(".device")).toBeVisible();
    await expect(form(page).locator("[name=device]:checked")).toHaveAttribute("value", picked);
  }
});

test("on an iPhone both forms show only the App Store badge", async ({ browser }) => {
  const { page } = await open(browser, LIVE, { userAgent: IPHONE });
  for (const each of await page.locator("[data-waitlist]").all()) {
    await expect(each.locator(".device")).toBeHidden();
    await expect(each.locator("input[type=email]")).toBeHidden();
    await expect(each.getByRole("button")).toBeHidden();
    await expect(each.getByRole("link", { name: "Download on the App Store" })).toHaveAttribute("href", "https://apps.apple.com/app/id6851322167");
  }
});

test("on a Mac the badge shows, and picking Android brings back the waitlist", async ({ browser }) => {
  const { page } = await open(browser, LIVE, { userAgent: MAC });
  const badge = form(page).getByRole("link", { name: "Download on the App Store" });
  await expect(badge).toBeVisible();
  await expect(form(page).locator("input[type=email]")).toBeHidden();
  await form(page).getByText("Android").click();
  await expect(badge).toBeHidden();
  await expect(form(page).locator("input[type=email]")).toBeVisible();
  await form(page).getByText("iPhone").click();
  await expect(badge).toBeVisible();
});
