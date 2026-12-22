import { SPANISH } from "./spanish.js";
import { TEXTS } from "./texts.js";

const STORAGE_KEY = "flageeks-language";

const root = document.documentElement;
const picker = document.getElementById("language-select");

/** Returns "en" or "es". The script in the head of index.html sets the first one. */
export const getLanguage = () => root.lang;

export const getTexts = () => TEXTS[getLanguage()];

/** Returns a value of countries.js in the current language. Values without a translation stay as they are. */
export function translate(field, value) {
  return getLanguage() === "es" ? (SPANISH[field][value] ?? value) : value;
}

/** Sets the texts that are in index.html. */
function renderTexts() {
  const texts = getTexts();
  for (const element of document.querySelectorAll("[data-text]")) {
    element.textContent = texts[element.dataset.text];
  }
  for (const element of document.querySelectorAll("[data-label]")) {
    element.setAttribute("aria-label", texts[element.dataset.label]);
  }
  for (const element of document.querySelectorAll("[data-placeholder]")) {
    element.placeholder = texts[element.dataset.placeholder];
  }
  for (const element of document.querySelectorAll("[data-title]")) {
    element.title = texts[element.dataset.title];
  }
  root.dataset.translated = ""; // The stylesheet can show the page now.
}

picker.addEventListener("change", () => {
  root.lang = picker.value;
  renderTexts();
  // Storage can be blocked: the language still changes, but isn't remembered.
  try {
    localStorage.setItem(STORAGE_KEY, picker.value);
  } catch {}
});

picker.value = getLanguage();
renderTexts();
