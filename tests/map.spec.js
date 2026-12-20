// One test per scenario in specs/map/map.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow } from "./helpers.js";

const EXAMPLES = [
  { name: "Argentina", neighbours: ["Bolivia", "Brazil", "Chile", "Paraguay", "Uruguay"] },
  { name: "Spain", neighbours: ["Andorra", "France", "Morocco", "Portugal"] },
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

async function expectMap(page, name) {
  await expect(page.locator("#country-map")).toBeVisible();
  await expect(page.locator("#country-map")).toHaveAttribute("aria-label", `Map of ${name} and the surrounding area`);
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

test("The back of each card shows the map and the neighbours", async ({ page }) => {
  for (const { name, neighbours } of EXAMPLES) {
    await test.step(name, async () => {
      await learn(page, name);
      await page.locator("#map-button").click();
      await expectMap(page, name);
      await expect(page.locator("#country-neighbours")).toHaveText(neighbours.join(", "));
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
  await slowDown(page);
  await page.locator("#map-button").click();
  expect(await countTurns(page)).toBe(2);
  await expect.poll(() => countTurns(page)).toBe(0);
  await expectMap(page, "Spain");
  await page.locator("#flag-button").click();
  expect(await countTurns(page)).toBe(2);
  await expect.poll(() => countTurns(page)).toBe(0);
  await expectFlag(page, "Spain");
});

test("The next country starts with its flag", async ({ page }) => {
  await learn(page, "Spain");
  await page.locator("#map-button").click();
  await expectMap(page, "Spain");
  await pressArrow(page, "#next");
  await expectFlag(page, "Ghana");
});

test("The card doesn't turn when my device asks for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await learn(page, "Spain");
  await slowDown(page);
  await page.locator("#map-button").click();
  expect(await countTurns(page)).toBe(0);
  await expectMap(page, "Spain");
});

test("The card turns over with the keyboard", async ({ page }) => {
  await learn(page, "Spain");
  await page.locator("#map-button").focus();
  await page.keyboard.press("Enter");
  await expectMap(page, "Spain");
  await page.keyboard.press("Enter");
  await expectFlag(page, "Spain");
});

/** Opens the map of a country that is this many steps before Argentina. */
async function lookAtMapBefore(page, steps, name) {
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (let i = 0; i < steps; i++) await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#country-name")).toHaveText(name);
  await page.locator("#map-button").click();
  await expectMap(page, name);
}

/** Reads the colour that a CSS variable gives on the map. */
const readColour = (page, variable) =>
  page.locator("#country-map").evaluate((map, variable) => {
    const probe = map.parentElement.appendChild(document.createElement("i"));
    probe.style.color = `var(${variable})`;
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }, variable);

/** Reads the map file that the page is showing. */
const readMapFile = (page) =>
  page.locator("#country-map-shape").evaluate(async (use) => (await fetch(use.getAttribute("href"))).text());

test("The country stands out from its neighbours", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await learn(page, "Spain");
  await page.locator("#map-button").click();
  await expectMap(page, "Spain");
  const file = await readMapFile(page);
  for (const part of ["country", "neighbour", "land"]) {
    expect(file).toContain(`<path class="${part}" fill="var(--map-${part})"`);
  }
  expect(await readColour(page, "--map-country")).toBe("rgb(47, 91, 234)");
  expect(await readColour(page, "--map-neighbour")).toBe("rgb(185, 196, 217)");
  expect(await readColour(page, "--map-land")).toBe("rgb(255, 255, 255)");
  await expect(page.locator("#country-map")).toHaveCSS("background-color", "rgb(227, 235, 247)");
});

test("A country without land borders says so", async ({ page }) => {
  await lookAtMapBefore(page, 20, "Malta");
  await expect(page.locator("#country-neighbours")).toHaveText("None");
  expect(await readMapFile(page)).toContain('class="land"');
});

test("A tiny country is circled on its map", async ({ page }) => {
  await lookAtMapBefore(page, 1, "Vatican City");
  await expect(page.locator("#country-neighbours")).toHaveText("Italy");
  expect(await readMapFile(page)).toContain("<circle");
});

test("The map follows the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await learn(page, "Argentina");
  await page.locator("#map-button").click();
  await expect(page.locator("#country-map")).toHaveCSS("background-color", "rgb(227, 235, 247)");
  await page.locator("#home-button").click();
  await page.locator("#theme-select").selectOption("dark");
  await page.locator("#learn-button").click();
  await page.locator("#map-button").click();
  await expectMap(page, "Argentina");
  await expect(page.locator("#country-map")).toHaveCSS("background-color", "rgb(21, 27, 40)");
  expect(await readColour(page, "--map-country")).toBe("rgb(138, 164, 255)");
});

test("The map fits on a small phone", async ({ page }) => {
  const readNameSize = () => page.locator("#country-map").evaluate((map) => parseFloat(getComputedStyle(map).fontSize));
  await page.setViewportSize({ width: 1200, height: 800 });
  await lookAtMapBefore(page, 10, "Russia");
  const desktopSize = await readNameSize();
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await readNameSize()).toBeGreaterThan(desktopSize);
  // Wait for the flip to end, because a turning card is measured narrower than it is.
  await expect.poll(() => countTurns(page)).toBe(0);
  const card = await page.locator("#card-back").boundingBox();
  const map = await page.locator("#country-map").boundingBox();
  expect(map.x).toBeGreaterThanOrEqual(card.x - 0.5);
  expect(map.x + map.width).toBeLessThanOrEqual(card.x + card.width + 0.5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
