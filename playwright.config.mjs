import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  // One saved picture per screen. They are made on Linux in CI, where text looks
  // slightly different than on a Mac, so pictures are only compared in CI.
  snapshotPathTemplate: "{testDir}/screens/{arg}{ext}",
  ignoreSnapshots: !process.env.CI,
  reporter: process.env.CI ? "list" : "line",
  // CI shows these as two separate checks.
  projects: [
    { name: "tests", testIgnore: /screens\.test/ },
    { name: "pictures", testMatch: /screens\.test/ },
  ],
});
