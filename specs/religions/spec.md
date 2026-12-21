# Technical Specification: Main religion of each nation of the United Kingdom

**User story:** [`religions.feature`](./religions.feature)

**Builds on:** [`specs/peoples/spec.md`](../peoples/spec.md), whose map and styling this feature reuses, and [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Only the United Kingdom card gets a map of religions, at the end of its back, below the famous people. It shows the four nations, each coloured by its main religion, with its name, the religion and the share of the population that follows it written on the nation. Ireland is other land, without a name. A note below the map says where the figures come from.

The main religion is the religion with the most followers in the census of each nation. People with no religion aren't a religion, so they don't count, even in Scotland and Wales, where they are more than the Christians. Today it is Christianity in all four nations, so they all have the same colour.

Each nation has its own census: England and Wales in 2021 (ONS), Northern Ireland in 2021 (NISRA) and Scotland in 2022 (National Records of Scotland).

### Out of scope

The maps of religions of other countries, the regions of England, the council areas, the Christian churches, the other religions and the people with no religion, and the Northern Ireland question about the religion people were brought up in.

## 2. Data model (`js/countries.js`)

A new optional field, only in the United Kingdom:

```js
religions: {
  map: "assets/maps/gb-religions.svg",
  nations: [
    { name: "England", religion: "Christianity", population: 56490048, followers: 26167899 },
    { name: "Northern Ireland", religion: "Christianity", population: 1903188, followers: 1516152 },
    { name: "Scotland", religion: "Christianity", population: 5439842, followers: 2110405 },
    { name: "Wales", religion: "Christianity", population: 3107494, followers: 1354773 },
  ],
},
```

| Field | Type | Notes |
|---|---|---|
| `religions` | object, optional | Left out in every other country. |
| `religions.map` | string | Path to the SVG of the map. |
| `religions.nations` | array | The four nations. |
| `name` | string | English name. The Spanish one is in `SPANISH.area`. |
| `religion` | string | The main religion, as in the `religion` field of a country. The Spanish one is in `SPANISH.religion`. |
| `population` | integer | Usual residents counted by the census. |
| `followers` | integer | The people of that religion. For Christianity, every Christian answer: in Scotland, Church of Scotland, Roman Catholic and Other Christian; in Northern Ireland, every row of MS-B21 that starts with "Christian:". |

The share is worked out when shown: `followers / population`, with one decimal.

| Nation | Main religion | Share |
|---|---|---|
| England | Christianity | 46.3% |
| Northern Ireland | Christianity | 79.7% |
| Scotland | Christianity | 38.8% |
| Wales | Christianity | 43.6% |

### Spanish (`js/spanish.js`)

A new field, `area`, with the names of the nations. `tools/maps.py` reads them from it, and the Spanish of the religion from `religion`.

| English | Spanish |
|---|---|
| England | Inglaterra |
| Northern Ireland | Irlanda del Norte |
| Scotland | Escocia |
| Wales | Gales |

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `religionByNation` | Main religion by nation | Religión principal por nación |
| `religionsNote` | Share of the population of each nation, from the censuses of 2021, and of 2022 in Scotland. | Porcentaje de la población de cada nación, según los censos de 2021, y de 2022 en Escocia. |
| `nationsMap(nations)` | Map of the main religion of each nation of the United Kingdom: England, Christianity, 46.3%; … | Mapa de la religión principal de cada nación del Reino Unido: Inglaterra, cristianismo, 46,3 %; … |

`nationsMap` is a function, like `mapOf`: it takes `[{ name, religion, share }]`, already translated and formatted, and joins them with `; `. In Spanish the religion is written in lower case.

### Sources

| Data | Source |
|---|---|
| England and Wales | Census 2021, ONS, table TS030 *Religion*: the file `census2021-ts030-ctry.csv` in [the bulk download of Nomis](https://www.nomisweb.co.uk/sources/census_2021_bulk). |
| Northern Ireland | Census 2021, NISRA, table [MS-B21 *Religion - full detail*](https://www.nisra.gov.uk/publications/census-2021-main-statistics-religion-tables): the sum of its rows that start with "Christian:". |
| Scotland | Census 2022, National Records of Scotland. The counts are those in the table of [Religion in Scotland](https://en.wikipedia.org/wiki/Religion_in_Scotland), English Wikipedia. Their shares match the [official report](https://www.scotlandscensus.gov.uk/2022-reports/scotland-s-census-2022-ethnic-group-national-identity-language-and-religion/): 20.4% Church of Scotland, 13.3% Roman Catholic, 5.1% Other Christian. |
| Shapes | Natural Earth 1:10m admin 1 (`ne_10m_admin_1_states_provinces`), public domain. Its British units carry their nation in `geonunit`. |

## 3. The map file

`assets/maps/gb-religions.svg`, drawn by `tools/maps.py` when it draws the United Kingdom, with the same projection as `assets/maps/gb.svg`. As in the map of peoples, the United Kingdom fills more of the frame (`RELIGIONS_FRAME`), the outlines are simplified a little more, and the borders between nations are kept shared.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="nations">
    <path class="land" fill="var(--map-land)" …/>  <!-- Ireland and the rest -->
    <path class="christianity" fill="var(--religion-christianity)" stroke="var(--map-line)" d="…"/>
  </g>
  <g id="nations-names-en"><text …>England <tspan …>Christianity 46.3%</tspan></text> …</g>
  <g id="nations-names-es"><text …>Inglaterra <tspan …>Cristianismo 46,3 %</tspan></text> …</g>
</svg>
```

- **Nations:** the Natural Earth units grouped by `geonunit`. Each one takes the colour of its religion: one path per religion, with the class and the variable named after it in lower case.
- **Data:** the script reads `religions.nations` from `js/countries.js`, the names from `SPANISH.area` and the religions from `SPANISH.religion`, so the figures are written in one place only.
- **Names:** two lines, the nation and then the religion with its share: `46.3%` in English and `46,3 %` in Spanish, with a no-break space. They are placed with the code of the country maps (`find_positions()` and `place_names()`), at 80% of their size, in `--text`, with an outline in the colour behind them and a line to a nation whose name doesn't fit on it. `RELIGIONS_AT` fixes the place of a name where the automatic one isn't good.
- **Size:** under 60 KB, like the country maps.

## 4. HTML structure (`index.html`)

In `#card-back`, after `#peoples` and before `#flag-button`:

```html
<section id="religions" class="peoples" hidden>
  <h3 id="religions-title" data-text="religionByNation">Main religion by nation</h3>
  <svg id="religions-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
    <use id="religions-map-shape"></use>
    <use id="religions-map-names"></use>
  </svg>
  <p id="religions-note" class="note" data-text="religionsNote">Share of the population of each nation, from the censuses of 2021, and of 2022 in Scotland.</p>
</section>
```

The section reuses the class `peoples` for its spacing and title. The map needs no key, because each nation says its religion.

## 5. Behaviour

### `js/app.js`

`renderReligions(country)`, called from `renderMap()` after `renderPeoples()`:

- With `religions`: show `#religions`; set the `href` of `#religions-map-shape` to `{map}#nations` and of `#religions-map-names` to `{map}#nations-names-{language}`; set the `aria-label` of `#religions-map` to `nationsMap()`, with each nation's name and religion translated and its share formatted with `Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 })`.
- Without it: hide `#religions` and remove both `href`s, so the file is only loaded for the United Kingdom.

### `js/pwa.js`

`saveImages()` also saves `religions.map`, where a country has it.

### Scenario mapping

| Scenario in `religions.feature` | Satisfied by |
|---|---|
| The back of the United Kingdom card shows the main religion of each nation | `religions` in the United Kingdom, `renderReligions()`, `#nations` and `#nations-names-en` in the SVG, `#religions-note` |
| A screen reader describes the map | `nationsMap()` set as `aria-label` by `renderReligions()` |
| Other countries don't show the map of religions | no `religions` field → `renderReligions()` hides `#religions` |
| The map of religions is in Spanish | `data-text` keys in section 2, `SPANISH.area` and `SPANISH.religion`, `#nations-names-es` |
| The map of religions follows the theme | `<use>` and the `--religion-*` variables, with `light-dark()` |
| The map of religions fits on a small phone | `.card .map` reused |
| The map of religions is shown without a connection | `saveImages()` |

### Tests

In `tests/religions.spec.js`, one test: "The back of the United Kingdom card shows the main religion of each nation", which checks the title, the `href`s, the note, the colour of the nations and the four names with their religion and share in the SVG file. In `tests/pwa.spec.js`, `EXTRA_MAP_COUNT = 2` stays: the peoples of Spain and the religions of the United Kingdom.

## 6. Styling (`css/styles.css`)

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--religion-christianity` | `#f0c878` | `#6e5524` | Christianity |

- `.card .note` is a small text in `--muted`.

## 7. Accessibility

- The map has `role="img"` and a label that says each nation's religion and share.
- The names have 4.5:1 contrast with every `--religion-*` colour, in both themes: `--text` on `--religion-christianity` is 9.8:1 in the light theme and 5.9:1 in the dark one.
