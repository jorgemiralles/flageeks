// The most important scenarios in specs/backup/backup.feature, with the same names and texts.
import { expect, test } from "@playwright/test";
import { openMenu } from "./helpers.js";

const CODE = "#backup=1.340.it..fr.es.3";

async function expectRestored(page) {
  await expect(page.locator("#restore")).toBeHidden();
  await expect(page.locator("#flags-button")).toBeFocused();
  await page.locator("#flags-button").click();
  await expect(page.locator("#known-count")).toHaveText("1");
  await expect(page.locator("#learning-count")).toHaveText("2");
  await page.locator("#flags-home-button").click();
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-total")).toHaveText("Total points: 340");
}

test("Opening the link restores my progress", async ({ page }) => {
  await page.goto(`./${CODE}`);
  await expect(page.locator("#restore-title")).toHaveText("Restore my progress");
  for (const [id, text] of [["known", "1"], ["learning", "2"], ["points", "340"]]) {
    await expect(page.locator(`#link-${id}`)).toHaveText(text);
    await expect(page.locator(`#device-${id}`)).toHaveText("0");
  }
  expect(new URL(page.url()).hash).toBe("");
  expect(await page.evaluate(() => localStorage.getItem("flageeks-levels"))).toBeNull(); // Nothing changes before pressing the button.
  await page.locator("#restore-confirm").click();
  await expectRestored(page);
  await page.reload();
  await page.locator("#flags-button").click();
  await expect(page.locator("#known-count")).toHaveText("1");
});

test("Pasting the link in the menu", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => {
    localStorage.setItem("flageeks-levels", '{"es":3,"it":0,"fr":2}');
    localStorage.setItem("flageeks-points", "340");
  });
  await openMenu(page);
  await page.locator("#save-button").click();
  const link = await page.locator("#save-link").inputValue();
  expect(link).toBe(new URL(CODE, page.url()).href);

  // The app is deleted, and its data with it.
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await openMenu(page);
  await page.locator("#restore-button").click();
  await page.locator("#restore-box").fill(link.slice(0, -4)); // Not the whole link.
  await page.locator("#restore-continue").click();
  await expect(page.locator("#restore-error")).toHaveText(
    "This link doesn't have your progress. Copy it whole, and try again.",
  );
  await page.locator("#restore-box").fill(link);
  await page.locator("#restore-continue").click();
  await expect(page.locator("#link-known")).toHaveText("1");
  await page.locator("#restore-confirm").click();
  await expectRestored(page);
});
