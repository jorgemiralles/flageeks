// The most important scenarios in specs/president/president.feature, with the same names and values.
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
});
