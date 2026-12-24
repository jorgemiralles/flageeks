import { COUNTRIES } from "./countries.js";
import { getLanguage, getTexts, translate } from "./language.js";

function createOption(name, { value, text }) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.value = value;
  label.append(input, text);
  return label;
}

/** Fills a group with the continents in the current language, after "All", whose value is empty, and chooses one. */
export function renderContinents(fieldset, chosen) {
  const names = [...new Set(COUNTRIES.map(({ continent }) => continent))]
    .map((value) => ({ value, text: translate("continent", value) }))
    .sort((a, b) => a.text.localeCompare(b.text, getLanguage()));
  const options = [{ value: "", text: getTexts().allContinents }, ...names];
  // Each group needs its own name, or choosing in one would clear the other.
  fieldset.replaceChildren(fieldset.querySelector("legend"), ...options.map((option) => createOption(fieldset.id, option)));
  for (const input of fieldset.querySelectorAll("input")) input.checked = input.value === chosen;
}

/** Returns the chosen continent of a group, which is empty for all of them. */
export const getContinent = (fieldset) => fieldset.querySelector(":checked").value;
