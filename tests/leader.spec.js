// The most important scenarios in specs/leader/leader.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { tapCard } from "./helpers.js";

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

/** Opens Learn, moves to the country with this name and turns the card over. */
async function lookAtBack(page, name) {
  await page.locator("#learn-button").click();
  const countryName = page.locator("#country-name");
  for (let i = 0; i < 47 && (await countryName.textContent()) !== name; i++) {
    await page.keyboard.press("ArrowRight");
  }
  await expect(countryName).toHaveText(name);
  await tapCard(page);
}

async function expectLeader(page, title, leader, alt) {
  await expect(page.locator("#president-label")).toBeVisible();
  await expect(page.locator("#president-label")).toHaveText(title);
  await expect(page.locator("#president-name")).toHaveText(leader);
  const photo = page.locator("#president-photo");
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("alt", alt);
  await photo.evaluate((img) => img.decode()); // Fails if the image cannot be loaded.
  await expect(page.locator("#second-leader")).toBeHidden();
}

test("The back of each card shows who leads the government", async ({ page }) => {
  for (const { name, title, leader } of [
    { name: "Argentina", title: "President", leader: "Javier Milei" },
    { name: "Spain", title: "Prime Minister", leader: "Pedro Sánchez" },
    { name: "Ghana", title: "President", leader: "John Mahama" },
    { name: "Germany", title: "Chancellor", leader: "Friedrich Merz" },
    { name: "Ireland", title: "Taoiseach", leader: "Micheál Martin" },
  ]) {
    await test.step(name, async () => {
      await page.goto("./");
      await lookAtBack(page, name);
      await expectLeader(page, title, leader, `Photo of ${leader}`);
      await expect(page.locator("#country-map")).toBeVisible();
      await expect(page.locator("#map-country-name")).toHaveText(name);
    });
  }
});

test("Titles are in Spanish, for women too", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("flageeks-language", "es"));
  for (const { name, title, leader } of [
    { name: "Argentina", title: "Presidente", leader: "Javier Milei" },
    { name: "España", title: "Presidente del Gobierno", leader: "Pedro Sánchez" },
    { name: "Dinamarca", title: "Primera ministra", leader: "Mette Frederiksen" },
    { name: "Italia", title: "Presidenta del Consejo de Ministros", leader: "Giorgia Meloni" },
  ]) {
    await test.step(name, async () => {
      await page.goto("./");
      await lookAtBack(page, name);
      await expectLeader(page, title, leader, `Foto de ${leader}`);
    });
  }
});
