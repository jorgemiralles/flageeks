// One test per scenario in specs/theme/theme.feature, with the same names and values.
// The colours are written out on purpose: reading them from the CSS would hide wrong ones.
import { expect, test } from "@playwright/test";
import { pressArrow } from "./helpers.js";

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
  await page.locator("#theme-select").selectOption({ label });
}

async function expectTheme(page, theme) {
  await expect(page.locator("body")).toHaveCSS("background-color", BACKGROUND[theme]);
  await expect(page.locator("body")).toHaveCSS("color", TEXT[theme]);
}

async function expectPicker(page, label) {
  await expect(page.locator("#theme-select option:checked")).toHaveText(label);
}

test("The theme picker offers three themes", async ({ page }) => {
  await openHome(page, "light");
  await expect(page.locator("#theme-select")).toBeVisible();
  await expect(page.locator("#theme-select")).toHaveAccessibleName("Theme");
  await expect(page.locator("#theme-select option")).toHaveText(["System", "Light", "Dark"]);
});

for (const device of ["light", "dark"]) {
  test(`The first visit uses the system theme (${device})`, async ({ page }) => {
    await openHome(page, device);
    await expectPicker(page, "System");
    await expectTheme(page, device);
  });
}

for (const { device, choice, shown } of [
  { device: "light", choice: "Dark", shown: "dark" },
  { device: "dark", choice: "Light", shown: "light" },
]) {
  test(`A chosen theme wins over the device theme (${choice})`, async ({ page }) => {
    await openHome(page, device);
    await chooseTheme(page, choice);
    await expectTheme(page, shown);
  });
}

test("The system theme follows the device when it changes", async ({ page }) => {
  await openHome(page, "light");
  await expectPicker(page, "System");
  await expectTheme(page, "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expectTheme(page, "dark");
});

test("Going back to the system theme", async ({ page }) => {
  await openHome(page, "light");
  await chooseTheme(page, "Dark");
  await expectTheme(page, "dark");
  await chooseTheme(page, "System");
  await expectTheme(page, "light");
  await page.goto("./");
  await expectPicker(page, "System");
  await expectTheme(page, "light");
});

test("My choice is remembered on the next visit", async ({ page }) => {
  await openHome(page, "light");
  await chooseTheme(page, "Dark");
  await page.goto("./");
  await expectPicker(page, "Dark");
  await expectTheme(page, "dark");
});

test("The theme picker is only on the home page", async ({ page }) => {
  await openHome(page, "light");
  await expect(page.locator("#theme-select")).toBeVisible();
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expect(page.locator("#theme-select")).toBeHidden();
  await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await expect(page.locator("#theme-select")).toBeHidden();
});

test("My choice stays while learning", async ({ page }) => {
  await openHome(page, "light");
  await chooseTheme(page, "Dark");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("Argentina");
  await expectTheme(page, "dark");
});

test("The theme can be changed when choices cannot be saved", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage is blocked", "SecurityError");
      },
    });
  });
  await openHome(page, "light");
  await chooseTheme(page, "Dark");
  await expectTheme(page, "dark");
});
