// One test per scenario in specs/start/learn.feature, with the same names and values.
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

/** Opens Learn and presses the next arrow until the given country is shown. */
async function startLearning(page, country) {
  const order = ["Argentina", "Spain", "Ghana"];
  await page.locator("#learn-button").click();
  for (const name of order.slice(0, order.indexOf(country) + 1)) {
    if (name !== order[0]) await page.locator("#next").click();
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
  await expect(page.locator("#home")).toBeHidden();
});

test("Moving to the next country", async ({ page }) => {
  await startLearning(page, "Argentina");
  await page.locator("#next").click();
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await expect(page.locator("#country-capital")).toHaveText("Madrid");
  await expect(page.locator("#population-year")).toHaveText("2021 census");
});

test("Moving to the previous country", async ({ page }) => {
  await startLearning(page, "Spain");
  await page.locator("#prev").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Next arrow wraps around after the last country", async ({ page }) => {
  await startLearning(page, "Ghana");
  await page.locator("#next").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});

test("Previous arrow wraps around before the first country", async ({ page }) => {
  await startLearning(page, "Argentina");
  await page.locator("#prev").click();
  await expect(page.locator("#country-name")).toHaveText("Ghana");
});

test("Keyboard arrows move between countries", async ({ page }) => {
  await startLearning(page, "Argentina");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
});
