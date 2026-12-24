// Service worker: keeps a copy of the app's files, so the app opens without a connection.
// With a connection, opening the app downloads its latest version first.

const CACHE = "flageeks";

// Everything needed to open the app. Add new stylesheets and modules here.
// The flags, maps and photos are saved by js/pwa.js.
const APP_FILES = [
  "./",
  "css/styles.css",
  "js/app.js",
  "js/backup.js",
  "js/continents.js",
  "js/countries.js",
  "js/flip.js",
  "js/images.js",
  "js/language.js",
  "js/points.js",
  "js/progress.js",
  "js/pwa.js",
  "js/quiz.js",
  "js/search.js",
  "js/slide.js",
  "js/sound.js",
  "js/spanish.js",
  "js/texts.js",
  "js/theme.js",
  "js/timer.js",
  "js/version.js",
  "js/versions.js",
  "js/wikipedia.js",
  "manifest.webmanifest",
  "assets/icons/icon.svg",
  "assets/icons/icon-180.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
];

const PAGE = self.registration.scope;
const APP_URLS = new Set(APP_FILES.map((file) => new URL(file, PAGE).href));

// Shown from the saved copy first. The photos aren't here: a new leader has the same file name as the previous one,
// so the saved photo could be of another person.
const SAVED_FIRST = ["assets/flags/", "assets/maps/"].map((folder) => `${PAGE}${folder}`);

/** Saves the files of the latest version. If one of them fails, addAll() saves none, so two versions are never mixed. */
async function saveAppFiles() {
  const cache = await caches.open(CACHE);
  await cache.addAll(APP_FILES.map((file) => new Request(file, { cache: "no-cache" })));
}

async function install() {
  await saveAppFiles();
  await self.skipWaiting();
}

async function saveCopy(request, response) {
  // Storage can be full or blocked: the page still gets its file.
  try {
    const cache = await caches.open(CACHE);
    await cache.put(request, response);
  } catch {}
}

async function findCopy(request) {
  const cache = await caches.open(CACHE);
  const copy = await cache.match(request);
  return copy ?? (request.mode === "navigate" ? cache.match("./") : undefined);
}

/**
 * Asks the network. GitHub Pages lets browsers reuse a file for 10 minutes, which would mix the files of two
 * versions, so "no-cache" asks each time whether it has changed. Flags, maps and photos can be reused.
 */
function askNetwork(request) {
  if (request.url.startsWith(`${self.registration.scope}assets/`)) return fetch(request);
  return fetch(request, { cache: "no-cache" });
}

/** Gives a file of the saved version, and never a newer one. Storage can be blocked: then it asks the network. */
async function findAppFile(request, file = request) {
  return (await findCopy(file).catch(() => undefined)) ?? askNetwork(request);
}

/** Opens the latest version, or the saved one when a file can't be downloaded. */
async function openApp(request) {
  await saveAppFiles().catch(() => {});
  return findAppFile(request, PAGE);
}

async function respond(event) {
  const { request } = event;
  try {
    const response = await askNetwork(request);
    if (response.ok) event.waitUntil(saveCopy(request, response.clone()));
    return response;
  } catch (error) {
    const copy = await findCopy(request).catch(() => undefined);
    if (copy) return copy;
    throw error;
  }
}

/** Downloads a file again and saves it, so that a change is shown the next time. */
async function updateCopy(request) {
  const response = await askNetwork(request).catch(() => undefined);
  if (response?.ok) await saveCopy(request, response);
}

/** Gives the saved copy without waiting for the network, which can take seconds on a weak connection. */
async function showSavedFirst(event) {
  const copy = await findCopy(event.request).catch(() => undefined);
  if (!copy) return respond(event);
  event.waitUntil(updateCopy(event.request));
  return copy;
}

self.addEventListener("install", (event) => event.waitUntil(install()));

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { method, mode, url } = event.request;
  // js/version.js asks for the published versions with "?latest=": they aren't part of the saved app.
  if (url.includes("?latest=")) return;
  if (method !== "GET" || !url.startsWith(PAGE)) return;
  const address = url.split(/[?#]/)[0];
  if (mode === "navigate" && (address === PAGE || address === `${PAGE}index.html`)) event.respondWith(openApp(event.request));
  else if (APP_URLS.has(url)) event.respondWith(findAppFile(event.request));
  else if (SAVED_FIRST.some((folder) => url.startsWith(folder))) event.respondWith(showSavedFirst(event));
  else event.respondWith(respond(event));
});
