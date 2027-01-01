import { COUNTRIES } from "./countries.js";
import { getLanguage, getTexts, translate } from "./language.js";
import { WORLD } from "./world.js";

const SVG = "http://www.w3.org/2000/svg";

function createOption(type, name, { value, text }) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = type;
  input.name = name;
  input.value = value;
  label.append(input, text);
  return label;
}

/** Fills a group with the continents in the current language, after "All", whose value is empty. */
function fill(fieldset, type, isChosen) {
  const names = [...new Set(COUNTRIES.map(({ continent }) => continent))]
    .map((value) => ({ value, text: translate("continent", value) }))
    .sort((a, b) => a.text.localeCompare(b.text, getLanguage()));
  const options = [{ value: "", text: getTexts().allContinents }, ...names];
  // Each group needs its own name, or choosing in one would clear the other.
  fieldset.replaceChildren(
    fieldset.querySelector("legend"),
    ...options.map((option) => createOption(type, fieldset.id, option)),
  );
  for (const input of fieldset.querySelectorAll("input")) input.checked = isChosen(input.value);
}

/** Fills a group where only one continent can be chosen, or all of them, and chooses one. */
export function renderContinents(fieldset, chosen) {
  fill(fieldset, "radio", (value) => value === chosen);
}

/** Returns the chosen continent of a group, which is empty for all of them. */
export const getContinent = (fieldset) => fieldset.querySelector(":checked").value;

/** Fills a group where several continents can be chosen. The list of those chosen is empty for all of them. */
export function renderContinentChoices(fieldset, chosen) {
  fill(fieldset, "checkbox", (value) => (value === "" ? chosen.length === 0 : chosen.includes(value)));
}

/** Draws the countries of a continent, or those of the whole world if it is empty. */
function createShape(continent) {
  const countries = COUNTRIES.filter((country) => !continent || country.continent === continent);
  const shape = document.createElementNS(SVG, "svg");
  const path = document.createElementNS(SVG, "path");
  shape.setAttribute("viewBox", (continent ? WORLD.views[continent] : [0, 0, ...WORLD.size]).join(" "));
  shape.setAttribute("aria-hidden", "true");
  path.setAttribute("d", countries.map(({ code }) => WORLD.countries[code].path).join(""));
  shape.append(path);
  return shape;
}

/** The same as renderContinentChoices(), with the shape of each continent, its name and a place for its number. */
export function renderContinentTiles(fieldset, chosen) {
  renderContinentChoices(fieldset, chosen);
  for (const input of fieldset.querySelectorAll("input")) {
    const name = document.createElement("span");
    name.textContent = input.value ? translate("continent", input.value) : getTexts().wholeWorld;
    input.parentElement.replaceChildren(input, createShape(input.value), name, " ", document.createElement("small"));
  }
}

/** Returns the list of chosen continents of a group, which is empty for all of them. */
export const getContinentChoices = (fieldset) =>
  [...fieldset.querySelectorAll(":checked")].map(({ value }) => value).filter(Boolean);

/** Calls a function when the chosen continents change. "All" is chosen alone, and also when none or every one is. */
export function onContinentChoices(fieldset, callback) {
  fieldset.addEventListener("change", ({ target }) => {
    const [all, ...continents] = fieldset.querySelectorAll("input");
    const count = continents.filter(({ checked }) => checked).length;
    all.checked = target === all || count === 0 || count === continents.length;
    if (all.checked) for (const input of continents) input.checked = false;
    callback(getContinentChoices(fieldset));
  });
}
