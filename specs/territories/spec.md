# Technical Specification: Territories

**User story:** [`territories.feature`](./territories.feature)

**Builds on:** [`specs/map/spec.md`](../map/spec.md), [`specs/leader/spec.md`](../leader/spec.md), whose links to Wikipedia it reuses, [`specs/language/spec.md`](../language/spec.md) and [`specs/pwa/spec.md`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

Territories aren't countries, so they have no card. This feature shows them in two places:

- **On the card of their country:** the back of seven cards ends with a **Territories** section. Those with a flag of their own come first, one per row, with the flag. The others follow, under "With the flag of France". Every name is a link to Wikipedia.
- **On the maps:** a territory that shares a land border with another country has its name on the map of that country, with the name of its own country in brackets: "French Guiana (France)".

### Which territories

The **39 inhabited dependent or overseas territories** with an ISO 3166-1 code of their own, in seven countries. 29 of them have an official flag of their own.

### Out of scope

- Territories in Learn, the search, the quiz and the flags screen, and facts about them, such as their capital.
- Territories without permanent inhabitants, such as the French Southern Territories.
- Regions with an ISO code that aren't overseas or dependent territories, or that have a special status: Hong Kong, Macau, Åland, and Svalbard and Jan Mayen.
- The Cook Islands and Niue, as in [`specs/oceania/spec.md`](../oceania/spec.md), and disputed places such as Western Sahara and Taiwan.

## 2. Data model (`js/countries.js`)

Two new optional fields:

```js
// France
territories: [
  { name: "French Guiana" },
  { name: "French Polynesia", flag: "assets/flags/pf.svg" },
  { name: "Saint Martin", wikipedia: "Collectivity_of_Saint_Martin" },
  // …
],
// Brazil and Suriname
borderTerritories: ["French Guiana"],
```

| Field | Type | Notes |
|---|---|---|
| `territories` | array, optional | In alphabetical order by `name`. Left out when the country has none. |
| `territories[].name` | string | English short name. |
| `territories[].flag` | string, optional | Path to the SVG. Left out when the only official flag is that of the country. |
| `territories[].wikipedia` | string, optional | The title of the English article, where it isn't the name: `Collectivity_of_Saint_Martin` and `Bailiwick_of_Guernsey`. |
| `borderTerritories` | array of strings, optional | Territories of other countries that share a land border with this one: French Guiana in Brazil and Suriname, Gibraltar in Spain, and Greenland in Canada. They aren't `neighbours`. |

### Spanish (`js/spanish.js`)

The names go in `name`, where `tools/maps.py` reads them. The titles of the Spanish articles that differ from the English ones go in `wikipedia`. These have more than the Spanish name: `Anguila_(territorio_británico_de_ultramar)`, `Bailía_de_Guernsey`, `Guadalupe_(Francia)`, `Islas_Malvinas_(territorio_británico_de_ultramar)`, `Reunión_(Francia)`, `San_Bartolomé_(Francia)`, `San_Martín_(Francia)` and `San_Martín_(Países_Bajos)`.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `territories` | Territories | Territorios |
| `sameFlag.fr` | With the flag of France | Con la bandera de Francia |
| `sameFlag.gb` | With the flag of the United Kingdom | Con la bandera del Reino Unido |
| `sameFlag.nl` | With the flag of the Netherlands | Con la bandera de los Países Bajos |

There is one text per country, because the article before its name changes.

### Values

| Country | Code | Territory | Spanish | Flag |
|---|---|---|---|---|
| France | `gf` | French Guiana | Guayana Francesa | The country's |
| France | `pf` | French Polynesia | Polinesia Francesa | Own |
| France | `gp` | Guadeloupe | Guadalupe | The country's |
| France | `mq` | Martinique | Martinica | Own |
| France | `yt` | Mayotte | Mayotte | The country's |
| France | `nc` | New Caledonia | Nueva Caledonia | Own |
| France | `re` | Réunion | Reunión | The country's |
| France | `bl` | Saint Barthélemy | San Bartolomé | The country's |
| France | `mf` | Saint Martin | San Martín | The country's |
| France | `pm` | Saint Pierre and Miquelon | San Pedro y Miquelón | The country's |
| France | `wf` | Wallis and Futuna | Wallis y Futuna | The country's |
| United Kingdom | `ai` | Anguilla | Anguila | Own |
| United Kingdom | `bm` | Bermuda | Bermudas | Own |
| United Kingdom | `vg` | British Virgin Islands | Islas Vírgenes Británicas | Own |
| United Kingdom | `ky` | Cayman Islands | Islas Caimán | Own |
| United Kingdom | `fk` | Falkland Islands | Islas Malvinas | Own |
| United Kingdom | `gi` | Gibraltar | Gibraltar | Own |
| United Kingdom | `gg` | Guernsey | Guernesey | Own |
| United Kingdom | `im` | Isle of Man | Isla de Man | Own |
| United Kingdom | `je` | Jersey | Jersey | Own |
| United Kingdom | `ms` | Montserrat | Montserrat | Own |
| United Kingdom | `pn` | Pitcairn Islands | Islas Pitcairn | Own |
| United Kingdom | `sh` | Saint Helena, Ascension and Tristan da Cunha | Santa Elena, Ascensión y Tristán de Acuña | The country's |
| United Kingdom | `tc` | Turks and Caicos Islands | Islas Turcas y Caicos | Own |
| United States | `as` | American Samoa | Samoa Americana | Own |
| United States | `gu` | Guam | Guam | Own |
| United States | `mp` | Northern Mariana Islands | Islas Marianas del Norte | Own |
| United States | `pr` | Puerto Rico | Puerto Rico | Own |
| United States | `vi` | United States Virgin Islands | Islas Vírgenes de los Estados Unidos | Own |
| Netherlands | `aw` | Aruba | Aruba | Own |
| Netherlands | `bq` | Caribbean Netherlands | Caribe neerlandés | The country's |
| Netherlands | `cw` | Curaçao | Curazao | Own |
| Netherlands | `sx` | Sint Maarten | Sint Maarten | Own |
| Denmark | `fo` | Faroe Islands | Islas Feroe | Own |
| Denmark | `gl` | Greenland | Groenlandia | Own |
| Australia | `cx` | Christmas Island | Isla de Navidad | Own |
| Australia | `cc` | Cocos (Keeling) Islands | Islas Cocos | Own |
| Australia | `nf` | Norfolk Island | Isla Norfolk | Own |
| New Zealand | `tk` | Tokelau | Tokelau | Own |

### Choices in the data

| Place | Choice |
|---|---|
| Falkland Islands | Shown under the United Kingdom, which governs them. Argentina claims them. In Spanish they are "Islas Malvinas", the usual name and that of CLDR. |
| Gibraltar | Shown under the United Kingdom, which governs it. Spain claims it. |
| Guernsey, Isle of Man, Jersey | Crown dependencies, not overseas territories, but the United Kingdom is responsible for them. |
| New Caledonia | It has two official flags, the French one and that of the FLNKS. The second one is shown. |
| Martinique | The flag adopted on 2 February 2023. |
| French Guiana, Guadeloupe, Mayotte, Réunion, Saint Barthélemy, Saint Martin, Saint Pierre and Miquelon, Wallis and Futuna | Their local flags aren't official, so they aren't shown. |
| Caribbean Netherlands | One ISO code for Bonaire, Saba and Sint Eustatius. Each island has a flag, but the three together don't. |
| Saint Helena, Ascension and Tristan da Cunha | Each part has a flag, but the territory doesn't. CLDR shortens the Spanish name to "Santa Elena". |
| Saint Martin, Sint Maarten | The French and the Dutch parts of the same island. The Spanish names are those of CLDR. |
| Islas Vírgenes de los Estados Unidos | CLDR says "Islas Vírgenes de EE. UU.". |
| Hans Island | It gives Canada a land border with Greenland. |
| Akrotiri and Dhekelia | Military bases without an ISO code, so they have no name on the map of Cyprus. |

### Sources

| Data | Source |
|---|---|
| Territories and codes | ISO 3166-1 |
| Status of the flags | The English Wikipedia article about each flag, checked on 25 December 2026 |
| Spanish names | [Unicode CLDR](https://github.com/unicode-org/cldr-json), Spanish territory names |
| Wikipedia titles | The links between the English and the Spanish articles, checked on 25 December 2026 |

## 3. Flags

One file per territory with its own flag, `assets/flags/<code>.svg`, adapted from flag-icons and redrawn for the 3:2 viewBox, as in section 3 of [`specs/europe/spec.md`](../europe/spec.md). Greenland and the Faroe Islands follow their official construction. Emblems near an edge, such as the key of Gibraltar and the crown of Jersey, stay whole.

## 4. Maps (`tools/maps.py`)

The script reads `territories` and `borderTerritories` from `js/countries.js`, and names the territories on the maps of Brazil, Canada, Spain and Suriname, but not on those of peoples and religions.

- The territory keeps the colour of other land (`--map-land`), so it isn't taken for a neighbour.
- Its name follows the rules of the neighbours' names, with its country in brackets on the last line. On the map of Suriname the name takes three lines, to fit inside the territory.
- French Guiana is part of France in Natural Earth, so the script cuts it out for these maps.
- Canada gets a larger `reach`, because Greenland was cut by a straight line, also on the maps of peoples and religions.

## 5. HTML structure (`index.html`)

In `#card-back`, after `#religions`:

```html
<section id="territories" class="peoples territories" hidden>
  <h3 id="territories-title" data-text="territories">Territories</h3>
  <ul id="territories-list"></ul>
  <h4 id="same-flag-title" hidden></h4>
  <ul id="same-flag-list" hidden></ul>
</section>
```

Each item has an `<img>`, only in the first list, and an `<a>` like those of the leaders, with `target="_blank"`, `rel="noopener"` and the `newTab` text. The `alt` of the flag is `flagOf(name)`.

## 6. Behaviour

| Where | Change |
|---|---|
| `renderTerritories(country)` in `js/app.js` | Called from `renderMap()`. Fills both lists, sorted by the name in the language shown, and hides the section, or the second title and list, when they are empty. |
| `renderMap()` | Adds the `borderTerritories`, with their country in brackets, after the neighbours in the description of the map. |
| `keepPlace()` in `js/app.js` | Leaves out `#territories`, because most cards hide it. The religion, above it, keeps the place when the user moves to another card. |
| `saveImages()` in `js/pwa.js` | Also saves the flags of the territories, after those of the countries. |

A press on a link doesn't turn the card, like on the leaders' names.

### Scenario mapping

| Scenario in `territories.feature` | Satisfied by |
|---|---|
| The back of the France card ends with its territories | `territories`, `renderTerritories()` |
| Every other country with territories shows them too | `territories`, `renderTerritories()` |
| A country without territories has no section | `#territories` is `hidden` |
| A country whose territories all have a flag shows only one list | `#same-flag-title` and `#same-flag-list` are `hidden` |
| The maps name the territories that share a land border with the country | `borderTerritories`, `tools/maps.py`, `renderMap()` |
| The names of the territories link to Wikipedia | `wikipediaUrl()`, `SPANISH.wikipedia` |
| Pressing a territory doesn't turn the card | `turnCard()` ignores links |
| Territories are in Spanish, in the order of their Spanish names | `SPANISH.name`, `sameFlag`, the sort in `renderTerritories()` |
| Territories aren't countries in the rest of the app | They aren't in `COUNTRIES` |
| The flags of the territories are shown without a connection | `saveImages()` |
| Territories fit on a small phone | section 7 |

### Tests

`tests/territories.spec.js` tests two scenarios: the France card, and every other country with territories. `tests/countries.spec.js` also checks that the flags of the territories have a file, and that the browser can show it. In `tests/pwa.spec.js`, a new `TERRITORY_FLAG_COUNT` of 29 is added to the files that the app saves.

## 7. Styling (`css/styles.css`)

- Each flag is 48 × 32 px, with a border in `--border`, so white flags can be seen.
- Every link is at least 44 × 44 px. The names in the second list wrap, several per line.
- Long names wrap inside the card at 320 px.
