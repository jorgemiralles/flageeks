// The most important scenarios in specs/peoples/peoples.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { openCountry, tapCard } from "./helpers.js";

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

test("The back of the Spain card shows the peoples by language", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await openCountry(page, "Spain");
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
    { name: "Ghana", code: "gh", key: ["English"] },
    { name: "Belgium", code: "be", key: ["Dutch", "French", "Dutch and French", "French and German"] },
    { name: "Malta", code: "mt", key: ["Maltese and English"] },
    { name: "Portugal", code: "pt", key: ["Portuguese"] },
    {
      name: "Switzerland",
      code: "ch",
      key: ["German", "French", "Italian", "German and French", "German, Romansh and Italian"],
    },
  ];
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (const { name, code, key } of examples) {
    await test.step(name, async () => {
      await openCountry(page, name);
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
