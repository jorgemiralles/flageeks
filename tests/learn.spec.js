// The most important scenarios in specs/start/learn.feature, with the same names and values.
// The values are written out on purpose: importing COUNTRIES would hide wrong data.
import { expect, test } from "@playwright/test";
import { NAMES } from "./helpers.js";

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
  await expect(page.locator("#country-continent")).toHaveText("South America");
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

test("Learn leaves out the countries that I know", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("flageeks-levels", '{"es":3}'));
  await page.locator("#learn-button").click();
  const name = page.locator("#country-name");
  await expect(name).toHaveText("Argentina");
  await page.keyboard.press("ArrowRight");
  await expect(name).toHaveText("Ghana");
  await page.keyboard.press("ArrowLeft");
  await expect(name).toHaveText("Argentina");
});

test("Going to Your flags to practise a flag again", async ({ page }) => {
  const levels = Object.fromEntries(Object.keys(NAMES).map((code) => [code, 3]));
  await page.evaluate((saved) => localStorage.setItem("flageeks-levels", saved), JSON.stringify(levels));
  await page.locator("#learn-button").click();
  await expect(page.locator("#learn-all-known")).toBeVisible();
  await expect(page.locator("#country-browser")).toBeHidden();

  await page.locator("#learn-your-flags-button").click();
  await expect(page.locator("#flags-title")).toBeInViewport();
  await expect(page.locator("#learn")).toBeHidden();

  await page.locator('#flags-groups [data-code="es"]').click();
  await page.locator('.level-option[data-level="2"]').click();
  await page.locator("#flags-home-button").click();
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await expect(page.locator("#learn-your-flags-button")).toBeHidden();
});

test.describe(() => {
  test.use({ serviceWorkers: "block" }); // It would show the saved flag at once, without waiting.

  test("The flag of another country is never shown", async ({ page, context }) => {
    let sendFlag;
    const wait = new Promise((resolve) => (sendFlag = resolve));
    await context.route("**/assets/flags/es.svg", async (route) => {
      await wait;
      await route.continue();
    });
    await page.reload();
    await page.locator("#learn-button").click();
    const flag = page.locator("#flag");
    await expect(flag).not.toHaveClass("loading");

    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#country-name")).toHaveText("Spain");
    await expect(flag).toHaveClass("loading");
    await expect(flag).toHaveCSS("object-position", /^-\d+px 0px$/); // The old picture is out of the frame.

    sendFlag();
    await expect(flag).not.toHaveClass("loading");
    await expect.poll(() => flag.evaluate((img) => img.complete && img.currentSrc)).toMatch(/\/es\.svg$/);
  });
});
