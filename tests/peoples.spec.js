// The most important scenarios in specs/peoples/peoples.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow, tapCard } from "./helpers.js";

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

/** Opens Learn and moves forward to a country. */
async function learn(page, name, presses) {
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (let i = 0; i < presses; i++) await pressArrow(page, "#next");
  await expect(page.locator("#country-name")).toHaveText(name);
}

test("The back of the Spain card shows the peoples by language", async ({ page }) => {
  await learn(page, "Spain", 1);
  await tapCard(page);
  await expect(page.locator("#languages-title")).toBeVisible();
  await expect(page.locator("#languages-title")).toHaveText("Peoples by language");
  await expect(page.locator("#languages-map")).toBeVisible();
  await expect(page.locator("#languages-map-shape")).toHaveAttribute("href", "assets/maps/es-peoples.svg#languages");
  await expect(page.locator("#languages-key li")).toHaveText([
    "Basques",
    "Catalans, Valencians and Balearics",
    "Galicians",
    "Spanish speakers",
    "Basques in the north of Navarre",
  ]);
  // The map file has the four colours, the stripes of Navarre and the box of the Canary Islands.
  const response = await page.request.get("assets/maps/es-peoples.svg");
  const svg = await response.text();
  for (const colour of [0, 1, 2, 3]) expect(svg).toContain(`fill="var(--lang-${colour})"`);
  expect(svg).toMatch(/<g id="languages">[\s\S]*<rect /);
});

test("Every country shows its map of languages", async ({ page }) => {
  const examples = [
    {
      name: "Switzerland",
      code: "ch",
      arrow: "#prev",
      presses: 4,
      key: ["German", "French", "Italian", "German and French", "German, Romansh and Italian"],
    },
    { name: "Belgium", code: "be", arrow: "#next", presses: 7, key: ["Dutch", "French", "Dutch and French", "French and German"] },
    { name: "Portugal", code: "pt", arrow: "#prev", presses: 12, key: ["Portuguese"] },
    { name: "Ghana", code: "gh", arrow: "#next", presses: 2, key: ["English"] },
    { name: "Malta", code: "mt", arrow: "#prev", presses: 20, key: ["Maltese and English"] },
  ];
  for (const { name, code, arrow, presses, key } of examples) {
    await test.step(name, async () => {
      await page.goto("./");
      await page.locator("#learn-button").click();
      for (let i = 0; i < presses; i++) await pressArrow(page, arrow);
      await expect(page.locator("#country-name")).toHaveText(name);
      await tapCard(page);
      await expect(page.locator("#languages-title")).toBeVisible();
      await expect(page.locator("#languages-title")).toHaveText("Peoples by language");
      await expect(page.locator("#languages-map-shape")).toHaveAttribute("href", `assets/maps/${code}-peoples.svg#languages`);
      await expect(page.locator("#languages-key li")).toHaveText(key);
      const response = await page.request.get(`assets/maps/${code}-peoples.svg`);
      expect(response.ok()).toBe(true);
    });
  }
});
