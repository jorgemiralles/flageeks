import { getLanguage, getTexts } from "./language.js";
import { VERSIONS } from "./versions.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const WAIT_ON_RETURN = MINUTE; // Coming back to the app often doesn't look for a new version each time.
const WAIT_ON_SCREEN = 10 * MINUTE;
const TIMER = 30 * SECOND; // Also the wait after a failed request.
const LONGEST_REQUEST = 10 * SECOND;

const [current] = VERSIONS;

// The date has no time, so it is midnight UTC: another time zone could show the day before.
const createFormat = (locale) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });

const FORMATS = { en: createFormat("en-US"), es: createFormat("es-ES") };

const versionText = document.getElementById("version-text");
const updateText = document.getElementById("update-text");
const updateButton = document.getElementById("update-button");
const checkButton = document.getElementById("check-button");
const newsButton = document.getElementById("news-button");
const dialog = document.getElementById("news");
const list = document.getElementById("news-list");

let newer = []; // The published versions that are newer than the open one, from the newest.
let lastLook = Date.now(); // The app has just been opened, so it is the latest version.
let failed = false; // The last request failed, so the app looks again soon.
let asked = false; // "Check for updates" has been pressed, so versions without news are offered too.
let message = ""; // The key of the text that answers "Check for updates", or nothing.

const formatDate = (date) => FORMATS[getLanguage()].format(new Date(date));

function renderVersion() {
  const texts = getTexts();
  versionText.textContent = texts.version(current.version, formatDate(current.date));
  const ready = message !== "checking" && newer.some(({ news }) => news || asked);
  updateText.textContent = ready ? texts.versionReady(newer[0].version) : (texts[message] ?? "");
  updateText.hidden = !updateText.textContent;
  updateButton.hidden = !ready;
}

/** Fails when the time for a request has passed. */
const stopWaiting = () =>
  new Promise((_, reject) => setTimeout(() => reject(new Error("No answer")), LONGEST_REQUEST));

/** Loads the published versions and compares them with the open one. */
async function findUpdate() {
  try {
    // With another address each time, because the browser never loads the same module twice.
    const { VERSIONS: published } = await Promise.race([
      import(`./versions.js?latest=${Date.now()}`),
      stopWaiting(),
    ]);
    lastLook = Date.now();
    failed = false;
    message = "";
    // If the open version isn't in the list, nothing is newer.
    newer = published.slice(0, Math.max(0, published.findIndex(({ version }) => version === current.version)));
    renderVersion();
  } catch {
    failed = true; // There is no connection, which is common when a phone has just woken up.
  }
}

/** Looks for a new version at once, and always says what it found. */
async function checkNow() {
  if (message === "checking") return;
  asked = true;
  message = "checking";
  renderVersion();
  await findUpdate();
  message = failed ? "checkFailed" : "latest"; // A newer version is shown instead of these.
  renderVersion();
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
  if (!document.hidden && Date.now() - lastLook >= WAIT_ON_RETURN) findUpdate();
});
// It compares the time instead of waiting 10 minutes, because phones pause timers in the background.
setInterval(() => {
  if (!document.hidden && (failed || Date.now() - lastLook >= WAIT_ON_SCREEN)) findUpdate();
}, TIMER);

checkButton.addEventListener("click", checkNow);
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
