// One test per scenario in specs/pwa/pwa.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow } from "./helpers.js";

const COUNTRY_COUNT = 47;
const APP_FILE_COUNT = 16;
const PHOTO_COUNT = 1;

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
    .poll(() =>
      page.evaluate(async () => {
        const cache = await caches.open("flageeks");
        return navigator.serviceWorker.controller ? (await cache.keys()).length : 0;
      }),
    )
    .toBe(APP_FILE_COUNT + 2 * COUNTRY_COUNT + PHOTO_COUNT); // A flag and a map per country, and the photos.
}

/** Cuts the connection of the page and of its service worker. */
async function loseConnection(context) {
  await context.setOffline(true);
  await context.route("**", (route) => route.abort("internetdisconnected"));
}

async function readManifest(page) {
  await page.goto("./");
  const url = await page.locator('link[rel="manifest"]').evaluate((link) => link.href);
  const response = await page.request.get(url);
  expect(response.ok()).toBe(true);
  return { manifest: await response.json(), url };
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

test("The app can be installed", async ({ page, context }) => {
  const { manifest, url } = await readManifest(page);
  expect(manifest.name).toBe("Flageeks");

  for (const { src, sizes } of manifest.icons) {
    await test.step(`${src} ${sizes}`, async () => {
      const size = await page.evaluate(async (iconUrl) => {
        const icon = new Image();
        icon.src = iconUrl;
        await icon.decode();
        return `${icon.naturalWidth}x${icon.naturalHeight}`;
      }, new URL(src, url).href);
      expect(size).toBe(sizes);
    });
  }

  const client = await context.newCDPSession(page);
  const { installabilityErrors } = await client.send("Page.getInstallabilityErrors");
  // Playwright's pages are always incognito, where Chromium never installs apps.
  expect(installabilityErrors.map(({ errorId }) => errorId).filter((id) => id !== "in-incognito")).toEqual([]);
});

test("The installed app opens in its own window", async ({ page }) => {
  const { manifest, url } = await readManifest(page);
  expect(manifest.display).toBe("standalone");
  await page.goto(new URL(manifest.start_url, url).href);
  await expect(page).toHaveURL(/\/flageeks\/$/);
  await expect(page.locator("#learn-button")).toBeVisible();
});

test("The app opens without a connection after one visit", async ({ page, context }) => {
  await openHomeAndSave(page);
  await loseConnection(context);
  await page.goto("./");
  await expect(page.locator("#learn-button")).toBeVisible();
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expectFlag(page, "Argentina");
});

test("Flags and maps I have never seen are shown without a connection", async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); // Don't wait for 47 slides.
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

test("A new version is shown as soon as I open the app with a connection", async ({ page, context }) => {
  await openHomeAndSave(page);
  await context.route("**/flageeks/", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace("<h1>Flageeks</h1>", "<h1>New version</h1>");
    await route.fulfill({ response, body });
  });
  await page.goto("./");
  await expect(page.locator("#home h1")).toHaveText("New version");
});

test("The app works when its files cannot be saved", async ({ page }) => {
  await page.addInitScript(() => {
    const block = () => Promise.reject(new DOMException("Storage is blocked", "SecurityError"));
    CacheStorage.prototype.open = block;
    ServiceWorkerContainer.prototype.register = block;
  });
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expectFlag(page, "Argentina");
});
