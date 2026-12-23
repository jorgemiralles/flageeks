import { COUNTRIES } from "./countries.js";
import { getLanguage, getTexts, translate } from "./language.js";
import { SPANISH } from "./spanish.js";

const dialog = document.getElementById("search");
const form = document.getElementById("search-form");
const box = document.getElementById("search-box");
const continents = document.getElementById("search-continents");
const count = document.getElementById("search-count");
const results = document.getElementById("search-results");

let choose = () => {};

/** Takes out the accents, the capital letters and the extra spaces. */
const simplify = (text) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim().replace(/\s+/g, " ");

/** Says whether a word of the value starts with the text, which is already simplified. */
const matches = (value, text) => ` ${simplify(value)}`.includes(` ${text}`);

/** Returns the countries of the continent, or of all of them if it is empty, with a name or a capital that matches, in either language. */
function findCountries(search, chosen) {
  const text = simplify(search);
  const language = getLanguage();
  return COUNTRIES.filter(
    ({ name, capital, continent }) =>
      (!chosen || continent === chosen) &&
      [name, SPANISH.name[name] ?? name, capital, SPANISH.capital[capital] ?? capital].some((value) => matches(value, text)),
  )
    .map((country) => {
      const name = translate("name", country.name);
      return { country, name, nameMatches: matches(name, text) };
    })
    // The names that match in the current language go first.
    .sort((a, b) => b.nameMatches - a.nameMatches || a.name.localeCompare(b.name, language))
    .map(({ country }) => country);
}

function createContinent({ value, text }) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "continent";
  input.value = value;
  label.append(input, text);
  return label;
}

/** Shows the continents in the current language, with "All" first and chosen. */
function renderContinents() {
  const names = [...new Set(COUNTRIES.map(({ continent }) => continent))]
    .map((value) => ({ value, text: translate("continent", value) }))
    .sort((a, b) => a.text.localeCompare(b.text, getLanguage()));
  const all = { value: "", text: getTexts().allContinents };
  continents.replaceChildren(continents.querySelector("legend"), ...[all, ...names].map(createContinent));
  continents.querySelector("input").checked = true;
}

function createResult(country) {
  const name = translate("name", country.name);
  const capital = translate("capital", country.capital);
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.code = country.code;
  button.setAttribute("aria-label", `${name}, ${capital}`);
  const flag = document.createElement("img");
  flag.src = country.flag;
  flag.alt = getTexts().flagOf(name);
  const nameText = document.createElement("span");
  nameText.className = "result-name";
  nameText.textContent = name;
  const capitalText = document.createElement("span");
  capitalText.className = "result-capital";
  capitalText.textContent = capital;
  button.append(flag, nameText, capitalText);
  item.append(button);
  return item;
}

function renderResults() {
  const countries = findCountries(box.value, continents.querySelector(":checked").value);
  count.textContent = getTexts().countryCount(countries.length);
  results.replaceChildren(...countries.map(createResult));
  results.scrollTop = 0;
}

function chooseResult(button) {
  dialog.close();
  choose(button.dataset.code);
}

export function openSearch() {
  box.value = "";
  renderContinents();
  dialog.showModal();
  renderResults(); // After showModal(), because a hidden list can't scroll to its top.
}

export const isSearchOpen = () => dialog.open;

/** Sets the function that receives the code of the chosen country. */
export function onChoose(callback) {
  choose = callback;
}

box.addEventListener("input", renderResults);
continents.addEventListener("change", renderResults);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const first = results.querySelector("button");
  if (simplify(box.value) && first) chooseResult(first);
});
results.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) chooseResult(button);
});
// The on-screen keyboard covers the end of the list: scrolling hides it.
results.addEventListener("touchmove", () => box.blur(), { passive: true });
document.getElementById("search-close").addEventListener("click", () => dialog.close());
// The contents cover the whole dialog, so a click on the dialog itself is on the backdrop.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
