# Technical Specification: Install and Offline Use

**User story:** [`pwa.feature`](./pwa.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md) and [`specs/map/spec.md`](../map/spec.md). Only the changes are described here.

## 1. Overview

This feature turns the app into a progressive web app:

- A **web app manifest** and **icons**, so browsers can install it and open it in its own window.
- A **service worker** that keeps a copy of the app's files, so it opens without a connection.
- All flags and maps are saved on the first visit, including those not seen yet.
- Opening the app, with or without a connection, always gives the saved version at once. With a connection, the app then downloads a newer one by itself and opens it. This is the same in the installed app and in a browser tab, because both use the same worker. When it does so is in [`specs/update/spec.md`](../update/spec.md).

The screens don't change.

### Out of scope

An install button inside the app (each browser has its own), an "offline" message, push notifications, background sync, and a time limit for the photos on slow connections: their saved copy is used only when a request fails.

## 2. Files

| File | Purpose |
|---|---|
| `manifest.webmanifest` | Name, icons and window mode. |
| `sw.js` | Service worker. It must be at the root, because a worker only controls pages in its own folder and below. |
| `js/pwa.js` | Registers the worker and saves the flags and maps. |
| `assets/icons/icon.svg` | Master artwork and browser tab icon. |
| `assets/icons/icon-180.png` | Home screen icon on iOS, which doesn't accept SVG. |
| `assets/icons/icon-192.png`, `assets/icons/icon-512.png` | Icons for the manifest. |

**Artwork:** a white waving flag on a pole, over an accent blue `#2f5bea` background that fills the whole square. The flag stays inside the central circle that is 80% of the width, so systems that crop icons never cut it. The PNG files are exported from the SVG once and committed.

## 3. Manifest (`manifest.webmanifest`)

```json
{
  "name": "Flageeks",
  "short_name": "Flageeks",
  "description": "Learn the flags of the world.",
  "lang": "en",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "background_color": "#f4f6fb",
  "icons": [
    { "src": "assets/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "assets/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "assets/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

- Paths are relative to the manifest, so they work under `/flageeks/` and at the root of Live Server.
- `background_color` is the splash screen colour. A manifest can't use CSS variables or follow the theme, so it repeats the light `--bg`.
- There is no `theme_color`: a fixed colour would clash with the other theme.

## 4. HTML structure (`index.html`)

In `<head>`, replacing the empty icon `<link rel="icon" href="data:,">`:

```html
<link rel="icon" href="assets/icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icons/icon-180.png">
<link rel="manifest" href="manifest.webmanifest">
```

## 5. Behaviour

### Cache

There are two caches. Cache storage is shared by every site on `jorgemiralles.github.io`, so the app only opens these and never lists or deletes others.

| Cache | Contents |
|---|---|
| `flageeks-app` | `APP_FILES`, all of the same version. Only the first visit and an update write to it. |
| `flageeks` | The flags, maps and photos. |

Up to version 0.20.0 everything was in `flageeks`. The first worker with two caches finds `flageeks-app` empty, so it saves the latest version there, and removes the old app files from `flageeks` when it becomes active. Until then, the old worker still updates the app each time it opens.

### `sw.js`

A classic script, not a module, because module workers don't work in older versions of the supported browsers. It is the second exception to the single module entry point.

It starts with `APP_FILES`, the relative paths of everything needed to open the app: `./`, the stylesheet, every module in `js/`, the manifest and the icons. A new stylesheet or module must be added to this list.

| Event | Action |
|---|---|
| `install` | If no version is saved, save `APP_FILES`, asking for them with `cache: "no-cache"`. The browser installs a changed `sw.js` by itself, so a new worker must leave the saved version as it is, and work with it. It becomes active when the app is closed. There is no `skipWaiting()`, because replacing the worker while a page loads makes some of its requests fail. |
| `activate` | Remove the app files of version 0.20.0 or older from `flageeks`, then `clients.claim()`, so the page of the first visit also works if the connection is lost. |
| `message`, `"update"` | Download all the `APP_FILES` with `cache: "no-cache"` and save them together. If one of them fails, none is saved. Answer `true` or `false` on the port of the message. |
| `fetch`, the page | Return the saved page. Ask the network only if there is none. |
| `fetch`, another file outside `assets/`, or one of the `APP_FILES` | Return the saved copy, which is of the same version as the page. Ask the network only if there is none. It doesn't look at `APP_FILES` only, because the saved version can have a module that a newer worker no longer lists. |
| `fetch`, a flag or a map | Return the saved copy at once, then ask the network for the file and save it, so a change is shown the next time. If there is no saved copy, do the same as with the rest. |
| `fetch`, a photo | Ask the network. If the response is OK, save a copy and return it. If it isn't, or the request fails, return the saved copy, or else the response or the network error. A photo that a new version has removed is still shown in the old one. |
| `fetch`, the rest | Requests that aren't `GET`, are outside the app's scope or open another page, such as a file in `specs/`, are left to the browser. So are all of them on port 5500, the one of Live Server: there, each save must be seen at once. |

`index.html` and `./?x=1` also give the saved `./`.

### `js/pwa.js`

A new module, imported by `js/app.js` with `import "./pwa.js";`. It exports nothing.

| Function | Responsibility |
|---|---|
| `saveImages()` | Add to the cache the `flag` and the `map` of every country in `COUNTRIES` that aren't there yet. The flags go first, and the rest starts when they are done, so that nothing slows down the first cards. |
| `saveInTurns()` | Save the maps and photos four at a time (`DOWNLOADS`). All at once, they would share the connection with the flag on the screen, which then took more than 10 seconds on a slow connection. One that fails doesn't stop the rest: it is tried again on the next visit. |

When the module loads, it registers `sw.js` and calls `saveImages()`. Both run on every visit with a connection, so the images of countries added later are saved without changing `sw.js`. An image whose artwork changes is saved again when it is shown.

### Flags and maps, and photos

Asking the network first made people wait for flags that were already on their device: a weak connection doesn't fail, it only takes seconds to answer. So flags and maps are shown from the saved copy, and a corrected one is seen the second time.

Photos still ask the network first. The photo of a leader keeps its file name when the leader changes, so the saved copy could show the previous person next to the name of the new one after an update.

An update doesn't touch the pictures: there are more than a thousand, and downloading them again with each version would use too much data. So a corrected flag, map or photo can be seen before the update.

If the browser has no service workers, or blocks them or the cache, the error is ignored: the app works as before, only with a connection.

### Scenario mapping

| Scenario in `pwa.feature` | Satisfied by |
|---|---|
| The app can be installed | `manifest.webmanifest` (`name`, `icons`), linked from `index.html` |
| The installed app opens in its own window | `start_url` and `display: "standalone"` |
| The app opens without a connection after one visit | `install` saves `APP_FILES`; `fetch` falls back to the cache |
| Flags and maps I have never seen are shown without a connection | `saveImages()`; `clients.claim()` |
| Saved flags don't wait for a slow connection | `showSavedFirst()` |
| A corrected flag is shown the next time | `updateCopy()` |
| The first flags don't wait for all the maps and photos | `saveInTurns()` |
| Opening the app never waits for a new version | `findAppFile()` gives the saved copy; `install()` leaves a saved version as it is; `js/version.js` updates it afterwards |
| The files of two versions are never mixed | `cache: "no-cache"` in `saveAppFiles()`; `findAppFile()` |
| The connection fails while the app updates | `cache.addAll()` saves all the files or none |
| The app works when its files cannot be saved | errors ignored in `js/pwa.js` |

A phone that has just woken up often fails its first request and answers the next ones. Asking for each file on its own could then give the old page with new code, which would stop while it starts, so no button would work.

GitHub Pages lets browsers reuse a file for 10 minutes. With `no-cache`, the browser asks each time whether the file has changed, and downloads it only if it has. Without the worker, on the first visit or when it is blocked, that limit still applies. It also applies to the files in `assets/`, which hardly ever change and would make the cards slower.
