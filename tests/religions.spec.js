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

/** Presses the next arrow until the card of a country. */
async function moveTo(page, name) {
  for (let i = 0; i < 47 && (await page.locator("#country-name").textContent()) !== name; i++) {
    await pressArrow(page, "#next");
  }
  await expect(page.locator("#country-name")).toHaveText(name);
}

/** With the back showing, checks the map of a country, and its file: the areas are "name, religion share". */
async function expectReligions(page, code, name, areas) {
  await moveTo(page, name);
  await expect(page.locator("#religions-title")).toHaveText("Main religion");
  await expect(page.locator("#religions-map")).toBeVisible();
  const file = `assets/maps/${code}-religions.svg`;
  await expect(page.locator("#religions-map-shape")).toHaveAttribute("href", `${file}#religions`);
  await expect(page.locator("#religions-map-names")).toHaveAttribute("href", `${file}#religions-names-en`);
  await expect(page.locator("#religions-map")).toHaveAttribute(
    "aria-label",
    `Map of the main religion of ${name}: ${areas.map((area) => area.join(", ")).join("; ")}`,
  );
  // There is no text below the map.
  await expect(page.locator("#religions > *")).toHaveCount(2);

  const svg = await (await page.request.get(file)).text();
  const shapes = svg.match(/<g id="religions">[\s\S]*?<\/g>/)[0];
  const names = svg.match(/<g id="religions-names-en">[\s\S]*?<\/g>/)[0].replace(/<[^>]+>/g, "").replaceAll("&amp;", "&");
  for (const [area, religion, share] of areas) {
    expect(shapes).toContain(`fill="var(--religion-${religion.toLowerCase().replace(" ", "-")})"`);
    expect(names).toContain(`${area} ${religion} ${share}`);
  }
}

test("The back of every card shows a map of the main religion", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await tapCard(page); // Once: the next cards stay on their back.
  // In the order of the cards, to go through them only once.
  for (const [code, name, religion, share] of [
    ["dk", "Denmark", "Lutheranism", "69.8%"],
    ["de", "Germany", "Christianity", "46.3%"],
    ["ie", "Ireland", "Catholicism", "69.1%"],
    ["md", "Moldova", "Eastern Orthodoxy", "94.3%"],
  ]) {
    await test.step(name, () => expectReligions(page, code, name, [[name, religion, share]]));
  }
});

test("A country is split where its main religion changes", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await tapCard(page); // Once: the next cards stay on their back.
  for (const [code, name, areas] of [
    ["gh", "Ghana", [
      ["Northern, Savannah and North East", "Islam", "65.1%"],
      ["Rest of Ghana", "Christianity", "77.9%"],
    ]],
    ["al", "Albania", [["Lezhë", "Catholicism", "74.4%"], ["Rest of Albania", "Islam", "52.1%"]]],
    ["ba", "Bosnia and Herzegovina", [
      ["Federation of B&H", "Islam", "71.3%"],
      ["Republika Srpska", "Eastern Orthodoxy", "81.4%"],
      ["Brčko District", "Islam", "42.9%"],
    ]],
    ["bg", "Bulgaria", [
      ["Kardzhali, Razgrad and Smolyan", "Islam", "53.1%"],
      ["Rest of Bulgaria", "Eastern Orthodoxy", "65%"],
    ]],
    ["me", "Montenegro", [
      ["Gusinje, Plav, Rožaje and Ulcinj", "Islam", "86.4%"],
      ["Rest of Montenegro", "Eastern Orthodoxy", "77.3%"],
    ]],
    ["mk", "North Macedonia", [
      ["21 municipalities", "Islam", "78.3%"],
      ["Rest of North Macedonia", "Christianity", "79.6%"],
    ]],
    ["ro", "Romania", [
      ["Covasna and Harghita", "Catholicism", "49.2%"],
      ["Rest of Romania", "Eastern Orthodoxy", "75.2%"],
    ]],
    ["rs", "Serbia", [
      ["North Bačka", "Catholicism", "46.8%"],
      ["Kosovo", "Islam", "93.5%"],
      ["Rest of Serbia", "Eastern Orthodoxy", "82.3%"],
    ]],
  ]) {
    await test.step(name, () => expectReligions(page, code, name, areas));
  }
});
