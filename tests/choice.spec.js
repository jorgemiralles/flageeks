// The most important scenarios in specs/choice/choice.feature, with the same names and values.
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

test("Learning the flags of several continents", async ({ page }) => {
  const continents = page.locator("#learn-continents");
  const count = page.locator("#learn-count");
  const name = page.locator("#country-name");
  await page.locator("#learn-button").click();
  await expect(continents.getByLabel("The whole world 195", { exact: true })).toBeChecked();
  await expect(count).toHaveText("195 flags");

  await continents.getByLabel("Europe 45", { exact: true }).check();
  await expect(continents.getByLabel("The whole world 195", { exact: true })).not.toBeChecked();
  await expect(count).toHaveText("45 flags");
  await continents.getByLabel("Africa 54", { exact: true }).check();
  await expect(continents.getByLabel("Europe 45", { exact: true })).toBeChecked();
  await expect(continents.getByLabel("Africa 54", { exact: true })).toBeChecked();
  await expect(count).toHaveText("99 flags");
  await expect(page.locator("#learn-start-button")).toHaveText("Start 99 flags");

  await page.locator("#learn-start-button").click();
  await expect(name).toHaveText("Spain");
  await expect(page.locator("#filter-button")).toHaveText("2 continents");
  await pressArrow(page, "#next");
  await expect(name).toHaveText("Ghana");
});

test("Choosing which flags I see", async ({ page }) => {
  const examples = [
    { flags: "195 All", count: "195 flags", europe: "45", first: "Argentina", second: "Spain" },
    { flags: "193 Not yet learned", count: "193 flags", europe: "44", first: "Argentina", second: "Albania" },
    { flags: "2 Learned", count: "2 flags", europe: "1", first: "Spain", second: "Ghana" },
  ];
  await page.evaluate(() => localStorage.setItem("flageeks-levels", '{"es":3,"gh":3}'));
  for (const { flags, count, europe, first, second } of examples) {
    await test.step(flags, async () => {
      await page.reload();
      await page.locator("#learn-button").click();
      await page.locator("#learn-flags").getByLabel(flags, { exact: true }).check();
      await expect(page.locator("#learn-count")).toHaveText(count);
      await expect(page.locator("#learn-continents").getByLabel(`Europe ${europe}`, { exact: true })).toBeVisible();
      await page.locator("#learn-start-button").click();
      await expect(page.locator("#country-name")).toHaveText(first);
      await pressArrow(page, "#next");
      await expect(page.locator("#country-name")).toHaveText(second);
    });
  }
});
