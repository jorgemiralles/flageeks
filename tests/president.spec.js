// One test per scenario in specs/president/president.feature, with the same names and values.
import { expect, test } from "@playwright/test";

async function learnArgentina(page) {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
}

async function expectPresident(page, alt = "Photo of Javier Milei") {
  await expect(page.locator("#president-label")).toBeVisible();
  await expect(page.locator("#president-name")).toBeVisible();
  await expect(page.locator("#president-name")).toHaveText("Javier Milei");
  const photo = page.locator("#president-photo");
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("alt", alt);
  await photo.evaluate((img) => img.decode()); // Fails if the image cannot be loaded.
}

test("The back of Argentina's card shows its president", async ({ page }) => {
  await learnArgentina(page);
  await page.locator("#map-button").click();
  await expect(page.locator("#president-label")).toHaveText("President");
  await expectPresident(page);
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#country-neighbours")).toHaveText("Bolivia, Brazil, Chile, Paraguay, Uruguay");
});

test("Other countries don't show a president", async ({ page }) => {
  await learnArgentina(page);
  await page.locator("#map-button").click();
  await expectPresident(page);
  // Not the arrow buttons: on phones, a focused one disappears and moves the page during the next tap.
  await page.keyboard.press("ArrowRight");
  await page.locator("#map-button").click();
  await expect(page.locator("#map-country-name")).toHaveText("Spain");
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#president-label")).toBeHidden();
  await expect(page.locator("#country-president")).toBeHidden();
  await page.keyboard.press("ArrowLeft");
  await page.locator("#map-button").click();
  await expectPresident(page);
});

test("The president is shown in Spanish", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("flageeks-language", "es"));
  await learnArgentina(page);
  await expect(page.locator("#map-button")).toHaveText("Ver mapa");
  await page.locator("#map-button").click();
  await expect(page.locator("#president-label")).toHaveText("Presidente");
  await expectPresident(page, "Foto de Javier Milei");
});

test("The photo is shown without a connection", async ({ page, context }) => {
  await page.goto("./");
  await expect
    .poll(() =>
      page.evaluate(async () => {
        const cache = await caches.open("flageeks");
        const saved = await cache.match("assets/presidents/ar.jpg");
        return Boolean(navigator.serviceWorker.controller && saved);
      }),
    )
    .toBe(true);
  await context.setOffline(true);
  await context.route("**", (route) => route.abort("internetdisconnected"));
  await page.locator("#learn-button").click();
  await page.locator("#map-button").click();
  await expectPresident(page);
});

test("The president fits on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" }); // Measure the card at rest.
  await learnArgentina(page);
  await page.locator("#map-button").click();
  await expectPresident(page);
  const card = await page.locator("#card-back").boundingBox();
  for (const id of ["#president-photo", "#president-name"]) {
    const box = await page.locator(id).boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(card.x);
    expect(box.y).toBeGreaterThanOrEqual(card.y);
    expect(box.x + box.width).toBeLessThanOrEqual(card.x + card.width);
    expect(box.y + box.height).toBeLessThanOrEqual(card.y + card.height);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
