import { defineConfig, devices } from "@playwright/test";
import { PORT } from "./tests/port.js";

const BASE_URL = `http://127.0.0.1:${PORT}/flageeks/`;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 320, height: 640 } } },
    // The engine of Safari, only for the tests of what differs most between browsers, and of Learn.
    { name: "webkit", testMatch: /(learn|pwa|update)\.spec\.js/, use: { ...devices["iPhone 15"] } },
  ],
  webServer: {
    command: "node tests/server.js",
    url: BASE_URL,
    env: { PORT: String(PORT) },
    reuseExistingServer: false,
  },
});
