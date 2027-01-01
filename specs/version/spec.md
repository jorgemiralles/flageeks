# Technical Specification: Version of the App

**User story:** [`version.feature`](./version.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/language/spec.md`](../language/spec.md) and [`specs/pwa/spec.md`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **footer** at the bottom of the home screen only, with the version of the app and the date it was updated, in the current language.
- A **git tag** with the same number after a `v`, `v0.36.2`, on the commit of `main` that publishes it.

There is no build step, so the version and the date are written by hand in one place, `js/versions.js`, and change only with a new version. A push to `main` that isn't a new version leaves them as they are.

### Out of scope

A link to the release on GitHub. The list of changes and the message when there is a new version are in [`specs/update/spec.md`](../update/spec.md).

## 2. HTML structure (`index.html`)

After `<main>`, in `<body>`, so that it is the footer of the page for screen readers:

```html
<footer id="version">
  <p id="version-text"></p>
</footer>
```

The paragraph is empty until `js/version.js` fills it, so the version isn't repeated in the HTML. The rest of the footer is in [`specs/update/spec.md`](../update/spec.md).

## 3. Data

### Version (`js/versions.js`)

The first one in `VERSIONS` is the version of the app:

```js
export const VERSIONS = [
  { version: "0.36.2", date: "2026-12-31" }, // The day this version was published.
  // …
];
```

### Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `version(version, date)` | Version 0.36.2 · Updated December 31, 2026 | Versión 0.36.2 · Actualizada el 31 de diciembre de 2026 |

The date is formatted with `Intl.DateTimeFormat`, with `dateStyle: "long"`, in `en-US` and `es-ES` like the figures. An ISO date without a time is midnight UTC, so the format uses `timeZone: "UTC"`: otherwise it would show the day before in America.

## 4. Behaviour

### `js/version.js`

A new module, imported by `js/app.js` with `import "./version.js";`. It exports nothing.

| Function | Responsibility |
|---|---|
| `renderVersion()` | Write the text to `#version-text`, in the current language. |

| Trigger | Action |
|---|---|
| Module loads | `renderVersion()` |
| `change` on `#language-select` | `renderVersion()`. It runs after the listener of `js/language.js`, which sets the language, because that module is imported first. |

In `js/app.js`, `showLearnChoice()` and `showMenu()` hide `#version`, and `showHome()` shows it.

In `sw.js`, `APP_FILES` includes `js/version.js`, and `APP_FILE_COUNT` in `tests/pwa.spec.js` goes up by one.

### Scenario mapping

| Scenario in `version.feature` | Satisfied by |
|---|---|
| The home page shows the version and its date | `renderVersion()`; the body grid in section 5 |
| The version changes language at once | `change` on `#language-select` |
| The date is the same everywhere | `timeZone: "UTC"` |
| The version is only on the home page | `showLearnChoice()`, `showMenu()` and `showHome()` |
| The version is shown without a connection | `js/version.js` in `APP_FILES` |
| The version is visible on a phone without scrolling | the fixed body in section 5 |
| The version fits on a small phone | the text wraps; section 5 |

## 5. Styling (`css/styles.css`)

- **Page:** the body grid has two rows, `1fr auto`: `main` stays centred in the first, and the footer is at the bottom. The home screen has another row above them, described in [`specs/update/spec.md`](../update/spec.md). On the Learn screen the footer is hidden, and the second row takes no space.
- **Window height:** on the home and menu screens the body is `position: fixed` with `inset: 0`, so it is as tall as the visible window. Heights such as `100vh` and `100dvh` can be taller than that on a phone, because of the browser's bars, and the footer was below the visible part. If the window is too short for the content, the body scrolls. The Learn screen keeps `min-height: 100dvh`.
- **Footer:** centred, `0.875rem`, in the `--muted` colour. It is part of the body's grid and not fixed over it, so it never covers anything on a short one.

## 6. Publishing a version

The number follows Semantic Versioning. How to choose it, publish it and tag it is in "Versions" in `AGENTS.md`.

Pushing a tag starts no test run and no deployment, because the workflow only follows branches.

## 7. Accessibility

- `<footer>` in `<body>` is a `contentinfo` landmark.
- `--muted` on `--bg` meets WCAG AA in both themes.
