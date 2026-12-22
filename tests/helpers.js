import { expect, test } from "@playwright/test";

/** Opens the settings menu of the home screen, if it isn't open yet. */
export async function openSettings(page) {
  const menu = page.locator("#settings-menu");
  if (!(await menu.isVisible())) await page.locator("#settings-button").click();
  await expect(menu).toBeVisible();
}

/** Presses an arrow. Phones hide the arrows from view, so there it uses the keyboard instead of a click. */
export async function pressArrow(page, id) {
  const arrow = page.locator(id);
  if (test.info().project.use.isMobile) await arrow.press("Enter");
  else await arrow.click();
}

/**
 * Turns the card over the way people do: a tap on a phone, a click on a computer.
 * It presses near the top corner, because the names further down are links, which open instead.
 */
export async function tapCard(page) {
  const side = page.locator("#card-front:not([inert]), #card-back:not([inert])");
  const position = { x: 16, y: 16 };
  if (test.info().project.use.isMobile) await side.tap({ position });
  else await side.click({ position });
}
