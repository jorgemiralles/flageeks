import { getLanguage, getTexts } from "./language.js";

const VERSION = "0.3.0";
const UPDATED = "2026-12-22"; // The day this version was published.

// The date has no time, so it is midnight UTC: another time zone could show the day before.
const createFormat = (locale) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });

const FORMATS = { en: createFormat("en-US"), es: createFormat("es-ES") };

const footer = document.getElementById("version");

function renderVersion() {
  const date = FORMATS[getLanguage()].format(new Date(UPDATED));
  footer.textContent = getTexts().version(VERSION, date);
}

// js/language.js is imported first, so its listener has already set the language.
document.getElementById("language-select").addEventListener("change", renderVersion);

renderVersion();
