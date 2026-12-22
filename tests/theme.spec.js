// The most important scenarios in specs/theme/theme.feature, with the same names and values.
// The colours are written out on purpose: reading them from the CSS would hide wrong ones.
import { expect, test } from "@playwright/test";
import { openSettings } from "./helpers.js";

const BACKGROUND = { light: "rgb(244, 246, 251)", dark: "rgb(18, 22, 31)" };
const TEXT = { light: "rgb(29, 36, 51)", dark: "rgb(232, 236, 245)" };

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

async function openHome(page, deviceTheme) {
  await page.emulateMedia({ colorScheme: deviceTheme });
  await page.goto("./");
}

async function chooseTheme(page, label) {
  await openSettings(page);
  await page.locator("#theme-select").selectOption({ label });
}

async function expectTheme(page, theme) {
  await expect(page.locator("body")).toHaveCSS("background-color", BACKGROUND[theme]);
  await expect(page.locator("body")).toHaveCSS("color", TEXT[theme]);
}

async function expectPicker(page, label) {
  await expect(page.locator("#theme-select option:checked")).toHaveText(label);
}

test("A chosen theme wins over the device theme and is remembered", async ({ page }) => {
  for (const { device, choice, shown } of [
    { device: "light", choice: "Dark", shown: "dark" },
    { device: "dark", choice: "Light", shown: "light" },
  ]) {
    await test.step(choice, async () => {
      await openHome(page, device);
      await expectPicker(page, "System");
      await chooseTheme(page, choice);
      await expectTheme(page, shown);
      await page.goto("./");
      await expectPicker(page, choice);
      await expectTheme(page, shown);
      await page.evaluate(() => localStorage.clear()); // The next example starts with no choice.
    });
  }
});
