// The most important scenarios in specs/religions/religions.feature, with the same names and values.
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

/** Opens Learn and moves back from the first country to the United Kingdom, the last but one. */
async function learnUnitedKingdom(page) {
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (let i = 0; i < 2; i++) await pressArrow(page, "#prev");
  await expect(page.locator("#country-name")).toHaveText("United Kingdom");
}

test("The back of the United Kingdom card shows the main religion of each nation", async ({ page }) => {
  await learnUnitedKingdom(page);
  await tapCard(page);
  await expect(page.locator("#religions-title")).toBeVisible();
  await expect(page.locator("#religions-title")).toHaveText("Main religion by nation");
  await expect(page.locator("#religions-map")).toBeVisible();
  await expect(page.locator("#religions-map-shape")).toHaveAttribute("href", "assets/maps/gb-religions.svg#nations");
  await expect(page.locator("#religions-map-names")).toHaveAttribute("href", "assets/maps/gb-religions.svg#nations-names-en");
  await expect(page.locator("#religions-map")).toHaveAttribute(
    "aria-label",
    "Map of the main religion of each nation of the United Kingdom: England, Christianity, 46.3%; " +
      "Northern Ireland, Christianity, 79.7%; Scotland, Christianity, 38.8%; Wales, Christianity, 43.6%",
  );
  await expect(page.locator("#religions-note")).toHaveText(
    "Share of the population of each nation, from the censuses of 2021, and of 2022 in Scotland.",
  );
  // The map file colours the nations by their religion, and names each one with its religion and share.
  const svg = await (await page.request.get("assets/maps/gb-religions.svg")).text();
  expect(svg.match(/<g id="nations">[\s\S]*?<\/g>/)[0]).toContain('fill="var(--religion-christianity)"');
  const names = svg.match(/<g id="nations-names-en">[\s\S]*?<\/g>/)[0].replace(/<[^>]+>/g, "");
  for (const [nation, share] of [["England", "46.3%"], ["Northern Ireland", "79.7%"], ["Scotland", "38.8%"], ["Wales", "43.6%"]]) {
    expect(names).toContain(`${nation} Christianity ${share}`);
  }
});
