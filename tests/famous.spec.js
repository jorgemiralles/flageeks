// The most important scenarios in specs/famous/famous.feature, with the same names and values.
import { expect, test } from "@playwright/test";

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

/** Shows that this person is on the back of the card, with their label and photo. */
async function expectFamous(page, id, label, name, alt) {
  await expect(page.locator(`#${id}-label`)).toBeVisible();
  await expect(page.locator(`#${id}-label`)).toHaveText(label);
  await expect(page.locator(`#${id}-name`)).toHaveText(name);
  const photo = page.locator(`#${id}-photo`);
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("alt", alt);
  await photo.evaluate((img) => img.decode()); // Fails if the image cannot be loaded.
}

test("The back of the Argentina card shows three famous people", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await page.locator("#map-button").click();
  await expectFamous(page, "sportsperson", "Sportsperson", "Lionel Messi", "Photo of Lionel Messi");
  await expectFamous(page, "movie-star", "Movie star", "Ricardo Darín", "Photo of Ricardo Darín");
  await expectFamous(page, "famous-person", "Famous person", "Pope Francis", "Photo of Pope Francis");
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#map-country-name")).toHaveText("Argentina");
  await expect(page.locator("#president-label")).toHaveText("President");
  await expect(page.locator("#president-name")).toHaveText("Javier Milei");
});

test("Famous people are in Spanish", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("flageeks-language", "es"));
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await page.locator("#map-button").click();
  await expectFamous(page, "sportsperson", "Deportista", "Lionel Messi", "Foto de Lionel Messi");
  await expectFamous(page, "movie-star", "Estrella de cine", "Ricardo Darín", "Foto de Ricardo Darín");
  await expectFamous(page, "famous-person", "Personaje famoso", "Papa Francisco", "Foto de Papa Francisco");
});
