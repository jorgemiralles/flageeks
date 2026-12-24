# Technical Specification: Peoples by language

**User story:** [`peoples.feature`](./peoples.feature)

**Builds on:** [`specs/map/spec.md`](../map/spec.md), [`specs/famous/spec.md`](../famous/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

Every card gets one more map, at the end of its back, below the famous people: **peoples by language**. It colours each area of the country by the official languages there, and a key below the map names the colours.

- **Solid colour:** the languages are official in the whole area.
- **Stripes:** one language is official in the whole area, and another only in some of its towns, or two or three are official together, as in Brussels or Graubünden.
- **One colour:** a country where the same languages are official everywhere, such as Portugal or Malta, is drawn in one colour, with one line in its key.

The map shows the country only: neighbours are other land, without names. As in Spain, the frame is the one of the country map, but the country fills more of it.

A language counts when a law makes it official, co-official or "in official use" in an area: the same rule as for Spain. Languages that are only recognised or protected don't count, and neither do the rights to use a minority language with the authorities in Romania and Slovakia, or the national minority languages of Sweden. Spain doesn't record ethnicity in its census, and most countries don't either, so the map shows no statistics.

### Out of scope

Recognised minority languages that aren't official (Breton, Corsican, Sardinian, Friulian, Low German, Danish in Germany, German in Denmark, Hungarian in Romania and Slovakia, Russian in the Baltic states...), sign languages, population figures, the exact municipalities where a language is official, and the regional map of peoples.

## 2. Data model

### `js/countries.js`

The field `peoples` changes from a path to an object, in every country:

```js
peoples: {
  map: "assets/maps/ch-peoples.svg",
  key: [
    { colours: [0], text: "German" },
    { colours: [1], text: "French" },
    { colours: [2], text: "Italian" },
    { colours: [0, 1], text: "German and French" },
    { colours: [0, 3, 2], text: "German, Romansh and Italian" },
  ],
},
```

| Field | Type | Notes |
|---|---|---|
| `peoples.map` | string | `assets/maps/<code>-peoples.svg`. |
| `peoples.key` | array | One entry per colour or stripe pattern on the map, in the order of the key. |
| `key[].colours` | array of numbers | The colours of its swatch: one is a solid colour, two or three are stripes, in that order. `0` is `--lang-0`, and so on. |
| `key[].text` | string | The English text. |

`tools/maps.py` draws the areas with the same colour numbers, so the key and the map always match. Both are in the tables below.

### `js/spanish.js`

A new `languageKey` map gives the Spanish of every key text, for example `"German, Romansh and Italian": "Alemán, romanche e italiano"`.

### Interface texts (`js/texts.js`)

`basques`, `catalans`, `galicians`, `spanishSpeakers`, `northNavarre` and `languagesMap` move into Spain's key, and are removed. A new function:

| Key | English | Spanish |
|---|---|---|
| `languagesMapOf` | `(name, key) => Map of the official languages of ${name}: ${key.join("; ")}` | `Mapa de las lenguas oficiales de ${name}: ${key.join("; ")}` |

Spain's description therefore becomes "Map of the official languages of Spain: Basques; Catalans, Valencians and Balearics; Galicians; Spanish speakers; Basques in the north of Navarre".

### Values

Areas are the first-level regions of Natural Earth, named as in its data. Where nothing is said, the rest of the country has colour 0.

| Country | Key (colours: text) | Areas |
|---|---|---|
| Spain | 1: Basques · 2: Catalans, Valencians and Balearics · 3: Galicians · 0: Spanish speakers · 0+1: Basques in the north of Navarre | as before |
| Argentina | 0: Spanish · 1: Spanish, Qom, Moqoit and Wichí · 2: Spanish and Guaraní | 1: Chaco · 2: Corrientes |
| Ghana | 0: English | |
| Albania | 0: Albanian | |
| Andorra | 0: Catalan | |
| Austria | 0: German · 0+1: German, and Slovene in some towns · 0+2: German, and Croatian and Hungarian in some towns | 0+1: Kärnten · 0+2: Burgenland |
| Belarus | 0: Belarusian and Russian | |
| Belgium | 0: Dutch · 1: French · 0+1: Dutch and French · 1+2: French and German | 0: the Flemish provinces · 1: the Walloon provinces · 0+1: Brussels · 1+2: Liege |
| Bosnia and Herzegovina | 0: Bosnian, Croatian and Serbian | |
| Bulgaria | 0: Bulgarian | |
| Croatia | 0: Croatian · 0+1: Croatian, and Italian in some towns · 0+2: Croatian, and Hungarian and Serbian in some towns | 0+1: Istarska · 0+2: Osjecko-Baranjska, Vukovarsko-Srijemska |
| Cyprus | 0: Greek and Turkish | |
| Czechia | 0: Czech | |
| Denmark | 0: Danish | |
| Estonia | 0: Estonian | |
| Finland | 0: Finnish · 1: Swedish · 0+1: Finnish and Swedish · 0+2: Finnish, and Sámi in some towns | 1: Åland · 0+1: Uusimaa, Finland Proper, Ostrobothnia · 0+2: Lapland |
| France | 0: French | |
| Germany | 0: German · 0+1: German, and Sorbian in some towns · 0+2: German, and North Frisian in some towns | 0+1: Sachsen, Brandenburg · 0+2: Schleswig-Holstein |
| Greece | 0: Greek | |
| Hungary | 0: Hungarian | |
| Iceland | 0: Icelandic | |
| Ireland | 0: Irish and English | |
| Italy | 0: Italian · 1: Italian and French · 2+3: German and Italian, and Ladin in some towns · 0+4: Italian, and Slovene in some towns | 1: Aoste · 2+3: Bozen · 0+4: Trieste, Gorizia, Udine |
| Latvia | 0: Latvian | |
| Liechtenstein | 0: German | |
| Lithuania | 0: Lithuanian | |
| Luxembourg | 0: Luxembourgish, French and German | |
| Malta | 0: Maltese and English | |
| Moldova | 0: Romanian · 1: Gagauz, Romanian and Russian · 0+2: Russian and Ukrainian in Transnistria, not under Moldovan law | 1: Gagauzia (Comrat) · 0+2: Transnistria and the districts east of the Dniester |
| Monaco | 0: French | |
| Montenegro | 0: Montenegrin, Serbian, Bosnian and Croatian · 0+1: also Albanian in some towns | 0+1: Ulcinj, Bar, Podgorica, Rožaje |
| Netherlands | 0: Dutch · 1: Dutch and West Frisian | 1: Friesland |
| North Macedonia | 0: Macedonian and Albanian · 0+1: also Turkish or Romani in some towns | 0+1: Centar župa, Karbinci, Konče, Plasnica, Vasilevo, Šuto Orizari |
| Norway | 0: Norwegian · 0+1: Norwegian, and Sámi in some towns | 0+1: Finnmark, Troms |
| Poland | 0: Polish · 0+1: Polish, and German in some towns · 0+2: Polish, and Kashubian in some towns · 0+3: Polish, and Lithuanian and Belarusian in some towns | 0+1: Opole, Silesian · 0+2: Pomeranian · 0+3: Podlaskie |
| Portugal | 0: Portuguese | |
| Romania | 0: Romanian | |
| Russia | 0: Russian · 1: Tatar · 2: Bashkir · 3: Chechen · 4: Chuvash · 5: Yakut · 6: Languages of Dagestan · 7: Languages of the other republics | 1: Tatarstan · 2: Bashkortostan · 3: Chechnya · 4: Chuvash · 5: Sakha (Yakutia) · 6: Dagestan · 7: Adygey, Buryat, Gorno-Altay, Ingush, Kabardin-Balkar, Kalmyk, Karachay-Cherkess, Khakass, Komi, Mariy-El, Mordovia, North Ossetia, Tuva, Udmurt |
| San Marino | 0: Italian | |
| Serbia | 0: Serbian · 0+1: Serbian, and Hungarian, Slovak, Romanian, Croatian and Rusyn in some towns · 0+2: Serbian, and Albanian, Bosnian or Bulgarian in some towns · 0+3: Albanian and Serbian in Kosovo | 0+1: the seven districts of Vojvodina · 0+2: Pcinjski, Jablanicki, Raški, Zlatiborski, Pirotski · 0+3: Kosovo |
| Slovakia | 0: Slovak | |
| Slovenia | 0: Slovene · 0+1: Slovene and Italian · 0+2: Slovene and Hungarian | 0+1: Koper, Izola, Piran, Ankaran · 0+2: Lendava, Dobrovnik, Hodoš, Moravske Toplice, Šalovci |
| Sweden | 0: Swedish | |
| Switzerland | 0: German · 1: French · 2: Italian · 0+1: German and French · 0+3+2: German, Romansh and Italian | 0: the 17 German-speaking cantons · 1: Vaud, Genève, Neuchâtel, Jura · 2: Ticino · 0+1: Bern, Fribourg, Valais · 0+3+2: Graubünden |
| Ukraine | 0: Ukrainian · 0+1: Ukrainian, Russian and Crimean Tatar | 0+1: Crimea |
| United Kingdom | 0: English · 1: Welsh and English · 2: Scottish Gaelic, Scots and English · 3: Irish and English | 1: the Welsh areas · 2: the Scottish areas · 3: the Northern Irish areas |
| Vatican City | 0: Italian and Latin | |
| Antigua and Barbuda | 0: English and Spanish |  |
| Bahamas | 0: English |  |
| Barbados | 0: English |  |
| Belize | 0: English |  |
| Bolivia | 0: Spanish and 36 Indigenous languages |  |
| Brazil | 0: Portuguese · 1: Portuguese and Indigenous languages | 1: Amazonas, Roraima |
| Canada | 0: English and French · 1: English, French and nine Indigenous languages · 2: English, French and Inuktut | 1: Northwest Territories · 2: Nunavut |
| Chile | 0: Spanish · 0+1: Spanish, and Mapudungun in some towns | 0+1: La Araucanía |
| Colombia | 0: Spanish, and Indigenous languages, English and Creole in their territories |  |
| Costa Rica | 0: Spanish |  |
| Cuba | 0: Spanish |  |
| Dominica | 0: English |  |
| Dominican Republic | 0: Spanish |  |
| Ecuador | 0: Spanish, and Indigenous languages in their territories |  |
| El Salvador | 0: Spanish |  |
| Grenada | 0: English |  |
| Guatemala | 0: Spanish |  |
| Guyana | 0: English |  |
| Haiti | 0: French and Haitian Creole |  |
| Honduras | 0: Spanish |  |
| Jamaica | 0: English |  |
| Mexico | 0: Spanish and 68 Indigenous languages |  |
| Nicaragua | 0: Spanish · 0+1: Spanish, and Miskito, Mayangna, Rama, Garifuna and Creole in their communities | 0+1: Atlántico Norte, Atlántico Sur |
| Panama | 0: Spanish |  |
| Paraguay | 0: Spanish and Guaraní |  |
| Peru | 0: Spanish, and Quechua, Aymara and other Indigenous languages where they are most spoken |  |
| Saint Kitts and Nevis | 0: English |  |
| Saint Lucia | 0: English |  |
| Saint Vincent and the Grenadines | 0: English |  |
| Suriname | 0: Dutch |  |
| Trinidad and Tobago | 0: English |  |
| United States | 0: English · 1: English and Hawaiian · 2: English and Alaska Native languages · 3: English and Sioux | 1: Hawaii · 2: Alaska · 3: South Dakota |
| Uruguay | 0: Spanish |  |
| Venezuela | 0: Spanish, and Indigenous languages in their territories |  |
| Algeria | 0: Arabic and Tamazight |  |
| Angola | 0: Portuguese |  |
| Benin | 0: French |  |
| Botswana | 0: English |  |
| Burkina Faso | 0: All the national languages, such as Mooré, Dyula, Fula and Bissa |  |
| Burundi | 0: Kirundi, French and English |  |
| Cameroon | 0: French and English |  |
| China | Standard Chinese is official everywhere. The languages of four autonomous regions are official there by law, and are striped. The autonomous prefectures and counties aren't drawn. |
| India | Hindi and English are the languages of the union. Each state has its own, and the map shows the main one. The seven with the most speakers have a colour, and the others share one. |
| Georgia | Abkhaz is official, with Georgian, in Abkhazia. |
| Pakistan | Sindhi is official in Sindh. The provincial languages without that status aren't drawn. |
| Micronesia | English is the language of the federation. Each state has its own, too. |
| Indonesia, Philippines | Their regional languages aren't official in the whole country, so they aren't drawn. |
| Cape Verde | 0: Portuguese |  |
| Central African Republic | 0: French and Sango |  |
| Chad | 0: French and Arabic |  |
| Comoros | 0: Comorian, French and Arabic |  |
| Democratic Republic of the Congo | 0: French |  |
| Djibouti | 0: French and Arabic |  |
| Egypt | 0: Arabic |  |
| Equatorial Guinea | 0: Spanish, French and Portuguese |  |
| Eritrea | 0: Tigrinya, Arabic and English, the working languages |  |
| Eswatini | 0: Swazi and English |  |
| Ethiopia | 0: Amharic · 1: Oromo · 2: Somali · 3: Tigrinya · 4: Afar · 1+5: Oromo and Harari · 0+1: Amharic, Oromo and Somali | 1: Oromiya · 2: Somali · 3: Tigray · 4: Afar · 1+5: Harari People · 0+1: Dire Dawa |
| Gabon | 0: French |  |
| Gambia | 0: English |  |
| Guinea | 0: French and the national languages |  |
| Guinea-Bissau | 0: Portuguese |  |
| Ivory Coast | 0: French |  |
| Kenya | 0: Swahili and English |  |
| Lesotho | 0: Sesotho, English, Xhosa and Phuthi |  |
| Liberia | 0: English |  |
| Libya | 0: Arabic |  |
| Madagascar | 0: Malagasy and French |  |
| Malawi | 0: English |  |
| Mali | 0: 13 national languages, such as Bambara |  |
| Mauritania | 0: Arabic |  |
| Mauritius | 0: English and French |  |
| Morocco | 0: Arabic and Tamazight |  |
| Mozambique | 0: Portuguese |  |
| Namibia | 0: English |  |
| Niger | 0: Hausa |  |
| Nigeria | 0: English |  |
| Republic of the Congo | 0: French |  |
| Rwanda | 0: Kinyarwanda, English, French and Swahili |  |
| São Tomé and Príncipe | 0: Portuguese |  |
| Senegal | 0: French |  |
| Seychelles | 0: Seychellois Creole, English and French |  |
| Sierra Leone | 0: English |  |
| Somalia | 0: Somali and Arabic |  |
| South Africa | 0: 12 official languages, such as Zulu, Xhosa, Afrikaans and English |  |
| South Sudan | 0: English |  |
| Sudan | 0: Arabic and English |  |
| Tanzania | 0: Swahili and English |  |
| Togo | 0: French |  |
| Tunisia | 0: Arabic |  |
| Uganda | 0: English and Swahili |  |
| Zambia | 0: English |  |
| Zimbabwe | 0: 16 official languages, such as Shona, Ndebele and English |  |
| Afghanistan | 0: Pashto and Dari |  |
| Armenia | 0: Armenian |  |
| Azerbaijan | 0: Azerbaijani |  |
| Bahrain | 0: Arabic |  |
| Bangladesh | 0: Bengali |  |
| Bhutan | 0: Dzongkha |  |
| Brunei | 0: Malay |  |
| Cambodia | 0: Khmer |  |
| China | 0: Mandarin Chinese · 0+1: Mandarin Chinese and Uyghur · 0+2: Mandarin Chinese and Tibetan · 0+3: Mandarin Chinese and Mongolian · 0+4: Mandarin Chinese and Zhuang | 0+1: Xinjiang · 0+2: Xizang · 0+3: Inner Mongol · 0+4: Guangxi |
| East Timor | 0: Tetum and Portuguese |  |
| Georgia | 0: Georgian · 0+1: Georgian and Abkhaz | 0+1: Abkhazia |
| India | 0: Hindi · 1: Bengali · 2: Telugu · 3: Marathi · 4: Tamil · 5: Kannada · 6: Gujarati · 7: Other languages, such as Malayalam, Odia, Punjabi, Assamese and English | 1: West Bengal, Tripura · 2: Andhra Pradesh, Telangana · 3: Maharashtra · 4: Tamil Nadu, Puducherry · 5: Karnataka · 6: Gujarat, Dadra and Nagar Haveli and Daman and Diu · 7: Kerala, Lakshadweep, Odisha, Punjab, Chandigarh, Assam, Goa, Jammu and Kashmir, Ladakh, Sikkim, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Meghalaya |
| Indonesia | 0: Indonesian |  |
| Iran | 0: Persian |  |
| Iraq | 0: Arabic · 1+0: Kurdish and Arabic | 1+0: Kurdistan |
| Israel | 0: Hebrew |  |
| Japan | 0: Japanese |  |
| Jordan | 0: Arabic |  |
| Kazakhstan | 0: Kazakh and Russian |  |
| Kuwait | 0: Arabic |  |
| Kyrgyzstan | 0: Kyrgyz and Russian |  |
| Laos | 0: Lao |  |
| Lebanon | 0: Arabic |  |
| Malaysia | 0: Malay · 0+1: Malay and English | 0+1: Sarawak |
| Maldives | 0: Dhivehi |  |
| Mongolia | 0: Mongolian |  |
| Myanmar | 0: Burmese |  |
| Nepal | 0: Nepali |  |
| North Korea | 0: Korean |  |
| Oman | 0: Arabic |  |
| Pakistan | 0: Urdu and English · 0+1: Urdu, English and Sindhi | 0+1: Sind |
| Palestine | 0: Arabic |  |
| Philippines | 0: Filipino and English |  |
| Qatar | 0: Arabic |  |
| Saudi Arabia | 0: Arabic |  |
| Singapore | 0: English, Malay, Mandarin Chinese and Tamil |  |
| South Korea | 0: Korean |  |
| Sri Lanka | 0: Sinhala and Tamil |  |
| Syria | 0: Arabic |  |
| Tajikistan | 0: Tajik |  |
| Thailand | 0: Thai |  |
| Turkey | 0: Turkish |  |
| Turkmenistan | 0: Turkmen |  |
| United Arab Emirates | 0: Arabic |  |
| Uzbekistan | 0: Uzbek · 0+1: Uzbek and Karakalpak | 0+1: Karakalpakstan |
| Vietnam | 0: Vietnamese |  |
| Yemen | 0: Arabic |  |
| Australia | 0: English |  |
| Fiji | 0: English, Fijian and Hindi |  |
| Kiribati | 0: English and Gilbertese |  |
| Marshall Islands | 0: Marshallese and English |  |
| Micronesia | 0: Chuukese and English · 1: Kosraean and English · 2: Pohnpeian and English · 3: Yapese and English | 1: Kosrae · 2: Pohnpei · 3: Yap |
| Nauru | 0: Nauruan and English |  |
| New Zealand | 0: English, Māori and New Zealand Sign Language |  |
| Palau | 0: Palauan and English |  |
| Papua New Guinea | 0: English, Tok Pisin and Hiri Motu |  |
| Samoa | 0: Samoan and English |  |
| Solomon Islands | 0: English |  |
| Tonga | 0: Tongan and English |  |
| Tuvalu | 0: Tuvaluan and English |  |
| Vanuatu | 0: Bislama, English and French |  |

### Choices in the data

| Place | Choice |
|---|---|
| Stripes for some towns | When a language is official only in some municipalities and Natural Earth has no data at that level, the whole region that holds them is striped, as Navarre. Slovenia and North Macedonia have municipalities in Natural Earth, so only those are striped. |
| Majorities | A striped area always uses the colours in the order of its key, not by which language has more speakers: Fribourg and Valais have the same stripes as Bern. |
| Crimea | Part of Ukraine, as in the country maps, with the three official languages of the Autonomous Republic of Crimea. Russia's map leaves it out. |
| Kosovo | Drawn inside Serbia, as in the country maps, and striped Albanian and Serbian, which are official there. |
| Transnistria | Part of Moldova, as in the country maps. Its languages are official only under its own, unrecognised, authorities, and the key says so. |
| Russia | The six largest titular peoples of republics have a colour each. The other 14 republics with their own official language share one. Karelia, where Russian is the only official language, has colour 0. |
| Croatia | Serbian is in official use in 26 local units that the sources don't name. Only Vukovar-Srijem, where it is in official use in Vukovar, is drawn, with Hungarian. Czech isn't drawn. |
| Montenegro | Albanian is drawn where a 2017 source says it is in official use. That source also lists Pljevlja, which has almost no Albanians, so Pljevlja is left out. Tuzi is inside Podgorica in Natural Earth. |
| North Macedonia | Albanian is official in the whole country since 2019, so it is in colour 0, with Macedonian. |
| Norway | The Sámi administrative area is drawn in Finnmark and Troms, where most of its municipalities are. Its few municipalities further south are not. |
| United Kingdom | Gaelic and Scots have been official in Scotland since the Scottish Languages Act 2025, and Irish in Northern Ireland since 2022. |
| Mexico, Bolivia, Peru, Ecuador, Colombia, Venezuela | Indigenous languages are official in the whole country, or wherever their speakers live. No source gives those areas by region, so each country has one colour and its key says so. San Andrés, in Colombia, is too small to be seen on the map. |
| Brazil | Portuguese is official everywhere. Amazonas and Roraima have made their Indigenous languages co-official by state law. The towns of other states with a second official language are not drawn. |
| Canada | English and French are official in the federal government, so everywhere, although most provinces have their own rules. The languages of the Northwest Territories and Nunavut are official by their own laws. |
| United States | Hawaii, Alaska and South Dakota have other official languages by state law. |
| Chile | Mapudungun is co-official in some towns of La Araucanía, such as Temuco, so the region is striped. |
| Nicaragua | The languages of the Caribbean coast are official in its two autonomous regions. |
| Antigua and Barbuda | English, the working language, and Spanish, made official by the Cabinet in May 2026. |
| Ethiopia | Amharic, Oromo, Somali, Tigrinya and Afar are working languages of the federal government. Each region has its own official one, and the map shows those: Amharic in the regions without a colour of their own, Harari with Oromo in Harari, and Amharic, Oromo and Somali in Dire Dawa. |
| South Africa, Zimbabwe, Mali, Burkina Faso, Guinea, Lesotho | Their many official languages are official in the whole country, so each one has one colour and its key says so. The front of the card shows only the main ones. |
| Eritrea | It has no official languages by law. The three working languages are shown. |
| Cameroon | French and English are both official in the whole country, although each region uses mostly one of them. |

### Sources

| Data | Source |
|---|---|
| National official languages | [List of official languages by country and territory](https://en.wikipedia.org/wiki/List_of_official_languages_by_country_and_territory), English Wikipedia, checked on 21 December 2026. |
| Regional languages | The English Wikipedia article "Languages of …" for each country, and for details: *Sorbian settlement area*, *West Frisian language*, *Languages of Slovenia*, *Languages of North Macedonia*, *Languages of Montenegro*, *Languages of Serbia*, *Vojvodina*, *Italians of Croatia*, *Hungarians in Croatia*, *Bilingual communes in Poland*, *Swedish-speaking population of Finland*, *Northern Sami language*, *Sami Parliament of Norway*, *German-speaking Community of Belgium*, *Slovene minority in Italy*, *Ladin language*, *Gagauzia*, *Transnistria*, *Crimean Tatar language*, *Republics of Russia*, checked on 21 December 2026. |
| Shapes | Natural Earth 1:10m admin 1, as before. |

## 3. The map files

`assets/maps/<code>-peoples.svg`, one per country, drawn by `tools/maps.py` when it draws the country. Spain's keeps its box for the Canary Islands. The other countries have no box: far islands fall outside the frame, as in the country maps.

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200">
  <g id="languages">
    <path class="land" fill="var(--map-land)" …/>
    <path fill="var(--lang-0)" stroke="var(--map-line)" d="…"/>  <!-- one path per solid colour -->
    <path fill="var(--lang-1)" d="…"/>                           <!-- the stripes, cut to their areas -->
    <path fill="none" stroke="var(--map-line)" d="…"/>          <!-- the borders of the striped areas -->
  </g>
</svg>
```

- **Areas:** the shape of the country is the one of its country map, so that Crimea, Kosovo and Northern Cyprus follow the same choices. Each area is that shape cut by its Natural Earth regions; the rest of it has colour 0.
- **Frame:** the projection of the country map, with the country filling 90% of the frame. `SETTINGS` can change it per country, as for the country maps.
- **Outline:** the country's outline is simplified first, as on the country map, and the areas are cut out of it, so that their shared borders stay together. Islands smaller than `speck` are left out; Russia sets it higher, to stay under the size limit.
- **Stripes:** as for Navarre, 3 units wide; with three colours, they repeat in that order.
- **Size:** under 60 KB each.

## 4. HTML structure (`index.html`)

The `<li>` of `#languages-key` are no longer in the page: `renderPeoples()` writes them. The rest of `#peoples` doesn't change.

```html
<ul id="languages-key" class="map-key" aria-hidden="true"></ul>
```

## 5. Behaviour

### `js/app.js`

`renderPeoples(country)`, called from `renderMap()`, now always shows `#peoples`:

- Set the `href` of `#languages-map-shape` to `{peoples.map}#languages`.
- Empty `#languages-key`, and add one `<li>` per entry of `peoples.key`: a `<span class="swatch">` and a `<span>` with the text, translated with `SPANISH.languageKey` in Spanish. The swatch has its colours in the custom properties `--swatch-1`, `--swatch-2` and `--swatch-3` (`var(--lang-N)`), set with `style.setProperty`, and the class `colours-1`, `colours-2` or `colours-3`.
- Set the `aria-label` of `#languages-map` to `languagesMapOf(name, texts of the key)`.

### `js/pwa.js`

`saveImages()` saves `peoples.map` for every country.

### Scenario mapping

| Scenario in `peoples.feature` | Satisfied by |
|---|---|
| The back of the Spain card shows the peoples by language | Spain's `peoples`, `es-peoples.svg`, `renderPeoples()` |
| Every country shows its map of languages | `peoples` in every country, section 2 values, `renderPeoples()` |
| A region where a language is official only in some towns is striped | stripes in section 3, Finland's values |
| Russia shows its largest republics and groups the others | Russia's values, Crimea from the country map's shape |
| A screen reader describes the map | `languagesMapOf()` |
| The map of peoples is in Spanish | `SPANISH.languageKey`, `peoplesByLanguage` |
| The map of peoples follows the theme | `<use>` and the `--lang-*` variables, with `light-dark()` |
| The map of peoples fits on a small phone | `.card .map`, `.map-key` wraps |
| The map of peoples is shown without a connection | `saveImages()` |

### Tests

In `tests/peoples.spec.js`, two tests: "The back of the Spain card shows the peoples by language", as now, and "Every country shows its map of languages", with a step for each example, which replaces "Other countries don't show the map of peoples". In `tests/pwa.spec.js`, `EXTRA_MAP_COUNT` becomes 48: a map of peoples per country, and the religions of the United Kingdom.

## 6. Styling (`css/styles.css`)

The `--people-*` variables become a palette of eight, used by every map:

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `--lang-0` | `#f3e6d6` | `#3b342d` | the main language, today `--people-spanish` |
| `--lang-1` | `#2e8b57` | `#5fc48c` | today `--people-basque` |
| `--lang-2` | `#b8650a` | `#e8b84a` | today `--people-catalan` |
| `--lang-3` | `#3a7bd5` | `#7aa8f0` | today `--people-galician` |
| `--lang-4` … `--lang-7` | four more | four more | Russia, and any country with more than four colours |

The exact values of `--lang-4` to `--lang-7` are chosen while building, to meet section 7.

- `.swatch` paints `--swatch-1`; `.colours-2` and `.colours-3` stripe the colours in order with `repeating-linear-gradient`, as `.swatch.navarre` does today. The classes `.basque`, `.catalan`, `.galician`, `.spanish` and `.navarre` go.

## 7. Accessibility

- The map has `role="img"` and a label with every line of its key.
- Every colour has 3:1 contrast with `--lang-0`, and borders in `--map-line` separate every area.
