// The most important scenarios in specs/progress/progress.feature, with the same names and texts.
import { expect, test } from "@playwright/test";
import { readQuestion } from "./helpers.js";

/** Checks the number of flags of each group above the list of the flags screen. */
async function expectCounts(page, known, learning, newFlags) {
  await expect(page.locator("#known-count")).toHaveText(known);
  await expect(page.locator("#learning-count")).toHaveText(learning);
  await expect(page.locator("#new-count")).toHaveText(newFlags);
}

test("Your flags is up to date after a test", async ({ page }) => {
  await page.goto("./");
  await page.locator("#flags-button").click();
  await expectCounts(page, "0", "0", "195");
  await page.locator("#flags-home-button").click();
  await expect(page.locator("#flags-button")).toBeFocused();
  await page.locator("#quiz-button").click();
  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  const { country, options } = await readQuestion(page);
  await page.locator(".quiz-option").nth(options.indexOf(country)).click();
  await page.locator("#quiz-home-button").click();
  await page.locator("#flags-button").click();
  await expect(page.locator("#progress")).toBeVisible();
  await expectCounts(page, "0", "1", "194");

  // The level is remembered.
  await page.reload();
  await page.locator("#flags-button").click();
  await expectCounts(page, "0", "1", "194");
  const item = page.locator("#flags-groups li", { has: page.locator(".level") });
  await expect(item).toHaveText(country);
  await expect(item.locator(".level")).toHaveAccessibleName("Level 1 of 3");
});

test("Choosing the level in Learn", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("flageeks-levels")) localStorage.setItem("flageeks-levels", '{"es":2}');
  });
  await page.goto("./");
  await page.locator("#learn-button").click();
  await expect(page.locator("#level-button")).toHaveText("New flag");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#country-name")).toHaveText("Spain");
  await expect(page.locator("#level-button")).toHaveText("Level 2");
  await page.locator("#level-button").click();
  await expect(page.locator("#level-title")).toHaveText("Spain");
  await expect(page.locator('.level-option[aria-pressed="true"]')).toHaveText("Level 2");
  await page.locator(".level-option", { hasText: "Level 3: I know it" }).click();
  await expect(page.locator("#level")).toBeHidden();
  await expect(page.locator("#card-front")).not.toHaveAttribute("inert"); // The card hasn't turned over.
  await expect(page.locator("#level-button")).toHaveText("Level 3: I know it");
  await expect(page.locator("#level-button")).toBeFocused();
  await page.locator("#home-button").click();
  await page.locator("#flags-button").click();
  await expectCounts(page, "1", "0", "194");

  // Making it new again, on the flags screen.
  await page.locator('[data-code="es"]').click();
  await page.locator(".level-option", { hasText: "New" }).click();
  await expect(page.locator("#flags-groups h2")).toHaveText(["New · 195"]);
  await expectCounts(page, "0", "0", "195");
  await expect(page.locator('[data-code="es"]')).toBeFocused();
});

test("Collapsing and expanding a group", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("flageeks-levels", '{"es":3,"fr":2,"it":0}'));
  await page.goto("./");
  await page.locator("#flags-button").click();
  const title = page.locator("#flags-groups h2.learning button");
  await expect(title).toHaveText("Learning · 2");
  await expect(title).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('[data-code="it"]')).toBeVisible();

  await title.click();
  await expect(title).toHaveText("Learning · 2");
  await expect(title).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator('[data-code="fr"]')).toBeHidden();
  await expect(page.locator('[data-code="it"]')).toBeHidden();
  await expect(page.locator('[data-code="es"]')).toBeVisible();

  // A flag that moves to the collapsed group doesn't expand it.
  await page.locator('[data-code="es"]').click();
  await page.locator(".level-option", { hasText: "Level 2" }).click();
  await expect(title).toHaveText("Learning · 3");
  await expect(title).toBeFocused();
  await expect(page.locator('[data-code="es"]')).toBeHidden();

  await title.click();
  await expect(title).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator('[data-code="es"]')).toBeVisible();
  await expect(page.locator('[data-code="it"]')).toBeVisible();
});
