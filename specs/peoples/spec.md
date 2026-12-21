# Technical Specification: Peoples of Spain

**User story:** [`peoples.feature`](./peoples.feature)

**Builds on:** [`specs/map/spec.md`](../map/spec.md), [`specs/famous/spec.md`](../famous/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Only the Spain card gets two more maps, at the end of its back, below the famous people:

- **Peoples by language:** the areas where Spanish has a co-official language, coloured by the people that speaks it, and the rest of Spain as Spanish speakers. A key below the map names the colours.
- **Regional peoples:** the regional peoples, each named on its region. Neighbouring regions have different colours.

Both maps show Spain only: Portugal, France, Andorra and Morocco are other land, without names. The Canary Islands are in a box in the bottom left corner, as in most maps of Spain.

Spain doesn't record ethnicity in its census, so neither map shows statistics: they show where each people lives, by language and by region.

### Out of scope

The maps for other countries, population figures or percentages, the Romani people and other groups that don't live in one area, languages that aren't co-official (Aragonese, Asturian, Leonese), Aranese, which only covers the Val d'Aran, and the exact municipalities of the Basque-speaking zone of Navarre.

## 2. Data model (`js/countries.js`)

A new optional field, only in Spain:

```js
peoples: "assets/maps/es-peoples.svg",
```

| Field | Type | Notes |
|---|---|---|
| `peoples` | string, optional | Path to the SVG with both maps of peoples. Left out in every other country. |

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

### Regional peoples

The regional groups in the infobox of the English Wikipedia article *Spaniards*, each on the communities, or provinces, where it lives. The communities without a group in that list get their demonym: Murcians, Navarrese and Riojans.

| People | Spanish | Communities or provinces |
|---|---|---|
| Andalusians | Andaluces | Andalusia |
| Aragonese | Aragoneses | Aragon |
| Asturians | Asturianos | Asturias |
| Balearics | Baleares | Balearic Islands |
| Basques | Vascos | Basque Country |
| Canary Islanders | Canarios | Canary Islands |
| Cantabrians | Cántabros | Cantabria |
| Castilians | Castellanos | Castile and León, except León, Zamora and Salamanca; Community of Madrid; Castile-La Mancha |
| Catalans | Catalanes | Catalonia |
| Extremadurans | Extremeños | Extremadura |
| Galicians | Gallegos | Galicia |
| Leonese | Leoneses | the provinces of León, Zamora and Salamanca, the historic Region of León |
| Murcians | Murcianos | Region of Murcia |
| Navarrese | Navarros | Navarre |
| Riojans | Riojanos | La Rioja |
| Valencians | Valencianos | Valencian Community |

Ceuta and Melilla are drawn as part of Spain, without a name.

### Interface texts (`js/texts.js`)

The map only exists for Spain, so its texts are interface texts, with the names of the regional peoples drawn in the SVG file.

| Key | English | Spanish |
|---|---|---|
| `peoplesByLanguage` | Peoples by language | Pueblos por lengua |
| `regionalPeoples` | Regional peoples | Pueblos de cada región |
| `basques` | Basques | Vascos |
| `catalans` | Catalans, Valencians and Balearics | Catalanes, valencianos y baleares |
| `galicians` | Galicians | Gallegos |
| `spanishSpeakers` | Spanish speakers | Castellanohablantes |
| `northNavarre` | Basques in the north of Navarre | Vascos en el norte de Navarra |
| `languagesMap` | Map of the peoples of Spain by language: Basques in the Basque Country and the north of Navarre; Catalans, Valencians and Balearics in Catalonia, the Valencian Community and the Balearic Islands; Galicians in Galicia; Spanish speakers in the rest of Spain | Mapa de los pueblos de España por lengua: vascos en el País Vasco y el norte de Navarra; catalanes, valencianos y baleares en Cataluña, la Comunidad Valenciana y las Islas Baleares; gallegos en Galicia; castellanohablantes en el resto de España |
| `regionsMap` | Map of the regional peoples of Spain: Andalusians, Aragonese, Asturians, Balearics, Basques, Canary Islanders, Cantabrians, Castilians, Catalans, Extremadurans, Galicians, Leonese, Murcians, Navarrese, Riojans and Valencians | Mapa de los pueblos de cada región de España: andaluces, aragoneses, asturianos, baleares, vascos, canarios, cántabros, castellanos, catalanes, extremeños, gallegos, leoneses, murcianos, navarros, riojanos y valencianos |

### Sources

| Data | Source |
|---|---|
| Co-official languages | [Languages of Spain](https://en.wikipedia.org/wiki/Languages_of_Spain), English Wikipedia: Catalan or Valencian, Galician and Basque are co-official in their communities, and Basque in the municipalities of northern Navarre. |
| Regional peoples | The "Regional groups" in the infobox of [Spaniards](https://en.wikipedia.org/wiki/Spaniards), English Wikipedia. Spanish names from the Spanish Wikipedia articles on each people or the RAE's demonyms. |
| Shapes | Natural Earth 1:10m admin 1, states and provinces (`ne_10m_admin_1_states_provinces`), public domain, in the same commit as the country maps. Its Spanish provinces carry the name of their autonomous community. |

## 3. The map file

`assets/maps/es-peoples.svg`, drawn by `tools/maps.py` when it draws Spain, with the same projection as `assets/maps/es.svg`. Spain fills more of the frame (`PEOPLES_FRAME`: 90%, moved 4 units to the right), because no neighbour has to be named, and the outlines are simplified a little more (0.4), with the borders between regions kept shared.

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
  <g id="regions">
    <path class="land" …/>
    <path fill="var(--region-1)" stroke="var(--map-line)" d="…"/> <!-- one path per colour, 1 to 4 -->
    <!-- the box of the Canary Islands -->
  </g>
  <g id="regions-names-en"><text …>Andalusians</text> …</g>
  <g id="regions-names-es"><text …>Andaluces</text> …</g>
</svg>
```

- **Canary Islands:** projected on their own, scaled down to fit, and drawn in a box of 102 × 48 units in the bottom left corner, with a border in `--map-line` and the sea colour inside. The box hides the land behind it.
- **Stripes:** Navarre is filled with `--people-spanish`, and diagonal stripes 3 units wide, cut to its outline, are drawn in `--people-basque`. They are shapes, not an SVG `<pattern>`, because a `<pattern>` in a file loaded with `<use>` isn't drawn in every browser.
- **Colours of the regions:** the script gives each regional people one of four colours, so that two regions that share a border never have the same one.
- **Names:** placed with the same code as the country maps (no overlap, an outline in the colour behind them, a line to a region too small to hold its name, such as the Basques). They use 80% of the size of the names on the country map, in `--text`, and none is bold. `PEOPLES_AT` fixes the place of a name, where the automatic one isn't good: the Canary Islanders, above the islands in their box, and the Basques.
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
  <h3 id="regions-title" data-text="regionalPeoples">Regional peoples</h3>
  <svg id="regions-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
    <use id="regions-map-shape"></use>
    <use id="regions-map-names"></use>
  </svg>
</section>
```

The key is `aria-hidden`, because the map's label already says the same.

## 5. Behaviour

### `js/app.js`

`renderPeoples(country)`, called from `renderMap()`:

- With `peoples`: show `#peoples`; set the `href` of `#languages-map-shape` to `{peoples}#languages`, of `#regions-map-shape` to `{peoples}#regions` and of `#regions-map-names` to `{peoples}#regions-names-{language}`; set the `aria-label` of `#languages-map` to `languagesMap` and of `#regions-map` to `regionsMap`.
- Without it: hide `#peoples` and remove the three `href`s, so the file is only loaded for Spain.

### `js/pwa.js`

`saveImages()` also saves `peoples`, where a country has it.

### Scenario mapping

| Scenario in `peoples.feature` | Satisfied by |
|---|---|
| The back of the Spain card shows the peoples by language | `peoples` in Spain, `renderPeoples()`, `#languages` in the SVG, `#languages-key` |
| The back of the Spain card shows the regional peoples | `#regions` and `#regions-names-en` in the SVG, the four colours in section 3 |
| A screen reader describes both maps | `languagesMap` and `regionsMap` in `js/texts.js`, set by `renderPeoples()` |
| Other countries don't show the maps of peoples | no `peoples` field → `renderPeoples()` hides `#peoples` |
| The maps of peoples are in Spanish | `data-text` keys in section 2, `#regions-names-es` |
| The maps of peoples follow the theme | `<use>` and the `--people-*` and `--region-*` variables, with `light-dark()` |
| The maps of peoples fit on a small phone | `.card .map` styling reused, `.map-key` wraps |
| The maps of peoples are shown without a connection | `saveImages()` |

### Tests

In `tests/peoples.spec.js`, two tests: "The back of the Spain card shows the peoples by language", which checks the title, the key and the `href`, and "Other countries don't show the maps of peoples". In `tests/pwa.spec.js`, a new `PEOPLES_MAP_COUNT = 1` is added to the count of saved files.

## 6. Styling (`css/styles.css`)

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--people-basque` | `#2e8b57` | `#5fc48c` | Basques |
| `--people-catalan` | `#e0a21a` | `#e8b84a` | Catalans, Valencians and Balearics |
| `--people-galician` | `#3a7bd5` | `#7aa8f0` | Galicians |
| `--people-spanish` | `#f1e3d3` | `#4a4036` | Spanish speakers |
| `--region-1` … `--region-4` | four light tints | four dark tints | regional peoples |

The exact values are tuned while building, to meet section 7.

- `.peoples` is the full width of the side, with a little space above it. `.peoples h3` looks like the labels of the leader and the famous people.
- Both maps reuse `.card .map`: edge to edge, 3:2, and the same name size.
- `.map-key` is a list without bullets that wraps, with a 1rem square `.swatch` before each text. `.swatch.navarre` has diagonal stripes made with `repeating-linear-gradient`.

## 7. Accessibility

- Each map has `role="img"` and a label that says everything that the colours and names say.
- The names of the regional peoples have 4.5:1 contrast with each `--region-*` colour, in both themes.
- Each people colour has 3:1 contrast with `--people-spanish`, and borders in `--map-line` separate every area.
