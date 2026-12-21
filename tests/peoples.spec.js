// The most important scenarios in specs/peoples/peoples.feature, with the same names and values.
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

/** Opens Learn and moves forward to a country. */
async function learn(page, name, presses) {
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (let i = 0; i < presses; i++) await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText(name);
}

test("The back of the Spain card shows the peoples by language", async ({ page }) => {
  await learn(page, "Spain", 1);
  await tapCard(page);
  await expect(page.locator("#languages-title")).toBeVisible();
  await expect(page.locator("#languages-title")).toHaveText("Peoples by language");
  await expect(page.locator("#languages-map")).toBeVisible();
  await expect(page.locator("#languages-map-shape")).toHaveAttribute("href", "assets/maps/es-peoples.svg#languages");
  await expect(page.locator("#languages-key li")).toHaveText([
    "Basques",
    "Catalans, Valencians and Balearics",
    "Galicians",
    "Spanish speakers",
    "Basques in the north of Navarre",
  ]);
  // The map file has the four peoples, the stripes of Navarre and the box of the Canary Islands.
  const response = await page.request.get("assets/maps/es-peoples.svg");
  const svg = await response.text();
  for (const kind of ["basque", "catalan", "galician", "spanish", "navarre", "stripes"]) {
    expect(svg).toContain(`class="${kind}"`);
  }
  expect(svg).toMatch(/<g id="languages">[\s\S]*<rect /);
});

test("Other countries don't show the map of peoples", async ({ page }) => {
  await learn(page, "Argentina", 0);
  await tapCard(page);
  // While the card turns, its back is edge on and looks hidden: wait until the map shows.
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#languages-title")).toBeHidden();
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await tapCard(page);
  await expect(page.locator("#languages-title")).toHaveText("Peoples by language");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Ghana");
  await tapCard(page);
  // While the card turns, its back is edge on and looks hidden: wait until the map shows.
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#languages-title")).toBeHidden();
});
