# Technical Specification: Leaders

**User story:** [`leader.feature`](./leader.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here. It replaces the first version, which showed only the president of Argentina.

## 1. Overview

The back of every card shows, below the map, who leads the country's **government**: their title, a small photo and their name. Where two people share the office, both are shown.

The head of government is chosen over the head of state, so monarchies show their prime minister, not their king. In countries where the president leads the government, such as Argentina, Ghana and Cyprus, it is the president.

### Out of scope

Heads of state, deputies, parties, dates in office, and updating the leaders automatically. Links for the names of the famous people are in [`specs/famous/spec.md`](../famous/spec.md), which reuses what is described in section 7.

## 2. Data model (`js/countries.js`)

A new field in every country, replacing `president`:

```js
leader: { title: "Prime Minister", people: [{ name: "Pedro Sánchez", photo: "assets/leaders/es.jpg" }] },
```

| Field | Type | Notes |
|---|---|---|
| `leader.title` | string | The title in English, as on Wikipedia's list. |
| `leader.people` | array | One person, or two for San Marino. |
| `people[].name` | string | The same in both languages. |
| `people[].photo` | string, optional | `assets/leaders/<code>.jpg`. Left out when there is no free photo: an empty square takes its place. |

Leaders change after elections and, in San Marino, every 1 April and 1 October. Edit the data and the photo by hand. Someone who is offline keeps the old photo until it has been shown once with a connection.

### Spanish (`js/spanish.js`)

`SPANISH.title` gives the usual Spanish for each English title, in its masculine form. `SPANISH.titleOf` gives, by name, the title of each leader who differs from it: women, because Spanish titles change for them, and countries where the prime minister is called "Presidente del Gobierno". The title is written like the other labels, with only its first letter in capitals.

### Interface texts (`js/texts.js`)

`president` is removed, because each title comes from the data. `photoOf(name)` stays: `Photo of {name}`, `Foto de {name}`.

### Values

As on 20 December 2026.

| Country | Title | Spanish title | Name |
|---|---|---|---|
| Argentina | President | Presidente | Javier Milei |
| Spain | Prime Minister | Presidente del Gobierno | Pedro Sánchez |
| Ghana | President | Presidente | John Mahama |
| Albania | Prime Minister | Primer ministro | Edi Rama |
| Andorra | Prime Minister | Presidente del Gobierno | Xavier Espot Zamora |
| Austria | Chancellor | Canciller | Christian Stocker |
| Belarus | Prime Minister | Primer ministro | Alexander Turchin |
| Belgium | Prime Minister | Primer ministro | Bart De Wever |
| Bosnia and Herzegovina | Chairwoman of the Council of Ministers | Presidenta del Consejo de Ministros | Borjana Krišto |
| Bulgaria | Prime Minister | Primer ministro | Rumen Radev |
| Croatia | Prime Minister | Primer ministro | Andrej Plenković |
| Cyprus | President | Presidente | Nikos Christodoulides |
| Czechia | Prime Minister | Primer ministro | Andrej Babiš |
| Denmark | Prime Minister | Primera ministra | Mette Frederiksen |
| Estonia | Prime Minister | Primer ministro | Kristen Michal |
| Finland | Prime Minister | Primer ministro | Petteri Orpo |
| France | Prime Minister | Primer ministro | Sébastien Lecornu |
| Germany | Chancellor | Canciller | Friedrich Merz |
| Greece | Prime Minister | Primer ministro | Kyriakos Mitsotakis |
| Hungary | Prime Minister | Primer ministro | Péter Magyar |
| Iceland | Prime Minister | Primera ministra | Kristrún Frostadóttir |
| Ireland | Taoiseach | Taoiseach | Micheál Martin |
| Italy | Prime Minister | Presidenta del Consejo de Ministros | Giorgia Meloni |
| Latvia | Prime Minister | Primer ministro | Andris Kulbergs |
| Liechtenstein | Prime Minister | Primera ministra | Brigitte Haas |
| Lithuania | Prime Minister | Primer ministro | Mindaugas Sinkevičius |
| Luxembourg | Prime Minister | Primer ministro | Luc Frieden |
| Malta | Prime Minister | Primer ministro | Robert Abela |
| Moldova | Prime Minister | Primer ministro | Vasile Tofan |
| Monaco | Minister of State | Ministro de Estado | Christophe Mirmand |
| Montenegro | Prime Minister | Primer ministro | Milojko Spajić |
| Netherlands | Prime Minister | Primer ministro | Rob Jetten |
| North Macedonia | Prime Minister | Primer ministro | Hristijan Mickoski |
| Norway | Prime Minister | Primer ministro | Jonas Gahr Støre |
| Poland | Prime Minister | Primer ministro | Donald Tusk |
| Portugal | Prime Minister | Primer ministro | Luís Montenegro |
| Romania | Prime Minister | Primer ministro | Luca Niculescu |
| Russia | Prime Minister | Presidente del Gobierno | Mikhail Mishustin |
| San Marino | Captains Regent | Capitanes regentes | Gerardo Giovagnoli and William Casali |
| Serbia | Prime Minister | Primer ministro | Đuro Macut |
| Slovakia | Prime Minister | Primer ministro | Robert Fico |
| Slovenia | Prime Minister | Presidente del Gobierno | Janez Janša |
| Sweden | Prime Minister | Primer ministro | Ulf Kristersson |
| Switzerland | President of the Confederation | Presidente de la Confederación | Ignazio Cassis |
| Ukraine | Prime Minister | Primer ministro | Serhii Koretskyi |
| United Kingdom | Prime Minister | Primer ministro | Andy Burnham |
| Vatican City | President of the Governorate | Presidenta de la Gobernación | Raffaella Petrini |

### Choices in the data

| Country | Choice |
|---|---|
| Spain, Belgium | Caretaker prime ministers, shown like the others. |
| San Marino | The government, the Congress of State, is collective. Its two Captains Regent preside over it and are shown, in office until 1 April 2027. There are no free photos of them. |
| Switzerland | The Federal Council is collective. Its president is shown: Ignazio Cassis takes office on 1 January 2027, so for the last days of 2026 the app is ahead of reality. |
| Vatican City | The President of the Governorate runs the state. The Pope, its sovereign, is a head of state and isn't shown. |
| Belarus | "Turchin", as on Wikipedia's list. |

### Sources

| Data | Source |
|---|---|
| Leaders and titles | [List of current heads of state and government](https://en.wikipedia.org/wiki/List_of_current_heads_of_state_and_government), compared with the head of government (`P6`) of each country in [Wikidata](https://www.wikidata.org/). Where they differ, Wikipedia's list is used: Wikidata was out of date for Ghana. |
| Switzerland | [Swiss Federal Department of Foreign Affairs: Presidency 2027](https://www.eda.admin.ch/en/presidency-2027) |
| Spanish titles | The Spanish labels of each office in Wikidata, in the feminine for women. |
| Photos | The image (`P18`) of each person in Wikidata, from Wikimedia Commons, with a free licence. |

## 3. Photos

- `assets/leaders/<code>.jpg`: a square crop of the head and shoulders, 192 × 192 px, under 30 KB. `assets/presidents/ar.jpg` moves here.
- `assets/leaders/license.txt`: for each photo, the person, author, source, licence and changes. Only free licences are used: public domain, CC0, CC BY, CC BY-SA, the UK Open Government Licence, and the attribution-only terms of the EU institutions and governments.
- Photos are chosen from Wikidata (`P18`), or the photo in the person's Wikipedia article. San Marino's Captains Regent have none on Wikimedia Commons.

## 4. HTML structure (`index.html`)

The ids of the first version stay. The label now shows the title, and a second person has their own `<dd>`:

```html
<dt id="president-label" hidden></dt>
<dd id="country-president" class="president" hidden>
  <img id="president-photo" alt="">
  <span id="president-photo-space" class="photo-space" hidden></span>
  <span id="president-name"></span>
</dd>
<dd id="second-leader" class="president" hidden>
  <img id="second-leader-photo" alt="">
  <span id="second-leader-photo-space" class="photo-space" hidden></span>
  <span id="second-leader-name"></span>
</dd>
```

## 5. Behaviour

### `js/app.js`

`renderPresident()` becomes `renderLeader(country)`. It sets `#president-label` to the title, translated as in section 2, and fills one `<dd>` per person: the name, and the photo's `src` and `alt` (`photoOf(name)`). A person without a photo gets the empty square instead. `#second-leader` is hidden when there is one person.

### `js/pwa.js`

`saveImages()` saves the photo of every person in `leader.people` who has one.

### Scenario mapping

| Scenario in `leader.feature` | Satisfied by |
|---|---|
| The back of each card shows who leads the government | `leader` in `COUNTRIES`, `renderLeader()` |
| A country led by two people shows both | `#second-leader`, and `.photo-space` for people without a photo |
| Titles are in Spanish, for women too | `SPANISH.title`, `SPANISH.titleOf` and `photoOf()` |
| The photos are shown without a connection | `saveImages()` |
| Long titles fit on a small phone | the title and the people take the whole width, as in section 6 |

### Tests

Only the first and third scenarios have tests, in `tests/leader.spec.js`. In `tests/pwa.spec.js`, `PHOTO_COUNT` becomes 46.

## 6. Styling (`css/styles.css`)

`.president` is used for both people. The title and each person take the whole width of the card, the title above, so long titles and names fit on a 320 px phone. `.photo-space` comes back: an empty 64 × 64 px square with rounded corners, a 1px border and the background colour of the page.

## 7. Wikipedia links

The name of every person on the back of a card, leaders and famous people, is a link to their Wikipedia article.

### Data model

`people[]` gets an optional field, and the famous people in `js/countries.js` get the same one:

| Field | Type | Notes |
|---|---|---|
| `wikipedia` | string, optional | The title of the English article, as in its address (`Javier_Milei`). Left out when it is the `name` with its spaces replaced by `_`. |

`SPANISH.wikipedia` is a new map, by English name, with the title of the Spanish article where it differs from the translated name (`"Pope Francis": "Francisco_(papa)"`). Without an entry, the Spanish article has the same title as the English one. Some redirect to the right article, as `Kyriakos_Mitsotakis` does. `SPANISH.noSpanishArticle` lists the people with no Spanish article, San Marino's two Captains Regent: in Spanish their links go to the English article.

Every title was checked against the live English and Spanish Wikipedia (the `w/api.php` query, with redirects and disambiguation pages) on 20 December 2026: it exists, is the person and is not a disambiguation page. This is the only source of the titles. The Spanish article of Alexander Turchin is `Aleksandr_Turchin`.

### Address

`https://<site>.wikipedia.org/wiki/<title>`, with `<site>` the language shown, `en` or `es`, or `en` for the people with no Spanish article. The title is encoded with `encodeURI`, so accents work. `js/wikipedia.js` is a new module exporting `wikipediaUrl(person, language)`, and it is added to `APP_FILES` in `sw.js` and to `APP_FILE_COUNT` in `tests/pwa.spec.js`.

### HTML structure (`index.html`)

No change: the name `<span>`s keep their ids, so the contract of ids stays. `setNameLink()` in `js/app.js` empties each one and writes the link inside it, and leaves it empty when there is no person:

```html
<span id="president-name"><a href="…" target="_blank" rel="noopener" aria-label="…">Javier Milei</a></span>
```

The same for `#second-leader-name`. The link has the name as its text, and an `aria-label` with the name followed by the `newTab` text, so screen readers say that it opens in a new tab.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `newTab` | (opens in a new tab) | (se abre en una pestaña nueva) |

### Behaviour

- `renderLeader()` calls `setNameLink()`, which sets the link's `href` with `wikipediaUrl()`, its text to the name and its `aria-label`. `turnCard()` ignores clicks on links, so opening one doesn't turn the card. The language picker already re-renders the card, so the links change language with it.
- Links need a connection: the articles are not saved for offline use, and a link opened offline shows the browser's own offline page. The app itself keeps working.
- The links open in a new tab with `rel="noopener"`, so the installed app is never replaced by Wikipedia.

### Scenario mapping

| Scenario in `leader.feature` | Satisfied by |
|---|---|
| Each leader's name links to their Wikipedia article | `wikipedia` in `COUNTRIES`, `wikipediaUrl()`, `renderLeader()` |
| Both Captains Regent link to their articles | the same, for `#second-leader-name` |
| In Spanish, the links go to the Spanish Wikipedia | `SPANISH.wikipedia`, `wikipediaUrl()` |
| Without a Spanish article, the link goes to the English one | `SPANISH.noSpanishArticle`, `wikipediaUrl()` |
| A link tells screen reader users that it opens in a new tab | the `newTab` text |

### Tests

This feature has no automated tests: its scenarios are checked by hand.

### Styling

Links use the accent colour with an underline, `:focus-visible` outline as the buttons, and the tap target is at least 44 px high, as `AGENTS.md` says.

