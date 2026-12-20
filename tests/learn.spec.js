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

test("Moving to the next country", async ({ page }) => {
  await startLearning(page, "Argentina");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await expect(page.locator("#country-capital")).toHaveText("Madrid");
  await expect(page.locator("#population-year")).toHaveText("2021 census");
});

for (const { name, language, religion, currency } of [
  { name: "Argentina", language: "Spanish", religion: "Catholicism", currency: "Argentine peso (ARS)" },
  { name: "Spain", language: "Spanish", religion: "Catholicism", currency: "Euro (EUR)" },
  { name: "Ghana", language: "English", religion: "Christianity", currency: "Ghanaian cedi (GHS)" },
]) {
  test(`Each country shows its language, main religion and currency (${name})`, async ({ page }) => {
    await startLearning(page, name);
    await expect(page.locator("#country-language")).toHaveText(language);
    await expect(page.locator("#country-religion")).toHaveText(religion);
    await expect(page.locator("#country-currency")).toHaveText(currency);
  });
}

for (const { name, hdi, hdiYear, gdp, gdpYear } of [
  { name: "Argentina", hdi: "0.861", hdiYear: "2025", gdp: "$14,944", gdpYear: "2025" },
  { name: "Spain", hdi: "0.926", hdiYear: "2025", gdp: "$38,690", gdpYear: "2025" },
  { name: "Ghana", hdi: "0.640", hdiYear: "2025", gdp: "$3,257", gdpYear: "2025" },
]) {
  test(`Each country shows its HDI and GDP per capita with their years (${name})`, async ({ page }) => {
    await startLearning(page, name);
    await expect(page.locator("#country-hdi")).toHaveText(hdi);
    await expect(page.locator("#hdi-year")).toHaveText(hdiYear);
    await expect(page.locator("#country-gdp")).toHaveText(gdp);
    await expect(page.locator("#gdp-year")).toHaveText(gdpYear);
  });
}

test("Moving to the previous country", async ({ page }) => {
  await startLearning(page, "Spain");
  await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Next arrow wraps around after the last country", async ({ page }) => {
  await startLearning(page, "Argentina");
  await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("Vatican City");
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Previous arrow wraps around before the first country", async ({ page }) => {
  await startLearning(page, "Argentina");
  await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("Vatican City");
});

test("Keyboard arrows move between countries", async ({ page }) => {
  await startLearning(page, "Argentina");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Going back to the home page", async ({ page }) => {
  await startLearning(page, "Spain");
  await expect(page.locator("#home-button")).toHaveText("Home");
  await page.locator("#home-button").click();
  await expect(page.locator("#learn-button")).toBeVisible();
  await expect(page.locator("#country-name")).toBeHidden();
});

test("Learning continues where I left it", async ({ page }) => {
  await startLearning(page, "Spain");
  await page.locator("#home-button").click();
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toBeVisible();
  await expect(page.locator("#country-name")).toHaveText("Spain");
});
