// Checks the data and the files of every country at once, without opening their cards.
import { expect, test } from "@playwright/test";
import { readdir } from "node:fs/promises";
import { COUNTRIES } from "../js/countries.js";
import { LOOKS } from "../js/looks.js";
import { WORLD } from "../js/world.js";
import { NAMES } from "./helpers.js";

test.skip(({ isMobile }) => isMobile, "The files are the same on every screen, so once is enough.");

/** Lists the pictures of a folder. The names keep their capital letters, as on GitHub Pages. */
async function listPictures(folder) {
  const files = await readdir(new URL(`../assets/${folder}/`, import.meta.url));
  return files.filter((file) => file !== "license.txt").map((file) => `assets/${folder}/${file}`);
}

/** Returns the photos of the leaders and the famous people of a country. Some people have none. */
function photosOf({ headOfState, leader, famous = [] }) {
  return [...(headOfState?.people ?? []), ...leader.people, ...famous].flatMap(({ photo }) => photo ?? []);
}

test("Every country has its data and its pictures", async ({ page }) => {
  await test.step("The countries and the paths of their flags and maps", () => {
    const expected = Object.entries(NAMES).map(([code, name]) => ({
      code,
      name,
      flag: `assets/flags/${code}.svg`,
      map: `assets/maps/${code}.svg`,
      peoples: `assets/maps/${code}-peoples.svg`,
      religions: `assets/maps/${code}-religions.svg`,
    }));
    const actual = COUNTRIES.map(({ code, name, flag, map, peoples, religions }) => ({
      code, name, flag, map, peoples: peoples.map, religions: religions.map,
    }));
    const byCode = (a, b) => a.code.localeCompare(b.code);
    expect(actual.sort(byCode)).toEqual(expected.sort(byCode));
  });

  await test.step("The colours of each flag, from tools/looks.js", () => {
    expect(Object.keys(LOOKS).sort()).toEqual(Object.keys(NAMES).sort());
    for (const [code, look] of Object.entries(LOOKS)) expect(look, code).toMatch(/^[wkrmoygbc]{96}$/);
  });

  await test.step("The world map, from tools/maps.py", () => {
    expect(Object.keys(WORLD.countries).sort()).toEqual(Object.keys(NAMES).sort());
    expect(Object.keys(WORLD.views).sort()).toEqual([...new Set(COUNTRIES.map(({ continent }) => continent))].sort());
    for (const { code, continent } of COUNTRIES) {
      const { x, y, size, path } = WORLD.countries[code];
      if (size >= 3) expect(path, code).toMatch(/^M\d/); // A smaller one is always a dot, so its shape can be empty.
      const [left, top, width, height] = WORLD.views[continent];
      expect(x > left && x < left + width && y > top && y < top + height, `${code} is in the view of ${continent}`).toBe(true);
    }
  });

  const pictures = new Set(
    COUNTRIES.flatMap((country) => [
      country.flag, country.map, country.peoples.map, country.religions.map, ...photosOf(country),
      ...(country.territories ?? []).flatMap(({ flag }) => flag ?? []),
    ]),
  );

  await test.step("The files are those of the data, with none missing and none left over", async () => {
    const files = (await Promise.all(["flags", "maps", "leaders", "famous"].map(listPictures))).flat();
    expect([...pictures].sort()).toEqual(files.sort());
  });

  await test.step("The browser can show all of them", async () => {
    // An empty page of the site, so that the app doesn't download the same files at the same time.
    await page.route("**/empty.html", (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
    await page.goto("empty.html");
    const broken = await page.evaluate(async (paths) => {
      const left = [...paths];
      const failed = [];
      const loadNext = async () => {
        while (left.length > 0) {
          const path = left.shift();
          const image = new Image();
          image.src = path;
          await image.decode().catch(() => failed.push(path));
        }
      };
      await Promise.all(Array.from({ length: 8 }, loadNext));
      return failed;
    }, [...pictures]);
    expect(broken).toEqual([]);
  });
});
