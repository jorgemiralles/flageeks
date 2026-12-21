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

/** Reads every cell of a table of religions, row by row. */
async function readRows(page, id) {
  return page.locator(`#${id} tr`).evaluateAll((rows) =>
    rows.map((row) => [...row.cells].map((cell) => cell.textContent)),
  );
}

test("The back of the United Kingdom card shows the religions by nation", async ({ page }) => {
  await learnUnitedKingdom(page);
  await tapCard(page);
  await expect(page.locator("#religions-title")).toBeVisible();
  await expect(page.locator("#religions-title")).toHaveText("Religion by nation");
  await expect(page.locator("#religions-map")).toBeVisible();
  await expect(page.locator("#religions-map-shape")).toHaveAttribute("href", "assets/maps/gb-religions.svg#nations");
  await expect(page.locator("#religions-map-names")).toHaveAttribute("href", "assets/maps/gb-religions.svg#nations-names-en");
  await expect(page.locator("#religions-key li")).toHaveText(["Christian", "No religion"]);
  expect(await readRows(page, "religions-table")).toEqual([
    ["Nation", "Christian", "No religion", "Other religions"],
    ["England", "46.3%", "36.7%", "11.0%"],
    ["Northern Ireland", "79.7%", "17.4%", "1.3%"],
    ["Scotland", "38.8%", "51.1%", "3.9%"],
    ["Wales", "43.6%", "46.5%", "3.6%"],
  ]);
  // The map file colours each answer, and names the four nations.
  const svg = await (await page.request.get("assets/maps/gb-religions.svg")).text();
  const nations = svg.match(/<g id="nations">[\s\S]*?<\/g>/)[0];
  expect(nations).toContain('class="christian"');
  expect(nations).toContain('class="none"');
  const names = svg.match(/<g id="nations-names-en">[\s\S]*?<\/g>/)[0];
  for (const name of ["England", "Northern", "Scotland", "Wales"]) expect(names).toContain(name);
});

test("The back of the United Kingdom card shows the religions by region", async ({ page }) => {
  await learnUnitedKingdom(page);
  await tapCard(page);
  await expect(page.locator("#religions-regions-title")).toBeVisible();
  await expect(page.locator("#religions-regions-title")).toHaveText("Religion by region");
  await expect(page.locator("#religions-regions-map-shape")).toHaveAttribute("href", "assets/maps/gb-religions.svg#regions");
  await expect(page.locator("#religions-regions-key li")).toHaveText(["Christian", "No religion"]);
  expect(await readRows(page, "religions-regions-table")).toEqual([
    ["Region", "Christian", "No religion", "Other religions"],
    ["North East", "50.8%", "40.0%", "4.2%"],
    ["North West", "52.5%", "32.6%", "9.6%"],
    ["Yorkshire and The Humber", "44.9%", "39.4%", "9.9%"],
    ["East Midlands", "45.4%", "40.0%", "8.8%"],
    ["West Midlands", "46.6%", "32.9%", "14.9%"],
    ["East of England", "46.6%", "40.2%", "7.1%"],
    ["London", "40.7%", "27.1%", "25.3%"],
    ["South East", "46.5%", "40.2%", "7.2%"],
    ["South West", "46.2%", "44.1%", "3.2%"],
    ["Northern Ireland", "79.7%", "17.4%", "1.3%"],
    ["Scotland", "38.8%", "51.1%", "3.9%"],
    ["Wales", "43.6%", "46.5%", "3.6%"],
  ]);
  await expect(page.locator("#religions-note")).toHaveText(
    "Censuses of 2021, and of 2022 in Scotland. The rest didn't answer.",
  );
});
