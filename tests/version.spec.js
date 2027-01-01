// The most important scenario in specs/version/version.feature, with the same name and values.
// The texts are written out on purpose: importing them from js/ would hide wrong ones.
import { expect, test } from "@playwright/test";
import { openMenu } from "./helpers.js";

test("The home page shows the version and its date", async ({ page }) => {
  for (const { language, text } of [
    { language: "en", text: "Version 0.39.0 · Updated January 1, 2027" },
    { language: "es", text: "Versión 0.39.0 · Actualizada el 1 de enero de 2027" },
  ]) {
    await test.step(language, async () => {
      await page.goto("./");
      await openMenu(page);
      await page.locator("#language-select").selectOption(language);
      await page.reload();
      await expect(page.locator("#version-text")).toHaveText(text);
      await expect(page.locator("#version-text")).toBeInViewport({ ratio: 1 });
      expect(await page.evaluate(() => document.body.scrollHeight - document.body.clientHeight)).toBe(0); // Nothing to scroll.
    });
  }
});
