import { COUNTRIES } from "./countries.js";
import { flip, showSide } from "./flip.js";
import { getLanguage, getTexts, translate } from "./language.js";
import { SPANISH } from "./spanish.js";
import { onSwipe, slide } from "./slide.js";
import { wikipediaUrl } from "./wikipedia.js";
import "./pwa.js";
import "./theme.js";

const home = document.getElementById("home");
const learn = document.getElementById("learn");
const card = document.querySelector(".card");
const flag = document.getElementById("flag");
const countryName = document.getElementById("country-name");
const countryCapital = document.getElementById("country-capital");
const countryPopulation = document.getElementById("country-population");
const populationYear = document.getElementById("population-year");
const countryLanguage = document.getElementById("country-language");
const countryReligion = document.getElementById("country-religion");
const countryCurrency = document.getElementById("country-currency");
const countryHdi = document.getElementById("country-hdi");
const hdiYear = document.getElementById("hdi-year");
const countryGdp = document.getElementById("country-gdp");
const gdpYear = document.getElementById("gdp-year");
const cardFront = document.getElementById("card-front");
const cardBack = document.getElementById("card-back");
const mapButton = document.getElementById("map-button");
const flagButton = document.getElementById("flag-button");
const mapCountryName = document.getElementById("map-country-name");
const leaderTitle = document.getElementById("president-label");
// One entry per person that a card can show: the first, and San Marino's second Captain Regent.
const leaderSlots = ["president", "second-leader"].map((prefix) => ({
  item: document.getElementById(prefix === "president" ? "country-president" : prefix),
  photo: document.getElementById(`${prefix}-photo`),
  space: document.getElementById(`${prefix}-photo-space`),
  name: document.getElementById(`${prefix}-name`),
}));
// One entry per kind of famous person, in the order shown.
const famousSlots = [
  ["sportsperson", "sportsperson"],
  ["movieStar", "movie-star"],
  ["famousPerson", "famous-person"],
].map(([role, id]) => ({
  role,
  label: document.getElementById(`${id}-label`),
  item: document.getElementById(id),
  photo: document.getElementById(`${id}-photo`),
  name: document.getElementById(`${id}-name`),
}));
const countryMap = document.getElementById("country-map");
const countryMapShape = document.getElementById("country-map-shape");
const countryMapNames = document.getElementById("country-map-names");
const peoples = document.getElementById("peoples");
const languagesMap = document.getElementById("languages-map");
const languagesMapShape = document.getElementById("languages-map-shape");
const regionsMap = document.getElementById("regions-map");
const regionsMapShape = document.getElementById("regions-map-shape");
const regionsMapNames = document.getElementById("regions-map-names");
const religions = document.getElementById("religions");
const religionsMaps = [
  ["religions", "nations", "nationsMap"],
  ["religions-regions", "regions", "englishRegionsMap"],
].map(([id, group, label]) => ({
  group,
  label,
  map: document.getElementById(`${id}-map`),
  shape: document.getElementById(`${id}-map-shape`),
  names: document.getElementById(`${id}-map-names`),
  rows: document.getElementById(`${id}-rows`),
}));

const createFormats = (locale) => ({
  population: new Intl.NumberFormat(locale),
  hdi: new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
  gdp: new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
  share: new Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 }),
});

const FORMATS = { en: createFormats("en-US"), es: createFormats("es-ES") };

let currentIndex = 0;

const TAP_DISTANCE = 10; // px a press can move and still turn the card

/** Shows a figure with its year, or that there is no data when the figure is null. */
function renderFigure(figure, yearLabel, format, value, year) {
  const hasData = value !== null;
  figure.textContent = hasData ? format.format(value) : getTexts().noData;
  yearLabel.textContent = hasData ? year : "";
  yearLabel.hidden = !hasData;
}

/** Writes a person's name as a link to their Wikipedia article, in a new tab. */
function setNameLink(span, person, name) {
  span.textContent = "";
  if (!person) return;
  const link = document.createElement("a");
  link.href = wikipediaUrl(person, getLanguage());
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = name;
  link.setAttribute("aria-label", `${name} ${getTexts().newTab}`);
  span.append(link);
}

/** Shows who leads the government: the title, and a photo and the name of each person. */
function renderLeader({ leader }) {
  const [first] = leader.people;
  const title = getLanguage() === "es" ? (SPANISH.titleOf[first.name] ?? translate("title", leader.title)) : leader.title;
  leaderTitle.textContent = title;
  leaderTitle.hidden = false;
  leaderSlots.forEach((slot, index) => {
    const person = leader.people[index];
    slot.item.hidden = !person;
    setNameLink(slot.name, person, person?.name);
    slot.photo.hidden = !person?.photo;
    slot.space.hidden = Boolean(!person || person.photo);
    slot.photo.alt = person?.photo ? getTexts().photoOf(person.name) : "";
    if (person?.photo) slot.photo.src = person.photo;
    else slot.photo.removeAttribute("src");
  });
}

/** Shows the famous people of the country, if it has any: a label, a photo and a name each. */
function renderFamous({ famous = [] }) {
  famousSlots.forEach((slot) => {
    const person = famous.find(({ role }) => role === slot.role);
    slot.label.hidden = !person;
    slot.item.hidden = !person;
    if (!person) {
      setNameLink(slot.name);
      slot.photo.alt = "";
      slot.photo.removeAttribute("src");
      return;
    }
    const name = translate("famousName", person.name);
    setNameLink(slot.name, person, name);
    slot.photo.alt = getTexts().photoOf(name);
    slot.photo.src = person.photo;
  });
}

/** Shows the maps of peoples, which only Spain has. Without them, the file isn't loaded. */
function renderPeoples(country) {
  peoples.hidden = !country.peoples;
  const uses = [
    [languagesMapShape, "languages"],
    [regionsMapShape, "regions"],
    [regionsMapNames, `regions-names-${getLanguage()}`],
  ];
  uses.forEach(([use, id]) => {
    if (country.peoples) use.setAttribute("href", `${country.peoples}#${id}`);
    else use.removeAttribute("href");
  });
  languagesMap.setAttribute("aria-label", country.peoples ? getTexts().languagesMap : "");
  regionsMap.setAttribute("aria-label", country.peoples ? getTexts().regionsMap : "");
}

/** Makes a row of a table of religions: the area, and the shares of each answer. */
function createReligionRow({ name, population, christian, none, other }) {
  const row = document.createElement("tr");
  const header = document.createElement("th");
  header.scope = "row";
  header.textContent = translate("area", name);
  row.append(header);
  for (const count of [christian, none, other]) {
    const cell = document.createElement("td");
    cell.textContent = FORMATS[getLanguage()].share.format(count / population);
    row.append(cell);
  }
  return row;
}

/** Shows the maps of religions, which only the United Kingdom has. Without them, the file isn't loaded. */
function renderReligions(country) {
  const data = country.religions;
  religions.hidden = !data;
  const areas = data && {
    nations: data.nations,
    regions: [...data.regions, ...data.nations.filter(({ name }) => name !== "England")],
  };
  for (const { group, label, map, shape, names, rows } of religionsMaps) {
    if (data) {
      shape.setAttribute("href", `${data.map}#${group}`);
      names.setAttribute("href", `${data.map}#${group}-names-${getLanguage()}`);
    } else {
      shape.removeAttribute("href");
      names.removeAttribute("href");
    }
    map.setAttribute("aria-label", data ? getTexts()[label] : "");
    rows.replaceChildren(...(data ? areas[group].map(createReligionRow) : []));
  }
}

/** Fills the back of the card. */
function renderMap(country) {
  const language = getLanguage();
  const texts = getTexts();
  const name = translate("name", country.name);
  const neighbours = country.neighbours.map((neighbour) => translate("name", neighbour));
  neighbours.sort((a, b) => a.localeCompare(b, language));
  mapCountryName.textContent = name;
  countryMapShape.setAttribute("href", `${country.map}#map`);
  countryMapNames.setAttribute("href", `${country.map}#names-${language}`);
  countryMap.setAttribute("aria-label", texts.mapOf(name, neighbours));
  renderLeader(country);
  renderFamous(country);
  renderPeoples(country);
  renderReligions(country);
}

function render() {
  const country = COUNTRIES[currentIndex];
  const texts = getTexts();
  const formats = FORMATS[getLanguage()];
  const name = translate("name", country.name);
  flag.src = country.flag;
  flag.alt = texts.flagOf(name);
  countryName.textContent = name;
  countryCapital.textContent = translate("capital", country.capital);
  countryPopulation.textContent = formats.population.format(country.population);
  populationYear.textContent = texts[country.populationSource](country.populationYear);
  countryLanguage.textContent = translate("language", country.language);
  countryReligion.textContent = translate("religion", country.religion);
  countryCurrency.textContent = `${translate("currency", country.currency)} (${country.currencyCode})`;
  renderFigure(countryHdi, hdiYear, formats.hdi, country.hdi, country.hdiYear);
  renderFigure(countryGdp, gdpYear, formats.gdp, country.gdpPerCapita, country.gdpYear);
  renderMap(country);
  const focusWasOnBack = cardBack.contains(document.activeElement);
  showSide(cardFront, cardBack);
  if (focusWasOnBack) mapButton.focus({ preventScroll: true });
}

function showMap() {
  flip(cardBack, cardFront, 1);
  flagButton.focus({ preventScroll: true });
}

function showFlag() {
  flip(cardFront, cardBack, -1);
  mapButton.focus({ preventScroll: true });
}

/** Turns the card over after a tap or a click anywhere on it. The buttons turn it themselves, and links open instead. */
function turnCard(event) {
  const start = pressStart;
  pressStart = null;
  if (event.target.closest(".flip-button, a")) return;
  if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > TAP_DISTANCE) return;
  // The focus stays where it is: moving it to the hidden button would show it.
  if (cardBack.inert) flip(cardBack, cardFront, 1);
  else flip(cardFront, cardBack, -1);
}

function showLearn() {
  home.hidden = true;
  learn.hidden = false;
  render();
}

function showHome() {
  learn.hidden = true;
  home.hidden = false;
}

function move(step) {
  currentIndex = (currentIndex + step + COUNTRIES.length) % COUNTRIES.length;
  slide(card, step, render);
}

document.getElementById("learn-button").addEventListener("click", showLearn);
document.getElementById("home-button").addEventListener("click", showHome);
// Where the last press on the card started, to tell a tap from a swipe, a drag or a text selection.
let pressStart = null;
card.addEventListener("pointerdown", (event) => {
  if (event.isPrimary) pressStart = { x: event.clientX, y: event.clientY };
});
card.addEventListener("click", turnCard);
mapButton.addEventListener("click", showMap);
flagButton.addEventListener("click", showFlag);
document.getElementById("prev").addEventListener("click", () => move(-1));
document.getElementById("next").addEventListener("click", () => move(1));
onSwipe(card, move);

document.addEventListener("keydown", (event) => {
  if (learn.hidden) return;
  // Leave browser shortcuts such as Alt+Left (back) alone.
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
});
