import { COUNTRIES } from "./countries.js";
import "./theme.js";

const home = document.getElementById("home");
const learn = document.getElementById("learn");
const flag = document.getElementById("flag");
const countryName = document.getElementById("country-name");
const countryCapital = document.getElementById("country-capital");
const countryPopulation = document.getElementById("country-population");
const populationYear = document.getElementById("population-year");
const position = document.getElementById("position");

const populationFormat = new Intl.NumberFormat("en-US");

let currentIndex = 0;

function render() {
  const country = COUNTRIES[currentIndex];
  flag.src = country.flag;
  flag.alt = `Flag of ${country.name}`;
  countryName.textContent = country.name;
  countryCapital.textContent = country.capital;
  countryPopulation.textContent = populationFormat.format(country.population);
  populationYear.textContent = `${country.censusYear} census`;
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
