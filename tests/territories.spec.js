// The most important scenarios in specs/territories/territories.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { openCountry, tapCard } from "./helpers.js";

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

/** Shows that the back of the card has these territories: those with their own flag, and the others. */
async function expectTerritories(page, own, same) {
  await expect(page.locator("#territories")).toBeVisible();
  await expect(page.locator("#territories-list a")).toHaveText(own);
  const flags = page.locator("#territories-list img");
  await expect(flags).toHaveCount(own.length);
  for (const [index, name] of own.entries()) {
    await expect(flags.nth(index)).toHaveAttribute("alt", `Flag of ${name}`);
  }
  await flags.evaluateAll((images) => Promise.all(images.map((image) => image.decode()))); // Fails if one can't be loaded.
  await expect(page.locator("#same-flag-list a")).toHaveText(same);
  await expect(page.locator("#same-flag-title")).toBeVisible({ visible: same.length > 0 });
}

test("The back of the France card ends with its territories", async ({ page }) => {
  await page.goto("./");
  await page.locator("#learn-button").click();
  await openCountry(page, "France");
  await tapCard(page);
  await expect(page.locator("#territories-title")).toHaveText("Territories");
  await expectTerritories(
    page,
    ["French Polynesia", "Martinique", "New Caledonia"],
    [
      "French Guiana", "Guadeloupe", "Mayotte", "Réunion", "Saint Barthélemy", "Saint Martin",
      "Saint Pierre and Miquelon", "Wallis and Futuna",
    ],
  );
  await expect(page.locator("#same-flag-title")).toHaveText("With the flag of France");
});

test("Every other country with territories shows them too", async ({ page }) => {
  const examples = [
    { name: "Denmark", own: ["Faroe Islands", "Greenland"], same: [] },
    { name: "Netherlands", own: ["Aruba", "Curaçao", "Sint Maarten"], same: ["Caribbean Netherlands"] },
    {
      name: "United Kingdom",
      own: [
        "Anguilla", "Bermuda", "British Virgin Islands", "Cayman Islands", "Falkland Islands", "Gibraltar", "Guernsey",
        "Isle of Man", "Jersey", "Montserrat", "Pitcairn Islands", "Turks and Caicos Islands",
      ],
      same: ["Saint Helena, Ascension and Tristan da Cunha"],
    },
    {
      name: "United States",
      own: ["American Samoa", "Guam", "Northern Mariana Islands", "Puerto Rico", "United States Virgin Islands"],
      same: [],
    },
    { name: "Australia", own: ["Christmas Island", "Cocos (Keeling) Islands", "Norfolk Island"], same: [] },
    { name: "New Zealand", own: ["Tokelau"], same: [] },
  ];
  await page.goto("./");
  await page.locator("#learn-button").click();
  for (const { name, own, same } of examples) {
    await test.step(name, async () => {
      await openCountry(page, name);
      await tapCard(page);
      await expectTerritories(page, own, same);
    });
  }
});
