// One test per scenario in specs/start/learn.feature, with the same names and values.
// The values are written out on purpose: importing COUNTRIES would hide wrong data.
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
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

/** Opens Learn and presses the next arrow until the given country is shown. */
async function startLearning(page, country) {
  const order = ["Argentina", "Spain", "Ghana"];
  await page.locator("#learn-button").click();
  for (const name of order.slice(0, order.indexOf(country) + 1)) {
    if (name !== order[0]) await pressArrow(page, "#next");
    await expect(page.locator("#country-name")).toHaveText(name);
  }
}

test("The home page offers a way to start learning", async ({ page }) => {
  await expect(page.locator("#learn-button")).toBeVisible();
  await expect(page.locator("#learn-button")).toHaveText("Learn");
  await expect(page.locator("#learn")).toBeHidden();
});

test("Opening Learn shows the first country", async ({ page }) => {
  await page.locator("#learn-button").click();

  const flag = page.locator("#flag");
  await expect(flag).toBeVisible();
  await expect(flag).toHaveAttribute("alt", "Flag of Argentina");
  await expect(flag).toHaveAttribute("src", /\/ar\.svg$/);
  await expect.poll(() => flag.evaluate((img) => img.complete && img.naturalWidth)).toBeGreaterThan(0);

  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expect(page.locator("#country-capital")).toHaveText("Buenos Aires");
  await expect(page.locator("#country-population")).toHaveText("45,892,285");
  await expect(page.locator("#population-year")).toHaveText("2022 census");
  await expect(page.locator("#country-language")).toHaveText("Spanish");
  await expect(page.locator("#country-religion")).toHaveText("Catholicism");
  await expect(page.locator("#country-currency")).toHaveText("Argentine peso (ARS)");
  await expect(page.locator("#country-hdi")).toHaveText("0.861");
  await expect(page.locator("#hdi-year")).toHaveText("2025");
  await expect(page.locator("#country-gdp")).toHaveText("$14,944");
  await expect(page.locator("#gdp-year")).toHaveText("2025");
  await expect(page.locator("#home")).toBeHidden();
});

test("Each country shows its facts", async ({ page }) => {
  for (const { name, capital, population, source, language, religion, currency, hdi, hdiYear, gdp, gdpYear } of [
    {
      name: "Spain", capital: "Madrid", population: "47,400,798", source: "2021 census",
      language: "Spanish", religion: "Catholicism", currency: "Euro (EUR)",
      hdi: "0.926", hdiYear: "2025", gdp: "$38,690", gdpYear: "2025",
    },
    {
      name: "Ghana", capital: "Accra", population: "30,832,019", source: "2021 census",
      language: "English", religion: "Christianity", currency: "Ghanaian cedi (GHS)",
      hdi: "0.640", hdiYear: "2025", gdp: "$3,257", gdpYear: "2025",
    },
  ]) {
    await test.step(name, async () => {
      await page.goto("./");
      await startLearning(page, name);
      await expect(page.locator("#country-capital")).toHaveText(capital);
      await expect(page.locator("#country-population")).toHaveText(population);
      await expect(page.locator("#population-year")).toHaveText(source);
      await expect(page.locator("#country-language")).toHaveText(language);
      await expect(page.locator("#country-religion")).toHaveText(religion);
      await expect(page.locator("#country-currency")).toHaveText(currency);
      await expect(page.locator("#country-hdi")).toHaveText(hdi);
      await expect(page.locator("#hdi-year")).toHaveText(hdiYear);
      await expect(page.locator("#country-gdp")).toHaveText(gdp);
      await expect(page.locator("#gdp-year")).toHaveText(gdpYear);
    });
  }
});

test("The arrows wrap around at both ends", async ({ page }) => {
  await startLearning(page, "Argentina");
  await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("Vatican City");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Keyboard arrows move between countries", async ({ page }) => {
  await startLearning(page, "Argentina");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Going home and coming back to the same country", async ({ page }) => {
  await startLearning(page, "Spain");
  await expect(page.locator("#home-button")).toHaveText("Home");
  await page.locator("#home-button").click();
  await expect(page.locator("#learn-button")).toBeVisible();
  await expect(page.locator("#country-name")).toBeHidden();
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toBeVisible();
  await expect(page.locator("#country-name")).toHaveText("Spain");
});
