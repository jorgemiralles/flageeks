import { getLanguage, getTexts } from "./language.js";
import { VERSIONS } from "./versions.js";

const HOUR = 60 * 60 * 1000;
const SHORTEST_WAIT = 10 * 60 * 1000; // Coming back to the app often doesn't look for a new version each time.

const [current] = VERSIONS;

// The date has no time, so it is midnight UTC: another time zone could show the day before.
const createFormat = (locale) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });

const FORMATS = { en: createFormat("en-US"), es: createFormat("es-ES") };

const versionText = document.getElementById("version-text");
const updateText = document.getElementById("update-text");
const updateButton = document.getElementById("update-button");
const newsButton = document.getElementById("news-button");
const dialog = document.getElementById("news");
const list = document.getElementById("news-list");

let newer = []; // The published versions that are newer than the open one, from the newest.
let lastLook = Date.now(); // The app has just been opened, so it is the latest version.

const formatDate = (date) => FORMATS[getLanguage()].format(new Date(date));

function renderVersion() {
  const texts = getTexts();
  versionText.textContent = texts.version(current.version, formatDate(current.date));
  const ready = newer.some(({ news }) => news);
  updateText.textContent = ready ? texts.versionReady(newer[0].version) : "";
  updateText.hidden = !ready;
  updateButton.hidden = !ready;
}

/** Loads the published versions and compares them with the open one. */
async function findUpdate() {
  try {
    // With another address each time, because the browser never loads the same module twice.
    const { VERSIONS: published } = await import(`./versions.js?latest=${Date.now()}`);
    lastLook = Date.now();
    // If the open version isn't in the list, nothing is newer.
    newer = published.slice(0, Math.max(0, published.findIndex(({ version }) => version === current.version)));
    renderVersion();
  } catch {} // There is no connection: the app looks again the next time.
}

function createVersion({ version, date, news }) {
  const texts = getTexts();
  const section = document.createElement("section");
  const name = document.createElement("h3");
  name.textContent = texts.versionName(version);
  if (newer.some((other) => other.version === version)) {
    const mark = document.createElement("span");
    mark.className = "news-mark";
    mark.textContent = texts.newMark;
    name.append(" ", mark);
  }
  const day = document.createElement("p");
  day.className = "news-date";
  day.textContent = formatDate(date);
  const changes = document.createElement("ul");
  for (const text of news[getLanguage()]) {
    const change = document.createElement("li");
    change.textContent = text;
    changes.append(change);
  }
  section.append(name, day, changes);
  return section;
}

function renderNews() {
  list.replaceChildren(...[...newer, ...VERSIONS].filter(({ news }) => news).map(createVersion));
}

// js/language.js is imported first, so its listener has already set the language.
document.getElementById("language-select").addEventListener("change", renderVersion);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && Date.now() - lastLook >= SHORTEST_WAIT) findUpdate();
});
setInterval(() => {
  if (!document.hidden) findUpdate();
}, HOUR);

updateButton.addEventListener("click", () => location.reload());
newsButton.addEventListener("click", () => {
  renderNews();
  dialog.showModal();
  list.scrollTop = 0; // After showModal(), because a hidden list can't scroll to its top.
});
document.getElementById("news-close").addEventListener("click", () => dialog.close());
// The contents cover the whole dialog, so a click on the dialog itself is on the backdrop.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderVersion();
