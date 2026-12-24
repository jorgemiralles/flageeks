import { getLanguage, getTexts } from "./language.js";
import { VERSIONS } from "./versions.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const WAIT_ON_RETURN = MINUTE; // Coming back to the app often doesn't look for a new version each time.
const WAIT_ON_SCREEN = 10 * MINUTE;
const TIMER = 30 * SECOND; // Also the wait after a failed request.
const LONGEST_REQUEST = 10 * SECOND;
const LONGEST_UPDATE = MINUTE;

const [current] = VERSIONS;

// The date has no time, so it is midnight UTC: another time zone could show the day before.
const createFormat = (locale) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });

const FORMATS = { en: createFormat("en-US"), es: createFormat("es-ES") };

const footer = document.getElementById("version"); // Hidden when the home screen isn't shown.
const versionText = document.getElementById("version-text");
const updateText = document.getElementById("update-text");
const updateButton = document.getElementById("update-button");
const checkButton = document.getElementById("check-button");
const newsButton = document.getElementById("news-button");
const dialog = document.getElementById("news");
const list = document.getElementById("news-list");

let newer = []; // The published versions that are newer than the open one, from the newest.
let lastLook = Date.now();
let failed = false; // The last request failed, so the app looks again soon.
let asked = false; // "Check for updates" has been pressed, so versions without news are offered too.
let message = ""; // The key of the text that answers "Check for updates", or nothing.
let updating = ""; // "updating" or "updateFailed" after "Update" is pressed, or nothing.

const formatDate = (date) => FORMATS[getLanguage()].format(new Date(date));

function renderVersion() {
  const texts = getTexts();
  versionText.textContent = texts.version(current.version, formatDate(current.date));
  const ready = message !== "checking" && newer.some(({ news }) => news || asked);
  updateText.textContent = updating ? texts[updating] : ready ? texts.versionReady(newer[0].version) : (texts[message] ?? "");
  updateText.hidden = !updateText.textContent;
  updateButton.hidden = !ready && !updating;
}

/** Fails when the time for a request has passed. */
const stopWaiting = (time) =>
  new Promise((_, reject) => setTimeout(() => reject(new Error("No answer")), time));

/** Loads the published versions and compares them with the open one. */
async function findUpdate() {
  try {
    // With another address each time, because the browser never loads the same module twice.
    const { VERSIONS: published } = await Promise.race([
      import(`./versions.js?latest=${Date.now()}`),
      stopWaiting(LONGEST_REQUEST),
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
  if (message === "checking" || updating === "updating") return;
  asked = true;
  updating = "";
  message = "checking";
  renderVersion();
  await findUpdate();
  message = failed ? "checkFailed" : "latest"; // A newer version is shown instead of these.
  renderVersion();
}

/** Waits until a worker is installed. It can save files before it is active. */
const waitForWorker = (worker) =>
  new Promise((resolve, reject) => {
    const look = () => {
      if (worker.state === "redundant") reject(new Error("Not installed"));
      else if (worker.state !== "installing") resolve();
    };
    worker.addEventListener("statechange", look);
    look();
  });

/** Asks the worker to save the latest version, and fails if it can't. */
async function downloadUpdate(registration) {
  // The worker has the list of files, so the new one goes first.
  await registration.update();
  const worker = registration.installing ?? registration.waiting ?? registration.active;
  await waitForWorker(worker);
  const saved = await new Promise((resolve) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = ({ data }) => resolve(data);
    worker.postMessage("update", [port2]);
  });
  if (!saved) throw new Error("Not saved");
}

/** Downloads the new version and opens it. */
async function updateNow() {
  if (updating === "updating") return;
  updating = "updating";
  renderVersion();
  try {
    // Without a worker nothing is saved, so loading the page again is enough.
    const registration = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
    if (registration) await Promise.race([downloadUpdate(registration), stopWaiting(LONGEST_UPDATE)]);
    updating = "";
    // Loading the page would end a quiz. The new version is saved, so it opens the next time.
    if (!footer.hidden) location.reload();
  } catch {
    updating = "updateFailed";
  }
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
updateButton.addEventListener("click", updateNow);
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
findUpdate(); // The app opens with the saved version, which can be an old one.
