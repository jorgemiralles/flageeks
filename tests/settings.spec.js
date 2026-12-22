// The most important scenarios in specs/settings/settings.feature, with the same names and values.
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

test("The settings open from the cog", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#settings-button")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#language-select")).toBeHidden();
  await expect(page.locator("#theme-select")).toBeHidden();
  await page.locator("#settings-button").click();
  await expect(page.locator("#settings-menu")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("#language-select")).toBeVisible();
  await expect(page.locator("#language-select")).toHaveAccessibleName("Language");
  await expect(page.locator("#theme-select")).toBeVisible();
  await expect(page.locator("#theme-select")).toHaveAccessibleName("Theme");
});

test("The settings are only on the home page", async ({ page }) => {
  await page.goto("./");
  await page.locator("#settings-button").click();
  await expect(page.locator("#settings-menu")).toBeVisible();
  // Both buttons with the keyboard, because a click outside the menu closes it by itself.
  await page.locator("#learn-button").press("Enter");
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expect(page.locator("#settings-button")).toBeHidden();
  await expect(page.locator("#settings-menu")).toBeHidden();
  await page.locator("#home-button").press("Enter");
  await expect(page.locator("#settings-button")).toBeVisible();
  await expect(page.locator("#settings-menu")).toBeHidden();
});
