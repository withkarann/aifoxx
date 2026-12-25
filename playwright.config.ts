import { defineConfig, devices } from "@playwright/test";

// Tests the built site in dist/ by default. Set SITE_URL to test a published one.
const siteUrl = process.env.SITE_URL;
const port = 4173;

export default defineConfig({
  testDir: "./src/test",
  testMatch: "**/*.e2e.ts",
  timeout: 30_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  use: {
    baseURL: siteUrl ?? `http://127.0.0.1:${port}`,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: siteUrl
    ? undefined
    : {
        command: `node src/test/serve-site.mjs ${port}`,
        url: `http://127.0.0.1:${port}`,
        reuseExistingServer: false,
      },
});
