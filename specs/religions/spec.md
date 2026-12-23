# Technical Specification: Religions of each country

**User story:** [`religions.feature`](./religions.feature)

**Builds on:** [`specs/peoples/spec.md`](../peoples/spec.md), whose map, stripes, key and styling this feature reuses, and [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Every card has a map of its religions at the end of its back, below the map of peoples. It works like that map: each region has a colour, or stripes, and a key below the map says what they mean, with the share of the population that follows each religion. There is no text on the map.

- **Main religion:** the one with the most followers. People with no religion aren't a religion, so they don't count, even where they are more.
- **Second religion:** a region is striped when at least 20% of its population follows a second religion. The stripes of the main religion are twice as wide, so that regions with the same two religions in a different order look different.
- **Regions:** those of Natural Earth, which are the first-level divisions of most countries. Regions with the same religions, in the same order, are joined into one line of the key, with their combined shares.
- **Names in the key:** a line names its regions when they are four or fewer, and isn't the rest of the country. The other lines have only religions, and the colours show where they are.
- **Sources:** a country is split only with a census, a church register or the figures of its official statistics office. Where there are only surveys by other organisations, as in Russia, Ukraine and Spain, it has one colour. Section 2 names the source of every figure, because the app doesn't.
- **Branches:** the religions are those that each source counts. A split country can name branches, such as Catholicism and Protestantism, although its `religion` field says Christianity.

### Out of scope

Third religions, the people with no religion, the year and the source of each figure in the app, and changes to the `religion` field on the front of the card.

## 2. Data model (`js/countries.js`)

`areas` becomes `key`, with one entry per line of the key:

```js
religions: {
  map: "assets/maps/al-religions.svg",
  key: [
    { religions: [{ name: "Islam", share: 52.9 }] },
    { place: "Lezhë", religions: [{ name: "Catholicism", share: 74.4 }] },
    { place: "Shkodër", religions: [{ name: "Islam", share: 47.3 }, { name: "Catholicism", share: 43.5 }] },
    { place: "Gjirokastër", religions: [{ name: "Islam", share: 35.4 }, { name: "Eastern Orthodoxy", share: 25.3 }] },
  ],
},
```

| Field | Type | Notes |
|---|---|---|
| `religions.map` | string | Path to the SVG of the map. |
| `religions.key` | array | One entry per colour or stripe pattern, in the order of the key. The United Kingdom has one per nation. |
| `key[].place` | string, optional | English names of the regions. The Spanish ones are in `SPANISH.area`. |
| `key[].religions` | array | The main religion, and the second one where the area is striped. |
| `religions[].name` | string | The Spanish one is in `SPANISH.religion`. |
| `religions[].share` | number, optional | Percentage of the population, with one decimal at most. Left out in Vatican City. |

### Countries with one colour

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
| Finland | Lutheranism | 62.2% | Statistics Finland, 2024: members of the Evangelical Lutheran Church, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Finland) |
| France | Christianity | 38% | [INSEE survey, 2019–2020](https://www.insee.fr/en/statistiques/7342918): 29% Catholic and 9% other Christians, aged 18 to 59, in metropolitan France |
| Greece | Eastern Orthodoxy | 81.4% | Kapa Research survey, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Greece). The US Department of State gives 81% to 90% |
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
| Norway | Lutheranism | 61.7% | members of the Church of Norway, 2024, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Norway) |
| Poland | Catholicism | 71.4% | 2021 census. 20.6% didn't answer, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Poland) |
| Portugal | Catholicism | 80.2% | 2021 census, aged 15 and over, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Portugal) |
| Russia | Eastern Orthodoxy | 67% | VCIOM survey, 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Russia), as in `specs/europe/spec.md` |
| San Marino | Catholicism | 85.5% | estimate, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_San_Marino) |
| Slovakia | Catholicism | 59.8% | 2021 census: 55.8% Roman and 4.0% Greek Catholic, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Slovakia) |
| Slovenia | Catholicism | 53.8% | Slovenian Public Opinion survey, 2022, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Slovenia) |
| Sweden | Lutheranism | 50.7% | members of the Church of Sweden, 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Sweden), as in `specs/europe/spec.md` |
| Ukraine | Eastern Orthodoxy | 72% | KIIS survey, 2022, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Ukraine), as in `specs/europe/spec.md` |
| Vatican City | Catholicism | none | No figure is published |
| Antigua and Barbuda | Protestantism | 71.3% | World Religion Database, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Antigua_and_Barbuda) |
| Bahamas | Protestantism | 75.1% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/The_Bahamas) |
| Barbados | Christianity | 75.6% | 2020 estimate, CIA World Factbook, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Barbados) |
| Belize | Christianity | 61.9% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Belize). The branches are counted one by one, and only the Catholic Church passes 20%, in every district |
| Bolivia | Catholicism | 81.4% | World Religion Database, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Bolivia) |
| Canada | Christianity | 53.3% | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Canada). No other religion reaches 20% in any province or territory: the highest is Sikhism, 5.9% in British Columbia |
| Colombia | Catholicism | 63.6% | CIA World Factbook, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Colombia) |
| Costa Rica | Christianity | 72.6% | CIEP-UCR survey, 2021, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Costa_Rica) |
| Cuba | Christianity | 58.9% | CIA World Factbook, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Cuba) |
| Dominica | Christianity | 94.4% | Pew-Templeton, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Dominica) |
| Dominican Republic | Christianity | 72.9% | Latinobarómetro, 2024, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Dominican_Republic) |
| Ecuador | Catholicism | 68.2% | survey, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Ecuador) |
| El Salvador | Christianity | 81.5% | US Department of State report, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/El_Salvador) |
| Grenada | Christianity | 96.6% | World Religion Database, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Grenada) |
| Guatemala | Christianity | 88.1% | survey, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Guatemala) |
| Haiti | Christianity | 87% | Pew Research Center, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Haiti) |
| Honduras | Protestantism | 55% | CIA World Factbook, 2023, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Honduras) |
| Jamaica | Protestantism | 64.8% | 2011 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Jamaica) |
| Nicaragua | Christianity | 84.8% | Latinobarómetro, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Nicaragua) |
| Panama | Catholicism | 63.2% | government household survey, 2015, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Panama) |
| Paraguay | Catholicism | 87.4% | World Religion Database, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Paraguay) |
| Saint Kitts and Nevis | Protestantism | 81.3% | World Religion Database, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Saint_Kitts_and_Nevis) |
| Saint Lucia | Catholicism | 50.3% | 2022 census: 86,967 of 172,948, [as cited by City Population](https://www.citypopulation.de/en/stlucia/admin/). It is the largest group in every district |
| Saint Vincent and the Grenadines | Christianity | 82.4% | 2023 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Saint_Vincent_and_the_Grenadines). Its churches are counted one by one, so there is no figure for a branch |
| United States | Christianity | 65% | Gallup, 2025, [as cited by Wikipedia](https://en.wikipedia.org/wiki/United_States) |
| Uruguay | Christianity | 48% | survey, 2018, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Uruguay): 38% Catholic and 10% other Christians |
| Venezuela | Catholicism | 72% | Latinobarómetro, 2024, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Venezuela) |
| Algeria | Islam | 98.2% | 2025 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Algeria) |
| Botswana | Christianity | 86.5% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Botswana) |
| Burundi | Catholicism | 63.7% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Burundi) |
| Cameroon | Christianity | 69.2% | 2005 census, [as cited by the US Department of State](https://common.usembassy.gov/wp-content/uploads/sites/46/2023/07/CAMEROON-IRF-2022-FRE-FINAL.pdf). Its report gives only the largest religion of each region, so the country isn't split |
| Cape Verde | Catholicism | 72.5% | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Cape_Verde) |
| Central African Republic | Christianity | 73.2% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Central_African_Republic). The shares by prefecture found aren't from a census |
| Chad | Islam | 58.4% | 2009 census, [as cited by the CIA World Factbook](https://worldfactbookarchive.org/archive/field/TD/Religions). No figures by region were found |
| Comoros | Islam | 99.6% | estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Comoros) |
| Democratic Republic of the Congo | Christianity | 95.9% | 2026 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo) |
| Djibouti | Islam | 94% | estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Djibouti) |
| Egypt | Islam | 90% | CIA World Factbook, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Egypt). The estimates go from 85% to 95% |
| Equatorial Guinea | Christianity | 88.7% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Equatorial_Guinea) |
| Eritrea | Christianity | 61.4% | Eritrea Population and Health Survey, 2010, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Eritrea). Other estimates go from 47% to 63% |
| Eswatini | Protestantism | 84.2% | 2017 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Eswatini) |
| Gabon | Christianity | 80.2% | 2021 survey, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Gabon) |
| Gambia | Islam | 95.7% | 2024 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/The_Gambia) |
| Ivory Coast | Islam | 42.5% | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Ivory_Coast): 39.8% are Christians. No figures by region were found |
| Lesotho | Christianity | 92.1% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Lesotho) |
| Liberia | Protestantism | 76.3% | 2018 survey, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Liberia). The 2022 census gives 84.9% for all the Christians, without branches |
| Libya | Islam | 96.6% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Libya) |
| Madagascar | Christianity | 85% | Pew Research Center, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Madagascar) |
| Mali | Islam | 96.4% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Mali). No other religion reaches 20% in any region: the highest is Christianity, 17% in San |
| Mauritania | Islam | 100% | government census and CIA World Factbook, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Mauritania) |
| Mauritius | Hinduism | 47.9% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Mauritius). The figures are by village and town, too small for this map |
| Morocco | Islam | 99.7% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Morocco) |
| Namibia | Christianity | 87.9% | 2023 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Namibia) |
| Niger | Islam | 99.3% | 2012 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Niger) |
| Nigeria | Islam | 53.5% | CIA World Factbook, 2018, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Nigeria): 45.9% are Christians. The last census with this question is from 1963, so the country isn't split |
| Republic of the Congo | Christianity | 87.2% | Demographic and Health Survey, 2025, aged 15 to 49, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_the_Republic_of_the_Congo) |
| Rwanda | Christianity | 92.8% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Rwanda) |
| São Tomé and Príncipe | Christianity | 81.1% | 2020 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/São_Tomé_and_Príncipe) |
| Senegal | Islam | 91% | 2025 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Senegal) |
| Seychelles | Catholicism | 61.3% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Seychelles) |
| Somalia | Islam | 99.9% | estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Somalia) |
| South Africa | Christianity | 85.3% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_South_Africa). No other religion reaches 20% in any province: the highest is the traditional ones, 13.6% in KwaZulu-Natal |
| South Sudan | Christianity | 60.5% | Pew-Templeton, 2020, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_South_Sudan): 32.9% follow traditional religions |
| Sudan | Islam | 97% | 2022 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Sudan) |
| Tanzania | Christianity | 57% | 2022 estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Tanzania): 37% are Muslims. The censuses don't ask about religion, so Zanzibar isn't split |
| Togo | Christianity | 49.2% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Togo). No figures by region were found |
| Tunisia | Islam | 99% | estimate, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Tunisia) |
| Uganda | Christianity | 81.7% | 2024 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Uganda). No other religion reached 20% in any region in the 2002 census |
| Zambia | Protestantism | 74.5% | 2022 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Zambia) |
| Zimbabwe | Protestantism | 69.2% | 2017 survey, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Zimbabwe) |

Their regions were checked where an official source has them, and no second religion reaches 20% in any region that Natural Earth has:

| Country | Highest second religion in a region | Source |
|---|---|---|
| Austria | Islam, 14.8% in Vienna | Statistics Austria, 2021, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Austria) |
| Croatia | Eastern Orthodoxy, 13.5% in Vukovar-Srijem | 2021 census, [as cited by City Population](https://www.citypopulation.de/en/croatia/admin/) |
| Lithuania | Eastern Orthodoxy, under 10% in every county. It is the main religion in Visaginas, but Natural Earth only has counties | 2021 census, [as cited by City Population](https://www.citypopulation.de/en/lithuania/admin/) |
| Poland | Eastern Orthodoxy, 8.3% in Podlaskie | [2021 census, GUS, table 5](https://stat.gov.pl/spisy-powszechne/nsp-2021/nsp-2021-wyniki-ostateczne/tablice-z-ostatecznymi-danymi-w-zakresie-przynaleznosci-narodowo-etnicznej-jezyka-uzywanego-w-domu-oraz-przynaleznosci-do-wyznania-religijnego,10,1.html) |
| Portugal | None: other Christians are 10.3% in the Algarve | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Portugal) |
| Slovakia | Lutheranism, under 10% in every region | 2021 census, [as cited by City Population](https://www.citypopulation.de/en/slovakia/admin/) |

The regions of the other countries weren't checked one by one. Argentina, Belarus, Belgium, France, Greece, Italy, Russia, Spain and Ukraine have national figures from surveys or estimates only.

### Split countries

In the order of the key. An entry without a name in the key has "–". The regions are named as in Natural Earth.

| Country | Name in the key | Spanish | Religions | Regions |
|---|---|---|---|---|
| Albania | – | – | Islam 52.9% | the rest |
| Albania | Lezhë | Lezhë | Catholicism 74.4% | Lezhë |
| Albania | Shkodër | Shkodër | Islam 47.3%, Catholicism 43.5% | Shkodër |
| Albania | Gjirokastër | Gjirokastër | Islam 35.4%, Eastern Orthodoxy 25.3% | Gjirokastër |
| Bosnia and Herzegovina | – | – | Islam 87.2% | the rest: Una-Sana, Tuzla, Zenica-Doboj, Bosnian Podrinje and Sarajevo |
| Bosnia and Herzegovina | Republika Srpska | República Srpska | Eastern Orthodoxy 81.4% | its seven Natural Earth regions |
| Bosnia and Herzegovina | Central Bosnia | Bosnia Central | Islam 58%, Catholicism 37.7% | Central Bosnia |
| Bosnia and Herzegovina | Posavina, West Herzegovina and Canton 10 | Posavina, Herzegovina Occidental y Cantón 10 | Catholicism 85.7% | Posavina, West Herzegovina, West Bosnia |
| Bosnia and Herzegovina | Herzegovina-Neretva | Herzegovina-Neretva | Catholicism 52.7%, Islam 41.2% | Herzegovina-Neretva |
| Bosnia and Herzegovina | Brčko District | Distrito de Brčko | Islam 42.9%, Eastern Orthodoxy 34.5% | Brčko Distrikt |
| Bulgaria | – | – | Eastern Orthodoxy 66.2% | the rest |
| Bulgaria | Shumen, Silistra and Targovishte | Shumen, Silistra y Targovishte | Eastern Orthodoxy 44.5%, Islam 35.4% | Shumen, Silistra, Targovishte |
| Bulgaria | Razgrad and Smolyan | Razgrad y Smolyan | Islam 46.3%, Eastern Orthodoxy 28.2% | Razgrad, Smolyan |
| Bulgaria | Kardzhali | Kardzhali | Islam 62.8% | Kardzhali |
| Estonia | Harju and Ida-Viru | Harju e Ida-Viru | Eastern Orthodoxy 24.8% | Harju, Ida-Viru |
| Estonia | – | – | Lutheranism 10.1% | the rest |
| Germany | – | – | Protestantism 25.4% | the rest |
| Germany | Baden-Württemberg, North Rhine-Westphalia and Rhineland-Palatinate | Baden-Wurtemberg, Renania del Norte-Westfalia y Renania-Palatinado | Catholicism 32.9%, Protestantism 23.5% | Baden-Württemberg, Nordrhein-Westfalen, Rheinland-Pfalz |
| Germany | Bavaria and Saarland | Baviera y Sarre | Catholicism 44.6% | Bayern, Saarland |
| Ghana | – | – | Christianity 80.5% | the rest |
| Ghana | Northern, Savannah and North East | Norte, Sabana y Noreste | Islam 65.1%, Christianity 22.3% | Northern |
| Ghana | Upper East and Upper West | Alto Oriental y Alto Occidental | Christianity 48%, Islam 36% | Upper East, Upper West |
| Hungary | – | – | Catholicism 31.4% | the rest |
| Hungary | Szabolcs-Szatmár-Bereg | Szabolcs-Szatmár-Bereg | Calvinism 29.7%, Catholicism 25.8% | Szabolcs-Szatmár-Bereg, Nyíregyháza |
| Hungary | Hajdú-Bihar | Hajdú-Bihar | Calvinism 23.7% | Hajdú-Bihar, Debrecen |
| Montenegro | – | – | Eastern Orthodoxy 82.1% | the rest |
| Montenegro | Bar, Berane, Bijelo Polje and Petnjica | Bar, Berane, Bijelo Polje y Petnjica | Eastern Orthodoxy 58.4%, Islam 35.4% | Bar, Berane, Bijelo Polje |
| Montenegro | Gusinje, Plav, Rožaje and Ulcinj | Gusinje, Plav, Rožaje y Ulcinj | Islam 86.4% | Plav, Rožaje, Ulcinj |
| Netherlands | – | – | Protestantism 17.8% | the rest |
| Netherlands | Limburg, North Brabant and North Holland | Limburgo, Brabante Septentrional y Holanda Septentrional | Catholicism 26% | Limburg, Noord-Brabant, Noord-Holland |
| North Macedonia | – | – | Christianity 84.2% | the rest |
| North Macedonia | – | – | Islam 85.6% | 15 municipalities, listed below |
| North Macedonia | – | – | Christianity 61.9%, Islam 30.4% | 11 municipalities, listed below |
| North Macedonia | – | – | Islam 63.6%, Christianity 30.6% | 6 municipalities, listed below |
| Romania | – | – | Eastern Orthodoxy 76.6% | the rest |
| Romania | Mureș | Mureș | Eastern Orthodoxy 48.4%, Calvinism 22.1% | Mures |
| Romania | Satu Mare | Satu Mare | Eastern Orthodoxy 46.2%, Catholicism 20.9% | Satu Mare |
| Romania | Harghita | Harghita | Catholicism 61.3% | Harghita |
| Romania | Covasna | Covasna | Catholicism 32.2%, Calvinism 30.3% | Covasna |
| Serbia | – | – | Eastern Orthodoxy 85.2% | the rest |
| Serbia | Kosovo | Kosovo | Islam 93.5% | Kosovo |
| Serbia | Raška and Pčinja | Raška y Pčinja | Eastern Orthodoxy 56.6%, Islam 36.7% | Raški, Pcinjski |
| Serbia | North Bačka | Bačka del Norte | Catholicism 46.8%, Eastern Orthodoxy 30.8% | Severno-Backi |
| Serbia | North Banat | Banato del Norte | Eastern Orthodoxy 45.3%, Catholicism 43.5% | Severno-Banatski |
| Switzerland | – | – | Catholicism 39.3% | the rest |
| Switzerland | – | – | Protestantism 25.1%, Catholicism 23.5% | Zürich, Basel-Landschaft, Thurgau, Appenzell Ausserrhoden, Glarus |
| Switzerland | Bern and Schaffhausen | Berna y Schaffhausen | Protestantism 43.5% | Bern, Schaffhausen |
| Switzerland | Grisons | Grisones | Catholicism 38.9%, Protestantism 28.5% | Graubünden |
| United Kingdom | England | Inglaterra | Christianity 46.3% | the rest |
| United Kingdom | Northern Ireland | Irlanda del Norte | Catholicism 42.3%, Protestantism 37.4% | region:Northern Ireland |
| United Kingdom | Scotland | Escocia | Christianity 38.8% | its four regions, as now |
| United Kingdom | Wales | Gales | Christianity 43.6% | its two regions, as now |
| Brazil | – | – | Catholicism 56.5%, Protestantism 27% | the rest |
| Brazil | Acre and Rondônia | Acre y Rondonia | Protestantism 42.2%, Catholicism 40.2% | Acre, Rondônia |
| Brazil | Piauí and Sergipe | Piauí y Sergipe | Catholicism 73.5% | Piauí, Sergipe |
| Chile | – | – | Catholicism 56.1% | the rest |
| Chile | Biobío, La Araucanía, Los Ríos and Ñuble | Biobío, La Araucanía, Los Ríos y Ñuble | Catholicism 45.4%, Protestantism 29.6% | Bío-Bío, La Araucanía, Los Ríos, Ñuble |
| Guyana | – | – | Christianity 90.8% | the rest |
| Guyana | – | – | Christianity 58.7%, Hinduism 29.4% | Cuyuni-Mazaruni, Demerara-Mahaica, East Berbice-Corentyne, Essequibo Islands-West Demerara, Mahaica-Berbice |
| Mexico | – | – | Catholicism 79.9% | the rest |
| Mexico | Campeche, Chiapas, Quintana Roo and Tabasco | Campeche, Chiapas, Quintana Roo y Tabasco | Catholicism 56.8%, Protestantism 28.6% | Campeche, Chiapas, Quintana Roo, Tabasco |
| Peru | – | – | Catholicism 77.6% | the rest |
| Peru | – | – | Catholicism 66.2%, Protestantism 24.1% | Amazonas, Ayacucho, Huancavelica, Huánuco, Loreto, Pasco, San Martín, Ucayali |
| Suriname | – | – | Christianity 48.1% | the rest |
| Suriname | Saramacca and Wanica | Saramacca y Wanica | Hinduism 40.6%, Christianity 28.7% | Saramacca, Wanica |
| Suriname | Nickerie | Nickerie | Hinduism 43.2%, Islam 22.5% | Nickerie |
| Suriname | Commewijne | Commewijne | Islam 40.4%, Hinduism 24.5% | Commewijne |
| Trinidad and Tobago | – | – | Christianity 63.9% | the rest, with Tobago |
| Trinidad and Tobago | – | – | Christianity 45.4%, Hinduism 28.1% | Chaguanas, Couva-Tabaquite-Talparo, Princes Town, Rio Claro-Mayaro, Siparia |
| Trinidad and Tobago | Penal-Debe | Penal-Debe | Hinduism 43%, Christianity 34.6% | Penal-Debe |
| Angola | – | – | Catholicism 52.9%, Protestantism 31.8% | the rest |
| Angola | – | – | Protestantism 40.3%, Catholicism 34.8% | Bengo, Luanda, Lunda Sul, Moxico, Uíge |
| Angola | Cunene | Cunene | Catholicism 72% | Cunene |
| Angola | Lunda Norte | Lunda Norte | Protestantism 45% | Lunda Norte |
| Benin | – | – | Christianity 65.3% | the rest |
| Benin | Atlantique and Zou | Atlántico y Zou | Christianity 52.3%, Traditional religions 34.2% | Atlantique, Zou |
| Benin | Atakora, Kouffo and Mono | Atakora, Kouffo y Mono | Traditional religions 52.8%, Christianity 26.7% | Atakora, Kouffo, Mono |
| Benin | Alibori, Borgou and Donga | Alibori, Borgou y Donga | Islam 71.2% | Alibori, Borgou, Donga |
| Burkina Faso | – | – | Islam 79.1% | the rest |
| Burkina Faso | – | – | Islam 61.7%, Christianity 33% | Boucle du Mouhoun, Centre, Centre-Est, Centre-Ouest, Centre-Sud, Plateau-Central |
| Burkina Faso | Est | Este | Christianity 43.3%, Islam 34.6% | Est |
| Burkina Faso | Sud-Ouest | Suroeste | Traditional religions 48.1%, Christianity 30.1% | Sud-Ouest |
| Ethiopia | – | – | Christianity 82.4% | the rest |
| Ethiopia | Oromia and Benishangul-Gumuz | Oromía y Benishangul-Gumuz | Christianity 48.2%, Islam 47.4% | Oromiya, Benshangul-Gumaz |
| Ethiopia | Dire Dawa and Harari | Dire Dawa y Harari | Islam 70.2%, Christianity 29.5% | Dire Dawa, Harari People |
| Ethiopia | Afar and Somali | Afar y Somalí | Islam 97.6% | Afar, Somali |
| Guinea | – | – | Islam 96.5% | the rest |
| Guinea | Nzérékoré | Nzérékoré | Islam 46.7%, Christianity 28.1% | Nzérékoré |
| Guinea-Bissau | – | – | Islam 77.2% | the rest |
| Guinea-Bissau | Oio and Tombali | Oio y Tombali | Islam 42.4%, Traditional religions 21.8% | Oio, Tombali |
| Guinea-Bissau | Biombo and Cacheu | Biombo y Cacheu | Traditional religions 36%, Christianity 30.5% | Biombo, Cacheu |
| Guinea-Bissau | Bissau | Bisáu | Christianity 40.2%, Islam 34.2% | Bissau |
| Guinea-Bissau | Bolama | Bolama | Christianity 30.7%, Traditional religions 24.6% | Bolama |
| Kenya | – | – | Christianity 93.9% | the rest |
| Kenya | Coast | Costa | Christianity 56.8%, Islam 36.9% | Coast |
| Kenya | North Eastern | Nororiental | Islam 98.7% | North-Eastern |
| Malawi | – | – | Christianity 82.8% | the rest |
| Malawi | Southern Region | Región Sur | Christianity 70.3%, Islam 24.2% | Southern, Machinga |
| Mozambique | – | – | Christianity 72.9% | the rest |
| Mozambique | Cabo Delgado and Niassa | Cabo Delgado y Niassa | Islam 55.3%, Christianity 38.1% | Cabo Delgado, Niassa |
| Mozambique | Nampula | Nampula | Christianity 46.8%, Islam 39.7% | Nampula |
| Sierra Leone | – | – | Islam 83.2% | the rest |
| Sierra Leone | Eastern and Western | Este y Oeste | Islam 69.3%, Christianity 29.5% | Eastern, Western |

| Country | Source |
|---|---|
| Albania | 2023 census by county, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Albania), weighted with the [population of each county](https://en.wikipedia.org/wiki/Counties_of_Albania). Bektashis are counted in Islam |
| Bosnia and Herzegovina | [2013 census, tables 4.1 and 4.2](https://www.popis.gov.ba/popis2013/doc/RezultatiPopisa_BS.pdf) |
| Bulgaria | [2021 census, NSI](https://www.nsi.bg/file/24016/Census2021-ethnos.pdf), with the counts by province [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Bulgaria), and the Orthodox of [Shumen](https://www.nsi.bg/tsb/wp-content/uploads/2022/12/44_Census2021_ethnos_OSI_Shumen-1.pdf), [Smolyan](https://www.nsi.bg/tsb/wp-content/uploads/2022/12/Census2021_ethnos_Smolyan.pdf) and [Kardzhali](https://www.nsi.bg/tsb/wp-content/uploads/2022/12/etnos-TSB_YUG_KARDZHALI.pdf) |
| Estonia | [2021 census, Statistics Estonia, table RL21452](https://andmed.stat.ee/en/stat/RL21452), aged 15 and over |
| Germany | [2022 census, Destatis, religion by municipality](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Zensus2022/Publikationen/publikationen-akkordeon-sonderauswertungen.html), added up by state: members of the two churches in the registers |
| Ghana | [2021 census, volume 3C, table 5.7](https://census2021.statsghana.gov.gh/gssmain/fileUpload/reportthemelist/2021%20PHC%20General%20Report%20Vol%203C_Background%20Characteristics_181121.pdf) |
| Hungary | 2022 census by county, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Hungary) |
| Montenegro | [2023 census, MONSTAT, table 2](https://monstat.org/uploads/files/popis%202021/saopstenja/SAOPSTENJE_Popis%20stanovnistva%202023%20II_ENG.pdf) |
| Netherlands | [Statistics Netherlands, average of 2021–2025 by province](https://www.cbs.nl/en-gb/news/2026/11/limburg-is-the-only-province-where-most-people-still-identify-as-religious), aged 15 and over, weighted with the population of each province in 2023 |
| North Macedonia | [2021 census, MakStat, table T1012P21](https://makstat.stat.gov.mk/PXWeb/pxweb/en/MakStat/MakStat__Popisi__Popis2021__NaselenieVkupno__NaseleniePopis2021__EtnoKulturniKarakteristiki/T1012P21.px) |
| Romania | [2021 census, INS, table 2.4.1](https://www.recensamantromania.ro/wp-content/uploads/2023/06/Tabel-2.04.1-si-Tabel-2.04.2.xlsx) |
| Serbia | [2022 census, religion by municipality](https://popis2022.stat.gov.rs/media/31365/6_stanovnistvo-prema-veroispovesti.xlsx). Kosovo: 2024 census of the Kosovo Agency of Statistics, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Kosovo); part of the Serbs in the north didn't take part |
| Switzerland | [Federal Statistical Office, religion by canton, 2022](https://www.bfs.admin.ch/asset/en/30166046), aged 15 and over |
| United Kingdom | 2021 census: [ONS, table TS030](https://www.nomisweb.co.uk/sources/census_2021_bulk), and [NISRA, table MS-B19](https://www.nisra.gov.uk/publications/census-2021-main-statistics-religion-tables). Scotland: 2022 census, National Records of Scotland, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Scotland) |
| Brazil | 2022 census, aged 10 and over, [IBGE, table 9537](https://sidra.ibge.gov.br/tabela/9537) |
| Chile | 2024 census, aged 15 and over, [as cited by City Population](https://www.citypopulation.de/en/chile/admin/) |
| Guyana | [2012 census, Bureau of Statistics, table 2.19](https://statisticsguyana.gov.gy/wp-content/uploads/2019/10/Final_2012_Census_Compendium2.pdf). The 2022 figures by religion are not published |
| Mexico | 2020 census, [as cited by City Population](https://www.citypopulation.de/en/mexico/admin/) |
| Peru | 2017 census, aged 12 and over, [as cited by City Population](https://www.citypopulation.de/en/peru/admin/) |
| Suriname | 2004 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Suriname), because no figures by district were found for 2012. Joined districts are weighted by their population |
| Trinidad and Tobago | [2011 census, CSO, table 8](https://cso.gov.tt/wp-content/uploads/2020/01/2011-Demographic-Report.pdf). "Other" and "Not stated" aren't counted as Christians |
| Angola | 2024 census, [as cited by City Population](https://www.citypopulation.de/en/angola/admin/). The 21 provinces of today are joined into the 18 of Natural Earth |
| Benin | 2002 census, [INSAE, Principaux indicateurs socio-démographiques](https://ireda.ceped.org/inventaire/ressources/INDIC.pdf), the last one found with every department. Vodun and "Autre traditionnelle" are added together, and so are the Christian churches |
| Burkina Faso | 2019 census, [INSD, table I.22](https://www.insd.bf/sites/default/files/2024-06/Volume%20des%20tableaux%20statistiques_%205e%20RGPH.pdf). Catholics and Protestants are added together |
| Ethiopia | 2007 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Ethiopia). Orthodox, Protestants and Catholics are added together |
| Guinea | 2014 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Guinea) |
| Guinea-Bissau | 2009 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Guinea-Bissau). In the country, 15.9% didn't answer |
| Kenya | 2019 census, [as cited by City Population](https://www.citypopulation.de/en/kenya/admin/). Catholics, Protestants, Evangelicals and other Christians are added together |
| Malawi | 2018 census, [as cited by City Population](https://www.citypopulation.de/en/malawi/admin/) |
| Mozambique | 2017 census, INE, table 11 of each province, as cited by Wikipedia for [Cabo Delgado](https://en.wikipedia.org/wiki/Cabo_Delgado_Province), [Nampula](https://en.wikipedia.org/wiki/Nampula_Province) and [Niassa](https://en.wikipedia.org/wiki/Niassa_Province). The rest is worked out from the [national total](https://en.wikipedia.org/wiki/Religion_in_Mozambique) |
| Sierra Leone | [2015 census, Statistics Sierra Leone, table 5.3](https://sierraleone.unfpa.org/sites/default/files/pub-pdf/Population%20structure%20Report_1.pdf) |

Choices in the split countries:

| Country | Choice |
|---|---|
| Bosnia and Herzegovina | The Federation is now split into its ten cantons, which shows its Catholic areas. Natural Earth calls Canton 10 "West Bosnia". Republika Srpska stays in one piece, because its Natural Earth regions aren't divisions of the census, which goes from the entity straight to the municipalities. |
| Bulgaria | The census office publishes the Orthodox of Shumen, Smolyan and Kardzhali, but only all the Christians of Razgrad, Silistra and Targovishte. There, 97.6% of the Christians are taken as Orthodox, as in Shumen. The true shares can differ by up to 0.3 points. |
| Germany | "Protestantism" is membership of the Evangelical Church. In the eastern states most people have no religion, so a small share is enough to be the main one. |
| Ghana | Natural Earth has the ten regions from before 2019. Its Northern Region is today's Northern, Savannah and North East. |
| Hungary, Romania | The censuses count Calvinists (Reformed) apart from other Protestants, so the maps do too. In Romania, Catholics are the Roman and the Greek Catholics, and the Orthodox include the Serbian Orthodox. Nyíregyháza and Debrecen are separate shapes in Natural Earth, and are joined to their counties. |
| Montenegro | In Natural Earth, Petnjica is inside Berane, Gusinje inside Plav, and Tuzi and Zeta inside Podgorica: they are drawn, and counted, together. Islam is the main religion in Petnjica and Tuzi. |
| North Macedonia | All the Christian answers are counted together, because many people answered only "Christian". Islam: Arachinovo, Bogovinje, Centar Zhupa, Chair, Debar, Lipkovo, Mavrovo i Rostushe, Plasnica, Saraj, Studenichani, Shuto Orizari, Tearce, Tetovo, Vrapchishte and Zhelino. Christianity and Islam: Butel, Gazi Baba, Gradsko, Jegunovce, Karbinci, Konche, Krushevo, Kumanovo, Resen, Sopishte and Vasilevo. Islam and Christianity: Brvenica, Chashka, Dolneni, Gostivar, Kichevo and Struga. Natural Earth has no shape for Petrovec (Christianity 54.1%, Islam 39.2%): it is drawn, and counted, with the rest. |
| Serbia | Kosovo is drawn inside Serbia, as in the country maps, but its figure comes from its own census, because Serbia's doesn't cover it. |
| United Kingdom | The census of England and Wales doesn't ask for the branch, so they show Christianity, and so does Scotland, where only one branch, the Church of Scotland (20.4%), reaches 20%. In Northern Ireland, "Protestantism" includes the other Christians (6.9%). |
| Guyana | Natural Earth has the names of its regions mixed up. The striped ones are really Pomeroon-Supenaam, Essequibo Islands-West Demerara, Demerara-Mahaica, Mahaica-Berbice and East Berbice-Corentyne. |
| Suriname | The map uses the 2004 census, and the front of the card the 2012 one, which has no figures by district. |
| Trinidad and Tobago | "The rest" includes Tobago and the towns of the north. |
| African countries | Where Christianity and another religion share a country, all the Christian churches are counted together. Only Angola is split between two of them. |
| Benin | Vodun is counted with the other traditional religions. |
| Figures of several regions together | They are worked out with the population of each region. |
| Cameroon, Chad, Ivory Coast, Liberia, Nigeria, Tanzania, Togo | They have one colour, although their north and south, or coast and inland, differ, because no census figures by region were found. |

### Spanish (`js/spanish.js`)

`area` has only the names in the table of split countries. `religion` gets "Protestantismo", "Calvinismo", "Hinduismo" and "Religiones tradicionales".

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `religionsLine(place, religions)` | Lezhë: Catholicism 74.4% | Lezhë: catolicismo 74,4 % |
| `religionsMapOf(name, key)` | Map of the main religion of Albania: Islam 52.9%; Lezhë: Catholicism 74.4%; … | Mapa de la religión principal de Albania: Islam 52,9 %; Lezhë: catolicismo 74,4 %; … |

`religionsLine()` takes values that are already translated and formatted. In Spanish, a religion is in lower case, except at the start of a line. `religionsMapOf()` takes the finished lines.

## 3. The map files

`assets/maps/<code>-religions.svg`, one per country, drawn by `tools/maps.py`, with the same structure as `<code>-peoples.svg`:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="religions">
    <path class="land" fill="var(--map-land)" …/>
    <path fill="var(--religion-islam)" stroke="var(--map-line)" d="…"/>  <!-- one path per main religion -->
    <path fill="var(--religion-catholicism)" d="…"/>                     <!-- the stripes, cut to their areas -->
    <path fill="none" stroke="var(--map-line)" d="…"/>                  <!-- the borders of the striped areas -->
  </g>
</svg>
```

- **Drawing:** `draw_peoples()` and `draw_religions()` share `draw_areas()`, which fills the areas and draws the stripes.
- **Stripes:** 4 units wide for the main religion and 2 for the second one. On the map of peoples, they are still equal.
- **Areas:** `RELIGION_AREAS` lists, for each split country, the Natural Earth regions of each entry of its key, in the same order. One entry has `None`, and takes the rest. The script reads the religions from `js/countries.js`, and stops if the number of entries is different.
- **Removed:** the `religions-names-en` and `religions-names-es` groups, `RELIGIONS_AT`, `RELIGIONS_FONT`, and the code that places those names.
- **Size:** under 60 KB each.

## 4. HTML structure (`index.html`)

`#religions-map-names` goes, and `#religions-key` is new:

```html
<section id="religions" class="peoples">
  <h3 id="religions-title" data-text="religion">Main religion</h3>
  <svg id="religions-map" class="map" viewBox="0 0 300 200" role="img" aria-label="">
    <use id="religions-map-shape"></use>
  </svg>
  <ul id="religions-key" class="map-key" aria-hidden="true"></ul>
</section>
```

## 5. Behaviour

### `js/app.js`

- The part of `renderPeoples()` that fills the key becomes a function, `renderKey(list, lines)`, which takes the CSS colours and the text of each line. Both maps use it.
- `renderReligions(country)` sets the `href` of `#religions-map-shape` to `{map}#religions`, fills `#religions-key` with the lines from `religionsLine()` and the colours `var(--religion-<name>)`, and sets the `aria-label` of `#religions-map` to `religionsMapOf()`. The share is formatted with `Intl.NumberFormat`, as now.

### Scenario mapping

| Scenario in `religions.feature` | Satisfied by |
|---|---|
| The back of every card shows a map of the main religion | `religions.key` in every country, `renderReligions()`, no names in the SVG |
| A country is split where its religions change | the table of split countries, `RELIGION_AREAS`, the stripes in the SVG |
| A small group of regions is named in the key | `place` |
| The United Kingdom keeps its four nations | its four entries |
| A country with only surveys has one colour | one entry in `key` |
| A screen reader describes the map | `religionsMapOf()` set as `aria-label` |
| The map of religions is in Spanish | `SPANISH.area`, `SPANISH.religion`, `religionsLine()` |
| The map of religions follows the theme | `<use>` and the `--religion-*` variables, with `light-dark()` |
| The map of religions fits on a small phone | `.card .map`, `.map-key` wraps |
| The map of religions is shown without a connection | `saveImages()`, which doesn't change |

### Tests

`tests/religions.spec.js` keeps its two tests, "The back of every card shows a map of the main religion" and "A country is split where its religions change", with a step for each example. The number of maps doesn't change, so `tests/pwa.spec.js` doesn't either.

## 6. Styling (`css/styles.css`)

`--religion-protestantism` and `--religion-calvinism` are new, and the other colours change, because the old ones were too alike for stripes. Each colour is light, medium or dark, and the two of a stripe are never of the same kind:

| Variable | Light theme | Dark theme | Kind |
|---|---|---|---|
| `--religion-christianity` | `#f2d58a` | `#f6db8f` | light |
| `--religion-catholicism` | `#fbd9c8` | `#fef1eb` | light |
| `--religion-lutheranism` | `#e3cdf2` | `#ebd5f9` | light |
| `--religion-eastern-orthodoxy` | `#667ad0` | `#6d86ea` | medium |
| `--religion-protestantism` | `#9a5fc0` | `#b76bda` | medium |
| `--religion-hinduism` | `#ba601c` | `#bf631d` | medium |
| `--religion-traditional-religions` | `#d63c70` | `#d94276` | medium |
| `--religion-islam` | `#0a361b` | `#043a1a` | dark |
| `--religion-calvinism` | `#4d1a52` | `#741174` | dark |

The key uses `.map-key` and `.swatch`, which don't change. `#religions-key .swatch.colours-2` has the first stripe twice as wide, as on the map.

## 7. Accessibility

- The map has `role="img"` and a label with every line of its key.
- The two colours of every stripe have 3:1 contrast with each other in both themes: Catholicism with Protestantism, Calvinism, Eastern Orthodoxy and Islam; Eastern Orthodoxy with Calvinism and Islam; Christianity with Islam, Hinduism and traditional religions; Islam with Hinduism and traditional religions.
- Borders in `--map-line` separate every area.

## 8. Project instructions (`AGENTS.md`)

The section "Country maps" changes: `RELIGIONS_AT` goes, `religions.areas` becomes `religions.key`, and the rule for splitting a country is the one in section 1.
