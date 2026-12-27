// Service worker: keeps a copy of the app's files, so the app opens without a connection.
// Opening the app gives the saved version. Then js/version.js looks for a newer one, and asks this worker to save it.

const APP_CACHE = "flageeks-app"; // The files below, all of the same version.
const PICTURE_CACHE = "flageeks"; // The flags, maps and photos. The same cache as in js/pwa.js.
const LIVE_SERVER_PORT = "5500"; // There, each change must be seen at once, so nothing comes from the saved copy.

// Everything needed to open the app. Add new stylesheets and modules here.
// The flags, maps and photos are saved by js/pwa.js.
const APP_FILES = [
  "./",
  "css/styles.css",
  "js/app.js",
  "js/backup.js",
  "js/continents.js",
  "js/countries.js",
  "js/difficulty.js",
  "js/flip.js",
  "js/images.js",
  "js/language.js",
  "js/looks.js",
  "js/points.js",
  "js/profile-window.js",
  "js/profiles.js",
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
  "js/world-map.js",
  "js/world.js",
  "manifest.webmanifest",
  "assets/icons/icon.svg",
  "assets/icons/icon-180.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
];

const PAGE = self.registration.scope;
const APP_URLS = new Set(APP_FILES.map((file) => new URL(file, PAGE).href));

const PICTURES = `${PAGE}assets/`;

// Shown from the saved copy first. The photos aren't here: a new leader has the same file name as the previous one,
// so the saved photo could be of another person.
const SAVED_FIRST = ["assets/flags/", "assets/maps/"].map((folder) => `${PAGE}${folder}`);

/** Saves the files of the latest version. If one of them fails, addAll() saves none, so two versions are never mixed. */
async function saveAppFiles() {
  const cache = await caches.open(APP_CACHE);
  await cache.addAll(APP_FILES.map((file) => new Request(file, { cache: "no-cache" })));
}

/** Up to version 0.20.0 the app's files were with the pictures. */
async function removeOldAppFiles() {
  const cache = await caches.open(PICTURE_CACHE);
  await Promise.all(APP_FILES.map((file) => cache.delete(file)));
}

/**
 * The browser installs a changed worker by itself, so a version that is already saved stays as it is.
 * There is no skipWaiting(): replacing the worker while a page loads makes some of its requests fail.
 */
async function install() {
  const cache = await caches.open(APP_CACHE);
  if (!(await cache.match(PAGE))) await saveAppFiles();
}

async function activate() {
  await removeOldAppFiles().catch(() => {}); // The previous worker needed them until now.
  await self.clients.claim();
}

/** Changes the saved version for the latest one, and answers whether it could. */
async function update(port) {
  const saved = await saveAppFiles().then(
    () => true,
    () => false,
  );
  port.postMessage(saved);
}

/** Gives a file of the saved version, and never a newer one. Without a saved version, it asks the network. */
async function findAppFile(request, file = request) {
  const cache = await caches.open(APP_CACHE).catch(() => undefined); // Storage can be blocked.
  return (await cache?.match(file).catch(() => undefined)) ?? fetch(request, { cache: "no-cache" });
}

async function savePicture(request, response) {
  // Storage can be full or blocked: the page still gets its file.
  try {
    const cache = await caches.open(PICTURE_CACHE);
    await cache.put(request, response);
  } catch {}
}

async function findPicture(request) {
  try {
    const cache = await caches.open(PICTURE_CACHE);
    return await cache.match(request);
  } catch {}
}

/** Gives the picture of the network, or the saved one if the connection fails or a newer version has removed it. */
async function askNetworkFirst(event) {
  const { request } = event;
  try {
    const response = await fetch(request);
    if (!response.ok) return (await findPicture(request)) ?? response;
    event.waitUntil(savePicture(request, response.clone()));
    return response;
  } catch (error) {
    const copy = await findPicture(request);
    if (copy) return copy;
    throw error;
  }
}

/** Downloads a file again and saves it, so that a change is shown the next time. */
async function updateCopy(request) {
  const response = await fetch(request).catch(() => undefined);
  if (response?.ok) await savePicture(request, response);
}

/** Gives the saved copy without waiting for the network, which can take seconds on a weak connection. */
async function showSavedFirst(event) {
  const copy = await findPicture(event.request);
  if (!copy) return askNetworkFirst(event);
  event.waitUntil(updateCopy(event.request));
  return copy;
}

self.addEventListener("install", (event) => event.waitUntil(install()));

self.addEventListener("activate", (event) => event.waitUntil(activate()));

self.addEventListener("message", (event) => {
  if (event.data === "update") event.waitUntil(update(event.ports[0]));
});

self.addEventListener("fetch", (event) => {
  const { method, mode, url } = event.request;
  // js/version.js asks for the published versions with "?latest=": they aren't part of the saved app.
  if (url.includes("?latest=")) return;
  if (method !== "GET" || !url.startsWith(PAGE) || self.location.port === LIVE_SERVER_PORT) return;
  const address = url.split(/[?#]/)[0];
  if (mode === "navigate") {
    // Another page, such as a file in specs/, is left to the browser.
    if (address === PAGE || address === `${PAGE}index.html`) event.respondWith(findAppFile(event.request, PAGE));
  } else if (APP_URLS.has(url) || !url.startsWith(PICTURES)) event.respondWith(findAppFile(event.request));
  else if (SAVED_FIRST.some((folder) => url.startsWith(folder))) event.respondWith(showSavedFirst(event));
  else event.respondWith(askNetworkFirst(event));
});
