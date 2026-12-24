// The most important scenarios in specs/search/search.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow } from "./helpers.js";

let problems = [];

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(`Page error: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await page.locator("#search-button").click();
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

test("Searching for a country opens its card", async ({ page }) => {
  await page.keyboard.type("ma");
  await expect(page.locator("#search-count")).toHaveText("14 countries");
  await expect(page.locator("#search-results .result-name")).toHaveText([
    "Madagascar",
    "Malawi",
    "Mali",
    "Malta",
    "Mauritania",
    "Mauritius",
    "North Macedonia",
    "San Marino",
    "Ivory Coast",
    "Lesotho",
    "Morocco",
    "Mozambique",
    "Nicaragua",
    "Spain",
  ]);
  await expect(page.locator("#search-results .result-capital")).toHaveText([
    "Antananarivo",
    "Lilongwe",
    "Bamako",
    "Valletta",
    "Nouakchott",
    "Port Louis",
    "Skopje",
    "City of San Marino",
    "Yamoussoukro",
    "Maseru",
    "Rabat",
    "Maputo",
    "Managua",
    "Madrid",
  ]);
  const spain = page.locator('#search-results [data-code="es"]');
  await expect(spain.locator("img")).toHaveAttribute("src", "assets/flags/es.svg");
  await spain.click();
  await expect(page.locator("#search")).toBeHidden();
  await expect(page.locator("#card-front")).not.toHaveAttribute("inert");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Ghana");
});

test("The continent and the text work together", async ({ page }) => {
  const names = page.locator("#search-results .result-name");
  await page.keyboard.type("ma");
  await page.locator("#search-continents").getByText("Europe", { exact: true }).click();
  await expect(page.locator("#search-count")).toHaveText("4 countries");
  await expect(names).toHaveText(["Malta", "North Macedonia", "San Marino", "Spain"]);
  await page.locator("#search-continents").getByText("South America", { exact: true }).click();
  await expect(page.locator("#search-count")).toHaveText("No countries found");
  await expect(names).toHaveCount(0);
  await expect(page.locator("#search-box")).toHaveValue("ma");
  await page.locator("#search-continents").getByText("All", { exact: true }).click();
  await expect(page.locator("#search-count")).toHaveText("14 countries");
});

test("The cards are only those of the chosen continent", async ({ page }) => {
  const filter = page.locator("#filter-button");
  await expect(filter).toBeHidden();
  await page.locator("#search-continents").getByText("Europe", { exact: true }).click();
  await page.locator('#search-results [data-code="es"]').click();
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await expect(filter).toHaveText("Europe");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Albania");
  await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("Vatican City");
});

test("The arrow keys don't change the country while I search", async ({ page }) => {
  await page.keyboard.type("ma");
  await page.keyboard.press("ArrowLeft");
  await page.locator("#search-close").click();
  await expect(page.locator("#search")).toBeHidden();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});
