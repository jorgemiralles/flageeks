// The most important scenarios in specs/quiz/quiz.feature, with the same names and texts.
// The flag is random, so its country is found by its file, among the names in helpers.js.
import { expect, test } from "@playwright/test";
import { readFlagQuestion, readQuestion } from "./helpers.js";

// Each note is followed by the knock of the wood, two octaves higher.
const RIGHT_NOTES = [523.25, 2093, 659.26, 2637.04, 783.99, 3135.96];
const WRONG_NOTES = [392, 1568, 311.13, 1244.52];

let problems = [];

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(`Page error: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  // Keeps the frequency of each note that the app plays.
  await page.addInitScript(() => {
    window.notes = [];
    const { start } = OscillatorNode.prototype;
    OscillatorNode.prototype.start = function (...args) {
      window.notes.push(Number(this.frequency.value.toFixed(2)));
      return start.apply(this, args);
    };
  });
  await page.goto("./");
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

/** Opens a type of test from the home page: "country" or "flag", with the difficulty Medium. */
async function openQuiz(page, type) {
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-types-title")).toHaveText("Quiz");
  await expect(page.locator("#quiz")).toBeHidden();
  await page.locator(`#quiz-${type}-button`).click();
  await page.locator("#quiz-medium-button").click();
}

/** Returns the notes played since the page was opened. */
const notes = (page) => page.evaluate(() => window.notes);

test("Choosing the right country", async ({ page }) => {
  await openQuiz(page, "country");
  await expect(page.locator("#quiz-question")).toHaveText("Which country has this flag?");
  await expect(page.locator("#quiz-flag")).toHaveAttribute("alt", "Flag to guess");
  await expect(page.locator("#quiz-next")).toBeHidden();
  const { country, options } = await readQuestion(page);
  expect(new Set(options).size).toBe(4);
  expect(options).toContain(country);
  expect(await notes(page)).toEqual([]);

  await page.locator(".quiz-option").nth(options.indexOf(country)).click();
  await expect(page.locator('[data-mark="right"]')).toHaveText(country);
  await expect(page.locator('[data-mark="wrong"]')).toHaveCount(0);
  await expect(page.locator("#quiz-result")).toHaveText(`Correct! This is the flag of ${country}.`);
  expect(await notes(page)).toEqual(RIGHT_NOTES);

  await page.locator("#quiz-next").click();
  expect((await readQuestion(page)).country).not.toBe(country);
  expect(await notes(page)).toEqual(RIGHT_NOTES);
  await expect(page.locator("[data-mark]")).toHaveCount(0);
  await expect(page.locator("#quiz-next")).toBeHidden();
});

test("Choosing a wrong country shows the right one", async ({ page }) => {
  await openQuiz(page, "country");
  const { country, options } = await readQuestion(page);
  const wrong = options.find((name) => name !== country);
  await page.locator(".quiz-option").nth(options.indexOf(wrong)).click();
  await expect(page.locator('[data-mark="wrong"]')).toHaveText(wrong);
  await expect(page.locator('[data-mark="right"]')).toHaveText(country);
  await expect(page.locator("#quiz-result")).toHaveText(`Not this one. This is the flag of ${country}.`);
  expect(await notes(page)).toEqual(WRONG_NOTES);
});

test("Choosing the right flag", async ({ page }) => {
  await openQuiz(page, "flag");
  await expect(page.locator("#quiz-flag")).toBeHidden();
  await expect(page.locator("#quiz-next")).toBeHidden();
  const { country, options } = await readFlagQuestion(page);
  expect(new Set(options).size).toBe(4);
  expect(options).toContain(country);

  await page.locator(".quiz-option").nth(options.indexOf(country)).click();
  await expect(page.locator('[data-mark="right"] img')).toHaveAttribute("alt", `Flag of ${country}`);
  await expect(page.locator('[data-mark="wrong"]')).toHaveCount(0);
  await expect(page.locator("#quiz-result")).toHaveText(`Correct! This is the flag of ${country}.`);
  expect(await notes(page)).toEqual(RIGHT_NOTES);

  await expect(page.locator("#quiz-next")).toHaveText("Next country");
  await page.locator("#quiz-next").click();
  expect((await readFlagQuestion(page)).country).not.toBe(country);
  await expect(page.locator("[data-mark]")).toHaveCount(0);
  await expect(page.locator("#quiz-next")).toBeHidden();
});

test("Choosing a wrong flag shows the right one", async ({ page }) => {
  await openQuiz(page, "flag");
  const { country, options } = await readFlagQuestion(page);
  const wrong = options.find((name) => name !== country);
  for (const [index, image] of (await page.locator(".quiz-option img").all()).entries()) {
    await expect(image).toHaveAttribute("alt", `Flag ${index + 1}`); // The names would give the answer away.
  }

  await page.locator(".quiz-option").nth(options.indexOf(wrong)).click();
  await expect(page.locator('[data-mark="wrong"] img')).toHaveAttribute("alt", `Flag of ${wrong}`);
  await expect(page.locator('[data-mark="right"] img')).toHaveAttribute("alt", `Flag of ${country}`);
  await expect(page.locator("#quiz-result")).toHaveText(`Not this one. That is the flag of ${wrong}.`);
  expect(await notes(page)).toEqual(WRONG_NOTES);
});

test("The test is shorter when I have few flags left", async ({ page }) => {
  // All the flags are known, except those of Spain, Italy, Ghana and Norway.
  await page.evaluate(async () => {
    const { COUNTRIES } = await import(new URL("js/countries.js", location.href));
    const known = COUNTRIES.map(({ code }) => code).filter((code) => !["es", "it", "gh", "no"].includes(code));
    localStorage.setItem("flageeks-levels", JSON.stringify(Object.fromEntries(known.map((code) => [code, 3]))));
  });
  const left = ["Ghana", "Italy", "Norway", "Spain"];
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-type-buttons small")).toHaveText(["4 questions", "4 questions", "10 questions"]);
  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  const asked = [];
  for (let number = 1; number <= 4; number += 1) {
    await expect(page.locator("#quiz-number")).toHaveText(`${number}/4`);
    const { country, options } = await readQuestion(page);
    asked.push(country);
    expect(options.sort()).toEqual(left);
    const choice = number === 1 ? left.find((name) => name !== country) : country; // 3 of them right.
    await page.locator(".quiz-option", { hasText: choice }).click();
    await page.locator("#quiz-next").click();
  }
  expect(asked.sort()).toEqual(left);
  await expect(page.locator("#quiz-end-title")).toHaveText("3 of 4 right");
});

test("The quiz asks only for flags of the chosen continent", async ({ page }) => {
  const southAmerica = [
    "Argentina", "Bolivia", "Brazil", "Chile", "Colombia", "Ecuador",
    "Guyana", "Paraguay", "Peru", "Suriname", "Uruguay", "Venezuela",
  ];
  for (const [type, read] of [["country", readQuestion], ["flag", readFlagQuestion]]) {
    await test.step(type, async () => {
      await page.goto("./");
      await page.locator("#quiz-button").click();
      await page.locator("#quiz-continents").getByLabel("South America 12", { exact: true }).check();
      await page.locator(`#quiz-${type}-button`).click();
      await page.locator("#quiz-medium-button").click();
      for (let number = 1; number <= 10; number += 1) {
        await expect(page.locator("#quiz-number")).toHaveText(`${number}/10`);
        const { country, options } = await read(page);
        expect(southAmerica).toContain(country);
        expect(southAmerica).toEqual(expect.arrayContaining(options));
        await page.locator(".quiz-option").first().click();
        await page.locator("#quiz-next").click();
      }
      await expect(page.locator("#quiz-end")).toBeVisible();
    });
  }
});

test("Choosing which flags the quiz asks for", async ({ page }) => {
  await page.evaluate(() => localStorage.setItem("flageeks-levels", JSON.stringify({ es: 3, it: 3, gh: 3, no: 3 })));
  const learned = ["Ghana", "Italy", "Norway", "Spain"];
  await page.locator("#quiz-button").click();
  const flags = page.locator("#quiz-flags");
  await expect(flags.getByLabel("191 Not yet learned", { exact: true })).toBeChecked();
  await flags.getByLabel("4 Learned", { exact: true }).check();
  await expect(page.locator("#quiz-type-buttons small")).toHaveText(["4 questions", "4 questions", "10 questions"]);

  // Two continents at once, which leave out Ghana.
  const continents = page.locator("#quiz-continents");
  await continents.getByLabel("Europe 3", { exact: true }).check();
  await continents.getByLabel("Asia 0", { exact: true }).check();
  await expect(flags.getByLabel("3 Learned", { exact: true })).toBeChecked();
  await continents.getByLabel("The whole world 4", { exact: true }).check();

  await page.locator("#quiz-country-button").click();
  await page.locator("#quiz-medium-button").click();
  const asked = [];
  for (let number = 1; number <= 4; number += 1) {
    await expect(page.locator("#quiz-number")).toHaveText(`${number}/4`);
    const { country, options } = await readQuestion(page);
    asked.push(country);
    expect(options.sort()).toEqual(learned);
    await page.locator(".quiz-option", { hasText: country }).click();
    await page.locator("#quiz-next").click();
  }
  expect(asked.sort()).toEqual(learned);
});

test("The time runs out", async ({ page }) => {
  await page.clock.install();
  await openQuiz(page, "country");
  await expect(page.locator("#quiz-number")).toHaveText("1/10");
  const { country } = await readQuestion(page);
  await expect(page.locator("#quiz-time")).toHaveText("9 s"); // The flag has loaded, and the time runs.
  await page.clock.runFor(7000);
  await expect(page.locator("#quiz-result")).toBeEmpty();
  await page.clock.runFor(2000);
  await expect(page.locator('[data-mark="right"]')).toHaveText(country);
  await expect(page.locator('[data-mark="wrong"]')).toHaveCount(0);
  await expect(page.locator("#quiz-result")).toHaveText(`Time's up! This is the flag of ${country}.`);
  expect(await notes(page)).toEqual(WRONG_NOTES);

  await page.locator("#quiz-next").click();
  await expect(page.locator("#quiz-number")).toHaveText("2/10");
  await expect(page.locator("#quiz-time")).toBeVisible();
});
