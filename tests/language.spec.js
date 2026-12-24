// The most important scenarios in specs/language/language.feature, with the same names and values.
// The texts are written out on purpose: importing them from js/ would hide wrong ones.
import { expect, test } from "@playwright/test";
import { openMenu, tapCard } from "./helpers.js";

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

async function chooseLanguage(page, label) {
  await openMenu(page);
  await page.locator("#language-select").selectOption({ label });
}

async function openInSpanish(page) {
  await page.goto("./");
  await chooseLanguage(page, "Español");
  await page.locator("#menu-home-button").click();
}

/** Opens Learn and moves to the country with this name. */
async function learn(page, name) {
  await page.locator("#learn-button").click();
  await moveTo(page, name);
}

/** Moves forward to the country with this name, from the card shown in Learn. */
async function moveTo(page, name) {
  const countryName = page.locator("#country-name");
  for (let i = 0; i < 195 && (await countryName.textContent()) !== name; i++) {
    await page.keyboard.press("ArrowRight");
  }
  await expect(countryName).toHaveText(name);
}

/** Checks a fact and the label above it. */
async function expectFact(page, id, label, value) {
  await expect(page.locator(id)).toHaveText(value);
  const readLabel = (fact) => {
    let element = fact;
    while (element.tagName !== "DT") element = element.previousElementSibling;
    return element.textContent;
  };
  expect(await page.locator(id).evaluate(readLabel)).toBe(label);
}

test("Each country shows its facts in Spanish", async ({ page }) => {
  for (const { name, continent, capital, population, source, language, religion, currency, hdi, gdp } of [
    {
      name: "Argentina", continent: "América del Sur", capital: "Buenos Aires", population: "45.892.285",
      source: "censo de 2022", language: "Español", religion: "Catolicismo", currency: "Peso argentino (ARS)", hdi: "0,861", gdp: "14.944 US$",
    },
    {
      name: "España", continent: "Europa", capital: "Madrid", population: "47.400.798", source: "censo de 2021", language: "Español",
      religion: "Catolicismo", currency: "Euro (EUR)", hdi: "0,926", gdp: "38.690 US$",
    },
    {
      name: "Ghana", continent: "África", capital: "Acra", population: "30.832.019", source: "censo de 2021", language: "Inglés",
      religion: "Cristianismo", currency: "Cedi ghanés (GHS)", hdi: "0,640", gdp: "3257 US$",
    },
  ]) {
    await test.step(name, async () => {
      await openInSpanish(page);
      await learn(page, name);
      await expectFact(page, "#country-capital", "Capital", capital);
      await expectFact(page, "#country-continent", "Continente", continent);
      await expectFact(page, "#country-population", "Población", population);
      await expect(page.locator("#population-year")).toHaveText(source);
      await expectFact(page, "#country-language", "Idioma", language);
      await expectFact(page, "#country-religion", "Religión principal", religion);
      await expectFact(page, "#country-currency", "Moneda", currency);
      await expectFact(page, "#country-hdi", "IDH", hdi);
      await expect(page.locator("#hdi-year")).toHaveText("2025");
      await expectFact(page, "#country-gdp", "PIB per cápita", gdp);
      await expect(page.locator("#gdp-year")).toHaveText("2025");
      await expect(page.locator("#home-button")).toHaveAccessibleName("Inicio");
      await expect(page.locator("#map-button")).toHaveAccessibleName("Reverso");
    });
  }
});

test("The map is in Spanish", async ({ page }) => {
  await openInSpanish(page);
  await page.locator("#learn-button").click();
  // In the order of the cards, so that each country is reached from the one before.
  for (const { name, neighbours } of [
    { name: "España", neighbours: ["Andorra", "Francia", "Marruecos", "Portugal"] },
    { name: "Ghana", neighbours: ["Burkina Faso", "Costa de Marfil", "Togo"] },
    { name: "Malta", neighbours: [] },
    { name: "Suiza", neighbours: ["Alemania", "Austria", "Francia", "Italia", "Liechtenstein"] },
  ]) {
    await test.step(name, async () => {
      await moveTo(page, name);
      await tapCard(page);
      const description = `Mapa de ${name} y sus alrededores${neighbours.length ? `: ${neighbours.join(", ")}` : ""}`;
      await expect(page.locator("#country-map")).toHaveAttribute("aria-label", description);
      await expect(page.locator("#flag-button")).toHaveAccessibleName("Anverso");
      // The page draws each part of the file through <use>, so the names are read from the parts it uses.
      await expect
        .poll(() => page.locator("#country-map-names").evaluate((use) => use.getBBox().width))
        .toBeGreaterThan(0);
      const names = await page.locator("#country-map use").evaluateAll(async (uses) => {
        const texts = [];
        for (const use of uses) {
          const [file, id] = use.getAttribute("href").split("#");
          const map = new DOMParser().parseFromString(await (await fetch(file)).text(), "image/svg+xml");
          texts.push(...map.querySelectorAll(`#${id} text`));
        }
        return texts.map((text) => text.textContent);
      });
      expect(names.sort()).toEqual([name, ...neighbours].sort());
      await tapCard(page); // Back to the front, for the next country.
      await expect(page.locator("#card-front")).not.toHaveAttribute("inert");
    });
  }
});
