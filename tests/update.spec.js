// The most important scenarios in specs/update/update.feature, with the same names and values.
import { readFile } from "node:fs/promises";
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

/** Opens version 0.9.0, waits until it is saved, and publishes version 0.10.0. */
async function openAndPublish(page, site, versions = NEW) {
  let published = OLD;
  site.answer("js/versions.js", (response) => {
    response.setHeader("Content-Type", "text/javascript");
    response.end(`export const VERSIONS = ${JSON.stringify(published)};`);
  });
  await page.clock.install();
  await page.goto("./");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
  // The worker controls the page once it has saved the app.
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  published = versions;
}

/** Returns how far from the top of the window the three buttons of the home page are. */
const readPlaces = (page) =>
  page.evaluate(() =>
    ["learn-button", "quiz-button", "flags-button"].map((id) => document.getElementById(id).getBoundingClientRect().top),
  );

/** Makes the download of the new version wait. Returns a function that lets it end. */
function holdDownload(site) {
  let release;
  const released = new Promise((resolve) => (release = resolve));
  site.answer("css/styles.css", async (response) => {
    await released;
    response.setHeader("Content-Type", "text/css");
    response.end(await readFile(new URL("../css/styles.css", import.meta.url)));
  });
  return release;
}

test("The app updates when I come back to it", async ({ page, site }) => {
  await openAndPublish(page, site);
  await setHidden(page, true);
  await page.clock.fastForward("02:00");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
  await setHidden(page, false);
  await expect(page.locator("#version-text")).toContainText("Version 0.10.0");
  await expect(page.locator("#update-button")).toBeHidden();
});

test("Checking for a new version myself", async ({ page, site }) => {
  // A version without news, which has nothing that people can notice, is offered too.
  await openAndPublish(page, site, [{ version: "0.10.0", date: "2027-01-20" }, ...OLD]);
  const places = await readPlaces(page);
  await page.locator("#check-button").click();
  await expect(page.locator("#update-text")).toHaveText("Version 0.10.0 is ready");
  await expect(page.locator("#update-button")).toHaveText("Update");
  await expect(page.locator("#version-text")).toContainText("Version 0.9.0");
  await page.evaluate(() => document.body.scrollTo(0, 0)); // A click can scroll a small phone.
  expect(await readPlaces(page)).toEqual(places); // The message doesn't move the home page.
  await page.evaluate(() => {
    const select = document.getElementById("language-select");
    select.value = "es";
    select.dispatchEvent(new Event("change"));
  });
  await expect(page.locator("#update-text")).toHaveText("La versión 0.10.0 está lista");
  await expect(page.locator("#update-button")).toHaveText("Actualizar");
  await page.locator("#update-button").click();
  await expect(page.locator("#version-text")).toContainText("Versión 0.10.0");
  // The look for new versions isn't part of the saved app.
  const files = await page.evaluate(async () => {
    const both = await Promise.all(["flageeks-app", "flageeks"].map((name) => caches.open(name)));
    return (await Promise.all(both.map((cache) => cache.keys()))).flat().map(({ url }) => url);
  });
  expect(files.filter((url) => url.includes("latest"))).toEqual([]);
  await page.locator("#check-button").click();
  await expect(page.locator("#update-text")).toHaveText("Tienes la última versión");
});

test("The update never interrupts me", async ({ page, site }) => {
  await openAndPublish(page, site);
  const release = holdDownload(site);
  await page.locator("#check-button").click();
  await page.locator("#update-button").click();
  await expect(page.locator("#update-text")).toHaveText("Updating…");
  await page.locator("#quiz-button").click();
  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  const flag = await page.locator("#quiz-flag").getAttribute("src");
  release();
  // The new version is saved while the quiz is on the screen.
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const cache = await caches.open("flageeks-app");
        return (await cache.match("js/versions.js")).text();
      }),
    )
    .toContain("0.10.0");
  await page.waitForTimeout(500); // Time enough for a reload.
  await expect(page.locator("#quiz-flag")).toBeVisible();
  await expect(page.locator("#quiz-flag")).toHaveAttribute("src", flag);
  await page.locator("#quiz-home-button").click();
  await expect(page.locator("#version-text")).toContainText("Version 0.10.0");
});
