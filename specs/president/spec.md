# Technical Specification: President of Argentina

**User story:** [`president.feature`](./president.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/map/spec.md`](../map/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

The back of Argentina's card gets a new fact below **Neighbours**: **President**, with an empty space for a photo and the name. The other cards don't change.

### Out of scope

The photo itself, presidents or other leaders of other countries, the party, the dates in office, and updating the president automatically.

## 2. Data model (`js/countries.js`)

A new, optional field, only in Argentina:

```js
president: "Javier Milei",
```

Countries without it don't show the fact. The name is the same in both languages, so `js/spanish.js` doesn't change. When the president changes, edit it by hand.

### Interface texts (`js/texts.js`)

| Key | `en` | `es` |
|---|---|---|
| `president` | President | Presidente |

### Sources

| Data | Source |
|---|---|
| President | In office since 10 December 2023: [President of Argentina](https://en.wikipedia.org/wiki/President_of_Argentina). Still in office in December 2026: [La Nación, 17 December 2026](https://www.lanacion.com.ar/politica/milei-invito-a-pedro-rosemblat-a-entrevistarlo-en-vivo-en-la-casa-rosada-mano-a-mano-nid17122026/) |

## 3. HTML structure (`index.html`)

In the `<dl>` of `#card-back`, after `#country-neighbours`:

```html
<dt id="president-label" data-text="president" hidden>President</dt>
<dd id="country-president" class="president" hidden>
  <span id="president-photo-space" class="photo-space"></span>
  <span id="president-name"></span>
</dd>
```

## 4. Behaviour (`js/app.js`)

`renderMap()` also calls `renderPresident(country)`. It shows `#president-label` and `#country-president` and sets the name, or hides both and empties the name when the country has no `president`.

### Scenario mapping

| Scenario in `president.feature` | Satisfied by |
|---|---|
| The back of Argentina's card shows its president | `president` in `COUNTRIES`, `renderPresident()`, `.photo-space` |
| Other countries don't show a president | `renderPresident()` hides both elements |
| The president is shown in Spanish | `president` in `TEXTS` |
| The president fits on a small phone | `.president` in section 5 |

## 5. Styling (`css/styles.css`)

- `.president` is a Flexbox row that wraps, with the space and then the name, centred vertically.
- `.photo-space` is an empty 64 × 64 px square with rounded corners, a 1px border and the background colour of the page.

## 6. Accessibility

The empty space has no text or role, so screen readers skip it.
