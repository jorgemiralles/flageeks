// Tests for specs/wikipedia/wikipedia.feature: the link to the Wikipedia article of a country.
import { expect, test } from "@playwright/test";
import { openCountry, openLearn, tapCard } from "./helpers.js";

/** Opens the app in a language, and the back of the card of a country. */
async function openBack(page, language, name) {
  await page.goto("./");
  await page.evaluate((code) => localStorage.setItem("flageeks-language", code), language);
  await page.reload();
  await openLearn(page);
  await openCountry(page, name);
  await tapCard(page);
  await expect(page.locator("#map-country-name")).toHaveText(name);
}

test("The back of the card has a link to the article of the country", async ({ page }) => {
  const examples = [
    { language: "en", name: "Argentina", link: "Read more on Wikipedia", section: "Government",
      article: "https://en.wikipedia.org/wiki/Argentina" },
    { language: "en", name: "Spain", link: "Read more on Wikipedia", section: "Government",
      article: "https://en.wikipedia.org/wiki/Spain" },
    { language: "es", name: "España", link: "Leer más en Wikipedia", section: "Gobierno",
      article: "https://es.wikipedia.org/wiki/España" },
    { language: "es", name: "Reino Unido", link: "Leer más en Wikipedia", section: "Gobierno",
      article: "https://es.wikipedia.org/wiki/Reino_Unido" },
  ];
  for (const { language, name, link: text, section, article } of examples) {
    await test.step(`${language}: ${name}`, async () => {
      await openBack(page, language, name);
      const link = page.locator("#country-article a");
      await expect(link).toHaveText(text);
      await expect(link).toHaveAttribute("href", encodeURI(article));
      await expect(link).toHaveAttribute("target", "_blank");
      // Between the map and the government.
      await expect(page.locator("#country-map + #country-article + #government")).toBeVisible();
      await expect(page.locator("#government-title")).toHaveText(section);
    });
  }
});

test("A name with several meanings links to the country", async ({ page }) => {
  const examples = [
    { language: "en", name: "Georgia", article: "https://en.wikipedia.org/wiki/Georgia_(country)" },
    { language: "en", name: "Ireland", article: "https://en.wikipedia.org/wiki/Republic_of_Ireland" },
    { language: "en", name: "Micronesia", article: "https://en.wikipedia.org/wiki/Federated_States_of_Micronesia" },
    { language: "es", name: "Georgia", article: "https://es.wikipedia.org/wiki/Georgia" },
    { language: "es", name: "Granada", article: "https://es.wikipedia.org/wiki/Granada_(país)" },
    { language: "es", name: "Micronesia", article: "https://es.wikipedia.org/wiki/Estados_Federados_de_Micronesia" },
  ];
  for (const { language, name, article } of examples) {
    await test.step(`${language}: ${name}`, async () => {
      await openBack(page, language, name);
      await expect(page.locator("#country-article a")).toHaveAttribute("href", encodeURI(article));
    });
  }
});
