// The most important scenarios in specs/pwa/pwa.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow } from "./helpers.js";

const COUNTRY_COUNT = 195;
const APP_FILE_COUNT = 28;
const PHOTO_COUNT = 772;
const EXTRA_MAP_COUNT = 390; // A map of peoples and a map of religions per country.

test.describe.configure({ timeout: 90_000 }); // Longer than the wait for the saved files.

let problems = [];

test.beforeEach(({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(`Page error: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

/** Opens the home page and waits until the worker controls it and every file is saved. */
async function openHomeAndSave(page) {
  await page.goto("./");
  await expect
    .poll(
      () =>
        page.evaluate(async () => {
          const both = await Promise.all(["flageeks-app", "flageeks"].map((name) => caches.open(name)));
          const files = (await Promise.all(both.map((cache) => cache.keys()))).flat();
          return navigator.serviceWorker.controller ? files.length : 0;
        }),
      { timeout: 60_000 }, // The maps and photos are saved a few at a time, and there are more than a thousand files.
    )
    .toBe(APP_FILE_COUNT + 2 * COUNTRY_COUNT + PHOTO_COUNT + EXTRA_MAP_COUNT); // A flag and a map per country, the photos and the extra maps.
}

/** Cuts the connection of the page and of its service worker. */
async function loseConnection(context) {
  await context.setOffline(true);
  await context.route("**", (route) => route.abort("internetdisconnected"));
}

async function expectFlag(page, name) {
  const flag = page.locator("#flag");
  await expect(flag).toHaveAttribute("alt", `Flag of ${name}`);
  await flag.evaluate((img) => img.decode()); // Fails if the image cannot be loaded.
}

/** Checks the map on the back of the card, without turning it over. */
async function expectMap(page, name) {
  await expect(page.locator("#map-country-name")).toHaveText(name);
  const shape = page.locator("#country-map-shape");
  expect(await shape.evaluate(async (use) => (await fetch(use.getAttribute("href"))).ok)).toBe(true);
  await expect.poll(() => shape.evaluate((use) => use.getBBox().width)).toBeGreaterThan(0);
}

test("The app opens without a connection after one visit", async ({ page, context }) => {
  await openHomeAndSave(page);
  await loseConnection(context);
  await page.goto("./");
  await expect(page.locator("#learn-button")).toBeVisible();
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expectFlag(page, "Argentina");
});

test("Saved flags don't wait for a slow connection", async ({ page, context }) => {
  await openHomeAndSave(page);
  // The requests of the worker go through here too. They never get an answer.
  await context.route("**/assets/flags/**", () => {});
  await page.locator("#learn-button").click();
  await expectFlag(page, "Argentina");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).not.toHaveText("Argentina");
  await expectFlag(page, await page.locator("#country-name").textContent());
});

test("The connection fails while the app updates", async ({ page, context }) => {
  await openHomeAndSave(page);
  const version = await page.locator("#version-text").textContent();
  // The page can't be downloaded, but the code of a new version can. The requests of the worker go through here too.
  await context.route(/\/flageeks\/$/, (route) => route.abort("connectionfailed"));
  await context.route(/\/js\/versions\.js/, (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `export const VERSIONS = [{ version: "99.0.0", date: "2027-01-20" }, { version: "${version.split(" ")[1]}" }];`,
    }),
  );
  await page.locator("#check-button").click();
  await expect(page.locator("#update-text")).toHaveText("Version 99.0.0 is ready");
  await page.locator("#update-button").click();
  await expect(page.locator("#update-text")).toHaveText("Couldn't update. Try again with a connection");
  await page.goto("./");
  await expect(page.locator("#version-text")).toHaveText(version);
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Flags and maps I have never seen are shown without a connection", async ({ page, context }) => {
  test.slow(); // It visits every country.
  await page.emulateMedia({ reducedMotion: "reduce" }); // Don't wait for 195 slides.
  await openHomeAndSave(page);
  await loseConnection(context);
  await page.locator("#learn-button").click();
  const seen = new Set();
  for (let i = 0; i < COUNTRY_COUNT; i++) {
    const name = await page.locator("#country-name").textContent();
    await expectFlag(page, name);
    await expectMap(page, name);
    seen.add(name);
    await pressArrow(page, "#next");
    await expect(page.locator("#country-name")).not.toHaveText(name);
  }
  expect(seen.size).toBe(COUNTRY_COUNT);
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});
