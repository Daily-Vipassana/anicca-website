// The waitlist form in site/waitlist.js, run in a real browser.
import { test, expect } from "@playwright/test";
import { open } from "./serve.mjs";

const LIVE = "https://dailyvipassana.org/";
const LOCAL = "http://localhost:4173/";
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 Chrome/130 Safari/537.36";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36";

const form = (page) => page.locator("[data-waitlist]").first();
const message = (page) => page.locator("[data-waitlist] + *").first();

test("on dailyvipassana.org a signup is sent with the email and the phone", async ({ browser }) => {
  const { page, sent } = await open(browser, LIVE, { userAgent: WINDOWS });
  await form(page).locator("input[type=email]").fill("  sam@example.com ");
  await form(page).getByText("iPhone").click();
  await form(page).getByRole("button").click();
  await expect(message(page)).toContainText("You're on the list");
  expect(sent).toHaveLength(1);
  expect(sent[0].get("entry.1998757039")).toBe("sam@example.com");
  expect(sent[0].get("entry.1373344732")).toBe("IPhone");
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
