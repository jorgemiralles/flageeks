// The most important scenarios in specs/quiz/quiz.feature, with the same names and texts.
// The flag is random, so its country is found by its file, among the names written here.
import { expect, test } from "@playwright/test";

const NAMES = {
  ad: "Andorra", al: "Albania", ar: "Argentina", at: "Austria", ba: "Bosnia and Herzegovina", be: "Belgium",
  bg: "Bulgaria", by: "Belarus", ch: "Switzerland", cy: "Cyprus", cz: "Czechia", de: "Germany", dk: "Denmark",
  ee: "Estonia", es: "Spain", fi: "Finland", fr: "France", gb: "United Kingdom", gh: "Ghana", gr: "Greece",
  hr: "Croatia", hu: "Hungary", ie: "Ireland", is: "Iceland", it: "Italy", li: "Liechtenstein", lt: "Lithuania",
  lu: "Luxembourg", lv: "Latvia", mc: "Monaco", md: "Moldova", me: "Montenegro", mk: "North Macedonia",
  mt: "Malta", nl: "Netherlands", no: "Norway", pl: "Poland", pt: "Portugal", ro: "Romania", rs: "Serbia",
  ru: "Russia", se: "Sweden", si: "Slovenia", sk: "Slovakia", sm: "San Marino", ua: "Ukraine", va: "Vatican City",
};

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
  await page.locator("#quiz-button").click();
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

/** Returns the country of the flag shown, and the names on the buttons. */
async function readQuestion(page) {
  const src = await page.locator("#quiz-flag").getAttribute("src");
  const country = NAMES[src.match(/^assets\/flags\/(\w+)\.svg$/)[1]];
  return { country, options: await page.locator(".quiz-option").allTextContents() };
}

/** Returns the notes played since the page was opened. */
const notes = (page) => page.evaluate(() => window.notes);

test("Choosing the right country", async ({ page }) => {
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
  const { country, options } = await readQuestion(page);
  const wrong = options.find((name) => name !== country);
  await page.locator(".quiz-option").nth(options.indexOf(wrong)).click();
  await expect(page.locator('[data-mark="wrong"]')).toHaveText(wrong);
  await expect(page.locator('[data-mark="right"]')).toHaveText(country);
  await expect(page.locator("#quiz-result")).toHaveText(`Not this one. This is the flag of ${country}.`);
  expect(await notes(page)).toEqual(WRONG_NOTES);
});
