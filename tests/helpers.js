import { test } from "@playwright/test";

/** Presses an arrow. Phones hide the arrows from view, so there it uses the keyboard instead of a click. */
export async function pressArrow(page, id) {
  const arrow = page.locator(id);
  if (test.info().project.use.isMobile) await arrow.press("Enter");
  else await arrow.click();
}
