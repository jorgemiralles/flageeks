// The most important scenarios in specs/start/learn.feature, with the same names and values.
// The values are written out on purpose: importing COUNTRIES would hide wrong data.
import { expect, test } from "@playwright/test";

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
