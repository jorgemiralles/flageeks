# Technical Specification: Settings Menu

**User story:** [`settings.feature`](./settings.feature)

**Builds on:** [`specs/theme/spec.md`](../theme/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **cog button** on the home screen only: to the right of the **Learn** button, or in the top right corner on a phone.
- A **menu** under it with the language and theme pickers, which are no longer always visible. The pickers themselves, their ids and how they save choices don't change.

### Out of scope

New settings, and opening the settings from the Learn screen.

## 2. HTML structure (`index.html`)

`#home-buttons` is a new container for the Learn button, the cog and the menu, at the end of `#home`. `#settings-menu` replaces `#pickers`:

```html
<div id="home-buttons">
  <button id="learn-button"><!-- unchanged --></button>
  <button id="settings-button" type="button" popovertarget="settings-menu" aria-label="Settings" data-label="settings">
    <svg viewBox="0 0 24 24" aria-hidden="true"><!-- cog --></svg>
  </button>
  <div id="settings-menu" popover role="group" aria-label="Settings" data-label="settings">
    <div id="language-picker"><!-- unchanged --></div>
    <div id="theme-picker"><!-- unchanged --></div>
  </div>
</div>
```

The cog is an inline SVG drawn with `currentColor`, so it follows the theme and needs no new file in `sw.js`.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `settings` | Settings | Ajustes |

## 4. Behaviour

The menu is a native [popover](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API). The browser opens and closes it with the button, closes it with Escape or a press outside, returns the focus to the button, and tells screen readers whether it is open.

The only new JavaScript is in `js/app.js`: `showLearn()` calls `hidePopover()` on `#settings-menu`. Without it, a menu left open when **Learn** is pressed with the keyboard would be open again on going back to the home screen.

### Scenario mapping

| Scenario in `settings.feature` | Satisfied by |
|---|---|
| The cog is easy to reach | section 5 |
| The settings open from the cog | `popovertarget` on `#settings-button` |
| The menu stays open while I change settings | the pickers are inside the popover, so using them doesn't close it |
| Closing the menu | native popover behaviour |
| The settings work with the keyboard | native popover focus order and focus return |
| The settings are only on the home page | both elements are inside `#home`; `hidePopover()` in `showLearn()` |
| Screen readers know the cog button | `data-label="settings"`; the browser exposes the expanded state |
| The menu fits on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Cog button:** round, 44×44px. From 480px wide, it is `1rem` to the right of the **Learn** button, which stays centred. Under 480px, it is `1rem` from the top and right edges of the page. It is in the `--surface` and `--text` colours with the same shadow and hover as the arrows.
- **Menu:** right-aligned under the cog, or above it when there is no room below, with [anchor positioning](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning). It is in the `--surface` colour with a `--border` border, rounded corners and a shadow. It is never wider than the window minus `2rem`.
- **Pickers:** one per row, with the labels on the left and the selects on the right. The `#pickers` rules move to `#settings-menu`.

## 6. Accessibility

- The menu is a labelled `group`, not `role="menu"`, because it holds form controls and not commands.
- The focus outline of the buttons also applies to the cog.
