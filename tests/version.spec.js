// The most important scenario in specs/version/version.feature, with the same name and values.
// The texts are written out on purpose: importing them from js/ would hide wrong ones.
import { expect, test } from "@playwright/test";
import { openSettings } from "./helpers.js";

test("The home page shows the version and its date", async ({ page }) => {
  for (const { language, text } of [
    { language: "en", text: "Version 0.2 · Updated December 22, 2026" },
    { language: "es", text: "Versión 0.2 · Actualizada el 22 de diciembre de 2026" },
  ]) {
    await test.step(language, async () => {
      await page.goto("./");
      await openSettings(page);
      await page.locator("#language-select").selectOption(language);
      await page.reload();
      await expect(page.locator("#version")).toHaveText(text);
      await expect(page.locator("#version")).toBeInViewport({ ratio: 1 });
    });
  }
});
