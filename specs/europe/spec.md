# Technical Specification: Countries of Europe

**User story:** [`europe.feature`](./europe.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- The **44 European countries** that were missing from Learn, for a total of 47 countries. [`specs/americas/spec.md`](../americas/spec.md) adds more after them.
- **"No data"** in place of an HDI or GDP per capita that nobody publishes.
- **"estimate"** in place of "census" under the population of countries without a usable census.

### Which countries

The 44 members of the [United Nations geoscheme for Europe](https://en.wikipedia.org/wiki/United_Nations_geoscheme_for_Europe), which include Russia and Vatican City, plus Cyprus, a member of the European Union. Spain is one of them and is already in the app, so 44 are new.

### Out of scope

- Kosovo, which isn't in the UN list.
- Turkey, Georgia, Armenia, Azerbaijan and Kazakhstan, which the UN lists under Asia.
- Territories, such as Gibraltar and the Faroe Islands. [`specs/territories/spec.md`](../territories/spec.md) shows them on the card of their country.
- Searching, filtering or jumping to a country.

## 2. Data model (`js/countries.js`)

The new countries go after Ghana, in alphabetical order by `name`. Their values are the ones in the tables of `europe.feature`, except `gdpPerCapita`, which keeps the two decimals of the source.

| Field | Change |
|---|---|
| `continent` | `"Europe"` in all of them. |
| `populationYear` | Replaces `censusYear` in every country. |
| `populationSource` | New, in every country: `"census"` or `"estimate"`. |
| `language` | Can hold several languages, separated by commas. |
| `hdi`, `hdiYear` | `null` for Monaco and Vatican City. |
| `gdpPerCapita`, `gdpYear` | `null` for Vatican City. |

```js
  {
    code: "va", name: "Vatican City", continent: "Europe", capital: "Vatican City", population: 882, populationYear: 2024, populationSource: "estimate",
    language: "Italian", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: null, hdiYear: null, gdpPerCapita: null, gdpYear: null, flag: "assets/flags/va.svg",
  },
```

### Choices in the data

| Country | Choice |
|---|---|
| Andorra, San Marino, Vatican City | Population from official registers, shown as an estimate, because no recent census total is available. |
| Bosnia and Herzegovina | The constitution names no official language. The three languages in official use are shown. |
| Cyprus | Its continent is Europe, because it is a member of the European Union and one of the European countries of the app. The UN puts it in Western Asia. |
| Cyprus | Population and religion cover only the area controlled by the government, like the census. |
| France | Census total for 1 January 2023, rounded by INSEE to the nearest thousand, without Mayotte. |
| Finland, Liechtenstein, Switzerland | The census date is 31 December 2020, so the year is 2020. |
| Moldova | Population without Transnistria, like the census. |
| Russia | Its continent is Europe, as in the UN list, although most of its land is in Asia. |
| Russia | Census total of 147,182,123 minus the 2,482,450 people counted in Crimea and Sevastopol, which the UN recognises as part of Ukraine. |
| Serbia | Population without Kosovo, like the census. |
| Switzerland | Bern is the seat of government. The law names no capital. |
| Ukraine | The only census since independence is from 2001. |
| United Kingdom | Census total aligned by the ONS to 21 March 2021, because Scotland held its census in 2022. |

### Sources

| Data | Source |
|---|---|
| HDI | UNDP Human Development Report 2026, [as listed by Wikipedia](https://en.wikipedia.org/wiki/List_of_countries_by_Human_Development_Index) |
| GDP per capita | [World Bank, NY.GDP.PCAP.CD](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD): latest year available, which is 2024 for Liechtenstein, 2023 for San Marino and 2025 for the rest |
| Capitals, languages and currencies | Each country's article on Wikipedia |
| Population | National census results, as cited in each country's article or its "Demographics of" article on Wikipedia, except the rows below |
| Population, Belarus | [2019 census](https://www.eurasian-research.org/?p=25405) |
| Population, Belgium | [Statbel](https://statbel.fgov.be/en/news/1-january-2021-belgium-had-11521238-legal-inhabitants) |
| Population, France | INSEE, [as reported by Vie-publique](https://www.vie-publique.fr/en-bref/301461-populations-de-reference-et-elections-municipales-de-2026) |
| Population, Iceland | [Statistics Iceland](https://statice.is/publications/news-archive/census/census-2021-first-results/) |
| Population, Lithuania | [Statistics Lithuania](https://osp.stat.gov.lt/en/2021-gyventoju-ir-bustu-surasymo-rezultatai) |
| Population, Norway | [Statistics Norway](https://ssb.no/en/befolkning/statistikker/folkemengde/aar-per-1-januar) |
| Population, Slovenia | [STA](https://english.sta.si/2895514/slovenia-had-2-108-977-residents-on-1-january) |
| Religion | Each country's article on Wikipedia, except the rows below |
| Religion, Cyprus | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Cyprus): 74.5% Eastern Orthodox |
| Religion, Italy | Eurobarometer 2021, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Italy): 79.2% Catholic |
| Religion, Russia | VCIOM 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Russia): 67% Orthodox |
| Religion, Sweden | Church of Sweden 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Sweden): 50.7% Lutheran |
| Religion, Ukraine | KIIS 2022, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Ukraine): 72% Eastern Orthodox |

"No religion" isn't a religion, so it's never shown, even where it is the largest group: Belgium, Czechia, Estonia and the Netherlands.

## 3. Flags

One file per new country, `assets/flags/<code>.svg`.

- The drawings are adapted from [flag-icons 7.9.0](https://github.com/lipis/flag-icons) (MIT licence), including their colours. The licence text goes in `assets/flags/license.txt`. Nothing is imported from the package.
- Every flag is redrawn to fill the 3:2 viewBox, whatever its official proportions. Stripes and crosses are adjusted. Emblems are scaled evenly, so they're never stretched.
- Switzerland and Vatican City have square flags. Their fields are extended to 3:2, and the cross and the emblem keep their shape.
- Coats of arms are kept where they are part of the national flag: Andorra, Croatia, Liechtenstein, Moldova, Montenegro, Portugal, San Marino, Serbia, Slovakia, Slovenia and Vatican City. Without them, some of these flags would look the same as others.
- Ids inside an SVG start with the country code, such as `gb-a`.

## 4. Behaviour (`js/app.js`)

`render()` changes, with a helper, `renderFigure()`, for the HDI and the GDP per capita:

- `#population-year` shows `{populationYear} {populationSource}`.
- When `hdi` is `null`, `#country-hdi` shows `No data` and `#hdi-year` gets the `hidden` attribute. Otherwise, the attribute is removed.
- `gdpPerCapita` works the same way, with `#country-gdp` and `#gdp-year`.

In `css/styles.css`, a label spans two rows only when the year under its figure isn't hidden. Otherwise, "No data" would move to the wrong column.

### Scenario mapping

| Scenario in `europe.feature` | Satisfied by |
|---|---|
| The European countries follow the first three in alphabetical order | order of `COUNTRIES` |
| Every European country shows its continent | `continent` in `COUNTRIES`, `render()` → `#country-continent` |
| Each European country shows its flag, capital and population | `COUNTRIES`, `assets/flags/`, `render()` → `#flag`, `#country-capital`, `#country-population`, `#population-year` |
| Each European country shows its languages, main religion and currency | `COUNTRIES`, `render()` → `#country-language`, `#country-religion`, `#country-currency` |
| Each European country shows its HDI and GDP per capita with their years | `COUNTRIES`, `render()` → `#country-hdi`, `#hdi-year`, `#country-gdp`, `#gdp-year` |
| A country without an HDI says so | `hdi: null` → `No data`, `#hdi-year` hidden |
| A country without an HDI or a GDP per capita says so | `hdi: null` and `gdpPerCapita: null` → `No data`, both years hidden |
| Years come back after a country without data | `render()` removes `hidden` when there is a value |
