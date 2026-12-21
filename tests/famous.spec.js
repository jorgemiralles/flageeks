// The most important scenarios in specs/famous/famous.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow, tapCard } from "./helpers.js";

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
  await tapCard(page);
  await expectFamous(page, "sportsperson", "Sportsperson", "Lionel Messi", "Photo of Lionel Messi");
  await expectFamous(page, "movie-star", "Movie star", "Ricardo Darín", "Photo of Ricardo Darín");
  await expectFamous(page, "famous-person", "Famous person", "Pope Francis", "Photo of Pope Francis");
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#map-country-name")).toHaveText("Argentina");
  await expect(page.locator("#president-label")).toHaveText("President");
  await expect(page.locator("#president-name")).toHaveText("Javier Milei");
});

test("Every other country shows its famous people too", async ({ page }) => {
  const examples = [
    { name: "Spain", arrow: "#next", presses: 1, people: ["Rafael Nadal", "Penélope Cruz", "Pablo Picasso"] },
    { name: "Ghana", arrow: "#next", presses: 2, people: ["Abedi Pele", "Majid Michel", "Kofi Annan"] },
    {
      name: "United Kingdom",
      arrow: "#prev",
      presses: 2,
      people: ["David Beckham", "Daniel Craig", "William Shakespeare"],
    },
  ];
  for (const { name, arrow, presses, people } of examples) {
    await test.step(name, async () => {
      await page.goto("./");
      await page.locator("#learn-button").click();
      for (let i = 0; i < presses; i++) await pressArrow(page, arrow);
      await expect(page.locator("#country-name")).toHaveText(name);
      await tapCard(page);
      const [sportsperson, movieStar, famousPerson] = people;
      await expectFamous(page, "sportsperson", "Sportsperson", sportsperson, `Photo of ${sportsperson}`);
      await expectFamous(page, "movie-star", "Movie star", movieStar, `Photo of ${movieStar}`);
      await expectFamous(page, "famous-person", "Famous person", famousPerson, `Photo of ${famousPerson}`);
    });
  }
});

test("Famous people are in Spanish", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("flageeks-language", "es"));
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await tapCard(page);
  await expectFamous(page, "sportsperson", "Deportista", "Lionel Messi", "Foto de Lionel Messi");
  await expectFamous(page, "movie-star", "Estrella de cine", "Ricardo Darín", "Foto de Ricardo Darín");
  await expectFamous(page, "famous-person", "Personaje famoso", "Papa Francisco", "Foto de Papa Francisco");
});
