import { COUNTRIES } from "./countries.js";
import { flip, showSide } from "./flip.js";
import { onSwipe, slide } from "./slide.js";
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
const countryNeighbours = document.getElementById("country-neighbours");
const countryMap = document.getElementById("country-map");
const countryMapShape = document.getElementById("country-map-shape");

const populationFormat = new Intl.NumberFormat("en-US");
const hdiFormat = new Intl.NumberFormat("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const gdpFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

let currentIndex = 0;

/** Shows a figure with its year, or "No data" when the figure is null. */
function renderFigure(figure, yearLabel, format, value, year) {
  const hasData = value !== null;
  figure.textContent = hasData ? format.format(value) : "No data";
  yearLabel.textContent = hasData ? year : "";
  yearLabel.hidden = !hasData;
}

/** Fills the back of the card. */
function renderMap(country) {
  mapCountryName.textContent = country.name;
  countryNeighbours.textContent = country.neighbours.join(", ") || "None";
  countryMapShape.setAttribute("href", `${country.map}#map`);
  countryMap.setAttribute("aria-label", `Map of ${country.name} and the surrounding area`);
}

function render() {
  const country = COUNTRIES[currentIndex];
  flag.src = country.flag;
  flag.alt = `Flag of ${country.name}`;
  countryName.textContent = country.name;
  countryCapital.textContent = country.capital;
  countryPopulation.textContent = populationFormat.format(country.population);
  populationYear.textContent = `${country.populationYear} ${country.populationSource}`;
  countryLanguage.textContent = country.language;
  countryReligion.textContent = country.religion;
  countryCurrency.textContent = `${country.currency} (${country.currencyCode})`;
  renderFigure(countryHdi, hdiYear, hdiFormat, country.hdi, country.hdiYear);
  renderFigure(countryGdp, gdpYear, gdpFormat, country.gdpPerCapita, country.gdpYear);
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
