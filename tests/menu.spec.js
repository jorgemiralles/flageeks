// The most important scenarios in specs/menu/menu.feature, with the same names and values.
import { expect, test } from "@playwright/test";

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

test("The menu screen shows the settings", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#language-select")).toBeHidden();
  await expect(page.locator("#theme-select")).toBeHidden();
  await page.locator("#menu-button").click();
  await expect(page.locator("#menu h1")).toHaveText("Menu");
  await expect(page.locator("#settings")).toHaveAccessibleName("Settings");
  await expect(page.locator("#language-select")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#language-select")).toHaveAccessibleName("Language");
  await expect(page.locator("#theme-select")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#theme-select")).toHaveAccessibleName("Theme");
  await expect(page.locator("#sound-select")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#sound-select")).toHaveAccessibleName("Sound");
  await expect(page.locator("#timer-select")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#timer-select")).toHaveAccessibleName("Timer");
  await expect(page.locator("#learn-button")).toBeHidden();
});

test("Going back to the home page", async ({ page }) => {
  await page.goto("./");
  await page.locator("#menu-button").click();
  await page.locator("#menu-home-button").click();
  await expect(page.locator("#learn-button")).toBeVisible();
  await expect(page.locator("#menu-button")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#menu")).toBeHidden();
});
