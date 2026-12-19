import { COUNTRIES } from "./countries.js";
import "./theme.js";

const home = document.getElementById("home");
const learn = document.getElementById("learn");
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
const position = document.getElementById("position");

const populationFormat = new Intl.NumberFormat("en-US");
const hdiFormat = new Intl.NumberFormat("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const gdpFormat = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

let currentIndex = 0;

function render() {
  const country = COUNTRIES[currentIndex];
  flag.src = country.flag;
  flag.alt = `Flag of ${country.name}`;
  countryName.textContent = country.name;
  countryCapital.textContent = country.capital;
  countryPopulation.textContent = populationFormat.format(country.population);
  populationYear.textContent = `${country.censusYear} census`;
  countryLanguage.textContent = country.language;
  countryReligion.textContent = country.religion;
  countryCurrency.textContent = `${country.currency} (${country.currencyCode})`;
  countryHdi.textContent = hdiFormat.format(country.hdi);
  hdiYear.textContent = country.hdiYear;
  countryGdp.textContent = gdpFormat.format(country.gdpPerCapita);
  gdpYear.textContent = country.gdpYear;
  position.textContent = `${currentIndex + 1} / ${COUNTRIES.length}`;
}

function showLearn() {
  home.hidden = true;
  learn.hidden = false;
  currentIndex = 0;
  render();
}

function move(step) {
  currentIndex = (currentIndex + step + COUNTRIES.length) % COUNTRIES.length;
  render();
}

document.getElementById("learn-button").addEventListener("click", showLearn);
document.getElementById("prev").addEventListener("click", () => move(-1));
document.getElementById("next").addEventListener("click", () => move(1));

document.addEventListener("keydown", (event) => {
  if (learn.hidden) return;
  // The arrow keys change the option in the theme picker.
  if (event.target.id === "theme-select") return;
  // Leave browser shortcuts such as Alt+Left (back) alone.
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
});
