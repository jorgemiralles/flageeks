# Technical Specification: Update the App and See What's New

**User story:** [`update.feature`](./update.feature)

**Builds on:** [`specs/version/spec.md`](../version/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md), [`specs/search/spec.md`](../search/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

This feature adds, to the footer of the home screen:

- **Automatic updates:** when a newer version has been published, the app downloads it and opens it by itself.
- A **message** while it updates.
- A **Check for updates** button, always there, which looks for a newer version at once. If it finds one, of any type, it says so and shows an **Update** button. Otherwise it says what happened.
- The **Update** button is also shown when the app couldn't update by itself.
- A **What's new** button, always there, which opens a dialog with the changes of each version.

The app opens with the saved version, without waiting for the network ([`specs/pwa/spec.md`](../pwa/spec.md)), and looks for a new one at once. The new version is opened only on the home screen and with no dialog open, so a card, a quiz or a text is never lost.

### Out of scope

A message on the other screens, notifications when the app is closed, updating while the app is closed, a setting to turn automatic updates off, and opening What's new by itself after an update.

## 2. HTML structure (`index.html`)

The footer keeps its id, and the text of the version moves to a paragraph inside it:

```html
<footer id="version">
  <div id="update" role="status">
    <p id="update-text" hidden></p>
    <button id="update-button" type="button" data-text="update" hidden>Update</button>
  </div>
  <p id="version-text"></p>
  <div id="version-buttons">
    <button id="check-button" type="button" data-text="check">Check for updates</button>
    <button id="news-button" type="button" data-text="news">What's new</button>
  </div>
</footer>
```

The dialog goes after `#search`:

```html
<dialog id="news" aria-labelledby="news-title">
  <div id="news-panel">
    <h2 id="news-title" data-text="news">What's new</h2>
    <button id="news-close" type="button" data-text="close" autofocus>Close</button>
    <div id="news-list" role="region" aria-labelledby="news-title" tabindex="0"></div>
  </div>
</dialog>
```

Each version in the list is made in JavaScript. The mark is only on the versions that are newer than the open one:

```html
<section>
  <h3>Version 0.10.0 <span class="news-mark">New</span></h3>
  <p class="news-date">December 23, 2026</p>
  <ul>
    <li>…</li>
  </ul>
</section>
```

## 3. Data

### Versions (`js/versions.js`)

A new module that exports `VERSIONS`, from the newest to the oldest. The first one is the version of the app, so `VERSION` and `UPDATED` are no longer in `js/version.js`.

```js
export const VERSIONS = [
  { version: "0.8.1", date: "2026-12-23" }, // Nothing that people can notice.
  {
    version: "0.8.0",
    date: "2026-12-23",
    news: {
      en: ["Continent of each country on the Learn screen"],
      es: ["Continente de cada país en la pantalla Aprender"],
    },
  },
  // …
];
```

- `news` has the changes that people can notice, and every fix that they need, even if most of them would not notice the problem, with the same number of texts in both languages. A version without any, such as one with only tests or documentation, has no `news`: it isn't in the list and shows no message of its own, but the app installs it like the rest.
- The module has only data and imports nothing, because the app loads the published one again to compare it.

The changes come from the messages of the git tags. `0.2` had none, so the list starts at `0.3.0`:

| Version | Date | English | Spanish |
|---|---|---|---|
| 0.8.0 | 2026-12-23 | Continent of each country on the Learn screen | Continente de cada país en la pantalla Aprender |
| 0.7.3 | 2026-12-22 | The Quiz button on the home screen is violet | El botón Test de la pantalla de inicio es violeta |
| 0.7.2 | 2026-12-22 | The flag of the previous country is no longer shown while the next one loads, and the next flag is ready sooner | Ya no se ve la bandera del país anterior mientras se carga la siguiente, que además está lista antes |
| 0.7.1 | 2026-12-22 | The Home and Search buttons are icons | Los botones Inicio y Buscar son iconos |
| 0.7.0 | 2026-12-22 | Search on the Learn screen: find a country by its name or its capital, in English or Spanish, and open its card | Búsqueda en la pantalla Aprender: encuentra un país por su nombre o su capital, en inglés o en español, y abre su tarjeta |
| 0.6.1 | 2026-12-22 | After an update, the installed app no longer mixes files of the old and the new version | Después de una actualización, la aplicación instalada ya no mezcla archivos de la versión antigua y de la nueva |
| 0.6.0 | 2026-12-22 | Quiz: guess the country of a random flag from four options | Test: adivina de qué país es una bandera al azar entre cuatro opciones |
| 0.5.0 | 2026-12-22 | Moving to another country from the back of a card shows the back of the next one, at the same section | Al cambiar de país desde el reverso de una tarjeta, se ve el reverso de la siguiente, en la misma sección |
| 0.4.2 | 2026-12-22 | The front of each card ends at its own contents, instead of being as tall as the back | El anverso de cada tarjeta termina donde acaba su contenido, en lugar de ser tan alto como el reverso |
| 0.4.1 | 2026-12-22 | The version at the bottom of the home screen is visible on phones without scrolling | La versión, al final de la pantalla de inicio, se ve en el móvil sin desplazarse |
| 0.4.0 | 2026-12-22 | Map of the main religion on every card, with its share of the population | Mapa de la religión principal en cada tarjeta, con su porcentaje de la población |
| 0.3.0 | 2026-12-22 | Government section with the head of state and the head of government | Sección Gobierno, con el jefe de Estado y el jefe de Gobierno |
| | | Menu screen with the language and theme settings | Pantalla de menú con los ajustes de idioma y tema |
| | | Country name above the flag | Nombre del país encima de la bandera |

### Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `versionReady(version)` | Version 0.10.0 is ready | La versión 0.10.0 está lista |
| `update` | Update | Actualizar |
| `check` | Check for updates | Buscar actualizaciones |
| `checking` | Checking… | Buscando… |
| `updating` | Updating… | Actualizando… |
| `updateFailed` | Couldn't update. Try again with a connection | No se ha podido actualizar. Inténtalo con conexión |
| `latest` | You have the latest version | Tienes la última versión |
| `checkFailed` | Couldn't check. Try again with a connection | No se ha podido comprobar. Inténtalo con conexión |
| `news` | What's new | Novedades |
| `versionName(version)` | Version 0.10.0 | Versión 0.10.0 |
| `newMark` | New | Nueva |

`close` is the one of the search.

## 4. Behaviour

### Looking for a new version

The app imports the published list again, with a different address each time so that the browser doesn't reuse the module it has: ``import(`./versions.js?latest=${Date.now()}`)``.

- The versions before the open one in that list are newer. If the open one isn't in the list, nothing is newer.
- When there is a newer version of any type, with or without `news`, the app updates to the newest one. After **Check for updates**, it offers it with the **Update** button instead.
- If the request fails, or has no answer in 10 seconds, nothing changes, and the app looks again in 30 seconds. A phone often has no connection yet when it wakes up.

The `updatefound` event of the service worker isn't used, because it needs a change in `sw.js`, and most versions don't change that file.

| When | Condition |
|---|---|
| The app opens | Always |
| The app comes back to the screen (`visibilitychange`) | At least 1 minute after it was opened or last looked |
| The app stays on the screen (`setInterval`, every 30 seconds) | At least 10 minutes after it was opened or last looked, or the last request failed |

The servers of GitHub Pages ignore the `?latest=` in the address, and can keep a file for 10 minutes. So the app, and **Check for updates** too, can only find a new version when those servers give the new file.

Only a request that succeeds counts as a look. The timer compares the time instead of waiting 10 minutes, because phones pause timers while the app is in the background.

### Checking with the button

**Check for updates** looks at once, without the waits above, and always answers in `#update-text`: `checking` while it waits, and then `versionReady` with the **Update** button, `latest` or `checkFailed`. Pressing it again while it waits, or while the app updates, does nothing. The button isn't disabled, because that would lose the focus.

The next automatic look that succeeds removes `latest` and `checkFailed`, which could be out of date by then. If the person hasn't pressed **Update**, that look installs the version.

### Updating

The app does this by itself when an automatic look finds a newer version. **Update** does the same. Only one update runs at a time.

1. Change the message to `updating`.
2. `registration.update()`, so that the browser looks for a new `sw.js`. If there is one, wait until it is installed: it has the list of files of the new version.
3. Send `"update"` to that worker, or to the active one if there is no new one. A worker that is installed but not active yet can do it too. It downloads all the files and saves them together, and answers whether it could.
4. Read the saved `js/versions.js`, and check that it has the newer version. Just after a deployment, the servers of GitHub can still give the old file. Loading the page would then open the old version, which would update again, without end.
5. Reload the page, which now opens with the new files. If the home screen isn't shown or a dialog is open, wait until the person is on the home screen without a dialog. If they close the app before, the new version opens the next time.

If a step fails, or a minute passes, the message is `updateFailed`, with the **Update** button. The app tries again at its next look, so that a bad connection doesn't download the files every 30 seconds.

Without a worker, because the browser blocks it, nothing is saved and the app already opens with the published files. It doesn't reload by itself, because the browser can reuse files for 10 minutes, and the page could load again and again. The message is `versionReady`, and **Update** reloads the page.

Versions 0.21.0 to 0.25.1 still need their **Update** button once, because the code that updates is the one that is saved. The `"update"` message of `sw.js` stays the same, so they can.

### `js/version.js`

| Function | Responsibility |
|---|---|
| `renderVersion()` | Write the version and its date to `#version-text`, and the message to `#update-text`, in the current language. Show or hide the message and its button. |
| `findUpdate(install)` | Look for a new version and keep the newer ones. If there is one, update, or only show `versionReady` when `install` is false. |
| `checkNow()` | Show `checking`, call `findUpdate(false)`, and show what it found. |
| `downloadUpdate()` | Steps 2 to 4 of "Updating". |
| `updateNow(pressed)` | Show `updating`, call `downloadUpdate()`, and then `openUpdate()` or show `updateFailed`. |
| `openUpdate()` | Reload the page if the new version is saved, the home screen is shown and no dialog is open. |
| `renderNews()` | Fill `#news-list` with the versions that have `news`, the newer ones first, with their mark, and then the ones of the app. |

| Trigger | Action |
|---|---|
| Module loads | `renderVersion()` and `findUpdate()` |
| `change` on `#language-select` | `renderVersion()` |
| `visibilitychange`, every 30 seconds | `findUpdate()`, with the conditions above |
| Click `#check-button` | `checkNow()` |
| Click `#update-button` | `updateNow(true)`, which reloads the page when there is no worker |
| `#version` is shown (`MutationObserver` on `hidden`), or a dialog closes | `openUpdate()` |
| Click `#news-button` | `renderNews()`, `showModal()`, and the list at its top |
| Click `#news-close`, or on the backdrop | Close the dialog |
| Escape, or the back gesture on Android | Close the dialog, which the browser does by itself |

### `sw.js`

- `APP_FILES` includes `js/versions.js`, and `APP_FILE_COUNT` in `tests/pwa.spec.js` goes up by one.
- Requests with `?latest=` in their address aren't answered by the worker, so they are never saved. Saving them would add a file to the cache each time.

### Publishing a version

In "Versions" in `AGENTS.md`, step 1 changes: instead of setting `VERSION` and `UPDATED`, add the new version at the top of `VERSIONS`, with its `news` in both languages if people can notice the change. The message of the tag has the same English texts. The project structure in `AGENTS.md` also gets `js/versions.js`.

### Scenario mapping

| Scenario in `update.feature` | Satisfied by |
|---|---|
| The app updates when I open it | `findUpdate()` when the module loads → `updateNow()` → `openUpdate()` |
| The app updates when I come back to it | `visibilitychange` → `findUpdate()` |
| The app updates while it stays on the screen | `setInterval` → `findUpdate()` |
| A version without anything new for me is installed too | `findUpdate()` doesn't look at `news` |
| The connection is slow to return when I come back | a failed request → `setInterval` → `findUpdate()` |
| The update takes a while | `updateNow()`, `updating` |
| The update never interrupts me | the conditions of `openUpdate()`, and its two triggers |
| The update fails | `updateNow()`, `updateFailed`; the worker saves all the files or none |
| A failed update is tried again without me | the next `findUpdate()` |
| The app never opens again and again | step 4 of "Updating" |
| My browser doesn't let the app save files | `versionReady`, when there is no worker |
| Checking for a new version myself | click on `#check-button` → `checkNow()`; click on `#update-button` → `updateNow(true)` |
| The check finds any type of version | `findUpdate()` doesn't look at `news` |
| I check and I have the latest version | `checkNow()`, `latest` |
| I check without a connection | `checkNow()`, `checkFailed` |
| The check takes a while | `checking`, and the limit of 10 seconds in `findUpdate()` |
| The latest version shows no message | no versions before the open one |
| Seeing what's new | `renderNews()` |
| Seeing what's new before I update | `renderNews()` with the newer versions; `.news-mark` |
| Versions without anything new for me are not in the list | `renderNews()` skips versions without `news` |
| Closing what's new | the triggers above; `showModal()` returns the focus |
| What's new is in Spanish | `news.es`, section 3 and the date formats of `js/version.js` |
| Everything works without a connection | `js/versions.js` in `APP_FILES`; a failed request changes nothing |
| Looking for a new version doesn't change the saved app | the worker ignores `?latest=` |
| The messages don't move the home page | the rows of the body in section 5 |
| The message and the buttons fit on a small phone | section 5 |

### Tests

In `tests/update.spec.js`: "The app updates when I come back to it", "Checking for a new version myself", with a version without `news`, which also checks that the look isn't saved and that the message doesn't move the home page, and "The update never interrupts me", with the quiz, because a reload there would lose the test. The tests give the app their own `js/versions.js`, with the versions of the story, so they don't change with each release. In `tests/pwa.spec.js`, "The connection fails while the app updates" finds the version with **Check for updates** and presses **Update**. In `tests/version.spec.js`, the text is in `#version-text`.

## 5. Styling (`css/styles.css`)

- **Footer:** centred, from top to bottom: the message with its button, the version, and **Check for updates** beside **What's new**, in a row that wraps on a narrow window. The message and its button are in a row that wraps on a narrow window. Without a message, that row takes no space. With any message, there are 0.75rem below it.
- **Place of the home page:** the messages never move it. A first row in the grid of the body sets its distance from the top only with the height of the window, `max(0px, min(50% - 12.5rem, 100% - 30.5rem))`. 12.5rem is half the height of the home page and a footer without a message. 30.5rem is that height when the version and the buttons take two lines each, on a narrow phone, so that the page doesn't scroll there without a message. So the page looks centred, and the message uses the empty space above the version. Where that space is too short, as on a phone 320 pixels wide, the message pushes the version down, and the body scrolls. If the height of the home page changes, change these values too.
- **Update:** a rounded button in `--right`, the green of the right answers in the quiz, with `--on-right` text. It is smaller than **Learn** and **Quiz**, and doesn't have their colours. A new variable, `--right-hover`, is its colour under the pointer.
- **Check for updates** and **What's new:** only text, in `--accent`, underlined. All the buttons are at least 44px high.
- **Dialog:** the same panel, sizes and backdrop as the search. Only the list scrolls. Under 480px it fills the window.
- **Mark:** small text in `--on-accent` on `--accent`, with rounded corners.

## 6. Accessibility

- `#update` is a status, so the message is announced if it appears while the home screen is open.
- `showModal()` keeps the focus inside the dialog, and closing returns it to `#news-button`.
- `#news-list` can take the focus, so it scrolls with the keyboard in every browser.
- The mark is text, so it doesn't depend on its colour.
