// One test per scenario in specs/language/language.feature, with the same names and values.
// The texts are written out on purpose: importing them from js/ would hide wrong ones.
import { expect, test } from "@playwright/test";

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

/** Opens the home page on a device that prefers these languages. */
async function openHomeWith(browser, languages, run) {
  const context = await browser.newContext({ locale: languages[0] });
  await context.addInitScript((languages) => {
    Object.defineProperty(navigator, "languages", { get: () => languages });
  }, languages);
  const page = await context.newPage();
  await page.goto("./");
  await run(page);
  await context.close();
}

async function chooseLanguage(page, label) {
  await page.locator("#language-select").selectOption({ label });
}

async function expectLanguage(page, label, button) {
  await expect(page.locator("#language-select option:checked")).toHaveText(label);
  await expect(page.locator("#learn-button")).toBeVisible();
  await expect(page.locator("#learn-button")).toHaveText(button);
}

async function openInSpanish(page) {
  await page.goto("./");
  await chooseLanguage(page, "Español");
}

/** Opens Learn and moves to the country with this name. */
async function learn(page, name) {
  await page.locator("#learn-button").click();
  const countryName = page.locator("#country-name");
  for (let i = 0; i < 47 && (await countryName.textContent()) !== name; i++) {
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

/** Checks that the page doesn't scroll sideways. The page clips what doesn't fit, so each element is checked too. */
async function expectFits(page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  // Wait for the slide to end, because it moves the card out of the page.
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
  const cut = await page.locator("main *:visible:not(svg *)").evaluateAll((elements) =>
    elements
      .filter((element) => {
        const { left, right } = element.getBoundingClientRect();
        return left < 0 || right > 320 || (element.matches("dt, dd, h2, button") && element.scrollWidth > element.clientWidth);
      })
      .map((element) => element.id || element.textContent),
  );
  expect(cut).toEqual([]);
}

test("The language picker offers English and Spanish", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator("#language-select")).toBeVisible();
  await expect(page.locator("#language-select")).toHaveAccessibleName("Language");
  await expect(page.locator("#language-select option")).toHaveText(["English", "Español"]);
});

test("The first language follows the device", async ({ browser }) => {
  for (const { languages, shown, button } of [
    { languages: ["es-AR"], shown: "Español", button: "Aprender" },
    { languages: ["ca", "es"], shown: "Español", button: "Aprender" },
    { languages: ["en-GB"], shown: "English", button: "Learn" },
    { languages: ["fr"], shown: "English", button: "Learn" },
  ]) {
    await test.step(languages.join(", "), () =>
      openHomeWith(browser, languages, (page) => expectLanguage(page, shown, button)));
  }
});

test("The home page changes language at once", async ({ page }) => {
  await page.goto("./");
  await chooseLanguage(page, "Español");
  await expect(page.locator("#home p")).toHaveText("Aprende las banderas del mundo.");
  await expect(page.locator("#learn-button")).toHaveText("Aprender");
  await expect(page.locator("#language-select")).toHaveAccessibleName("Idioma");
  await expect(page.locator("#language-select option")).toHaveText(["English", "Español"]);
  await expect(page.locator("#theme-select")).toHaveAccessibleName("Tema");
  await expect(page.locator("#theme-select option")).toHaveText(["Sistema", "Claro", "Oscuro"]);
  await chooseLanguage(page, "English");
  await expect(page.locator("#home p")).toHaveText("Learn the flags of the world.");
  await expect(page.locator("#learn-button")).toHaveText("Learn");
});

test("A chosen language wins over the device language and is remembered", async ({ browser }) => {
  for (const { device, choice, button } of [
    { device: "en-US", choice: "Español", button: "Aprender" },
    { device: "es-ES", choice: "English", button: "Learn" },
  ]) {
    await test.step(choice, () =>
      openHomeWith(browser, [device], async (page) => {
        await chooseLanguage(page, choice);
        await page.goto("./");
        await expectLanguage(page, choice, button);
      }));
  }
});

test("Each country shows its facts in Spanish", async ({ page }) => {
  for (const { name, capital, population, source, language, religion, currency, hdi, gdp } of [
    {
      name: "Argentina", capital: "Buenos Aires", population: "45.892.285", source: "censo de 2022", language: "Español",
      religion: "Catolicismo", currency: "Peso argentino (ARS)", hdi: "0,861", gdp: "14.944 US$",
    },
    {
      name: "España", capital: "Madrid", population: "47.400.798", source: "censo de 2021", language: "Español",
      religion: "Catolicismo", currency: "Euro (EUR)", hdi: "0,926", gdp: "38.690 US$",
    },
    {
      name: "Ghana", capital: "Acra", population: "30.832.019", source: "censo de 2021", language: "Inglés",
      religion: "Cristianismo", currency: "Cedi ghanés (GHS)", hdi: "0,640", gdp: "3257 US$",
    },
  ]) {
    await test.step(name, async () => {
      await openInSpanish(page);
      await learn(page, name);
      await expectFact(page, "#country-capital", "Capital", capital);
      await expectFact(page, "#country-population", "Población", population);
      await expect(page.locator("#population-year")).toHaveText(source);
      await expectFact(page, "#country-language", "Idioma", language);
      await expectFact(page, "#country-religion", "Religión principal", religion);
      await expectFact(page, "#country-currency", "Moneda", currency);
      await expectFact(page, "#country-hdi", "IDH", hdi);
      await expect(page.locator("#hdi-year")).toHaveText("2025");
      await expectFact(page, "#country-gdp", "PIB per cápita", gdp);
      await expect(page.locator("#gdp-year")).toHaveText("2025");
      await expect(page.locator("#home-button")).toHaveText("Inicio");
      await expect(page.locator("#map-button")).toHaveText("Ver mapa");
    });
  }
});

test("Estimates and missing figures are in Spanish", async ({ page }) => {
  await openInSpanish(page);
  await learn(page, "Ciudad del Vaticano");
  await expect(page.locator("#country-population")).toHaveText("882");
  await expect(page.locator("#population-year")).toHaveText("estimación de 2024");
  await expect(page.locator("#country-hdi")).toHaveText("Sin datos");
  await expect(page.locator("#hdi-year")).toBeHidden();
  await expect(page.locator("#country-gdp")).toHaveText("Sin datos");
  await expect(page.locator("#gdp-year")).toBeHidden();
});

test("The map and the neighbours are in Spanish", async ({ page }) => {
  for (const { name, neighbours } of [
    { name: "España", neighbours: ["Andorra", "Francia", "Marruecos", "Portugal"] },
    { name: "Ghana", neighbours: ["Burkina Faso", "Costa de Marfil", "Togo"] },
    { name: "Suiza", neighbours: ["Alemania", "Austria", "Francia", "Italia", "Liechtenstein"] },
    { name: "Malta", neighbours: [] },
  ]) {
    await test.step(name, async () => {
      await openInSpanish(page);
      await learn(page, name);
      await page.locator("#map-button").click();
      await expectFact(page, "#country-neighbours", "Países vecinos", neighbours.join(", ") || "Ninguno");
      await expect(page.locator("#flag-button")).toHaveText("Ver bandera");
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
    });
  }
});

test("Screen readers get Spanish too", async ({ page }) => {
  await openInSpanish(page);
  await learn(page, "España");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.locator("#flag")).toHaveAttribute("alt", "Bandera de España");
  await expect(page.locator("#country-map")).toHaveAttribute("aria-label", "Mapa de España y sus alrededores");
  await expect(page.locator("#prev")).toHaveAccessibleName("País anterior");
  await expect(page.locator("#next")).toHaveAccessibleName("País siguiente");
  await expect(page.locator("#card-front abbr")).toHaveText("IDH");
  await expect(page.locator("#card-front abbr")).toHaveAttribute("title", "Índice de Desarrollo Humano");
});

test("Changing the language keeps my country", async ({ page }) => {
  await page.goto("./");
  await learn(page, "Spain");
  await expect(page.locator("#language-select")).toBeHidden();
  await page.locator("#home-button").click();
  await chooseLanguage(page, "Español");
  await page.locator("#learn-button").click();
  await expect(page.locator("#country-name")).toHaveText("España");
});

test("The language can be changed when choices cannot be saved", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage is blocked", "SecurityError");
      },
    });
  });
  await page.goto("./");
  await expectLanguage(page, "English", "Learn");
  await chooseLanguage(page, "Español");
  await expectLanguage(page, "Español", "Aprender");
});

test("Spanish fits on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await openInSpanish(page);
  await expectLanguage(page, "Español", "Aprender");
  await expectFits(page);
  await learn(page, "Bosnia y Herzegovina");
  await expectFits(page);
});
