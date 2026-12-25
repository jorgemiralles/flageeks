// The most important scenarios in specs/profiles/profiles.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { readQuestion } from "./helpers.js";

/** Changes to another profile from the home screen. */
async function changeTo(page, name) {
  await page.locator("#profile-button").click();
  await page.locator(".profile", { hasText: name }).click();
  await expect(page.locator("#profiles")).toBeHidden();
  await expect(page.locator("#profile-name")).toHaveText(name);
}

async function addProfile(page, name) {
  await page.locator("#profile-button").click();
  await page.locator("#profile-add").click();
  await page.locator("#profile-box").fill(name);
  await page.locator("#profile-save").click();
  await expect(page.locator("#profiles")).toBeHidden();
  await expect(page.locator("#profile-name")).toHaveText(name);
}

/** Checks the total of points in the quiz, and goes back to the home screen. */
async function expectTotal(page, points) {
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-total")).toHaveText(`Total points: ${points}`);
  await page.locator("#quiz-types-home-button").click();
}

test("Adding a profile", async ({ page }) => {
  await page.goto("./");
  // The progress of a version without profiles.
  await page.evaluate(() => {
    const codes = ["ar", "es", "fr", "it", "de", "pt", "gb", "ie", "no", "se", "fi", "dk"];
    localStorage.setItem("flageeks-levels", JSON.stringify(Object.fromEntries(codes.map((code) => [code, 3]))));
    localStorage.setItem("flageeks-points", "340");
  });
  await page.reload();
  await expect(page.locator("#profile-name")).toHaveText("Profile 1");
  await expect(page.locator("#known-count")).toHaveText("12");
  await page.locator("#profile-button").click();
  await expect(page.locator("#profiles-title")).toHaveText("Profiles");
  await expect(page.locator(".profile")).toHaveText("Profile 1 Known: 12 · Points: 340");
  await expect(page.locator(".profile")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#profile-delete")).toBeHidden(); // It is the only one.
  await page.locator(".window-close:visible").click();
  await addProfile(page, "Ana");
  await expect(page.locator("#known-count")).toHaveText("0");
  await expect(page.locator("#learning-count")).toHaveText("0");
  await expect(page.locator("#new-count")).toHaveText("195");
  await expectTotal(page, 0);

  await page.reload();
  await expect(page.locator("#profile-name")).toHaveText("Ana");
  await changeTo(page, "Profile 1");
  await expect(page.locator("#known-count")).toHaveText("12");
  await expectTotal(page, 340);
});

test("Each profile has its own progress", async ({ page }) => {
  await page.goto("./");
  await addProfile(page, "Luis");
  await addProfile(page, "Ana");
  await page.locator("#quiz-button").click();
  await page.locator("#quiz-country-button").click();
  const { country } = await readQuestion(page);
  await page.locator(".quiz-option").getByText(country, { exact: true }).click();
  await expect(page.locator("#quiz-points")).toHaveText("Points: 10");
  await page.locator("#quiz-home-button").click();

  await changeTo(page, "Luis");
  await expect(page.locator("#learning-count")).toHaveText("0");
  await expectTotal(page, 0);
  await changeTo(page, "Ana");
  await expect(page.locator("#learning-count")).toHaveText("1");
  await expectTotal(page, 10);
});
