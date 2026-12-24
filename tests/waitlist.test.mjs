// The waitlist form in site/waitlist.js, run in a real browser.
// Pages are served from site/ for any address, so the test can open the page
// as dailyvipassana.org without going online. Nothing leaves the computer.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const SITE = new URL("../site/", import.meta.url);
const LIVE = "https://dailyvipassana.org/";
const LOCAL = "http://localhost:4173/";
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 Chrome/130 Safari/537.36";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36";

const browser = await chromium.launch();
after(() => browser.close());

// Opens the home page at `address`. Returns the page and the signups sent to Google Forms.
async function open(address, userAgent = WINDOWS) {
  const context = await browser.newContext({ userAgent });
  const sent = [];
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === new URL(address).origin) {
      const path = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
      try {
        return await route.fulfill({ body: await readFile(new URL("." + path, SITE)), contentType: type(path) });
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

function type(path) {
  if (path.endsWith(".html")) return "text/html";
  if (path.endsWith(".js")) return "text/javascript";
  if (path.endsWith(".svg")) return "image/svg+xml";
  return "application/octet-stream";
}

const top = (page) => page.locator("[data-waitlist]").first();
const message = (page) => page.locator("[data-waitlist] + *").first();

test("on dailyvipassana.org a signup is sent with the email and the phone", async () => {
  const { page, sent } = await open(LIVE);
  await top(page).locator("input[type=email]").fill("  sam@example.com ");
  await top(page).getByText("iPhone").click();
  await top(page).getByRole("button").click();
  await message(page).getByText("You're on the list").waitFor();
  assert.equal(sent.length, 1);
  assert.equal(sent[0].get("entry.1998757039"), "sam@example.com");
  assert.equal(sent[0].get("entry.1373344732"), "IPhone");
  assert.equal(await top(page).locator("input[type=email]").inputValue(), "");
});

test("anywhere else the form says you are on the list but sends nothing", async () => {
  const { page, sent } = await open(LOCAL);
  await top(page).locator("input[type=email]").fill("sam@example.com");
  await top(page).getByRole("button").click();
  await message(page).getByText("You're on the list").waitFor();
  assert.equal(sent.length, 0);
});

test("a wrong email is not sent and asks for a valid one", async () => {
  const { page, sent } = await open(LIVE);
  for (const email of ["", "sam", "sam@example", "sam @example.com"]) {
    await top(page).locator("input[type=email]").fill(email);
    await top(page).getByRole("button").click();
    await message(page).getByText("Please enter a valid email address").waitFor();
  }
  assert.equal(sent.length, 0);
});

test("if sending fails the visitor is asked to try again and keeps the email", async () => {
  const { page } = await open(LIVE);
  await page.route("https://docs.google.com/**", (route) => route.abort());
  await top(page).locator("input[type=email]").fill("sam@example.com");
  await top(page).getByRole("button").click();
  await message(page).getByText("Something went wrong, please try again").waitFor();
  assert.equal(await top(page).locator("input[type=email]").inputValue(), "sam@example.com");
  assert.equal(await top(page).getByRole("button").isEnabled(), true);
});

test("on a phone the Android or iPhone choice is hidden and filled in from the phone", async () => {
  const { page, sent } = await open(LIVE, ANDROID);
  assert.equal(await top(page).locator(".device").isHidden(), true);
  await top(page).locator("input[type=email]").fill("sam@example.com");
  await top(page).getByRole("button").click();
  await message(page).getByText("You're on the list").waitFor();
  assert.equal(sent[0].get("entry.1373344732"), "Android");
});

test("on a laptop the choice is shown, with iPhone picked on a Mac and Android otherwise", async () => {
  for (const [userAgent, picked] of [[MAC, "IPhone"], [WINDOWS, "Android"]]) {
    const { page } = await open(LIVE, userAgent);
    assert.equal(await top(page).locator(".device").isVisible(), true);
    assert.equal(await top(page).locator("[name=device]:checked").getAttribute("value"), picked);
  }
});
