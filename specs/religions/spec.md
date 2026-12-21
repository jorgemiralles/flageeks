# Technical Specification: Religions of the United Kingdom

**User story:** [`religions.feature`](./religions.feature)

**Builds on:** [`specs/peoples/spec.md`](../peoples/spec.md), whose map, key and styling this feature reuses, and [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Only the United Kingdom card gets two maps of religions, at the end of its back, below the famous people:

- **Religion by nation:** the four nations, each coloured by the largest answer to the religion question of its census: Christian or no religion. A key and a table follow it.
- **Religion by region:** the same, with England split into its nine regions. Christian is the largest answer in every one, so the map looks like the first one: it is there for its names and its table, which shows how the regions differ.

Each map has the names of its areas on it, a key with the two colours, and a table with the share of Christians, of people with no religion and of other religions in each area. A note below the second table gives the census years. Ireland is other land, without a name.

Each nation has its own census: England and Wales in 2021 (ONS), Northern Ireland in 2021 (NISRA) and Scotland in 2022 (National Records of Scotland). They ask about religion in different ways, so the tables group the answers in three columns that all of them have.

### Out of scope

The maps of religions of other countries, the council areas, the Christian churches (Church of England, Church of Scotland, Catholic, Presbyterian…), each religion other than Christianity, and the Northern Ireland question about the religion people were brought up in.

## 2. Data model (`js/countries.js`)

A new optional field, only in the United Kingdom:

```js
religions: {
  map: "assets/maps/gb-religions.svg",
  nations: [
    { name: "England", population: 56490048, christian: 26167899, none: 20715664, other: 6205937 },
    { name: "Northern Ireland", population: 1903188, christian: 1516152, none: 330983, other: 25524 },
    { name: "Scotland", population: 5439842, christian: 2110405, none: 2780900, other: 213675 },
    { name: "Wales", population: 3107494, christian: 1354773, none: 1446398, other: 111282 },
  ],
  regions: [
    { name: "North East", population: 2647012, christian: 1343948, none: 1058122, other: 111597 },
    // … the nine regions of England, in the order of the table below
  ],
},
```

| Field | Type | Notes |
|---|---|---|
| `religions` | object, optional | Left out in every other country. |
| `religions.map` | string | Path to the SVG with both maps. |
| `religions.nations` | array | The four nations, in the order of the first table. |
| `religions.regions` | array | The nine regions of England, in the order of the second table. That table goes on with the nations other than England. |
| `name` | string | English name. The Spanish one is in `SPANISH.area`. |
| `population` | integer | Usual residents counted by the census. |
| `christian` | integer | Every Christian answer: in Scotland, Church of Scotland, Roman Catholic and Other Christian; in Northern Ireland, every row of MS-B21 that starts with "Christian:". |
| `none` | integer | No religion. |
| `other` | integer | Every other religion: Muslim, Hindu, Sikh, Jewish, Buddhist, other religion, and Pagan in Scotland. |

The people who didn't answer are the rest: they have no field. The shares are worked out when shown: `christian / population`, and the others the same way.

| Area | Christian | No religion | Other religions | Didn't answer | Largest answer |
|---|---|---|---|---|---|
| England | 46.3% | 36.7% | 11.0% | 6.0% | Christian |
| Northern Ireland | 79.7% | 17.4% | 1.3% | 1.6% | Christian |
| Scotland | 38.8% | 51.1% | 3.9% | 6.2% | No religion |
| Wales | 43.6% | 46.5% | 3.6% | 6.3% | No religion |
| North East | 50.8% | 40.0% | 4.2% | 5.0% | Christian |
| North West | 52.5% | 32.6% | 9.6% | 5.3% | Christian |
| Yorkshire and The Humber | 44.9% | 39.4% | 9.9% | 5.7% | Christian |
| East Midlands | 45.4% | 40.0% | 8.8% | 5.9% | Christian |
| West Midlands | 46.6% | 32.9% | 14.9% | 5.7% | Christian |
| East of England | 46.6% | 40.2% | 7.1% | 6.1% | Christian |
| London | 40.7% | 27.1% | 25.3% | 7.0% | Christian |
| South East | 46.5% | 40.2% | 7.2% | 6.1% | Christian |
| South West | 46.2% | 44.1% | 3.2% | 6.5% | Christian |

### Spanish (`js/spanish.js`)

A new field, `area`. `tools/maps.py` reads the names for the maps from it too.

| English | Spanish |
|---|---|
| England | Inglaterra |
| Northern Ireland | Irlanda del Norte |
| Scotland | Escocia |
| Wales | Gales |
| North East | Nordeste |
| North West | Noroeste |
| Yorkshire and The Humber | Yorkshire y Humber |
| East Midlands | Midlands del Este |
| West Midlands | Midlands del Oeste |
| East of England | Este de Inglaterra |
| London | Londres |
| South East | Sudeste |
| South West | Sudoeste |

The regions take the short names of the map in [Regiones de Inglaterra](https://es.wikipedia.org/wiki/Regiones_de_Inglaterra), Spanish Wikipedia, except "Este de Inglaterra", which follows its table, as the English name does.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `religionByNation` | Religion by nation | Religión por nación |
| `religionByRegion` | Religion by region | Religión por región |
| `christians` | Christian | Cristianos |
| `noReligion` | No religion | Sin religión |
| `otherReligions` | Other religions | Otras religiones |
| `nation` | Nation | Nación |
| `region` | Region | Región |
| `religionsNote` | Censuses of 2021, and of 2022 in Scotland. The rest didn't answer. | Censos de 2021, y de 2022 en Escocia. El resto no respondió. |
| `nationsMap` | Map of the largest answer about religion in each nation of the United Kingdom: Christian in England and Northern Ireland; no religion in Scotland and Wales | Mapa de la respuesta más común sobre la religión en cada nación del Reino Unido: cristianos en Inglaterra e Irlanda del Norte; sin religión en Escocia y Gales |
| `englishRegionsMap` | Map of the largest answer about religion in each region of England and in the other nations of the United Kingdom: Christian in every region of England and in Northern Ireland; no religion in Scotland and Wales | Mapa de la respuesta más común sobre la religión en cada región de Inglaterra y en las otras naciones del Reino Unido: cristianos en todas las regiones de Inglaterra y en Irlanda del Norte; sin religión en Escocia y Gales |

### Sources

| Data | Source |
|---|---|
| England, its regions, and Wales | Census 2021, ONS, table TS030 *Religion*: the files `census2021-ts030-ctry.csv` and `census2021-ts030-rgn.csv` in [the bulk download of Nomis](https://www.nomisweb.co.uk/sources/census_2021_bulk). `other` is the total minus Christian, No religion and Not answered. |
| Northern Ireland | Census 2021, NISRA, table [MS-B21 *Religion - full detail*](https://www.nisra.gov.uk/publications/census-2021-main-statistics-religion-tables): the sum of its rows that start with "Christian:" and with "Other religions:". |
| Scotland | Census 2022, National Records of Scotland. The counts are those in the table of [Religion in Scotland](https://en.wikipedia.org/wiki/Religion_in_Scotland), English Wikipedia. Their shares match the [official report](https://www.scotlandscensus.gov.uk/2022-reports/scotland-s-census-2022-ethnic-group-national-identity-language-and-religion/): 51.1% no religion, 20.4% Church of Scotland, 13.3% Roman Catholic, 5.1% Other Christian, 6.2% didn't answer. |
| Shapes | Natural Earth 1:10m admin 1 (`ne_10m_admin_1_states_provinces`), public domain. Its British units carry their nation in `geonunit`, and the English ones their region in `region`, where the East of England is "East" and London "Greater London". |

## 3. The map file

`assets/maps/gb-religions.svg`, drawn by `tools/maps.py` when it draws the United Kingdom, with the same projection as `assets/maps/gb.svg`. As in the map of peoples, the United Kingdom fills more of the frame (`RELIGIONS_FRAME`), the outlines are simplified a little more, and the borders between areas are kept shared.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="nations">
    <path class="land" fill="var(--map-land)" …/>  <!-- Ireland -->
    <path class="christian" fill="var(--religion-christian)" stroke="var(--map-line)" d="…"/>
    <path class="none" fill="var(--religion-none)" stroke="var(--map-line)" d="…"/>
  </g>
  <g id="regions"> <!-- the same, with the borders of the regions of England --> </g>
  <g id="nations-names-en"><text …>England</text> …</g>
  <g id="nations-names-es"><text …>Inglaterra</text> …</g>
  <g id="regions-names-en"><text …>North East</text> …</g>
  <g id="regions-names-es"><text …>Nordeste</text> …</g>
</svg>
```

- **Areas:** the Natural Earth units grouped by `geonunit`, and in England by `region`. `RELIGIONS` in `tools/maps.py` gives each area its largest answer, from the table in section 2.
- **Names:** placed with the code of the country maps (`find_positions()` and `place_names()`), at 80% of their size, in `--text`, with an outline in the colour behind them and a line to an area too small to hold its name, such as London. Long names take two lines (`TWO_LINES`). `RELIGIONS_AT` fixes the place of a name where the automatic one isn't good.
- **Size:** under 60 KB, like the country maps.

## 4. HTML structure (`index.html`)

In `#card-back`, after `#peoples` and before `#flag-button`:

```html
<section id="religions" class="peoples" hidden>
  <h3 id="religions-title" data-text="religionByNation">Religion by nation</h3>
  <svg id="religions-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
    <use id="religions-map-shape"></use>
    <use id="religions-map-names"></use>
  </svg>
  <ul id="religions-key" class="map-key" aria-hidden="true">
    <li><span class="swatch christian"></span><span data-text="christians">Christian</span></li>
    <li><span class="swatch no-religion"></span><span data-text="noReligion">No religion</span></li>
  </ul>
  <table id="religions-table" class="religions-table">
    <thead>
      <tr>
        <th scope="col" data-text="nation">Nation</th>
        <th scope="col" data-text="christians">Christian</th>
        <th scope="col" data-text="noReligion">No religion</th>
        <th scope="col" data-text="otherReligions">Other religions</th>
      </tr>
    </thead>
    <tbody id="religions-rows"></tbody>
  </table>
  <h3 id="religions-regions-title" data-text="religionByRegion">Religion by region</h3>
  <svg id="religions-regions-map" class="map" …>  <!-- as above, with ids religions-regions-map-shape and religions-regions-map-names -->
  <ul id="religions-regions-key" class="map-key" aria-hidden="true">…</ul>
  <table id="religions-regions-table" class="religions-table">…  <!-- first header: data-text="region" -->
    <tbody id="religions-regions-rows"></tbody>
  </table>
  <p id="religions-note" class="note" data-text="religionsNote">Censuses of 2021, and of 2022 in Scotland. The rest didn't answer.</p>
</section>
```

The section reuses the class `peoples` for its spacing and titles. The keys are `aria-hidden`, because the maps' labels already say the same.

## 5. Behaviour

### `js/app.js`

`renderReligions(country)`, called from `renderMap()` after `renderPeoples()`:

- With `religions`: show `#religions`; set the `href`s of the four `<use>`: `{map}#nations`, `{map}#nations-names-{language}`, `{map}#regions` and `{map}#regions-names-{language}`; set the `aria-label` of `#religions-map` to `nationsMap` and of `#religions-regions-map` to `englishRegionsMap`; fill `#religions-rows` with `nations`, and `#religions-regions-rows` with `regions` followed by the `nations` other than England.
- Each row is a `<tr>` with a `<th scope="row">` with `translate("area", name)`, and three `<td>` with `christian`, `none` and `other` divided by `population`, formatted with `Intl.NumberFormat(locale, { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 })`. They are made with `createElement` and `textContent`, and made again when the language changes, as the rest of the card is.
- Without it: hide `#religions`, remove the four `href`s, so the file is only loaded for the United Kingdom, and empty both tables.

### `js/pwa.js`

`saveImages()` also saves `religions.map`, where a country has it.

### Scenario mapping

| Scenario in `religions.feature` | Satisfied by |
|---|---|
| The back of the United Kingdom card shows the religions by nation | `religions` in the United Kingdom, `renderReligions()`, `#nations` and `#nations-names-en` in the SVG, `#religions-key` |
| A table below the map of nations gives the figures of each nation | `religions.nations`, `#religions-rows` filled by `renderReligions()` |
| The back of the United Kingdom card shows the religions by region | `religions.regions`, `#regions` and `#regions-names-en` in the SVG, `#religions-regions-key`, `#religions-regions-rows`, `#religions-note` |
| A screen reader describes both maps | `nationsMap` and `englishRegionsMap` set as `aria-label` by `renderReligions()`; the `<th>` with `scope` in both tables |
| Other countries don't show the maps of religions | no `religions` field → `renderReligions()` hides `#religions` |
| The maps of religions are in Spanish | `data-text` keys in section 2, `SPANISH.area`, `#nations-names-es` and `#regions-names-es`, the `es-ES` locale of `Intl.NumberFormat` |
| The maps of religions follow the theme | `<use>` and the `--religion-*` variables, with `light-dark()` |
| The maps of religions fit on a small phone | `.card .map` and `.map-key` reused, `.religions-table` in section 6 |
| The maps of religions are shown without a connection | `saveImages()` |

### Tests

In `tests/religions.spec.js`, two tests: "The back of the United Kingdom card shows the religions by nation", which checks the title, the key, the `href`s, the two colours in the SVG file and every cell of the first table, and "The back of the United Kingdom card shows the religions by region", which checks its title, `href`s and every cell of the second table. In `tests/pwa.spec.js`, `PEOPLES_MAP_COUNT` becomes `EXTRA_MAP_COUNT = 2`: the peoples of Spain and the religions of the United Kingdom.

## 6. Styling (`css/styles.css`)

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--religion-christian` | `#f0c878` | `#6e5524` | Christian |
| `--religion-none` | `#9fcbe6` | `#2a5f78` | No religion |

- `.swatch.christian` and `.swatch.no-religion` take those colours.
- `.religions-table` is the full width of the side, with `font-size: 0.875rem` and a little space below it. Numbers are right-aligned with `font-variant-numeric: tabular-nums`. The headers can wrap, so the table fits at 320 px without scrolling sideways.
- `.card .note` is a small text in `--muted`.

## 7. Accessibility

- Each map has `role="img"` and a label that says everything its colours say. The figures are in real tables, with headers for columns and rows.
- The names of the areas have 4.5:1 contrast with both colours, in both themes.
- The two colours are told apart by their hue, amber and blue, and `--map-line` borders separate the areas. They can't also have 3:1 contrast with each other: with names on both, one of them would have to be almost white in the light theme and almost black in the dark one, where it disappears into the sea. The colours aren't the only way to get the answer: the label of each map and the tables say it in words.
