// The most important scenarios in specs/capitals/capitals.feature, with the same names and texts.
import { expect, test } from "@playwright/test";

/** Returns the country in the question, and the capitals on the buttons. */
async function readCapitalQuestion(page) {
  const text = await page.locator("#quiz-question").textContent();
  const options = await page.locator(".quiz-option:not([hidden])").allTextContents();
  return { country: text.match(/^What is the capital of (.+)\?$/)[1], options };
}

/** The capitals of South America. The test asks for 10 of its 12 countries, so it always asks for some with neighbours. */
const CAPITALS = {
  Argentina: "Buenos Aires", Bolivia: "Sucre", Brazil: "Brasília", Chile: "Santiago", Colombia: "Bogotá",
  Ecuador: "Quito", Guyana: "Georgetown", Paraguay: "Asunción", Peru: "Lima", Suriname: "Paramaribo",
  Uruguay: "Montevideo", Venezuela: "Caracas",
};
const NEIGHBOURS = {
  Argentina: ["Bolivia", "Brazil", "Chile", "Paraguay", "Uruguay"],
  Bolivia: ["Argentina", "Brazil", "Chile", "Paraguay", "Peru"],
  Chile: ["Argentina", "Bolivia", "Peru"],
  Colombia: ["Brazil", "Ecuador", "Peru", "Venezuela"],
  Peru: ["Bolivia", "Brazil", "Chile", "Colombia", "Ecuador"],
};

test("The capitals of the chosen continent", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => localStorage.setItem("flageeks-timer", "off"));
  await page.reload();
  await page.locator("#quiz-button").click();
  await page.locator("#quiz-continents").getByLabel("South America 12", { exact: true }).check();
  await page.locator("#quiz-capital-button").click();
  await expect(page.locator("#quiz-difficulty-title")).toHaveText("Find the capital");
  await page.locator("#quiz-total-pro-button").click();
  for (let number = 1; number <= 10; number += 1) {
    await expect(page.locator("#quiz-number")).toHaveText(`${number}/10`);
    const { country, options } = await readCapitalQuestion(page);
    const capital = CAPITALS[country];
    await expect(page.locator("#quiz-flag")).toHaveAttribute("alt", `Flag of ${country}`);
    expect(new Set(options).size).toBe(8);
    expect(options).toContain(capital);
    expect(Object.values(CAPITALS)).toEqual(expect.arrayContaining(options));
    const near = (NEIGHBOURS[country] ?? []).map((name) => CAPITALS[name]);
    expect(options).toEqual(expect.arrayContaining(near)); // Total pro has the capitals of the neighbours.

    const isRight = number !== 2;
    const choice = isRight ? capital : options.find((name) => name !== capital);
    await page.locator(".quiz-option").nth(options.indexOf(choice)).click();
    await expect(page.locator('[data-mark="right"]')).toHaveText(capital);
    await expect(page.locator('[data-mark="wrong"]')).toHaveCount(isRight ? 0 : 1);
    await expect(page.locator("#quiz-result")).toHaveText(
      isRight ? `Correct! It is ${capital}.` : `Not this one. It is ${capital}.`,
    );
    await page.locator("#quiz-next").click();
  }
  await expect(page.locator("#quiz-end-title")).toHaveText("9 of 10 right");
  // The capitals don't change the levels of my flags.
  expect(await page.evaluate(() => localStorage.getItem("flageeks-levels"))).toBeNull();
});

test("I know all the flags", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(async () => {
    const { COUNTRIES } = await import(new URL("js/countries.js", location.href));
    localStorage.setItem("flageeks-levels", JSON.stringify(Object.fromEntries(COUNTRIES.map(({ code }) => [code, 3]))));
  });
  await page.locator("#quiz-button").click();
  await expect(page.locator("#quiz-limits")).toHaveText(
    "You know all the flags! To practise one again, lower its level in Your flags.",
  );
  await expect(page.locator("#quiz-types .quiz-type:visible")).toHaveText([/^Find the capital/, "Your flags"]);
  await page.locator("#quiz-capital-button").click();
  await page.locator("#quiz-medium-button").click();
  await expect(page.locator("#quiz-number")).toHaveText("1/10");
});

test("Two names for one city are never together", async ({ page }) => {
  await page.goto("./");
  /** Returns the wrong capitals of a Total pro question, with the countries in their order and in the opposite one. */
  const chooseTwice = (name) =>
    page.evaluate(async (asked) => {
      const { COUNTRIES } = await import(new URL("js/countries.js", location.href));
      const { chooseCapitals } = await import(new URL("js/difficulty.js", location.href));
      const answer = COUNTRIES.find((country) => country.name === asked);
      const others = COUNTRIES.filter((country) => country !== answer);
      return [others, others.toReversed()].map((countries) =>
        chooseCapitals("totalPro", answer, countries, 7).map(({ capital }) => capital),
      );
    }, name);
  for (const capitals of await chooseTwice("Israel")) expect(capitals).not.toContain("East Jerusalem");
  for (const capitals of await chooseTwice("Palestine")) expect(capitals).not.toContain("Jerusalem");
  const found = [];
  for (const capitals of await chooseTwice("Jordan")) { // It has a border with both.
    expect(capitals).toHaveLength(7);
    found.push(capitals.filter((capital) => ["Jerusalem", "East Jerusalem"].includes(capital)));
  }
  expect(found.flat().sort()).toEqual(["East Jerusalem", "Jerusalem"]); // One each time, and either of them.
  expect(found.map((names) => names.length)).toEqual([1, 1]);
});
