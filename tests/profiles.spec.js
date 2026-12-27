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

/** Checks the number of flags of each group in Your flags, and goes back to the home screen. */
async function expectFlags(page, counts) {
  await page.locator("#flags-button").click();
  for (const [group, count] of Object.entries(counts)) await expect(page.locator(`#${group}-count`)).toHaveText(count);
  await page.locator("#flags-home-button").click();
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
  await expectFlags(page, { known: "12" });
  await page.locator("#profile-button").click();
  await expect(page.locator("#profiles-title")).toHaveText("Profiles");
  await expect(page.locator(".profile")).toHaveText("Profile 1 Known: 12 · Points: 340");
  await expect(page.locator(".profile")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#profile-delete")).toBeHidden(); // It is the only one.
  await page.locator(".window-close:visible").click();
  await addProfile(page, "Ana");
  await expectFlags(page, { known: "0", learning: "0", new: "195" });
  await expectTotal(page, 0);

  await page.reload();
  await expect(page.locator("#profile-name")).toHaveText("Ana");
  await changeTo(page, "Profile 1");
  await expectFlags(page, { known: "12" });
  await expectTotal(page, 340);
});

test("Each profile has its own progress", async ({ page }) => {
  await page.goto("./");
  await addProfile(page, "Luis");
  await addProfile(page, "Ana");
  await page.locator("#quiz-button").click();
  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  const { country } = await readQuestion(page);
  await page.locator(".quiz-option").getByText(country, { exact: true }).click();
  await expect(page.locator("#quiz-points")).toHaveText("Points: 10");
  await page.locator("#quiz-home-button").click();

  await changeTo(page, "Luis");
  await expectFlags(page, { learning: "0" });
  await expectTotal(page, 0);
  await changeTo(page, "Ana");
  await expectFlags(page, { learning: "1" });
  await expectTotal(page, 10);
});

test("Changing the avatar of a profile", async ({ page }) => {
  const avatar = page.locator("#profile-avatar");
  await page.goto("./");
  // The progress and the profiles of a version without avatars.
  await page.evaluate(() => {
    const list = [{ id: 1, name: "Luis" }, { id: 2, name: "Ana" }];
    localStorage.setItem("flageeks-profiles", JSON.stringify({ current: 2, next: 3, list }));
    localStorage.setItem("flageeks-levels-2", JSON.stringify({ ar: 3, es: 3, fr: 3 }));
    localStorage.setItem("flageeks-points-2", "90");
  });
  await page.reload();
  await expect(avatar).toHaveAttribute("href", "#avatar-person");

  for (const [name, value] of [["Fox", "fox"], ["Owl", "owl"]]) {
    await page.locator("#profile-button").click();
    await page.locator("#profile-rename").click();
    await expect(page.locator("#profiles-title")).toHaveText("Edit Ana");
    await expect(page.locator("#profile-box")).toHaveValue("Ana");
    await expect(page.locator("#avatar-options input")).toHaveCount(25);
    // Every option has its drawing: without one, its box is empty.
    const widths = await page.locator("#avatar-options use").evaluateAll((uses) => uses.map((use) => use.getBoundingClientRect().width));
    expect(Math.min(...widths)).toBeGreaterThan(0);
    await page.locator("#avatar-options").getByRole("radio", { name, exact: true }).check();
    await page.locator("#profile-save").click();
    await expect(page.locator("#profiles")).toBeHidden();
    await expect(avatar).toHaveAttribute("href", `#avatar-${value}`);
  }
  await expect(page.locator("#profile-name")).toHaveText("Ana");
  await expectFlags(page, { known: "3" });
  await expectTotal(page, 90);

  await page.reload();
  await expect(avatar).toHaveAttribute("href", "#avatar-owl");
  // The drawing is there, and not only its address.
  await expect.poll(() => avatar.evaluate((use) => use.getBoundingClientRect().width)).toBeGreaterThan(0);
  await page.locator("#profile-button").click();
  await expect(page.locator(".profile", { hasText: "Ana" }).locator("use")).toHaveAttribute("href", "#avatar-owl");
  await expect(page.locator(".profile", { hasText: "Luis" }).locator("use")).toHaveAttribute("href", "#avatar-person");
});
