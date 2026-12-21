# Technical Specification: Peoples of Spain

**User story:** [`peoples.feature`](./peoples.feature)

**Builds on:** [`specs/map/spec.md`](../map/spec.md), [`specs/famous/spec.md`](../famous/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Only the Spain card gets one more map, at the end of its back, below the famous people: **peoples by language**. It colours the areas where Spanish has a co-official language by the people that speaks it, and the rest of Spain as Spanish speakers. A key below the map names the colours.

The map shows Spain only: Portugal, France, Andorra and Morocco are other land, without names. The Canary Islands are in a box in the bottom left corner, as in most maps of Spain.

Spain doesn't record ethnicity in its census, so the map shows no statistics: it shows where each people lives, by language.

### Out of scope

A map of the regional peoples (Andalusians, Castilians and so on), the maps for other countries, population figures or percentages, the Romani people and other groups that don't live in one area, languages that aren't co-official (Aragonese, Asturian, Leonese), Aranese, which only covers the Val d'Aran, and the exact municipalities of the Basque-speaking zone of Navarre.

## 2. Data model (`js/countries.js`)

A new optional field, only in Spain:

```js
peoples: "assets/maps/es-peoples.svg",
```

| Field | Type | Notes |
|---|---|---|
| `peoples` | string, optional | Path to the SVG with the map of peoples. Left out in every other country. |

### Peoples by language

Each area is a whole autonomous community, where the language is co-official by law, except Navarre.

| People | Language | Autonomous communities |
|---|---|---|
| Basques | Basque | Basque Country |
| Catalans, Valencians and Balearics | Catalan | Catalonia, Valencian Community, Balearic Islands |
| Galicians | Galician | Galicia |
| Spanish speakers | Spanish | the rest, and Ceuta and Melilla |
| Basques in the north of Navarre | Basque and Spanish | Navarre, striped |

Basque is co-official only in the north of Navarre. Natural Earth has no data at that level, so all of Navarre is striped, and the key says where.

### Interface texts (`js/texts.js`)

The map only exists for Spain, so its texts are interface texts.

| Key | English | Spanish |
|---|---|---|
| `peoplesByLanguage` | Peoples by language | Pueblos por lengua |
| `basques` | Basques | Vascos |
| `catalans` | Catalans, Valencians and Balearics | Catalanes, valencianos y baleares |
| `galicians` | Galicians | Gallegos |
| `spanishSpeakers` | Spanish speakers | Castellanohablantes |
| `northNavarre` | Basques in the north of Navarre | Vascos en el norte de Navarra |
| `languagesMap` | Map of the peoples of Spain by language: Basques in the Basque Country and the north of Navarre; Catalans, Valencians and Balearics in Catalonia, the Valencian Community and the Balearic Islands; Galicians in Galicia; Spanish speakers in the rest of Spain | Mapa de los pueblos de España por lengua: vascos en el País Vasco y el norte de Navarra; catalanes, valencianos y baleares en Cataluña, la Comunidad Valenciana y las Islas Baleares; gallegos en Galicia; castellanohablantes en el resto de España |

### Sources

| Data | Source |
|---|---|
| Co-official languages | [Languages of Spain](https://en.wikipedia.org/wiki/Languages_of_Spain), English Wikipedia: Catalan or Valencian, Galician and Basque are co-official in their communities, and Basque in the municipalities of northern Navarre. |
| Shapes | Natural Earth 1:10m admin 1, states and provinces (`ne_10m_admin_1_states_provinces`), public domain, in the same commit as the country maps. Its Spanish provinces carry the name of their autonomous community. |

## 3. The map file

`assets/maps/es-peoples.svg`, drawn by `tools/maps.py` when it draws Spain, with the same projection as `assets/maps/es.svg`. Spain fills more of the frame (`PEOPLES_FRAME`: 90%, moved 4 units to the right), because no neighbour has to be named, and the outlines are simplified a little more (0.4), with the borders between areas kept shared.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="languages">
    <path class="land" fill="var(--map-land)" …/>
    <path class="basque" fill="var(--people-basque)" stroke="var(--map-line)" d="…"/>
    <path class="catalan" fill="var(--people-catalan)" …/>
    <path class="galician" fill="var(--people-galician)" …/>
    <path class="spanish" fill="var(--people-spanish)" …/>
    <path class="navarre" fill="var(--people-basque)" d="…"/> <!-- stripes, as shapes cut to Navarre -->
    <!-- the box of the Canary Islands, with the same colours -->
  </g>
</svg>
```

- **Canary Islands:** projected on their own, scaled down to fit, and drawn in a box of 102 × 48 units in the bottom left corner, with a border in `--map-line` and the sea colour inside. The box hides the land behind it.
- **Stripes:** Navarre is filled with `--people-spanish`, and diagonal stripes 3 units wide, cut to its outline, are drawn in `--people-basque`. They are shapes, not an SVG `<pattern>`, because a `<pattern>` in a file loaded with `<use>` isn't drawn in every browser.
- **Names:** none; the key names the colours.
- **Size:** under 60 KB, like the country maps.

## 4. HTML structure (`index.html`)

In `#card-back`, after the `<dl>` and before `#flag-button`:

```html
<section id="peoples" class="peoples" hidden>
  <h3 id="languages-title" data-text="peoplesByLanguage">Peoples by language</h3>
  <svg id="languages-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
    <use id="languages-map-shape"></use>
  </svg>
  <ul id="languages-key" class="map-key" aria-hidden="true">
    <li><span class="swatch basque"></span><span data-text="basques">Basques</span></li>
    <li><span class="swatch catalan"></span><span data-text="catalans">Catalans, Valencians and Balearics</span></li>
    <li><span class="swatch galician"></span><span data-text="galicians">Galicians</span></li>
    <li><span class="swatch spanish"></span><span data-text="spanishSpeakers">Spanish speakers</span></li>
    <li><span class="swatch navarre"></span><span data-text="northNavarre">Basques in the north of Navarre</span></li>
  </ul>
</section>
```

The key is `aria-hidden`, because the map's label already says the same.

## 5. Behaviour

### `js/app.js`

`renderPeoples(country)`, called from `renderMap()`:

- With `peoples`: show `#peoples`, set the `href` of `#languages-map-shape` to `{peoples}#languages` and the `aria-label` of `#languages-map` to `languagesMap`.
- Without it: hide `#peoples` and remove the `href`, so the file is only loaded for Spain.

### `js/pwa.js`

`saveImages()` also saves `peoples`, where a country has it.

### Scenario mapping

| Scenario in `peoples.feature` | Satisfied by |
|---|---|
| The back of the Spain card shows the peoples by language | `peoples` in Spain, `renderPeoples()`, `#languages` in the SVG, `#languages-key` |
| A screen reader describes the map | `languagesMap` in `js/texts.js`, set by `renderPeoples()` |
| Other countries don't show the map of peoples | no `peoples` field → `renderPeoples()` hides `#peoples` |
| The map of peoples is in Spanish | `data-text` keys in section 2 |
| The map of peoples follows the theme | `<use>` and the `--people-*` variables, with `light-dark()` |
| The map of peoples fits on a small phone | `.card .map` styling reused, `.map-key` wraps |
| The map of peoples is shown without a connection | `saveImages()` |

### Tests

In `tests/peoples.spec.js`, two tests: "The back of the Spain card shows the peoples by language", which checks the title, the key and the `href`, and "Other countries don't show the map of peoples". In `tests/pwa.spec.js`, a new `PEOPLES_MAP_COUNT = 1` is added to the count of saved files.

## 6. Styling (`css/styles.css`)

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--people-basque` | `#2e8b57` | `#5fc48c` | Basques |
| `--people-catalan` | `#b8650a` | `#e8b84a` | Catalans, Valencians and Balearics |
| `--people-galician` | `#3a7bd5` | `#7aa8f0` | Galicians |
| `--people-spanish` | `#f3e6d6` | `#3b342d` | Spanish speakers |

- `.peoples` is the full width of the side, with a little space above it. `.peoples h3` looks like the labels of the leader and the famous people.
- The map reuses `.card .map`: edge to edge, 3:2.
- `.map-key` is a list without bullets that wraps, with a 1rem square `.swatch` before each text. `.swatch.navarre` has diagonal stripes made with `repeating-linear-gradient`.

## 7. Accessibility

- The map has `role="img"` and a label that says everything that the colours say.
- Each people colour has 3:1 contrast with `--people-spanish`, and borders in `--map-line` separate every area.
