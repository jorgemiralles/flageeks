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
  for (let i = 0; i < 195 && (await countryName.textContent()) !== name; i++) {
    await page.keyboard.press("ArrowRight");
  }
  await expect(countryName).toHaveText(name);
  await tapCard(page);
}

/** Checks one person in the Government section: the ids of the label and the person, and what they show. */
async function expectPerson(page, { label, prefix, title, name, alt }) {
  await expect(page.locator(label)).toBeVisible();
  await expect(page.locator(label)).toHaveText(title);
  await expect(page.locator(`#${prefix}-name`)).toHaveText(name);
  const photo = page.locator(`#${prefix}-photo`);
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute("alt", alt);
  await photo.evaluate((img) => img.decode()); // Fails if the image cannot be loaded.
}

async function expectLeader(page, title, leader, alt) {
  await expectPerson(page, { label: "#president-label", prefix: "president", title, name: leader, alt });
  await expect(page.locator("#second-leader")).toBeHidden();
}

test("A country with a president and a prime minister shows both", async ({ page }) => {
  for (const { name, firstTitle, president, secondTitle, leader } of [
    { name: "France", firstTitle: "President", president: "Emmanuel Macron", secondTitle: "Prime Minister", leader: "Sébastien Lecornu" },
    { name: "Germany", firstTitle: "President", president: "Frank-Walter Steinmeier", secondTitle: "Chancellor", leader: "Friedrich Merz" },
    { name: "Ireland", firstTitle: "President", president: "Catherine Connolly", secondTitle: "Taoiseach", leader: "Micheál Martin" },
  ]) {
    await test.step(name, async () => {
      await page.goto("./");
      await lookAtBack(page, name);
      await expect(page.locator("#government-title")).toHaveText("Government");
      await expectPerson(page, {
        label: "#head-of-state-label", prefix: "head-of-state", title: firstTitle, name: president, alt: `Photo of ${president}`,
      });
      await expect(page.locator("#second-head-of-state")).toBeHidden();
      await expectLeader(page, secondTitle, leader, `Photo of ${leader}`);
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
