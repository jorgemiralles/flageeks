import { expect, test } from "@playwright/test";
import { startSite } from "./site.js";

/** A test with a server of its own, "site", which can lose the connection or publish another version. */
export const siteTest = test.extend({
  site: async ({}, use) => {
    const site = await startSite();
    await use(site);
    await site.stop();
  },
  baseURL: ({ site }, use) => use(site.url),
});

/** The code and the name of every country. */
export const NAMES = {
  ad: "Andorra", al: "Albania", ar: "Argentina", at: "Austria", ba: "Bosnia and Herzegovina", be: "Belgium",
  bg: "Bulgaria", by: "Belarus", ch: "Switzerland", cy: "Cyprus", cz: "Czechia", de: "Germany", dk: "Denmark",
  ee: "Estonia", es: "Spain", fi: "Finland", fr: "France", gb: "United Kingdom", gh: "Ghana", gr: "Greece",
  hr: "Croatia", hu: "Hungary", ie: "Ireland", is: "Iceland", it: "Italy", li: "Liechtenstein", lt: "Lithuania",
  lu: "Luxembourg", lv: "Latvia", mc: "Monaco", md: "Moldova", me: "Montenegro", mk: "North Macedonia",
  mt: "Malta", nl: "Netherlands", no: "Norway", pl: "Poland", pt: "Portugal", ro: "Romania", rs: "Serbia",
  ru: "Russia", se: "Sweden", si: "Slovenia", sk: "Slovakia", sm: "San Marino", ua: "Ukraine", va: "Vatican City",
  ag: "Antigua and Barbuda", bb: "Barbados", bo: "Bolivia", br: "Brazil", bs: "Bahamas", bz: "Belize",
  ca: "Canada", cl: "Chile", co: "Colombia", cr: "Costa Rica", cu: "Cuba", dm: "Dominica",
  do: "Dominican Republic", ec: "Ecuador", gd: "Grenada", gt: "Guatemala", gy: "Guyana", hn: "Honduras",
  ht: "Haiti", jm: "Jamaica", kn: "Saint Kitts and Nevis", lc: "Saint Lucia", mx: "Mexico", ni: "Nicaragua",
  pa: "Panama", pe: "Peru", py: "Paraguay", sr: "Suriname", sv: "El Salvador", tt: "Trinidad and Tobago",
  us: "United States", uy: "Uruguay", vc: "Saint Vincent and the Grenadines", ve: "Venezuela",
  ao: "Angola", bf: "Burkina Faso", bi: "Burundi", bj: "Benin", bw: "Botswana",
  cd: "Democratic Republic of the Congo", cf: "Central African Republic", cg: "Republic of the Congo",
  ci: "Ivory Coast", cm: "Cameroon", cv: "Cape Verde", dj: "Djibouti", dz: "Algeria", eg: "Egypt",
  er: "Eritrea", et: "Ethiopia", ga: "Gabon", gm: "Gambia", gn: "Guinea", gq: "Equatorial Guinea",
  gw: "Guinea-Bissau", ke: "Kenya", km: "Comoros", lr: "Liberia", ls: "Lesotho", ly: "Libya", ma: "Morocco",
  mg: "Madagascar", ml: "Mali", mr: "Mauritania", mu: "Mauritius", mw: "Malawi", mz: "Mozambique",
  na: "Namibia", ne: "Niger", ng: "Nigeria", rw: "Rwanda", sc: "Seychelles", sd: "Sudan", sl: "Sierra Leone",
  sn: "Senegal", so: "Somalia", ss: "South Sudan", st: "São Tomé and Príncipe", sz: "Eswatini", td: "Chad",
  tg: "Togo", tn: "Tunisia", tz: "Tanzania", ug: "Uganda", za: "South Africa", zm: "Zambia", zw: "Zimbabwe",
  ae: "United Arab Emirates", af: "Afghanistan", am: "Armenia", az: "Azerbaijan", bd: "Bangladesh", bh: "Bahrain",
  bn: "Brunei", bt: "Bhutan", cn: "China", ge: "Georgia", id: "Indonesia", il: "Israel", in: "India", iq: "Iraq",
  ir: "Iran", jo: "Jordan", jp: "Japan", kg: "Kyrgyzstan", kh: "Cambodia", kp: "North Korea", kr: "South Korea",
  kw: "Kuwait", kz: "Kazakhstan", la: "Laos", lb: "Lebanon", lk: "Sri Lanka", mm: "Myanmar", mn: "Mongolia",
  mv: "Maldives", my: "Malaysia", np: "Nepal", om: "Oman", ph: "Philippines", pk: "Pakistan", ps: "Palestine",
  qa: "Qatar", sa: "Saudi Arabia", sg: "Singapore", sy: "Syria", th: "Thailand", tj: "Tajikistan", tl: "East Timor",
  tm: "Turkmenistan", tr: "Turkey", uz: "Uzbekistan", vn: "Vietnam", ye: "Yemen",
  au: "Australia", fj: "Fiji", fm: "Micronesia", ki: "Kiribati", mh: "Marshall Islands", nr: "Nauru",
  nz: "New Zealand", pg: "Papua New Guinea", pw: "Palau", sb: "Solomon Islands", to: "Tonga", tv: "Tuvalu",
  vu: "Vanuatu", ws: "Samoa",
};

/** Opens the menu screen from the home screen. */
export async function openMenu(page) {
  await page.locator("#menu-button").click();
  await expect(page.locator("#menu")).toBeVisible();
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

/** From the home screen, opens the cards of Learn without changing the choice of continents and flags. */
export async function openLearn(page) {
  await page.locator("#learn-button").click();
  await page.locator("#learn-start-button").click();
}

/** From Learn, opens the front of the card of a country with the search, without going through the others. */
export async function openCountry(page, name) {
  await page.locator("#search-button").click();
  await page.locator("#search-box").fill(name);
  await page.locator("#search-results button", { has: page.getByText(name, { exact: true }) }).click();
  await expect(page.locator("#country-name")).toHaveText(name);
  await expect(page.locator("#card-front")).not.toHaveAttribute("inert");
}

/** Returns the country of a flag, from the path of its file. */
export const countryOf = (src) => NAMES[src.match(/^assets\/flags\/(\w+)\.svg$/)[1]];

/** Returns the country of the flag shown, and the names on the buttons. */
export async function readQuestion(page) {
  const src = await page.locator("#quiz-flag").getAttribute("src");
  return { country: countryOf(src), options: await page.locator(".quiz-option:not([hidden])").allTextContents() };
}

/** Returns the country in the question, and the countries of the flags. */
export async function readFlagQuestion(page) {
  const text = await page.locator("#quiz-question").textContent();
  const sources = await page.locator(".quiz-option img").evaluateAll((images) => images.map((image) => image.getAttribute("src")));
  return { country: text.match(/^Which is the flag of (.+)\?$/)[1], options: sources.map(countryOf) };
}
