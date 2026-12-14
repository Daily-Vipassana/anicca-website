import { defineConfig, devices } from "@playwright/test";

// Every test runs on desktop and phone sizes in all three browser engines:
// Chromium (Chrome, Android), WebKit (Safari, iPhone) and Firefox.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:4173",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "desktop-safari", use: { ...devices["Desktop Safari"] } },
    { name: "desktop-firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "android-phone", use: { ...devices["Pixel 7"] } },
    { name: "iphone", use: { ...devices["iPhone 15"] } },
    { name: "small-iphone", use: { ...devices["iPhone SE"] } },
  ],
  webServer: {
    command: "npx --yes serve site -l 4173",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
  },
});
