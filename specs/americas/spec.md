# Technical Specification: Countries of America

**User story:** [`americas.feature`](./americas.feature)

**Builds on:** [`specs/europe/spec.md`](../europe/spec.md), which describes the data model and the flags, and the specs of each part of the card: [`map`](../map/spec.md), [`leader`](../leader/spec.md), [`famous`](../famous/spec.md), [`peoples`](../peoples/spec.md), [`religions`](../religions/spec.md), [`language`](../language/spec.md) and [`pwa`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds the **34 American countries** that were missing from Learn, for a total of 81 countries. [`specs/africa/spec.md`](../africa/spec.md) adds more after them. Each one has everything that the other cards have: flag, facts, three maps, government and famous people, in English and in Spanish. The app gets no new screens or controls, only one new colour.

### Which countries

The 35 American members of the United Nations. Argentina is one of them and is already in the app, so 34 are new.

### Out of scope

- Territories, such as Puerto Rico, Greenland, French Guiana and Aruba. [`specs/territories/spec.md`](../territories/spec.md) shows them on the card of their country.
- Browsing or filtering by continent.

## 2. Data model (`js/countries.js`)

No new fields. The new countries go after Vatican City, in alphabetical order by `name`. Their values are the ones in the tables of `americas.feature`, except `gdpPerCapita`, which keeps the two decimals of the source.

| Field | Change |
|---|---|
| `continent` | `"South America"` in 11 countries, and the new value `"North America"` in the other 23, which include Central America and the Caribbean, as in the UN list of continents. |
| `gdpYear` | `2020` in Cuba, the latest that the World Bank has. |
| `headOfState` | Left out where the president leads the government too, and in Haiti. |
| `famous` | Has only the roles with somebody. |
| `wikipedia` | `Luis_Suárez_(Uruguayan_footballer)` and `Philip_Davis_(Bahamian_politician)`, because their names are disambiguation pages. |

### Choices in the data

| Country | Choice |
|---|---|
| Main religion | A branch, such as Catholicism, where more than half of the population follows it. Otherwise, "Christianity". |
| Antigua and Barbuda | No law names an official language. English is the working language, and the Cabinet made Spanish official on 14 May 2026, so both are shown. |
| Antigua and Barbuda, Dominica | The population is from the 2011 census, because the results of the latest ones aren't published. |
| Bolivia | Sucre is the capital in the constitution. The government is in La Paz. |
| Bolivia | The constitution names 37 official languages. The four with the most speakers are shown on the front. |
| Costa Rica | The population is the 2022 estimate of its statistics office, because the census of that year missed many people. |
| Cuba, Haiti, Honduras, Nicaragua, Suriname, Venezuela | The latest finished census is old: 2012, 2003, 2013, 2005, 2012 and 2011. |
| Dominican Republic | 10,773,983 is the total that [Diario Libre](https://diariolibre.com/actualidad/nacional/2024/06/27/censo-descubrio-descenso-en-tasa-crecimiento-de-poblacion-dominicana/2768845) gives from the final report. Another newspaper gives the preliminary one, 10,760,028. |
| Ecuador, El Salvador | They use the United States dollar. |
| Panama | The balboa is shown. The United States dollar is legal tender too. |
| Peru | Quechua and Aymara are official where they are most spoken. |
| Mexico, Uruguay | No law names an official language. Spanish is used by the government. |
| United States | English has been official since an executive order of 2025. |
| Venezuela | The census counted 27,227,930 people. The total with an estimate of those missed isn't used. |
| Haiti | The presidency is vacant, so only the acting prime minister is shown. |
| Nicaragua | Two co-presidents share both offices, and are shown together. |

### Sources

| Data | Source |
|---|---|
| HDI | UNDP Human Development Report 2026, [as listed by Wikipedia](https://en.wikipedia.org/wiki/List_of_countries_by_Human_Development_Index) |
| GDP per capita | [World Bank, NY.GDP.PCAP.CD](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD), updated on 16 December 2026 |
| Capitals, languages and currencies | Each country's article on Wikipedia |
| Population | National census results, as cited in each country's article on Wikipedia, except the rows below |
| Population, Antigua and Barbuda, Haiti | Final census results, [as cited by City Population](https://www.citypopulation.de/) |
| Population, Bolivia | [Final results of the 2024 census, INE](https://cpv2024.ine.gob.bo/) |
| Population, Guyana | [Preliminary report of the 2022 census, Bureau of Statistics](https://statisticsguyana.gov.gy/wp-content/uploads/2019/10/Preliminary-Report-Guyana-National-Population-and-Housing-Census-2022.pdf) |
| Population, Venezuela | [2011 census, INE](https://ine.gob.ve/wp-content/uploads/2024/09/Censo-Nacional-2011.pdf) |
| Religion on the front | The same source as on the map: see [`specs/religions/spec.md`](../religions/spec.md) |
| Spanish names | [Unicode CLDR](https://github.com/unicode-org/cldr-json), Spanish (`es`), as in [`specs/language/spec.md`](../language/spec.md) |

## 3. Flags

One file per new country, made as in section 3 of the Europe spec, from flag-icons 7.9.0.

- Emblems are kept where flag-icons draws them: Belize, Bolivia, Brazil, Dominica, Dominican Republic, Ecuador, El Salvador, Guatemala, Haiti, Mexico, Nicaragua and Paraguay. Peru and Venezuela have the civil flag, without the coat of arms, like in flag-icons.
- The stars of the United States are drawn as one path of 50 stars, because the original uses a marker that not every browser draws the same.

## 4. Maps (`tools/maps.py`)

- `NATURAL_EARTH_NAMES`: `Bahamas` is "The Bahamas" and `United States` is "United States of America".
- `SETTINGS`: the names of the small islands go beside them, and Barbuda, Tobago, the Grenadines, the whole of the Bahamas, Alaska and Hawaii are in the frame.
- The names in Natural Earth of six regions of Guyana are mixed up: "Pomeroon-Supenaam" is Cuyuni-Mazaruni. `RELIGION_AREAS` uses the regions by their position on the map.
- The tables of neighbours, languages and religions are in the specs of each map.

## 5. Styling (`css/styles.css`)

`--religion-hinduism` is new, and `--religion-islam` is a little darker, so that every stripe keeps its 3:1 contrast. See section 6 of [`specs/religions/spec.md`](../religions/spec.md).

## 6. Behaviour

The modules in `js/` don't change, only their data. `js/pwa.js` saves the images of the new countries for offline use without changes: about 3 MB more.

### Scenario mapping

| Scenario in `americas.feature` | Satisfied by |
|---|---|
| The American countries follow the European ones in alphabetical order | order of `COUNTRIES` |
| Every American country shows its part of the continent | `continent` in `COUNTRIES`, `render()` |
| Each American country shows its flag, capital and population | `COUNTRIES`, `assets/flags/`, `render()` |
| Each American country shows its languages, main religion and currency | `COUNTRIES`, `render()` |
| Each American country shows its HDI and GDP per capita with their years | `COUNTRIES`, `render()` |
| The back of each American card shows the country and its neighbours on a map | `neighbours` and `map` in `COUNTRIES`, `assets/maps/<code>.svg` |
| The names of small islands don't cover them | `at` in `SETTINGS` |
| Alaska and Hawaii are on the map of the United States | `near` and `fill` in `SETTINGS` |
| The back of each American card shows who governs the country | `headOfState` and `leader` in `COUNTRIES`, `renderLeader()` |
| The back of each American card shows its famous people | `famous` in `COUNTRIES`, `renderFamous()` |
| Each American country shows its official languages by region | `peoples` in `COUNTRIES`, `LANGUAGE_AREAS` |
| Each American country shows its religions by region | `religions` in `COUNTRIES`, `RELIGION_AREAS` |
| Hinduism has its own colour | `--religion-hinduism` |
| The American countries are in Spanish | `SPANISH`, and the group of Spanish names in each map |
| The search and the quiz include the American countries | `js/search.js` and `js/quiz.js` read `COUNTRIES` |
| Long names fit on a small phone | the styles of the card, which don't change |

### Tests

There is no test file for this story, as for Europe. The tests that count countries, maps and photos get the new numbers: in `tests/pwa.spec.js`, `COUNTRY_COUNT` is 81, `EXTRA_MAP_COUNT` 162 and `PHOTO_COUNT` 327. The tests that go back from Argentina find Venezuela, and `tests/helpers.js` gets the names of the new countries.
