# Technical Specification: Asian Countries

**User story:** [`asia.feature`](./asia.feature)

**Builds on:** [`specs/africa/spec.md`](../africa/spec.md), [`specs/americas/spec.md`](../americas/spec.md) and [`specs/europe/spec.md`](../europe/spec.md), which describe the data model and the flags, and the specs of each part of the card: [`map`](../map/spec.md), [`leader`](../leader/spec.md), [`famous`](../famous/spec.md), [`peoples`](../peoples/spec.md), [`religions`](../religions/spec.md), [`language`](../language/spec.md), [`search`](../search/spec.md) and [`pwa`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds **47 Asian countries** to Learn. [`specs/oceania/spec.md`](../oceania/spec.md) adds the 14 of Oceania at the same time, for a total of 195 countries: all the members of the United Nations and its two observer states. Each one has everything that the other cards have: flag, facts, three maps, government and famous people, in English and in Spanish. The app gets no new screens or controls, only five new colours.

### Which countries

The Asian members of the United Nations, and Palestine, an observer state. Armenia, Azerbaijan, Georgia, Kazakhstan and Turkey are here, because the United Nations lists them in Asia. Cyprus stays in Europe and Russia too, as in [`specs/europe/spec.md`](../europe/spec.md).

### Out of scope

- Taiwan, Hong Kong and Macau, which aren't members of the United Nations.
- Abkhazia, South Ossetia and Northern Cyprus, which few states recognise.

## 2. Data model (`js/countries.js`)

No new fields. The new countries go after Zimbabwe, in alphabetical order by `name`. Their values are the ones in the tables of `asia.feature`, except `gdpPerCapita`, which keeps the two decimals of the source.

| Field | Change |
|---|---|
| `continent` | `"Asia"`, a new value, in all of them. The buttons of the search and the quiz come from the data, so they get it without changes. |
| `hdi`, `gdpPerCapita` | `null`, with their years, in North Korea, for which no source publishes them. |
| `gdpYear` | `2024` in Afghanistan, `2022` in Syria and `2018` in Yemen, the latest that the World Bank has. |
| `populationSource` | `"estimate"` in Afghanistan and Lebanon. |
| `headOfState.people[].photo` | Can be left out, as in the government. Only Hibatullah Akhundzada has none. |
| `famous` | Has only the roles with somebody. |

### Choices in the data

| Country | Choice |
|---|---|
| Names | "East Timor", "Myanmar", "Turkey" and "Palestine": the usual English names. The two Koreas are "North Korea" and "South Korea". |
| Palestine | The capital is East Jerusalem, the one that the state proclaims. Its administration is in Ramallah. |
| Israel | The capital is Jerusalem, where its government is. Most countries have their embassies in Tel Aviv, because the status of the city is disputed. |
| Afghanistan, Lebanon | They have had no census for decades, so the population is the 2025 estimate of the World Bank. |
| India, Jordan, North Korea, Syria, Thailand, United Arab Emirates, Yemen | The latest finished census is old: 2011, 2015, 2008, 2004, 2010, 2005 and 2004. |
| China, Japan, North Korea, Singapore, South Korea, Vietnam | Most of the population has no religion. The card shows the religion with the most followers, as in the European countries. |
| India, Philippines, Singapore | The card shows the official languages of the whole country. |

### Sources

The same as in section 2 of [`specs/africa/spec.md`](../africa/spec.md), checked on 24 December 2026, except these:

| Data | Source |
|---|---|
| Population, Afghanistan and Lebanon | [World Bank, SP.POP.TOTL](https://data.worldbank.org/indicator/SP.POP.TOTL) |
| Population, Turkey | The register census of 2021, by TurkStat, [as cited by City Population](https://www.citypopulation.de/en/turkey/admin/) |
| Population, Syria and Yemen | The censuses of 2004, [as cited by City Population](https://www.citypopulation.de/en/asia/) |

## 3. Flags

One file per new country, made as in section 3 of the Europe spec, from flag-icons 7.9.0. The emblems are kept, such as those of Bhutan, Cambodia, Kazakhstan, Mongolia, Sri Lanka and Turkmenistan. The flag of Nepal isn't a rectangle: its two pennants are in the middle of the 3:2 file, on a transparent background.

## 4. Maps (`tools/maps.py`)

- `SETTINGS`: Indonesia, Malaysia and the Philippines count their far islands, so that they are whole. China is moved to the right, with its western and southern neighbours in a column, joined to their countries with lines. The Maldives use `dots`, as in [`specs/oceania/spec.md`](../oceania/spec.md).
- `reach`, a new setting: how much of the world around the country is drawn. China needs more, because its frame is wider.
- The Golan Heights come from the standard edition of Natural Earth and are joined to Syria, on every map where they are seen.
- `LIGHT_PAIR`: an outline between the stripes of two light colours.
- The tables of neighbours, languages and religions, and the choices about borders, are in the specs of each map.

## 5. Page (`index.html`, `js/app.js`, `js/pwa.js`)

- `#head-of-state-photo-space` is new: a `<span class="photo-space" hidden>` after `#head-of-state-photo`, as the one of the head of government. `js/app.js` already shows it when a person has no photo.
- `saveImages()` leaves out the heads of state without a photo.
- The images of the new countries of both continents add about 5 MB to the files saved for offline use.

## 6. Styling (`css/styles.css`)

`--religion-buddhism`, `--religion-judaism`, `--religion-sikhism`, `--religion-oriental-orthodoxy` and `--religion-chondoism` are new. See section 6 of [`specs/religions/spec.md`](../religions/spec.md).

## 7. Behaviour

### Scenario mapping

| Scenario in `asia.feature` | Satisfied by |
|---|---|
| The Asian countries follow the African ones in alphabetical order | order of `COUNTRIES` |
| Every Asian country shows its continent | `continent` in `COUNTRIES`, `render()` |
| Each Asian country shows its flag, capital and population | `COUNTRIES`, `assets/flags/`, `render()` |
| Each Asian country shows its languages, main religion and currency | `COUNTRIES`, `render()` |
| Each Asian country shows its HDI and GDP per capita with their years | `COUNTRIES`, `render()` |
| North Korea has no HDI or GDP per capita | `null` values, `noData` in `js/texts.js` |
| The back of each Asian card shows the country and its neighbours on a map | `neighbours` and `map` in `COUNTRIES`, `assets/maps/<code>.svg` |
| A country without land borders is alone on its map | `neighbours: []` |
| Every neighbour of a country with many has its name | `at` and `reach` in `SETTINGS` |
| A leader without a free photo keeps the place of the photo | `#head-of-state-photo-space` |
| The back of each Asian card shows who governs the country | `headOfState` and `leader` in `COUNTRIES`, `renderHeadOfState()`, `renderLeader()` |
| The back of each Asian card shows its famous people | `famous` in `COUNTRIES`, `renderFamous()` |
| Each Asian country shows its official languages by region | `peoples` in `COUNTRIES`, `LANGUAGE_AREAS` |
| Each Asian country shows its religions by region | `religions` in `COUNTRIES`, `RELIGION_AREAS` |
| The new religions have their own colours | the `--religion-…` variables |
| Two light colours in stripes have a line between them | `LIGHT_PAIR` in `tools/maps.py` |
| The Asian countries are in Spanish | `SPANISH`, and the group of Spanish names in each map |
| The search, the filter and the quiz include the Asian countries | `js/search.js`, `js/continents.js` and `js/quiz.js` read `COUNTRIES` |
| The flag of Nepal keeps its shape | `assets/flags/np.svg` |
| Long names fit on a small phone | the styles of the card, which don't change |

### Tests

There is no test file for this story, as for the other continents. The tests that count countries, maps and photos get the new numbers: in `tests/pwa.spec.js`, `COUNTRY_COUNT` is 195, `EXTRA_MAP_COUNT` 390 and `PHOTO_COUNT` 772. The tests that go back from Argentina find Vanuatu, the search tests find more countries, and `tests/helpers.js` gets the names of the new ones.
