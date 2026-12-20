# Technical Specification: President of Argentina

**User story:** [`president.feature`](./president.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

The back of Argentina's card gets a new fact below **Neighbours**: **President**, with a small photo and the name. The other cards don't change.

### Out of scope

Presidents or other leaders of other countries, the party, the dates in office, and updating the president automatically.

## 2. Data model (`js/countries.js`)

A new, optional field, only in Argentina:

```js
president: { name: "Javier Milei", photo: "assets/presidents/ar.jpg" },
```

| Field | Type | Notes |
|---|---|---|
| `president` | object, optional | Countries without it don't show the fact. |
| `president.name` | string | The same in both languages, so `js/spanish.js` doesn't change. |
| `president.photo` | string | Path to the photo, named with the country's code. |

When the president changes, edit the name and replace the photo and its credit by hand. Someone who is offline keeps the old photo until it has been shown once with a connection.

### Interface texts (`js/texts.js`)

| Key | `en` | `es` |
|---|---|---|
| `president` | President | Presidente |
| `photoOf(name)` | Photo of Javier Milei | Foto de Javier Milei |

### Sources

| Data | Source |
|---|---|
| President | In office since 10 December 2023: [President of Argentina](https://en.wikipedia.org/wiki/President_of_Argentina). Still in office in December 2026: [La Nación, 17 December 2026](https://www.lanacion.com.ar/politica/milei-invito-a-pedro-rosemblat-a-entrevistarlo-en-vivo-en-la-casa-rosada-mano-a-mano-nid17122026/) |
| Photo | Javier Milei at the United Nations, 23 September 2025, by the White House, public domain: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Javier_Milei_in_pull-aside_meeting_at_the_United_Nations_Headquarters_(3x4_cropped).jpg) |

## 3. Photo

- `assets/presidents/ar.jpg`: a square crop of the head and shoulders, 192 × 192 px, under 30 KB. It is stored in the repo, so it works offline and no other site is contacted.
- `assets/presidents/license.txt`: the author, source, licence and changes made. The photo must have a licence that allows reuse and cropping.

## 4. HTML structure (`index.html`)

In the `<dl>` of `#card-back`, after `#country-neighbours`:

```html
<dt id="president-label" data-text="president" hidden>President</dt>
<dd id="country-president" class="president" hidden>
  <img id="president-photo" alt="">
  <span id="president-name"></span>
</dd>
```

## 5. Behaviour

### `js/app.js`

`renderMap()` also calls `renderPresident(country)`:

- With a `president`: show `#president-label` and `#country-president`, and set the name, and the photo's `src` and `alt` (`photoOf(name)`).
- Without one: hide both elements, remove the photo's `src`, and empty the name and the `alt`.

### `js/pwa.js`

`saveImages()` also saves `president.photo` for countries that have one. Only a comment changes in `sw.js`.

### Scenario mapping

| Scenario in `president.feature` | Satisfied by |
|---|---|
| The back of Argentina's card shows its president | `president` in `COUNTRIES`, `renderPresident()` |
| Other countries don't show a president | `renderPresident()` hides both elements |
| The president is shown in Spanish | `president` and `photoOf()` in `TEXTS` |
| The photo is shown without a connection | `saveImages()` |
| The president fits on a small phone | `.president` in section 6 |

In `tests/pwa.spec.js`, the number of saved files grows by one, for the photo.

## 6. Styling (`css/styles.css`)

- `.president` is a Flexbox row that wraps, with the photo and then the name, centred vertically.
- Its photo is 64 × 64 px with rounded corners, instead of the full width and 3:2 shape of the flag. It is styled by class, because the ghost has no ids.
