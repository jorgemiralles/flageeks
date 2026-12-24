// The most important scenarios in specs/update/update.feature, with the same names and values.
import { expect, test } from "@playwright/test";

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
async function openAndFindUpdate(page, context, find) {
  let published = OLD;
  // The requests of the service worker go through here too.
  await context.route(/\/js\/versions\.js/, (route) =>
    route.fulfill({ contentType: "text/javascript", body: `export const VERSIONS = ${JSON.stringify(published)};` }),
  );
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

test("Updating the app", async ({ page, context }) => {
  await openAndFindUpdate(page, context, () => leaveAndComeBack(page));
  // Opening the app doesn't update it.
  await page.goto("./");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
  await expect(page.locator("#update-text")).toHaveText("Version 0.10.0 is ready");
  await page.locator("#update-button").click();
  await expect(page.locator("#version-text")).toContainText("Version 0.10.0");
  await expect(page.locator("#update-button")).toBeHidden();
});

test("Looking for a new version doesn't change the saved app", async ({ page, context }) => {
  await openAndFindUpdate(page, context, () => page.locator("#check-button").click());
  const saved = await page.evaluate(async () => {
    const both = await Promise.all(["flageeks-app", "flageeks"].map((name) => caches.open(name)));
    return (await Promise.all(both.map((cache) => cache.keys()))).flat().map(({ url }) => url);
  });
  expect(saved.filter((url) => url.includes("latest"))).toEqual([]);
  await context.setOffline(true);
  await context.route("**", (route) => route.abort("internetdisconnected"));
  await page.goto("./");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
});
