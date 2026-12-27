// The most important scenarios in specs/difficulty/difficulty.feature, with the same names and texts.
import { expect, test } from "@playwright/test";
import { readFlagQuestion, readQuestion } from "./helpers.js";

/** Opens the difficulties of a type of test, "country" or "flag", from the home page, and starts a test of one of them. */
async function startTest(page, type, difficulty) {
  await page.locator("#quiz-button").click();
  await page.locator(`#quiz-${type}-button`).click();
  await expect(page.locator("#quiz")).toBeHidden();
  await page.locator(`#quiz-${difficulty}-button`).click();
}

test("Each difficulty has its flags, its time and its points", async ({ page }) => {
  await page.clock.install();
  for (const { id, rules, flags, time, points, rowPoints } of [
    { id: "easy", rules: "Easy4 very different flags\n15 s · 5 points", flags: 4, time: 15, points: 5, rowPoints: 8 },
    { id: "medium", rules: "Medium4 random flags\n10 s · 10 points", flags: 4, time: 10, points: 10, rowPoints: 15 },
    { id: "pro", rules: "Pro6 flags, some of them alike\n8 s · 15 points", flags: 6, time: 8, points: 15, rowPoints: 23 },
    { id: "total-pro", rules: "Total pro9 flags that look alike\n5 s · 20 points", flags: 9, time: 5, points: 20, rowPoints: 30 },
  ]) {
    await test.step(id, async () => {
      await page.goto("./");
      // Total pro gives only 5 seconds, so the clock stops until the end of the step.
      await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
      await startTest(page, "flag", id);
      expect(await page.locator(`#quiz-${id}-button`).textContent()).toBe(rules);
      for (const won of [`+${points}`, `+${points}`, `+${rowPoints} · 3 in a row`]) {
        const { country, options } = await readFlagQuestion(page);
        expect(new Set(options).size).toBe(flags);
        expect(options).toHaveLength(flags);
        await expect(page.locator(".quiz-option:visible")).toHaveCount(flags);
        await expect(page.locator("#quiz-time")).toHaveText(`${time} s`);
        await page.locator(".quiz-option").nth(options.indexOf(country)).click();
        await expect(page.locator("#quiz-points-won")).toHaveText(won);
        await page.locator("#quiz-next").click();
      }
      await page.clock.resume();
    });
  }
});

test("Each difficulty of Name the country has its countries, its time and its points", async ({ page }) => {
  await page.clock.install();
  for (const { id, rules, countries, time, points, rowPoints } of [
    { id: "easy", rules: "Easy4 countries, very different flags\n15 s · 5 points", countries: 4, time: 15, points: 5, rowPoints: 8 },
    { id: "medium", rules: "Medium4 random countries\n10 s · 10 points", countries: 4, time: 10, points: 10, rowPoints: 15 },
    { id: "pro", rules: "Pro6 countries, some flags alike\n8 s · 15 points", countries: 6, time: 8, points: 15, rowPoints: 23 },
    { id: "total-pro", rules: "Total pro8 countries, flags that look alike\n5 s · 20 points", countries: 8, time: 5, points: 20, rowPoints: 30 },
  ]) {
    await test.step(id, async () => {
      await page.goto("./");
      await page.clock.pauseAt(await page.evaluate(() => Date.now() + 1000));
      await startTest(page, "country", id);
      await expect(page.locator("#quiz-difficulty-title")).toHaveText("Name the country");
      expect(await page.locator(`#quiz-${id}-button`).textContent()).toBe(rules);
      for (const won of [`+${points}`, `+${points}`, `+${rowPoints} · 3 in a row`]) {
        const { country, options } = await readQuestion(page);
        expect(new Set(options).size).toBe(countries);
        expect(options).toHaveLength(countries);
        await expect(page.locator("#quiz-time")).toHaveText(`${time} s`);
        await page.locator(".quiz-option").nth(options.indexOf(country)).click();
        await expect(page.locator("#quiz-points-won")).toHaveText(won);
        await page.locator("#quiz-next").click();
      }
      await page.clock.resume();
    });
  }
});

test("Some flags of Pro look alike", async ({ page }) => {
  await page.goto("./");
  // Only ten flags are left, so the test asks for all of them: Chad, the three most like it, and six different ones.
  await page.evaluate(async () => {
    const { COUNTRIES } = await import(new URL("js/countries.js", location.href));
    const left = ["td", "ro", "ad", "md", "jp", "us", "sa", "se", "br", "za"];
    const known = COUNTRIES.map(({ code }) => code).filter((code) => !left.includes(code));
    localStorage.setItem("flageeks-levels", JSON.stringify(Object.fromEntries(known.map((code) => [code, 3]))));
    localStorage.setItem("flageeks-timer", "off");
  });
  await page.reload();
  await startTest(page, "flag", "pro");
  for (let number = 1; number <= 10; number += 1) {
    await expect(page.locator("#quiz-number")).toHaveText(`${number}/10`);
    const { country, options } = await readFlagQuestion(page);
    if (country === "Chad") {
      expect(options).toEqual(expect.arrayContaining(["Romania", "Andorra", "Moldova"]));
      return;
    }
    // A wrong answer, so that no flag is learned.
    await page.locator(".quiz-option").nth(options.findIndex((name) => name !== country)).click();
    await page.locator("#quiz-next").click();
  }
  throw new Error("The test didn't ask for Chad.");
});
