# Technical Specification: System, Light and Dark Theme

**User story:** [`theme.feature`](./theme.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **dark theme** next to the existing light one, whose colours don't change.
- A **theme picker** centred above the content of every screen, with three options: **System**, **Light** and **Dark**.
- **System** is the default and follows the device, also when the device changes while the app is open.
- The choice is remembered in that browser.

### Out of scope

Syncing open tabs, and transitions between themes.

## 2. Theme state

| Choice | `data-theme` on `<html>` | `localStorage["flageeks-theme"]` |
|---|---|---|
| System | empty or absent | absent |
| Light | `"light"` | `"light"` |
| Dark | `"dark"` | `"dark"` |

Any other saved value counts as System.

Using `localStorage` can throw when the browser blocks storage. Every access is wrapped in `try`/`catch`: the picker still works, but the choice lasts only until the page is closed or reloaded.

## 3. HTML structure (`index.html`)

In `<head>`, before the stylesheet:

```html
<script>
  // Apply the saved theme before the first paint, so the wrong one never flashes.
  try {
    document.documentElement.dataset.theme = localStorage.getItem("flageeks-theme") ?? "";
  } catch {}
</script>
```

Modules are deferred, so `js/app.js` can run after the first paint. This script is therefore the one exception to the single module entry point. It declares no variables.

First element in `<body>`, before `<main>`:

```html
<header>
  <label for="theme-select">Theme</label>
  <select id="theme-select" autocomplete="off">
    <option value="system">System</option>
    <option value="light">Light</option>
    <option value="dark">Dark</option>
  </select>
</header>
```

`autocomplete="off"` stops browsers from restoring an old picker value on reload.

## 4. Behaviour

### `js/theme.js`

A new module, imported by `js/app.js` with `import "./theme.js";`. It exports nothing.

| Function | Responsibility |
|---|---|
| `renderPicker()` | Select the option that matches `data-theme`, or `system` if it isn't `"light"` or `"dark"`. |
| `applyTheme(choice)` | For `light` and `dark`, set `data-theme` and save the choice. For `system`, remove both. |

| Trigger | Action |
|---|---|
| Module loads | `renderPicker()` |
| `change` on `#theme-select` | `applyTheme()` with the selected value |

Device theme changes need no JavaScript: the CSS follows them.

### `js/app.js`

The `keydown` handler also ignores events whose target is `#theme-select`. The arrow keys can change the picker's option, and must not change the country too.

### Scenario mapping

| Scenario in `theme.feature` | Satisfied by |
|---|---|
| The theme picker offers three themes | `#theme-select` and its label |
| The first visit uses the system theme | no `data-theme` → `color-scheme: light dark` |
| A chosen theme wins over the device theme | `applyTheme()` → `data-theme` sets a single `color-scheme` |
| The system theme follows the device when it changes | `color-scheme: light dark` |
| Going back to the system theme | `applyTheme("system")` removes `data-theme` and the saved choice |
| My choice is remembered on the next visit | `localStorage`, read by the script in `<head>`, then `renderPicker()` |
| Changing the theme while learning keeps my place | `applyTheme()` doesn't touch `currentIndex` or the screens |
| Arrow keys in the theme picker do not change the country | target check in the `keydown` handler |
| The theme can be changed when choices cannot be saved | `try`/`catch` around `localStorage` |

## 5. Styling (`css/styles.css`)

`color-scheme` selects the theme, and each colour variable holds both values with `light-dark(<light>, <dark>)`. Existing components keep their rules.

```css
:root                     { color-scheme: light dark; }
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

| Variable | Light (unchanged) | Dark |
|---|---|---|
| `--bg` | `#f4f6fb` | `#12161f` |
| `--surface` | `#ffffff` | `#1d2433` |
| `--text` | `#1d2433` | `#e8ecf5` |
| `--muted` | `#5a6478` | `#a3adc2` |
| `--accent` | `#2f5bea` | `#8aa4ff` |
| `--accent-hover` | `#2449c4` | `#a5b9ff` |
| `--on-accent` | `#ffffff` | `#12161f` |
| `--border` | `#d7dce6` | `#3a445a` |
| `--shadow` | `rgba(0, 0, 0, 0.12)` | `rgba(0, 0, 0, 0.5)` |

- **Layout:** the header and `main` are two rows of the body grid, centred together in the window with a gap of `1.5rem`. The picker therefore stays next to the content on large screens, and never covers the card on small ones.
- **Theme picker:** a native `<select>` at least 44px high, with the `--surface`, `--text` and `--border` colours, a muted label, and the same `:focus-visible` outline as the buttons.
- **Flags:** their colours are the same in both themes.

## 6. Accessibility

- The picker is a native `<select>` with a visible label, so keyboards and screen readers support it without extra code.
- All text and background pairs meet WCAG AA in both themes.
