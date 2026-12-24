// The most important scenarios in specs/update/update.feature, with the same names and values.
import { expect } from "@playwright/test";
import { siteTest as test } from "./helpers.js";

const OLD = [{ version: "0.9.0", date: "2027-01-10", news: { en: ["An old change"], es: ["Un cambio antiguo"] } }];
const NEW = [{ version: "0.10.0", date: "2027-01-20", news: { en: ["A new change"], es: ["Un cambio nuevo"] } }, ...OLD];

/** Leaves the app, or comes back to it. */
async function setHidden(page, hidden) {
  await page.evaluate((value) => {
    Object.defineProperty(document, "hidden", { configurable: true, value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, hidden);
}

/** Leaves the app for two minutes. */
async function leaveAndComeBack(page) {
  await setHidden(page, true);
  await page.clock.fastForward("02:00");
  await expect(page.locator("#update-button")).toBeHidden();
  await setHidden(page, false);
}

/** Opens version 0.9.0, publishes version 0.10.0, and finds it in the given way. */
async function openAndFindUpdate(page, site, find) {
  let published = OLD;
  site.answer("js/versions.js", (response) => {
    response.setHeader("Content-Type", "text/javascript");
    response.end(`export const VERSIONS = ${JSON.stringify(published)};`);
  });
  await page.clock.install();
  await page.goto("./");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
  await expect(page.locator("#update-button")).toBeHidden();
  // The worker controls the page once it has saved the app.
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  published = NEW;
  await find();
  await expect(page.locator("#update-text")).toHaveText("Version 0.10.0 is ready");
}

test("Updating the app", async ({ page, site }) => {
  await openAndFindUpdate(page, site, () => leaveAndComeBack(page));
  // Opening the app doesn't update it.
  await page.goto("./");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
  await expect(page.locator("#update-text")).toHaveText("Version 0.10.0 is ready");
  await page.locator("#update-button").click();
  await expect(page.locator("#version-text")).toContainText("Version 0.10.0");
  await expect(page.locator("#update-button")).toBeHidden();
});

test("Looking for a new version doesn't change the saved app", async ({ page, site }) => {
  await openAndFindUpdate(page, site, () => page.locator("#check-button").click());
  const saved = await page.evaluate(async () => {
    const both = await Promise.all(["flageeks-app", "flageeks"].map((name) => caches.open(name)));
    return (await Promise.all(both.map((cache) => cache.keys()))).flat().map(({ url }) => url);
  });
  expect(saved.filter((url) => url.includes("latest"))).toEqual([]);
  await site.stop();
  await page.goto("./");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
});
