// The most important scenarios in specs/map/map.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { tapCard } from "./helpers.js";

const EXAMPLES = [
  { name: "Argentina", neighbours: ["Bolivia", "Brazil", "Chile", "Paraguay", "Uruguay"] },
  { name: "Spain", neighbours: ["Andorra", "France", "Morocco", "Portugal", "Gibraltar (United Kingdom)"] },
  { name: "Ghana", neighbours: ["Burkina Faso", "Ivory Coast", "Togo"] },
];

async function learn(page, name) {
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (const example of EXAMPLES) {
    if (example.name === name) break;
    // Not the arrow buttons: on phones, a focused one disappears and moves the page during the next tap.
    await page.keyboard.press("ArrowRight");
  }
  await expect(page.locator("#country-name")).toHaveText(name);
}

async function expectFlag(page, name) {
  await expect(page.locator("#flag")).toBeVisible();
  await expect(page.locator("#flag")).toHaveAttribute("alt", `Flag of ${name}`);
  await expect(page.locator("#country-map")).toBeHidden();
}

async function expectMap(page, name, neighbours) {
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#country-map")).toHaveAttribute(
    "aria-label",
    `Map of ${name} and the surrounding area: ${neighbours.join(", ")}`,
  );
  await expect(page.locator("#flag")).toBeHidden();
}

/** Counts the animations that are turning a side of the card. */
const countTurns = (page) =>
  page.evaluate(() => document.getAnimations().filter(({ effect }) => effect.target.matches(".side")).length);

/** Makes animations last long enough to be seen by the test. */
const slowDown = (page) =>
  page.evaluate(() => {
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      const animation = animate.apply(this, args);
      animation.playbackRate = 0.2;
      return animation;
    };
  });

/** The button is there for the keyboard and screen readers, but hidden from view. */
async function expectNoButton(page, id) {
  await expect(page.locator(id)).toHaveCSS("clip-path", "inset(50%)");
}

test("The back of each card shows the map with the names of the neighbours", async ({ page }) => {
  for (const { name, neighbours } of EXAMPLES) {
    await test.step(name, async () => {
      await learn(page, name);
      await tapCard(page);
      await expectMap(page, name, neighbours);
      await expect(page.locator("#card-back dl").filter({ hasText: neighbours[0] })).toHaveCount(0);
      // The page draws the file through <use>, so the names are read from the file itself.
      await expect
        .poll(() => page.locator("#country-map-shape").evaluate((use) => use.getBBox().width))
        .toBeGreaterThan(0);
      const names = await page.locator("#country-map-shape").evaluate(async (use) => {
        const response = await fetch(use.getAttribute("href"));
        const map = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
        return [...map.querySelectorAll("#names-en text")].map((text) => text.textContent);
      });
      expect(names.sort()).toEqual([name, ...neighbours].sort());
    });
  }
});

test("The card turns over to the map and back to the flag", async ({ page }) => {
  await learn(page, "Spain");
  await expectFlag(page, "Spain");
  await expectNoButton(page, "#map-button");
  await slowDown(page);
  await tapCard(page);
  expect(await countTurns(page)).toBe(2);
  await expect.poll(() => countTurns(page)).toBe(0);
  await expectMap(page, "Spain", EXAMPLES[1].neighbours);
  await expectNoButton(page, "#flag-button");
  await tapCard(page);
  expect(await countTurns(page)).toBe(2);
  await expect.poll(() => countTurns(page)).toBe(0);
  await expectFlag(page, "Spain");
});

test("Each side of the card is as tall as its contents", async ({ page }) => {
  /** Space in px from the last contents of a side to the bottom of the card, and from there to the end of the page. */
  const spaceBelow = (last) =>
    page.locator(last).evaluate((element) => {
      const bottom = document.querySelector(".card").getBoundingClientRect().bottom;
      return {
        card: bottom - element.getBoundingClientRect().bottom,
        page: document.documentElement.scrollHeight - Math.max(bottom + scrollY, innerHeight),
      };
    });
  const expectFits = async (last) => {
    await expect.poll(() => countTurns(page)).toBe(0);
    const space = await spaceBelow(last);
    expect(space.card).toBeGreaterThan(0);
    expect(space.card).toBeLessThan(60);
    expect(space.page).toBeLessThan(120);
  };
  await learn(page, "Spain");
  await expectFits("#gdp-year");
  await tapCard(page);
  await expectFits("#religions-key");
  await tapCard(page);
  await expectFits("#gdp-year");
});
