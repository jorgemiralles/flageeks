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
  for (let i = 0; i < 195 && (await page.locator("#country-name").textContent()) !== name; i++) {
    await pressArrow(page, "#next");
  }
  await expect(page.locator("#country-name")).toHaveText(name);
}

/** With the back showing, checks the map of a country, its key and its file. The lines of the key are as in the story. */
async function expectReligions(page, code, name, key) {
  await moveTo(page, name);
  await expect(page.locator("#religions-title")).toHaveText("Main religion");
  await expect(page.locator("#religions-map")).toBeVisible();
  const file = `assets/maps/${code}-religions.svg`;
  await expect(page.locator("#religions-map-shape")).toHaveAttribute("href", `${file}#religions`);
  await expect(page.locator("#religions-key li")).toHaveText(key);
  await expect(page.locator("#religions-map")).toHaveAttribute(
    "aria-label",
    `Map of the main religion of ${name}: ${key.join("; ")}`,
  );

  const svg = await (await page.request.get(file)).text();
  expect(svg).not.toContain("<text");
  // The key and the file have the same colours.
  const inKey = await page.locator("#religions-key .swatch").evaluateAll((swatches) =>
    swatches.flatMap(({ style }) => [style.getPropertyValue("--swatch-1"), style.getPropertyValue("--swatch-2")]),
  );
  const inFile = svg.match(/var\(--religion-[\w-]+\)/g);
  expect([...new Set(inFile)].sort()).toEqual([...new Set(inKey.filter(Boolean))].sort());
}

test("The back of every card shows a map of the main religion", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await tapCard(page); // Once: the next cards stay on their back.
  // In the order of the cards, to go through them only once.
  for (const [code, name, key] of [
    ["dk", "Denmark", ["Lutheranism 69.8%"]],
    ["ie", "Ireland", ["Catholicism 69.1%"]],
    ["md", "Moldova", ["Eastern Orthodoxy 94.3%"]],
    ["va", "Vatican City", ["Catholicism"]],
  ]) {
    await test.step(name, () => expectReligions(page, code, name, key));
  }
});

test("A country is split where its religions change", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await tapCard(page); // Once: the next cards stay on their back.
  for (const [code, name, key] of [
    ["gh", "Ghana", [
      "Christianity 80.5%",
      "Northern, Savannah and North East: Islam 65.1%, Christianity 22.3%",
      "Upper East and Upper West: Christianity 48%, Islam 36%",
    ]],
    ["al", "Albania", [
      "Islam 52.9%",
      "Lezhë: Catholicism 74.4%",
      "Shkodër: Islam 47.3%, Catholicism 43.5%",
      "Gjirokastër: Islam 35.4%, Eastern Orthodoxy 25.3%",
    ]],
    ["ba", "Bosnia and Herzegovina", [
      "Islam 87.2%",
      "Republika Srpska: Eastern Orthodoxy 81.4%",
      "Central Bosnia: Islam 58%, Catholicism 37.7%",
      "Posavina, West Herzegovina and Canton 10: Catholicism 85.7%",
      "Herzegovina-Neretva: Catholicism 52.7%, Islam 41.2%",
      "Brčko District: Islam 42.9%, Eastern Orthodoxy 34.5%",
    ]],
    ["bg", "Bulgaria", [
      "Eastern Orthodoxy 66.2%",
      "Shumen, Silistra and Targovishte: Eastern Orthodoxy 44.5%, Islam 35.4%",
      "Razgrad and Smolyan: Islam 46.3%, Eastern Orthodoxy 28.2%",
      "Kardzhali: Islam 62.8%",
    ]],
    ["ee", "Estonia", [
      "Harju and Ida-Viru: Eastern Orthodoxy 24.8%",
      "Lutheranism 10.1%",
    ]],
    ["de", "Germany", [
      "Protestantism 25.4%",
      "Baden-Württemberg, North Rhine-Westphalia and Rhineland-Palatinate: Catholicism 32.9%, Protestantism 23.5%",
      "Bavaria and Saarland: Catholicism 44.6%",
    ]],
    ["hu", "Hungary", [
      "Catholicism 31.4%",
      "Szabolcs-Szatmár-Bereg: Calvinism 29.7%, Catholicism 25.8%",
      "Hajdú-Bihar: Calvinism 23.7%",
    ]],
    ["me", "Montenegro", [
      "Eastern Orthodoxy 82.1%",
      "Bar, Berane, Bijelo Polje and Petnjica: Eastern Orthodoxy 58.4%, Islam 35.4%",
      "Gusinje, Plav, Rožaje and Ulcinj: Islam 86.4%",
    ]],
    ["nl", "Netherlands", [
      "Protestantism 17.8%",
      "Limburg, North Brabant and North Holland: Catholicism 26%",
    ]],
    ["mk", "North Macedonia", [
      "Christianity 84.2%",
      "Islam 85.6%",
      "Christianity 61.9%, Islam 30.4%",
      "Islam 63.6%, Christianity 30.6%",
    ]],
    ["ro", "Romania", [
      "Eastern Orthodoxy 76.6%",
      "Mureș: Eastern Orthodoxy 48.4%, Calvinism 22.1%",
      "Satu Mare: Eastern Orthodoxy 46.2%, Catholicism 20.9%",
      "Harghita: Catholicism 61.3%",
      "Covasna: Catholicism 32.2%, Calvinism 30.3%",
    ]],
    ["rs", "Serbia", [
      "Eastern Orthodoxy 85.2%",
      "Kosovo: Islam 93.5%",
      "Raška and Pčinja: Eastern Orthodoxy 56.6%, Islam 36.7%",
      "North Bačka: Catholicism 46.8%, Eastern Orthodoxy 30.8%",
      "North Banat: Eastern Orthodoxy 45.3%, Catholicism 43.5%",
    ]],
    ["ch", "Switzerland", [
      "Catholicism 39.3%",
      "Protestantism 25.1%, Catholicism 23.5%",
      "Bern and Schaffhausen: Protestantism 43.5%",
      "Grisons: Catholicism 38.9%, Protestantism 28.5%",
    ]],
    ["gb", "United Kingdom", [
      "England: Christianity 46.3%",
      "Northern Ireland: Catholicism 42.3%, Protestantism 37.4%",
      "Scotland: Christianity 38.8%",
      "Wales: Christianity 43.6%",
    ]],
  ]) {
    await test.step(name, () => expectReligions(page, code, name, key));
  }
});
