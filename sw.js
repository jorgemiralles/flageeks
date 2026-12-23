// Service worker: keeps a copy of the app's files, so the app opens without a connection.
// With a connection, files always come from the network first.

const CACHE = "flageeks";

// Everything needed to open the app. Add new stylesheets and modules here.
// The flags, maps and photos are saved by js/pwa.js.
const APP_FILES = [
  "./",
  "css/styles.css",
  "js/app.js",
  "js/countries.js",
  "js/flip.js",
  "js/images.js",
  "js/language.js",
  "js/pwa.js",
  "js/quiz.js",
  "js/search.js",
  "js/slide.js",
  "js/sound.js",
  "js/spanish.js",
  "js/texts.js",
  "js/theme.js",
  "js/version.js",
  "js/versions.js",
  "js/wikipedia.js",
  "manifest.webmanifest",
  "assets/icons/icon.svg",
  "assets/icons/icon-180.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
];

async function saveAppFiles() {
  const cache = await caches.open(CACHE);
  await cache.addAll(APP_FILES.map((file) => new Request(file, { cache: "no-cache" })));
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

self.addEventListener("install", (event) => event.waitUntil(saveAppFiles()));

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { method, url } = event.request;
  // js/version.js asks for the published versions with "?latest=": they aren't part of the saved app.
  if (url.includes("?latest=")) return;
  if (method === "GET" && url.startsWith(self.registration.scope)) event.respondWith(respond(event));
});
