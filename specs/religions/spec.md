# Technical Specification: Main religion of each country

**User story:** [`religions.feature`](./religions.feature)

**Builds on:** [`specs/peoples/spec.md`](../peoples/spec.md), whose map and styling this feature reuses, and [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Every card gets a map of its main religion, at the end of its back, below the map of peoples. The country has the colour of the religion, with its name, the religion and the share of the population that follows it written on it. Other land has no names, and there is no text below the map.

- **Main religion:** the one with the most followers, as in the `religion` field: a branch, such as Catholicism, is named only when the country's own `religion` names branches. People with no religion aren't a religion, so they don't count, even where they are more.
- **Split countries:** a country is split only when an official census gives the religion of its parts and the main one isn't the same in all of them. The parts are its first-level divisions, or its municipalities where those are the first level. Parts with the same main religion are joined into one area, with their combined share. There are eight, besides the United Kingdom, which keeps its four nations although they share a religion.
- **Shares:** from the census where it asks about religion. Elsewhere, from a survey, a church register or an estimate. Section 2 names the source of each one, because the app doesn't.

### Out of scope

The other religions of each place, the people with no religion, the year and the source of each figure in the app, and the parts of countries where only surveys, not a census, give figures, such as Russia, Ukraine and Greece.

## 2. Data model (`js/countries.js`)

`religions` is now in every country, and `nations` becomes `areas`:

```js
religions: {
  map: "assets/maps/rs-religions.svg",
  areas: [
    { name: "North Bačka", religion: "Catholicism", share: 46.8 },
    { name: "Kosovo", religion: "Islam", share: 93.5 },
    { name: "Rest of Serbia", religion: "Eastern Orthodoxy", share: 82.3 },
  ],
},
```

| Field | Type | Notes |
|---|---|---|
| `religions.map` | string | Path to the SVG of the map. |
| `religions.areas` | array | One area, with the name of the country, where it isn't split. |
| `name` | string | English name. The Spanish one is in `SPANISH.area`, or in `SPANISH.name` for a whole country. |
| `religion` | string | As in the `religion` field of a country. The Spanish one is in `SPANISH.religion`. |
| `share` | number, optional | Percentage of the population, with one decimal at most. It replaces `population` and `followers`, because surveys give no counts. Left out in Vatican City. |

The `religion` field of each country doesn't change, and is the same as the one on its map, except in the split countries.

### Countries with one area

| Country | Main religion | Share | Source |
|---|---|---|---|
| Argentina | Catholicism | 62.9% | [CONICET survey, 2019](https://www.conicet.gov.ar/wp-content/uploads/Infografía-Encuesta-Religión-1.pdf), as on the front |
| Spain | Catholicism | 54.4% | CIS survey, September 2026: 38.5% non-practising and 15.9% practising, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Spain) |
| Andorra | Catholicism | 64% | World Values Survey, 2018, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Andorra) |
| Austria | Catholicism | 55.2% | Statistics Austria, 2021, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Austria) |
| Belarus | Eastern Orthodoxy | 53% | US Department of State report, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Belarus) |
| Belgium | Christianity | 34% | European Social Survey, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Belgium) |
| Croatia | Catholicism | 83% | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Croatia) |
| Cyprus | Eastern Orthodoxy | 74.5% | 2021 census, only the area controlled by the government, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Cyprus) |
| Czechia | Christianity | 11.7% | 2021 census: 9.3% Catholic and 2.4% other Christians. 30.1% didn't answer, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_the_Czech_Republic) |
| Denmark | Lutheranism | 69.8% | Statistics Denmark, second quarter of 2026: members of the Church of Denmark, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Denmark) |
| Estonia | Christianity | 26.7% | 2021 census: 16.3% Orthodox, 7.7% Lutheran and 2.7% other Christians, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Estonia) |
| Finland | Lutheranism | 62.2% | Statistics Finland, 2024: members of the Evangelical Lutheran Church, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Finland) |
| France | Christianity | 38% | [INSEE survey, 2019–2020](https://www.insee.fr/en/statistiques/7342918): 29% Catholic and 9% other Christians, aged 18 to 59, in metropolitan France |
| Germany | Christianity | 46.3% | estimate, 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Germany) |
| Greece | Eastern Orthodoxy | 81.4% | Kapa Research survey, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Greece). The US Department of State gives 81% to 90% |
| Hungary | Christianity | 42.5% | 2022 census. 40.1% didn't answer, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Hungary) |
| Iceland | Lutheranism | 61.6% | Statistics Iceland, 2026: 56.30% Church of Iceland, and 2.52%, 2.01% and 0.74% in the three free Lutheran churches, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Iceland) |
| Ireland | Catholicism | 69.1% | [2022 census, CSO, table F5051](https://data.cso.ie/table/F5051): 3,515,861 of 5,084,879 |
| Italy | Catholicism | 79.2% | Eurobarometer, 2021, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Italy), as in [`specs/europe/spec.md`](../europe/spec.md) |
| Latvia | Christianity | 68.8% | Ministry of Justice, 2019, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Latvia) |
| Liechtenstein | Catholicism | 69.6% | Office of Statistics, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Liechtenstein) |
| Lithuania | Catholicism | 74.2% | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Lithuania) |
| Luxembourg | Christianity | 53% | Eurobarometer, 2021: 46% Catholic, 2% Protestant, 2% Orthodox and 3% other Christians, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Luxembourg) |
| Malta | Catholicism | 82.6% | 2021 census, aged 15 and over, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Malta) |
| Moldova | Eastern Orthodoxy | 94.3% | 2024 census, without Transnistria, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Moldova) |
| Monaco | Catholicism | 82.3% | Pew Research Center, 2010, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Monaco) |
| Netherlands | Christianity | 28% | Statistics Netherlands, 2025, aged 15 and over: 16% Catholic and 12% Protestant, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_the_Netherlands) |
| Norway | Lutheranism | 61.7% | members of the Church of Norway, 2024, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Norway) |
| Poland | Catholicism | 71.4% | 2021 census. 20.6% didn't answer, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Poland) |
| Portugal | Catholicism | 80.2% | 2021 census, aged 15 and over, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Portugal) |
| Russia | Eastern Orthodoxy | 67% | VCIOM survey, 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Russia), as in `specs/europe/spec.md` |
| San Marino | Catholicism | 85.5% | estimate, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_San_Marino) |
| Slovakia | Catholicism | 59.8% | 2021 census: 55.8% Roman and 4.0% Greek Catholic, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Slovakia) |
| Slovenia | Catholicism | 53.8% | Slovenian Public Opinion survey, 2022, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Slovenia) |
| Sweden | Lutheranism | 50.7% | members of the Church of Sweden, 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Sweden), as in `specs/europe/spec.md` |
| Switzerland | Christianity | 54.7% | Federal Statistical Office, 2024, aged 15 and over: 30% Catholic, 18.7% Protestant and 6% other Christians, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Switzerland) |
| Ukraine | Eastern Orthodoxy | 72% | KIIS survey, 2022, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Ukraine), as in `specs/europe/spec.md` |
| Vatican City | Catholicism | none | No figure is published |

### Split countries

| Country | Area | Spanish | Main religion | Share | Source |
|---|---|---|---|---|---|
| Albania | Lezhë | Lezhë | Catholicism | 74.4% | 2023 census by county, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Albania) |
| Albania | Rest of Albania | Resto de Albania | Islam | 52.1% | 2023 census by county, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Albania): 50.67% of 2,402,113, Bektashis included, minus 18.10% of the 99,384 in Lezhë |
| Bosnia and Herzegovina | Federation of B&H | Federación de ByH | Islam | 71.3% | [2013 census, table 4.1](https://www.popis.gov.ba/popis2013/doc/RezultatiPopisa_BS.pdf): 1,581,868 of 2,219,220 |
| Bosnia and Herzegovina | Republika Srpska | República Srpska | Eastern Orthodoxy | 81.4% | [2013 census, table 4.1](https://www.popis.gov.ba/popis2013/doc/RezultatiPopisa_BS.pdf): 999,802 of 1,228,423 |
| Bosnia and Herzegovina | Brčko District | Distrito de Brčko | Islam | 42.9% | [2013 census, table 4.1](https://www.popis.gov.ba/popis2013/doc/RezultatiPopisa_BS.pdf): 35,844 of 83,516 |
| Bulgaria | Kardzhali, Razgrad and Smolyan | Kardzhali, Razgrad y Smolyan | Islam | 53.1% | [2021 census, NSI](https://www.nsi.bg/file/24016/Census2021-ethnos.pdf), with the counts by province [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Bulgaria): 181,043 of 340,684 |
| Bulgaria | Rest of Bulgaria | Resto de Bulgaria | Eastern Orthodoxy | 65% | [2021 census, NSI](https://www.nsi.bg/file/24016/Census2021-ethnos.pdf), with the counts by province [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Bulgaria): 4,091,780 Orthodox in the country, minus those in the three provinces, of 6,179,105. NSI gives the Orthodox of Smolyan; for the other two only Christians are published, which leaves the result between 64.98% and 65.03% |
| Ghana | Northern, Savannah and North East | Norte, Sabana y Noreste | Islam | 65.1% | [2021 census, volume 3C, table 5.7](https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/2021%20PHC%20General%20Report%20Vol%203C_Background%20Characteristics_181121.pdf): 2,353,681 of 3,617,213 |
| Ghana | Rest of Ghana | Resto de Ghana | Christianity | 77.9% | [2021 census, volume 3C, table 5.7](https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/2021%20PHC%20General%20Report%20Vol%203C_Background%20Characteristics_181121.pdf): 21,127,013 of 27,136,114 |
| Montenegro | Gusinje, Plav, Rožaje and Ulcinj | Gusinje, Plav, Rožaje y Ulcinj | Islam | 86.4% | [2023 census, MONSTAT, table 2](https://monstat.org/uploads/files/popis%202021/saopstenja/SAOPSTENJE_Popis%20stanovnistva%202023%20II_ENG.pdf): 48,951 of 56,674 |
| Montenegro | Rest of Montenegro | Resto de Montenegro | Eastern Orthodoxy | 77.3% | [2023 census, MONSTAT, table 2](https://monstat.org/uploads/files/popis%202021/saopstenja/SAOPSTENJE_Popis%20stanovnistva%202023%20II_ENG.pdf): 438,392 of 566,959 |
| North Macedonia | 21 municipalities | 21 municipios | Islam | 78.3% | [2021 census, MakStat, table T1012P21](https://makstat.stat.gov.mk/PXWeb/pxweb/en/MakStat/MakStat__Popisi__Popis2021__NaselenieVkupno__NaseleniePopis2021__EtnoKulturniKarakteristiki/T1012P21.px): 439,779 of 561,393 |
| North Macedonia | Rest of North Macedonia | Resto de Macedonia del Norte | Christianity | 79.6% | [2021 census, MakStat, table T1012P21](https://makstat.stat.gov.mk/PXWeb/pxweb/en/MakStat/MakStat__Popisi__Popis2021__NaselenieVkupno__NaseleniePopis2021__EtnoKulturniKarakteristiki/T1012P21.px): 1,015,214 of 1,275,320, all the Christian answers together |
| Romania | Covasna and Harghita | Covasna y Harghita | Catholicism | 49.2% | [2021 census, INS, table 2.4.1](https://www.recensamantromania.ro/wp-content/uploads/2023/06/Tabel-2.04.1-si-Tabel-2.04.2.xlsx): 242,134 of 491,992 |
| Romania | Rest of Romania | Resto de Rumanía | Eastern Orthodoxy | 75.2% | [2021 census, INS, table 2.4.1](https://www.recensamantromania.ro/wp-content/uploads/2023/06/Tabel-2.04.1-si-Tabel-2.04.2.xlsx): 13,954,120 of 18,561,823 |
| Serbia | North Bačka | Bačka del Norte | Catholicism | 46.8% | [2022 census, religion by municipality](https://popis2022.stat.gov.rs/media/31365/6_stanovnistvo-prema-veroispovesti.xlsx): 75,010 of 160,163 |
| Serbia | Kosovo | Kosovo | Islam | 93.5% | 2024 census of the Kosovo Agency of Statistics, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Kosovo). Part of the Serbs in the north didn't take part |
| Serbia | Rest of Serbia | Resto de Serbia | Eastern Orthodoxy | 82.3% | [2022 census, religion by municipality](https://popis2022.stat.gov.rs/media/31365/6_stanovnistvo-prema-veroispovesti.xlsx): 5,338,026 of 6,486,840 |
| United Kingdom | England | Inglaterra | Christianity | 46.3% | [2021 census, ONS, table TS030](https://www.nomisweb.co.uk/sources/census_2021_bulk): 26,167,899 of 56,490,048 |
| United Kingdom | Northern Ireland | Irlanda del Norte | Christianity | 79.7% | [2021 census, NISRA, table MS-B21](https://www.nisra.gov.uk/publications/census-2021-main-statistics-religion-tables): 1,516,152 of 1,903,188 |
| United Kingdom | Scotland | Escocia | Christianity | 38.8% | 2022 census, National Records of Scotland, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Scotland): 2,110,405 of 5,439,842 |
| United Kingdom | Wales | Gales | Christianity | 43.6% | ONS, as England: 1,354,773 of 3,107,494 |

Choices in the split countries:

| Country | Choice |
|---|---|
| Bosnia and Herzegovina | "B&H" is short for the name of the country, so that the name fits. In Brčko, the Orthodox (28,838) and the Catholics (17,000) are counted apart, as everywhere in the country, so Islam (35,844) is the main religion. |
| Bulgaria | In Targovishte, Christians (39,836) are slightly more than Muslims (39,481), so it stays with the rest. |
| Ghana | Natural Earth has the ten regions from before 2019. Its Northern Region is today's Northern, Savannah and North East, and Islam is the main religion of the three. In Upper West, Christians (413,400) are slightly more than Muslims (406,731). |
| Montenegro | Natural Earth has no shapes for Petnjica and Tuzi, where Islam is also the main religion: they are drawn, and counted, with the rest. Gusinje is inside its shape of Plav. |
| North Macedonia | The 21 municipalities with more Muslims than Christians: Arachinovo, Bogovinje, Brvenica, Centar Zhupa, Chair, Chashka, Debar, Dolneni, Gostivar, Kichevo, Lipkovo, Mavrovo i Rostushe, Plasnica, Saraj, Struga, Studenichani, Shuto Orizari, Tearce, Tetovo, Vrapchishte and Zhelino. |
| Romania | In Covasna, Roman Catholics (64,008) are slightly more than the Reformed (60,625). |
| Serbia | Kosovo is drawn inside Serbia, as in the country maps, but its figure comes from its own census, because Serbia's doesn't cover it. |

### Spanish (`js/spanish.js`)

`area` gets the names in the table above. The religions are already in `religion`.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `religionsMapOf(name, areas)` | Map of the main religion of Serbia: North Bačka, Catholicism, 46.8%; … | Mapa de la religión principal de Serbia: Bačka del Norte, catolicismo, 46,8 %; … |

It replaces `nationsMap(nations)`, and takes the areas already translated and formatted. The title uses the key `religion`, "Main religion" and "Religión principal", which the front already has. `religionByNation` and `religionsNote` go.

## 3. The map files

`assets/maps/<code>-religions.svg`, one per country, drawn by `tools/maps.py` when it draws the country. `draw_religions()` takes any country, not only the United Kingdom.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="religions">
    <path class="land" fill="var(--map-land)" …/>
    <path class="islam" fill="var(--religion-islam)" stroke="var(--map-line)" d="…"/>  <!-- one path per religion -->
  </g>
  <g id="religions-names-en"><text …>Kosovo <tspan …>Islam 93.5%</tspan></text> …</g>
  <g id="religions-names-es"><text …>Kosovo <tspan …>Islam 93,5 %</tspan></text> …</g>
</svg>
```

- **Shape and frame:** those of the map of peoples of the country, so Crimea, Kosovo and Northern Cyprus follow the same choices.
- **Areas:** `RELIGION_AREAS` in `tools/maps.py` lists the Natural Earth regions of each area of a split country. What is left is the "Rest of …" area.
- **Data:** the script reads `religions.areas` from `js/countries.js` and the Spanish from `js/spanish.js`, so the figures are written in one place only.
- **Names:** two lines, as now. An area made of several pieces has its name once, on the largest. `RELIGIONS_AT` fixes the place of a name, per country, where the automatic one isn't good.
- **Size:** under 60 KB each.

## 4. HTML structure (`index.html`)

`#religions-note` goes, and `#religions` is never hidden:

```html
<section id="religions" class="peoples">
  <h3 id="religions-title" data-text="religion">Main religion</h3>
  <svg id="religions-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
    <use id="religions-map-shape"></use>
    <use id="religions-map-names"></use>
  </svg>
</section>
```

## 5. Behaviour

### `js/app.js`

`renderReligions(country)` always sets the `href` of `#religions-map-shape` to `{map}#religions`, the one of `#religions-map-names` to `{map}#religions-names-{language}`, and the `aria-label` of `#religions-map` to `religionsMapOf()`. The share is formatted with `Intl.NumberFormat`, as a percentage with one decimal at most, and left out where there is none.

### `js/pwa.js`

`saveImages()` saves `religions.map` for every country.

### Scenario mapping

| Scenario in `religions.feature` | Satisfied by |
|---|---|
| The back of every card shows a map of the main religion | `religions` in every country, `renderReligions()`, no `#religions-note` |
| A country is split where its main religion changes | `areas`, `RELIGION_AREAS`, the SVG files |
| The United Kingdom keeps its four nations | its four `areas` |
| A country without a published figure shows only its religion | no `share` in Vatican City |
| A screen reader describes the map | `religionsMapOf()` set as `aria-label` |
| The map of religions is in Spanish | `SPANISH.area`, `SPANISH.religion`, `#religions-names-es` |
| The map of religions follows the theme | `<use>` and the `--religion-*` variables, with `light-dark()` |
| The map of religions fits on a small phone | `.card .map` reused |
| The map of religions is shown without a connection | `saveImages()` |

### Tests

In `tests/religions.spec.js`, two tests: "The back of every card shows a map of the main religion" and "A country is split where its main religion changes", with a step for each example. In `tests/pwa.spec.js`, `EXTRA_MAP_COUNT` becomes 94: a map of peoples and a map of religions per country.

## 6. Styling (`css/styles.css`)

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--religion-christianity` | `#f0c878` | `#6e5524` | Christianity |
| `--religion-catholicism` | `#f2b8a0` | `#7a4632` | Catholicism |
| `--religion-eastern-orthodoxy` | `#b9c4f0` | `#414f8c` | Eastern Orthodoxy |
| `--religion-lutheranism` | `#d9c2ea` | `#5e4478` | Lutheranism |
| `--religion-islam` | `#a5d8b0` | `#2f6440` | Islam |

`.card .note` goes, because nothing else uses it.

## 7. Accessibility

- The map has `role="img"` and a label that says the religion and the share of each area.
- The colour is never the only sign: each area says its religion.
- `--text` has at least 5.9:1 contrast on every `--religion-*` colour, in both themes.
