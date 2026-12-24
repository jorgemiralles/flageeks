# Technical Specification: Spanish

**User story:** [`language.feature`](./language.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/europe/spec.md`](../europe/spec.md), [`specs/theme/spec.md`](../theme/spec.md), [`specs/map/spec.md`](../map/spec.md) and [`specs/pwa/spec.md`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- The whole app in **Spanish**: the interface, the country data, the number formats, the names on the maps and the texts for screen readers.
- A **language picker** in the settings of the [menu screen](../menu/spec.md), with **English** and **Español**, each written in its own language.
- The first time, the language follows the device: the first of its preferred languages that is English or Spanish, in any regional variant, or English if there is none. A choice in the picker wins, and is remembered in that browser.

Countries keep the same order in both languages, so the arrows and the current country don't depend on the language.

### Out of scope

Other languages, regional variants of Spanish, a language in the URL, syncing open tabs, and translating the manifest and the page's meta description, which are static files.

## 2. Language state

| Saved in `localStorage["flageeks-language"]` | Language |
|---|---|
| `"en"` or `"es"` | that one |
| absent, or any other value | follows `navigator.languages` |

The current language is the `lang` attribute of `<html>`: `en` or `es`. Every access to `localStorage` is wrapped in `try`/`catch`, like the theme.

## 3. HTML structure (`index.html`)

The script in `<head>` also sets the language, before the first paint. Saved and device languages are read separately, so that blocked storage doesn't stop the app from following the device.

```html
<script>
  // Apply the saved theme and language before the first paint, so the wrong ones never flash.
  try {
    document.documentElement.dataset.theme = localStorage.getItem("flageeks-theme") ?? "";
  } catch {}
  document.documentElement.lang =
    navigator.languages.map((tag) => tag.split("-")[0]).find((code) => code === "en" || code === "es") ?? "en";
  try {
    if (/^(en|es)$/.test(localStorage.getItem("flageeks-language"))) {
      document.documentElement.lang = localStorage.getItem("flageeks-language");
    }
  } catch {}
</script>
```

The texts in the HTML stay in English. Those that change have an attribute with their key in `TEXTS`:

| Attribute | Sets | Example |
|---|---|---|
| `data-text` | `textContent` | `<button id="learn-button" type="button" data-text="learn">Learn</button>` |
| `data-label` | `aria-label` | `<button id="prev" … data-label="previous">←</button>` |
| `data-title` | `title` | `<abbr data-text="hdi" data-title="hdiTitle" …>HDI</abbr>` |

The two pickers share a container, `#settings`, which [`specs/menu/spec.md`](../menu/spec.md) describes:

```html
<section id="settings" aria-labelledby="settings-title">
  <div id="language-picker">
    <label for="language-select" data-text="languagePicker">Language</label>
    <select id="language-select" autocomplete="off">
      <option value="en" lang="en">English</option>
      <option value="es" lang="es">Español</option>
    </select>
  </div>
  <div id="theme-picker"><!-- unchanged, with data-text in its label and options --></div>
</section>
```

In `#country-map`, the names are drawn over the shapes by a second `<use>`:

```html
<use id="country-map-shape"></use>
<use id="country-map-names"></use>
```

## 4. Data

### Interface texts (`js/texts.js`)

A new module that exports `TEXTS`, with the same keys in both languages. A text with a value inside is a function.

| Key | `en` | `es` |
|---|---|---|
| `tagline` | Learn the flags of the world. | Aprende las banderas del mundo. |
| `learn` | Learn | Aprender |
| `home` | Home | Inicio |
| `languagePicker` | Language | Idioma |
| `theme` | Theme | Tema |
| `system`, `light`, `dark` | System, Light, Dark | Sistema, Claro, Oscuro |
| `previous`, `next` | Previous country, Next country | País anterior, País siguiente |
| `continent` | Continent | Continente |
| `capital` | Capital | Capital |
| `population` | Population | Población |
| `language` | Language | Idioma |
| `religion` | Main religion | Religión principal |
| `currency` | Currency | Moneda |
| `hdi` | HDI | IDH |
| `hdiTitle` | Human Development Index | Índice de Desarrollo Humano |
| `gdp` | GDP per capita | PIB per cápita |
| `seeMap`, `seeFlag` | Back, Front | Reverso, Anverso |
| `hintTap` | Tap the card to turn it over | Toca la tarjeta para darle la vuelta |
| `hintClick` | Click the card to turn it over | Haz clic en la tarjeta para darle la vuelta |
| `noData` | No data | Sin datos |
| `census(year)` | 2022 census | censo de 2022 |
| `estimate(year)` | 2024 estimate | estimación de 2024 |
| `flagOf(name)` | Flag of Spain | Bandera de España |
| `mapOf(name, neighbours)` | Map of Spain and the surrounding area: Andorra, France, Morocco, Portugal | Mapa de España y sus alrededores: Andorra, Francia, Marruecos, Portugal |

### Country data (`js/spanish.js`)

`js/countries.js` doesn't change. A new module exports `SPANISH`, which gives the Spanish for each English value, grouped by field:

```js
export const SPANISH = {
  name: { "Spain": "España", "Ivory Coast": "Costa de Marfil", … },  // Also the neighbours that aren't in the app.
  continent: { "South America": "América del Sur", … },
  capital: { "Accra": "Acra", … },
  language: { "Dutch, French, German": "Neerlandés, francés, alemán", … },
  religion: { "Catholicism": "Catolicismo", … },
  currency: { "Argentine peso": "Peso argentino", … },
};
```

Values that are the same in Spanish, such as `Portugal` and `Madrid`, are left out: a value that isn't in the list is shown as it is. A new country therefore needs its Spanish values here, too.

### Countries and capitals

| English | Spanish | Capital |
|---|---|---|
| Argentina | Argentina | Buenos Aires |
| Spain | España | Madrid |
| Ghana | Ghana | Acra |
| Albania | Albania | Tirana |
| Andorra | Andorra | Andorra la Vieja |
| Austria | Austria | Viena |
| Belarus | Bielorrusia | Minsk |
| Belgium | Bélgica | Bruselas |
| Bosnia and Herzegovina | Bosnia y Herzegovina | Sarajevo |
| Bulgaria | Bulgaria | Sofía |
| Croatia | Croacia | Zagreb |
| Cyprus | Chipre | Nicosia |
| Czechia | Chequia | Praga |
| Denmark | Dinamarca | Copenhague |
| Estonia | Estonia | Tallin |
| Finland | Finlandia | Helsinki |
| France | Francia | París |
| Germany | Alemania | Berlín |
| Greece | Grecia | Atenas |
| Hungary | Hungría | Budapest |
| Iceland | Islandia | Reikiavik |
| Ireland | Irlanda | Dublín |
| Italy | Italia | Roma |
| Latvia | Letonia | Riga |
| Liechtenstein | Liechtenstein | Vaduz |
| Lithuania | Lituania | Vilna |
| Luxembourg | Luxemburgo | Luxemburgo |
| Malta | Malta | La Valeta |
| Moldova | Moldavia | Chisináu |
| Monaco | Mónaco | Mónaco |
| Montenegro | Montenegro | Podgorica |
| Netherlands | Países Bajos | Ámsterdam |
| North Macedonia | Macedonia del Norte | Skopie |
| Norway | Noruega | Oslo |
| Poland | Polonia | Varsovia |
| Portugal | Portugal | Lisboa |
| Romania | Rumanía | Bucarest |
| Russia | Rusia | Moscú |
| San Marino | San Marino | San Marino |
| Serbia | Serbia | Belgrado |
| Slovakia | Eslovaquia | Bratislava |
| Slovenia | Eslovenia | Liubliana |
| Sweden | Suecia | Estocolmo |
| Switzerland | Suiza | Berna |
| Ukraine | Ucrania | Kiev |
| United Kingdom | Reino Unido | Londres |
| Vatican City | Ciudad del Vaticano | Ciudad del Vaticano |
| Antigua and Barbuda | Antigua y Barbuda | St. John's |
| Bahamas | Bahamas | Nassau |
| Barbados | Barbados | Bridgetown |
| Belize | Belice | Belmopan |
| Bolivia | Bolivia | Sucre |
| Brazil | Brasil | Brasilia |
| Canada | Canadá | Ottawa |
| Chile | Chile | Santiago |
| Colombia | Colombia | Bogotá |
| Costa Rica | Costa Rica | San José |
| Cuba | Cuba | La Habana |
| Dominica | Dominica | Roseau |
| Dominican Republic | República Dominicana | Santo Domingo |
| Ecuador | Ecuador | Quito |
| El Salvador | El Salvador | San Salvador |
| Grenada | Granada | St. George's |
| Guatemala | Guatemala | Ciudad de Guatemala |
| Guyana | Guyana | Georgetown |
| Haiti | Haití | Puerto Príncipe |
| Honduras | Honduras | Tegucigalpa |
| Jamaica | Jamaica | Kingston |
| Mexico | México | Ciudad de México |
| Nicaragua | Nicaragua | Managua |
| Panama | Panamá | Panamá |
| Paraguay | Paraguay | Asunción |
| Peru | Perú | Lima |
| Saint Kitts and Nevis | San Cristóbal y Nieves | Basseterre |
| Saint Lucia | Santa Lucía | Castries |
| Saint Vincent and the Grenadines | San Vicente y las Granadinas | Kingstown |
| Suriname | Surinam | Paramaribo |
| Trinidad and Tobago | Trinidad y Tobago | Puerto España |
| United States | Estados Unidos | Washington D. C. |
| Uruguay | Uruguay | Montevideo |
| Venezuela | Venezuela | Caracas |
| Algeria | Argelia | Argel |
| Angola | Angola | Luanda |
| Benin | Benín | Portonovo |
| Botswana | Botsuana | Gaborone |
| Burkina Faso | Burkina Faso | Uagadugú |
| Burundi | Burundi | Gitega |
| Cameroon | Camerún | Yaundé |
| Cape Verde | Cabo Verde | Praia |
| Central African Republic | República Centroafricana | Bangui |
| Chad | Chad | Yamena |
| Comoros | Comoras | Moroni |
| Democratic Republic of the Congo | República Democrática del Congo | Kinsasa |
| Djibouti | Yibuti | Yibuti |
| Egypt | Egipto | El Cairo |
| Equatorial Guinea | Guinea Ecuatorial | Ciudad de la Paz |
| Eritrea | Eritrea | Asmara |
| Eswatini | Esuatini | Mbabane |
| Ethiopia | Etiopía | Adís Abeba |
| Gabon | Gabón | Libreville |
| Gambia | Gambia | Banjul |
| Guinea | Guinea | Conakri |
| Guinea-Bissau | Guinea-Bisáu | Bisáu |
| Ivory Coast | Costa de Marfil | Yamusukro |
| Kenya | Kenia | Nairobi |
| Lesotho | Lesoto | Maseru |
| Liberia | Liberia | Monrovia |
| Libya | Libia | Trípoli |
| Madagascar | Madagascar | Antananarivo |
| Malawi | Malaui | Lilongüe |
| Mali | Mali | Bamako |
| Mauritania | Mauritania | Nuakchot |
| Mauritius | Mauricio | Port Louis |
| Morocco | Marruecos | Rabat |
| Mozambique | Mozambique | Maputo |
| Namibia | Namibia | Windhoek |
| Niger | Níger | Niamey |
| Nigeria | Nigeria | Abuya |
| Republic of the Congo | República del Congo | Brazzaville |
| Rwanda | Ruanda | Kigali |
| São Tomé and Príncipe | Santo Tomé y Príncipe | Santo Tomé |
| Senegal | Senegal | Dakar |
| Seychelles | Seychelles | Victoria |
| Sierra Leone | Sierra Leona | Freetown |
| Somalia | Somalia | Mogadiscio |
| South Africa | Sudáfrica | Pretoria |
| South Sudan | Sudán del Sur | Yuba |
| Sudan | Sudán | Jartum |
| Tanzania | Tanzania | Dodoma |
| Togo | Togo | Lomé |
| Tunisia | Túnez | Túnez |
| Uganda | Uganda | Kampala |
| Zambia | Zambia | Lusaka |
| Zimbabwe | Zimbabue | Harare |
| Afghanistan | Afganistán | Kabul |
| Armenia | Armenia | Ereván |
| Azerbaijan | Azerbaiyán | Bakú |
| Bahrain | Baréin | Manama |
| Bangladesh | Bangladés | Daca |
| Bhutan | Bután | Timbu |
| Brunei | Brunéi | Bandar Seri Begawan |
| Cambodia | Camboya | Nom Pen |
| China | China | Pekín |
| East Timor | Timor-Leste | Dili |
| Georgia | Georgia | Tiflis |
| India | India | Nueva Delhi |
| Indonesia | Indonesia | Yakarta |
| Iran | Irán | Teherán |
| Iraq | Irak | Bagdad |
| Israel | Israel | Jerusalén |
| Japan | Japón | Tokio |
| Jordan | Jordania | Amán |
| Kazakhstan | Kazajistán | Astaná |
| Kuwait | Kuwait | Kuwait |
| Kyrgyzstan | Kirguistán | Biskek |
| Laos | Laos | Vientián |
| Lebanon | Líbano | Beirut |
| Malaysia | Malasia | Kuala Lumpur |
| Maldives | Maldivas | Malé |
| Mongolia | Mongolia | Ulán Bator |
| Myanmar | Myanmar | Naipyidó |
| Nepal | Nepal | Katmandú |
| North Korea | Corea del Norte | Pionyang |
| Oman | Omán | Mascate |
| Pakistan | Pakistán | Islamabad |
| Palestine | Palestina | Jerusalén Este |
| Philippines | Filipinas | Manila |
| Qatar | Catar | Doha |
| Saudi Arabia | Arabia Saudí | Riad |
| Singapore | Singapur | Singapur |
| South Korea | Corea del Sur | Seúl |
| Sri Lanka | Sri Lanka | Sri Jayawardenapura Kotte |
| Syria | Siria | Damasco |
| Tajikistan | Tayikistán | Dusambé |
| Thailand | Tailandia | Bangkok |
| Turkey | Turquía | Ankara |
| Turkmenistan | Turkmenistán | Asjabad |
| United Arab Emirates | Emiratos Árabes Unidos | Abu Dabi |
| Uzbekistan | Uzbekistán | Taskent |
| Vietnam | Vietnam | Hanói |
| Yemen | Yemen | Saná |
| Australia | Australia | Camberra |
| Fiji | Fiyi | Suva |
| Kiribati | Kiribati | Tarawa |
| Marshall Islands | Islas Marshall | Majuro |
| Micronesia | Micronesia | Palikir |
| Nauru | Nauru | Yaren |
| New Zealand | Nueva Zelanda | Wellington |
| Palau | Palaos | Ngerulmud |
| Papua New Guinea | Papúa Nueva Guinea | Puerto Moresby |
| Samoa | Samoa | Apia |
| Solomon Islands | Islas Salomón | Honiara |
| Tonga | Tonga | Nukualofa |
| Tuvalu | Tuvalu | Funafuti |
| Vanuatu | Vanuatu | Port Vila |

Neighbours that aren't in the app: Sáhara Occidental.

### Continents, languages, religions and currencies

| Field | Values |
|---|---|
| Continents | África, América del Norte, América del Sur, Asia, Europa, Oceanía |
| Languages | afar, afrikáans, aimara, albanés, alemán, amárico, amazig, árabe, bambara, bielorruso, bisa, bosnio, búlgaro, catalán, checo, comorense, criollo haitiano, criollo seychelense, croata, danés, diula, eslovaco, esloveno, español, estonio, finés, francés, fula, griego, guaraní, harari, hausa, húngaro, inglés, irlandés, islandés, italiano, kinyarwanda, kirundi, letón, lituano, luxemburgués, macedonio, malgache, maltés, montenegrino, mossi, ndebele, neerlandés, noruego, oromo, phuthi, polaco, portugués, quechua, romanche, rumano, ruso, sango, serbio, sesoto, shona, somalí, suajili, suazi, sueco, tigriña, turco, ucraniano, xhosa, zulú. In Asia and Oceania: armenio, azerí, bengalí, birmano, bislama, chino mandarín, cingalés, coreano, dari, dzongkha, filipino, fiyiano, georgiano, gilbertés, hebreo, hindi, hiri motu, indonesio, japonés, jemer, kazajo, kirguís, kurdo, lao, lengua de señas neozelandesa, malayo, maldivo, maorí, marshalés, mongol, nauruano, nepalí, palauano, pastún, persa, samoano, tailandés, tamil, tayiko, tetun, tok pisin, tongano, turcomano, tuvaluano, urdu, uzbeko, vietnamita |
| Religions | Catolicismo, Cristianismo, Cristianismo ortodoxo (Eastern Orthodoxy), Islam, Luteranismo. Also Hinduismo and Protestantismo. Only on the maps of religions: Calvinismo, Religiones tradicionales. In Asia: Budismo, Judaísmo, Cheondoísmo, Cristianismo ortodoxo oriental (Oriental Orthodoxy). Only on the maps: Sijismo |
| Currencies | Cedi ghanés, Corona checa, Corona danesa, Corona islandesa, Corona noruega, Corona sueca, Dinar macedonio, Dinar serbio, Esloti polaco, Euro, Forinto húngaro, Franco suizo, Grivna ucraniana, Lek albanés, Leu moldavo, Leu rumano, Libra esterlina, Marco convertible, Peso argentino, Rublo bielorruso, Rublo ruso. In America: Balboa panameño, Boliviano, Bolívar venezolano, Colón costarricense, Córdoba nicaragüense, Dólar bahameño, Dólar barbadense, Dólar beliceño, Dólar canadiense, Dólar de Trinidad y Tobago, Dólar del Caribe Oriental, Dólar estadounidense, Dólar guyanés, Dólar jamaicano, Dólar surinamés, Guaraní paraguayo, Gurde haitiano, Lempira hondureño, Peso chileno, Peso colombiano, Peso cubano, Peso dominicano, Peso mexicano, Peso uruguayo, Quetzal guatemalteco, Real brasileño, Sol peruano. In Africa: Ariari malgache, Bir etíope, Chelín keniano, Chelín somalí, Chelín tanzano, Chelín ugandés, Dalasi gambiano, Dinar argelino, Dinar libio, Dinar tunecino, Dírham marroquí, Dobra santotomense, Dólar liberiano, Dólar namibio, Escudo de Cabo Verde, Franco burundés, Franco CFA de África Central, Franco CFA de África Occidental, Franco comorense, Franco congoleño, Franco guineano, Franco ruandés, Franco yibutiano, Kuacha malauí, Kuacha zambiano, Kuanza angoleño, Leona sierraleonesa, Libra egipcia, Libra sudanesa, Libra sursudanesa, Lilangeni esuatiní, Loti lesotense, Metical mozambiqueño, Naira nigeriano, Nakfa eritreo, Oro zimbabuense, Pula botsuano, Rand sudafricano, Rupia mauriciana, Rupia seychellense, Uguiya mauritano. In Asia and Oceania: Afgani afgano, Bat tailandés, Dinar bareiní, Dinar iraquí, Dinar jordano, Dinar kuwaití, Dírham de los Emiratos Árabes Unidos, Dólar australiano, Dólar de Brunéi, Dólar de las Islas Salomón, Dólar de Singapur, Dólar fiyiano, Dólar neozelandés, Dong vietnamita, Dram armenio, Gultrum butanés, Kina de Papúa Nueva Guinea, Kip laosiano, Kyat birmano, Lari georgiano, Libra libanesa, Libra siria, Lira turca, Manat azerí, Manat turcomano, Nuevo séquel israelí, Paʻanga tongano, Peso filipino, Renminbi, Rial iraní, Rial omaní, Rial yemení, Riel camboyano, Ringgit malasio, Riyal catarí, Riyal saudí, Rupia de Maldivas, Rupia de Sri Lanka, Rupia india, Rupia indonesia, Rupia nepalí, Rupia pakistaní, Som kirguís, Som uzbeko, Somoni tayiko, Taka bangladesí, Tala samoano, Tenge kazajo, Tugrik mongol, Vatu de Vanuatu, Won norcoreano, Won surcoreano, Yen japonés |

Spanish writes these in lowercase, so only the first letter of the whole value is a capital: `Neerlandés, francés, alemán`.

### Formats

| Figure | English (`en-US`) | Spanish (`es-ES`) |
|---|---|---|
| Population | `45,892,285` | `45.892.285` |
| HDI | `0.861` | `0,861` |
| GDP per capita | `$14,944` | `14.944 US$` |
| GDP per capita, four digits | `$3,257` | `3257 US$` |

The options of `Intl.NumberFormat` are the same in both languages. In Spanish, four-digit numbers have no separator.

### Choices in the data

| Value | Choice |
|---|---|
| América del Sur | The form used by the UN, not CLDR's, "Sudamérica". |
| Costa de Marfil | The traditional Spanish name, used by the RAE, not CLDR's main form, "Côte d'Ivoire". |
| Kiev | The form used by the RAE and CLDR, although English uses "Kyiv". |
| Córdoba nicaragüense | CLDR says "córdoba oro", the official name of the banknotes. |
| Washington D. C. | The Spanish form of the capital, without a comma. |
| Costa de Marfil | CLDR says "Côte d'Ivoire". The Spanish name is the usual one. |
| República del Congo | CLDR says "Congo". The long name tells it apart from its neighbour. |
| Palestina | CLDR says "Territorios Palestinos". The short name is the one of the state. |
| San Marino, Luxemburgo | Capitals with the same name as the country, as the RAE and CLDR list them. English adds "City". |
| Ciudad del Vaticano | The same name as the country, like in English. |
| Andorra la Vieja, La Valeta, Berna | Traditional Spanish forms, used by the RAE. |

### Sources

| Data | Source |
|---|---|
| Countries, languages and currencies | [Unicode CLDR](https://github.com/unicode-org/cldr-json), Spanish (`es`), except "Marco convertible", shortened like in English, and "montenegrino", which CLDR doesn't list |
| Continents | [United Nations M49 standard](https://unstats.un.org/unsd/methodology/m49/overview/), in Spanish |
| Capitals | City names in Unicode CLDR, Spanish (`es`), except the rows below. Cities that it doesn't list separately keep their English spelling. |
| Andorra la Vieja, La Valeta, Berna, Costa de Marfil | [RAE, Diccionario panhispánico de dudas](https://www.rae.es/dpd/ayuda/paises-y-capitales-con-sus-gentilicios) |
| San Marino, Kiev | [RAE, Libro de estilo de la lengua española](https://www.rae.es/libro-estilo-lengua-española/s) |

## 5. Maps

`tools/maps.py` reads the Spanish names from `js/spanish.js` and draws all the maps again. The shapes, the frame and the colours don't change. Each file has three groups instead of one:

```html
<g id="map"><!-- areas, the Kosovo line and the circle --></g>
<g id="names-en"><!-- English names, and the lines that join them to tiny neighbours --></g>
<g id="names-es"><!-- the same in Spanish --></g>
```

- One file holds both languages, because the shapes are nearly all of its size. Everything is saved for offline use with the same number of files.
- The names are placed separately for each language, because their widths differ. Positions in `SETTINGS` (`at`) are used for both, unless a country has an `at_es` entry.
- Bosnia y Herzegovina, Macedonia del Norte and Reino Unido take two lines, like in English.

**Limit:** someone who used the app before this feature has the old maps saved. Without a connection, those keep their English names until each one has been shown once with a connection, because `js/pwa.js` doesn't save again what it already has.

## 6. Behaviour

### `js/language.js`

A new module, imported by `js/app.js`.

| Export | Responsibility |
|---|---|
| `getLanguage()` | The current language, `"en"` or `"es"`. |
| `getTexts()` | `TEXTS` in the current language. |
| `translate(field, value)` | The value in the current language: from `SPANISH[field]` in Spanish, or the value itself. |

| Trigger | Action |
|---|---|
| Module loads | Select the current language in `#language-select`, and set every text with a `data-` attribute. |
| `change` on `#language-select` | Set `lang` on `<html>`, set the texts again, and save the choice. |

When the texts are set, `<html>` gets the attribute `data-translated`. Until then, the stylesheet hides a page that isn't in English, so the English texts in the HTML never flash.

### `js/app.js`

`render()` takes every text from `getTexts()`, every value from `translate()`, and the number formats of the current language. `renderMap()` also sets the `href` of `#country-map-names` to `{map}#names-{language}`, and sorts the translated neighbours in its label with `localeCompare()` in the current language.

Changing the language doesn't need to update the card: the picker is only on the menu screen, and `showLearn()` calls `render()`.

### `sw.js`

`APP_FILES` gets `js/language.js`, `js/spanish.js` and `js/texts.js`.

### Scenario mapping

| Scenario in `language.feature` | Satisfied by |
|---|---|
| The language picker offers English and Spanish | `#language-select` and its label |
| The first language follows the device | `navigator.languages`, read by the script in `<head>` |
| The app changes language at once | `change` on `#language-select` → `data-text` |
| A chosen language wins over the device language and is remembered | `localStorage`, read by the script in `<head>` |
| Each country shows its facts in Spanish | `render()` → `getTexts()`, `translate()` and the `es-ES` formats |
| Estimates and missing figures are in Spanish | `estimate()` and `noData` in `TEXTS` |
| The map is in Spanish | `#country-map-names` → `#names-es`; `renderMap()` translates and sorts the neighbours in the label |
| Screen readers get Spanish too | `lang` on `<html>`, `flagOf()`, `mapOf()`, `data-label` and `data-title` |
| Changing the language keeps my country | the picker is inside `#menu`; `currentIndex` doesn't change |
| The language can be changed when choices cannot be saved | `try`/`catch` around `localStorage` |
| Spanish fits on a small phone | long values wrap in their column |

## 7. Styling (`css/styles.css`)

- **Pickers:** both share the styles of the theme picker. Their layout is in [`specs/menu/spec.md`](../menu/spec.md).
- **Country name:** `min(1.75rem, 7vw)`, so it is smaller under 400px and long names such as Liechtenstein fit in the card with any system font.
- **Before translation:** `:root:not([lang="en"], [data-translated]) body { visibility: hidden; }`

## 8. Accessibility

- The picker is a native `<select>` with a visible label. Each option has its own `lang`, so screen readers pronounce it correctly.
- `<html lang>` always matches the language shown.
