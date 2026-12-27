// The most important scenarios in specs/points/points.feature, with the same names and texts.
import { expect, test } from "@playwright/test";
import { readQuestion } from "./helpers.js";

/** Answers the flag shown, right or wrong. Returns its country. */
async function answer(page, isRight) {
  const { country, options } = await readQuestion(page);
  await page.locator(".quiz-option").nth(options.findIndex((name) => (name === country) === isRight)).click();
  return country;
}

test("The result shows my points", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("flageeks-points")) localStorage.setItem("flageeks-points", "200");
  });
  await page.goto("./");
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-total")).toHaveText("Total points: 200");
  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  await expect(page.locator("#quiz-points")).toHaveText("Points: 0");

  const countries = new Set();
  for (let number = 1; number <= 10; number += 1) {
    await expect(page.locator("#quiz-number")).toHaveText(`${number}/10`);
    await expect(page.locator("#quiz-points-won")).toBeEmpty();
    countries.add(await answer(page, true));
    await expect(page.locator("#quiz-points-won")).toHaveText(number < 3 ? "+10" : `+15 · ${number} in a row`);
    if (number === 10) await expect(page.locator("#quiz-next")).toHaveText("See result");
    await page.locator("#quiz-next").click();
  }
  expect(countries.size).toBe(10); // No country is asked twice.
  await expect(page.locator("#quiz-end-title")).toHaveText("10 of 10 right");
  await expect(page.locator("#quiz-end-points")).toHaveText("Points: 140");
  await expect(page.locator("#quiz-end-total")).toHaveText("Total points: 340");

  // The total is remembered.
  await page.reload();
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-total")).toHaveText("Total points: 340");
});

test("The row ends without a right answer", async ({ page }) => {
  await page.goto("./");
  await page.locator("#quiz-button").click();
  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  for (let count = 0; count < 3; count += 1) {
    await answer(page, true);
    await page.locator("#quiz-next").click();
  }
  await answer(page, false);
  await expect(page.locator("#quiz-points")).toHaveText("Points: 35");
  await expect(page.locator("#quiz-points-won")).toBeEmpty();
  await page.locator("#quiz-next").click();
  await answer(page, true);
  await expect(page.locator("#quiz-points-won")).toHaveText("+10");
  await expect(page.locator("#quiz-points")).toHaveText("Points: 45");
});
