# Technical Specification: Menu Screen

**User story:** [`menu.feature`](./menu.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/theme/spec.md`](../theme/spec.md), [`specs/language/spec.md`](../language/spec.md) and [`specs/version/spec.md`](../version/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **menu button**, with three horizontal lines, in the top right corner of the home screen only.
- A **menu screen**, which takes the place of the home screen when it is open. It has a **Home** button, a title, and a **Settings** section with the language, theme, sound and timer pickers. The sound and timer pickers are described in [`specs/quiz/spec.md`](../quiz/spec.md). The language and theme pickers, their ids and how they save choices don't change.

### Out of scope

New settings, other sections in the menu, and opening the menu from the Learn screen.

## 2. HTML structure (`index.html`)

The menu button is the first element in `#home`, so it is also the first one for the Tab key. The container `#home-buttons` is removed:

```html
<button id="menu-button" type="button" aria-label="Menu" data-label="menu">
  <svg viewBox="0 0 24 24" aria-hidden="true"><!-- three lines --></svg>
</button>
```

The icon is an inline SVG drawn with `currentColor`, so it follows the theme and needs no new file in `sw.js`.

The menu screen is a new section of `<main>`, between `#home` and `#learn`:

```html
<section id="menu" hidden>
  <button id="menu-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 data-text="menu">Menu</h1>
  <section id="settings" aria-labelledby="settings-title">
    <h2 id="settings-title" data-text="settings">Settings</h2>
    <div id="language-picker"><!-- unchanged --></div>
    <div id="theme-picker"><!-- unchanged --></div>
    <div id="sound-picker"><!-- in specs/quiz/spec.md --></div>
    <div id="timer-picker"><!-- in specs/quiz/spec.md --></div>
  </section>
</section>
```

`#home-button`, on the Learn screen, gets the class `home-button` too, so that both share their styles.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `menu` | Menu | Menú |
| `settings` | Settings | Ajustes |

## 4. Behaviour (`js/app.js`)

| Function | Responsibility |
|---|---|
| `showMenu()` | Hide `#home` and `#version`, show `#menu`, and move the focus to `#menu-home-button`. |
| `showHome()` | Also hides `#menu`. |

| Trigger | Action |
|---|---|
| Click `#menu-button` | `showMenu()` |
| Click `#menu-home-button` | `showHome()`, then move the focus to `#menu-button` |

Like the other screens, the menu has no address of its own, so reloading the page goes to the home screen.

### Scenario mapping

| Scenario in `menu.feature` | Satisfied by |
|---|---|
| The menu button is in the corner | section 5 |
| The menu screen shows the settings | `showMenu()` |
| The settings change the menu screen at once | `data-text` in `#menu`; the theme is set on `<html>` |
| Going back to the home page | `#menu-home-button` → `showHome()` |
| The menu screen works with the keyboard | native controls, and the focus moves with the screen |
| The menu opens only from the home page | `#menu-button` is inside `#home`, which `showLearn()` hides |
| Screen readers know the menu button | `data-label="menu"` |
| The menu screen fits on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Menu button:** round, 44×44px, `1rem` from the top and right edges of the page at every width, in the `--surface` and `--text` colours with the same shadow and hover as the arrows.
- **Menu screen:** centred in the window like the home screen, with the **Home** button above the title. The Home button looks as it does on the Learn screen, also under 480px.
- **Settings:** a card `min(360px, 100%)` wide, in the `--surface` colour with the same rounded corners and shadow as the country card. Its title is on the left, and each picker has its own row, with the label on the left and the select on the right.

## 6. Accessibility

- The screen has its own `<h1>`, and the settings are a region with its title as the name.
- The focus follows the screen in both directions, so it is never lost on a hidden button.
