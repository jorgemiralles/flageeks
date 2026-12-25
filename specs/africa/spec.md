# Technical Specification: Countries of Africa

**User story:** [`africa.feature`](./africa.feature)

**Builds on:** [`specs/americas/spec.md`](../americas/spec.md) and [`specs/europe/spec.md`](../europe/spec.md), which describe the data model and the flags, and the specs of each part of the card: [`map`](../map/spec.md), [`leader`](../leader/spec.md), [`famous`](../famous/spec.md), [`peoples`](../peoples/spec.md), [`religions`](../religions/spec.md), [`language`](../language/spec.md) and [`pwa`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds the **53 African countries** that were missing from Learn, for a total of 134 countries. [`specs/asia/spec.md`](../asia/spec.md) and [`specs/oceania/spec.md`](../oceania/spec.md) add more after them. Each one has everything that the other cards have: flag, facts, three maps, government and famous people, in English and in Spanish. The app gets no new screens or controls, only one new colour.

### Which countries

The 54 African members of the United Nations. Ghana is one of them and is already in the app, so 53 are new.

### Out of scope

- Western Sahara and Somaliland, which aren't members, and territories such as Réunion, Mayotte and Saint Helena. [`specs/territories/spec.md`](../territories/spec.md) shows them on the card of their country.
- Browsing or filtering by continent.

## 2. Data model (`js/countries.js`)

No new fields. The new countries go after Venezuela, in alphabetical order by `name`, with São Tomé and Príncipe before Senegal. Their values are the ones in the tables of `africa.feature`, except `gdpPerCapita`, which keeps the two decimals of the source.

| Field | Change |
|---|---|
| `continent` | `"Africa"` in all of them, as in Ghana. |
| `gdpYear` | `2011` in Eritrea and `2015` in South Sudan, the latest that the World Bank has. |
| `populationSource` | `"estimate"` in the Democratic Republic of the Congo, Eritrea and Somalia. |
| `headOfState` | Left out where the president leads the government and there is no prime minister. |
| `famous` | Has only the roles with somebody. Eswatini has no sportsperson. |
| `wikipedia` | `Bombino_(musician)` and `Luís_Leal_(footballer,_born_1987)`, because their names are shared, and the others whose article has a longer name. |

### Choices in the data

| Country | Choice |
|---|---|
| Names | "Cape Verde", "Ivory Coast", "Eswatini" and "Gambia". The two Congos have their long names, "Republic of the Congo" and "Democratic Republic of the Congo", to tell them apart. |
| Main religion | A branch, such as Catholicism, where more than half of the population follows it and no other religion is shown beside it. Otherwise, "Christianity". |
| Democratic Republic of the Congo, Eritrea, Somalia | They have had no census for decades, so the population is the 2025 estimate of the World Bank. |
| Algeria, Cameroon, Central African Republic, Chad, Ethiopia, Guinea-Bissau, Libya, Nigeria, South Sudan, Sudan | The latest finished census is old: 2008, 2005, 2003, 2009, 2007, 2009, 2006, 2006, 2008 and 2008. |
| Morocco | The population is without Western Sahara, because the map draws it apart. |
| Sudan | The population of 2008 is without what is South Sudan today. |
| Burundi, Equatorial Guinea | The capitals are the new ones, Gitega and Ciudad de la Paz. |
| Benin, Ivory Coast, Tanzania | Porto-Novo, Yamoussoukro and Dodoma are the official capitals, although the biggest cities are others. |
| South Africa | Pretoria, the seat of the government. The parliament is in Cape Town and the supreme court of appeal in Bloemfontein. |
| Burkina Faso, Mali | Since the changes of 2023 and 2024, French is a working language, not an official one. |
| Burkina Faso, Mali, South Africa, Zimbabwe | Only the main official languages are on the front. The key of the map of languages says how many there are. |
| Zimbabwe | Its currency is the Zimbabwe gold, since 2024. |

### Sources

| Data | Source |
|---|---|
| HDI | UNDP Human Development Report 2026, [as listed by Wikipedia](https://en.wikipedia.org/wiki/List_of_countries_by_Human_Development_Index) |
| GDP per capita | [World Bank, NY.GDP.PCAP.CD](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD), updated on 16 December 2026 |
| Capitals, languages and currencies | Each country's article on Wikipedia |
| Population | National census results, as cited in each country's article on Wikipedia, except the rows below |
| Population, Angola, Benin, Burundi, Cameroon, Central African Republic, Equatorial Guinea, Gabon, Guinea-Bissau, Madagascar, Morocco, Rwanda, São Tomé and Príncipe, Senegal, Sierra Leone and Sudan | National census results, [as cited by City Population](https://www.citypopulation.de/en/africa/) |
| Population, Democratic Republic of the Congo, Eritrea and Somalia | [World Bank, SP.POP.TOTL](https://data.worldbank.org/indicator/SP.POP.TOTL) |
| Religion on the front | The same source as on the map: see [`specs/religions/spec.md`](../religions/spec.md) |
| Spanish names | [Unicode CLDR](https://github.com/unicode-org/cldr-json), Spanish (`es`), as in [`specs/language/spec.md`](../language/spec.md) |

## 3. Flags

One file per new country, made as in section 3 of the Europe spec, from flag-icons 7.9.0. The emblems are kept, such as those of Egypt, Eswatini, Kenya, Mozambique, Uganda and Zimbabwe.

## 4. Maps (`tools/maps.py`)

- `NATURAL_EARTH_NAMES`: `Cape Verde` is "Cabo Verde", `Eswatini` is "eSwatini", `São Tomé and Príncipe` is "São Tomé and Principe" and `Tanzania` is "United Republic of Tanzania". In `PROVINCE_COUNTRIES`, `Guinea-Bissau` is "Guinea Bissau".
- `SETTINGS`: all the islands of Cape Verde, Comoros and São Tomé and Príncipe are in the frame, and so are Bioko and the inner islands of Seychelles. The far ones are left out, because they would make the others too small: Annobón, Rodrigues and Aldabra.
- `KOSOVO_FILE` is now `STANDARD_FILE`, because Sudan comes from that edition too: the other one has a hole where Abyei is.
- The tables of neighbours, languages and religions, and the choices about borders, are in the specs of each map.

## 5. Styling (`css/styles.css`)

`--religion-traditional-religions` is new. See section 6 of [`specs/religions/spec.md`](../religions/spec.md).

## 6. Behaviour

The modules in `js/` don't change, only their data. `js/pwa.js` saves the images of the new countries for offline use without changes: about 3 MB more.

### Scenario mapping

| Scenario in `africa.feature` | Satisfied by |
|---|---|
| The African countries follow the American ones in alphabetical order | order of `COUNTRIES` |
| Every African country shows its continent | `continent` in `COUNTRIES`, `render()` |
| Each African country shows its flag, capital and population | `COUNTRIES`, `assets/flags/`, `render()` |
| Each African country shows its languages, main religion and currency | `COUNTRIES`, `render()` |
| Each African country shows its HDI and GDP per capita with their years | `COUNTRIES`, `render()` |
| The back of each African card shows the country and its neighbours on a map | `neighbours` and `map` in `COUNTRIES`, `assets/maps/<code>.svg` |
| The islands of a country are on its map together | `near` and `at` in `SETTINGS` |
| Western Sahara is a neighbour with its own name | `neighbours` in `COUNTRIES`, `SPANISH.name` |
| Every neighbour of a country with many has its name | `at` and `at_es` in `SETTINGS`, `TWO_LINES` |
| The back of each African card shows who governs the country | `headOfState` and `leader` in `COUNTRIES`, `renderLeader()` |
| The back of each African card shows its famous people | `famous` in `COUNTRIES`, `renderFamous()` |
| Each African country shows its official languages by region | `peoples` in `COUNTRIES`, `LANGUAGE_AREAS` |
| Each African country shows its religions by region | `religions` in `COUNTRIES`, `RELIGION_AREAS` |
| Traditional religions have their own colour | `--religion-traditional-religions` |
| The African countries are in Spanish | `SPANISH`, and the group of Spanish names in each map |
| The search and the quiz include the African countries | `js/search.js` and `js/quiz.js` read `COUNTRIES` |
| Long names fit on a small phone | the styles of the card, which don't change |

### Tests

There is no test file for this story, as for Europe and America. The tests that count countries, maps and photos get the new numbers, and `tests/helpers.js` gets the names of the new countries. `tests/pwa.spec.js` waits longer for the saved files, because there are more than a thousand.
