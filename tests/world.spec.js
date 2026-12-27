// The most important scenarios in specs/world/world.feature, with the same names and texts.
import { expect, test } from "@playwright/test";

/** Opens the map with a continent, knowing Spain and France, and learning Italy at level 1. */
async function openMap(page, continent) {
  await page.addInitScript(() => localStorage.setItem("flageeks-levels", '{"es":3,"fr":3,"it":1}'));
  await page.goto("./");
  await page.locator("#flags-button").click();
  await expect(page.locator("#flags-groups")).toBeVisible(); // The screen starts with the list.
  await page.locator('#flags-views [value="map"]').click();
  await expect(page.locator("#flags-groups")).toBeHidden();
  if (continent) await page.locator(`#world-continents [value="${continent}"]`).click();
}

/** Checks the number of flags of each group above the map. */
async function expectCounts(page, known, learning, newFlags) {
  await expect(page.locator("#world-known")).toHaveText(known);
  await expect(page.locator("#world-learning")).toHaveText(learning);
  await expect(page.locator("#world-new")).toHaveText(newFlags);
}

const rowOf = (page, continent) => page.locator("#world-continents label", { has: page.locator(`[value="${continent}"]`) });

test("Changing a level on the map", async ({ page }) => {
  await openMap(page);
  await expectCounts(page, "2", "1", "192");
  await expect(rowOf(page, "")).toContainText("2 of 195 known");
  await expect(page.locator('path[data-country="es"]')).toHaveClass("known");
  await expect(page.locator('path[data-country="pt"]')).toHaveClass("new");

  await page.locator('#world-continents [value="Europe"]').click();
  await expectCounts(page, "2", "1", "42");
  await expect(page.locator('path[data-country="jp"]')).toHaveClass("away");
  const view = await page.locator("#world-map").getAttribute("viewBox");

  const italy = page.locator('path[data-country="it"]');
  await expect(italy).toHaveClass("learning");
  await italy.click({ position: await findInside(italy) });
  await expect(page.locator("#level-title")).toHaveText("Italy");
  await expect(page.locator('.level-option[aria-pressed="true"]')).toHaveText("Level 1");
  await page.locator(".level-option", { hasText: "Level 3: I know it" }).click();
  await expect(page.locator("#level")).toBeHidden();
  await expect(italy).toHaveClass("known");
  await expectCounts(page, "3", "0", "42");
  await expect(rowOf(page, "Europe")).toContainText("3 of 45 known");
  await expect(page.locator("#world-map")).toHaveAttribute("viewBox", view);
});

/** Returns a point inside a country, from the corner of its box, that is far from the dots of the others: they take the presses beside them. */
function findInside(shape) {
  return shape.evaluate((path) => {
    const box = path.getBoundingClientRect();
    const matrix = path.getScreenCTM();
    const others = [...document.querySelectorAll(`circle:not([data-country="${path.dataset.country}"])`)].map(({ cx, cy }) => ({
      x: cx.baseVal.value * matrix.a + matrix.e - box.x,
      y: cy.baseVal.value * matrix.d + matrix.f - box.y,
    }));
    for (let y = 0.1; y < 1; y += 0.02) {
      for (let x = 0.1; x < 1; x += 0.02) {
        const point = { x: box.width * x, y: box.height * y };
        const isInside = (dx, dy) => document.elementFromPoint(box.x + point.x + dx, box.y + point.y + dy) === path;
        if (others.some((other) => Math.hypot(other.x - point.x, other.y - point.y) < 12)) continue;
        if ([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([dx, dy]) => isInside(dx, dy))) return point;
      }
    }
    throw new Error("There is no place to press.");
  });
}

test("Very small countries can be seen and pressed", async ({ page }) => {
  await openMap(page);
  for (const [continent, code, country] of [
    ["Europe", "va", "Vatican City"],
    ["Oceania", "ki", "Kiribati"],
    ["North America", "bb", "Barbados"],
  ]) {
    await test.step(country, async () => {
      await page.locator(`#world-continents [value="${continent}"]`).click();
      const dot = page.locator(`circle[data-country="${code}"]`);
      await expect(dot).toBeVisible();
      await expect(dot).toHaveClass("new");
      await dot.click({ force: true }); // On a phone, the dots of the Caribbean cover each other.
      await expect(page.locator("#level-title")).toHaveText(country);
      await page.locator("#level-close").click();
    });
  }
});
