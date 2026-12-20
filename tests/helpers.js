import { test } from "@playwright/test";

/** Presses an arrow. Phones hide the arrows from view, so there it uses the keyboard instead of a click. */
export async function pressArrow(page, id) {
  const arrow = page.locator(id);
  if (test.info().project.use.isMobile) await arrow.press("Enter");
  else await arrow.click();
}

/** Turns the card over the way people do: a tap on a phone, a click on a computer. */
export async function tapCard(page) {
  const side = page.locator("#card-front:not([inert]), #card-back:not([inert])");
  if (test.info().project.use.isMobile) await side.tap();
  else await side.click();
}
