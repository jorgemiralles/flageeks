# Technical Specification: Search for a Country

**User story:** [`search.feature`](./search.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/slide/spec.md`](../slide/spec.md), [`specs/map/spec.md`](../map/spec.md), [`specs/language/spec.md`](../language/spec.md) and [`specs/pwa/spec.md`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **Search** button on the Learn screen, next to **Home**.
- A **search dialog** with a box and the list of all the countries: flag, name and capital. Typing filters the list, and choosing a country opens the front of its card.
- **Continent filters** below the box: **All** and one for each continent. One or several can be chosen, as in [`specs/choice/spec.md`](../choice/spec.md), and they work together with the text.
- **Filtered cards:** the chosen continents also filter the cards of the Learn screen. The arrows and the swipe go only through their countries. The quiz has similar buttons, but its own choice of only one, as in [`specs/quiz/spec.md`](../quiz/spec.md).
- A **filter button** above the card, which says the continent, or how many there are, and removes the filter. It is only there when a continent is chosen.

The order of the cards doesn't change: they follow the order of `COUNTRIES`, without the countries of the other continents. After the last one comes the first one.

### Out of scope

Searching in other facts (language, currency, people), other names of a country ("Holland", "UK"), spelling mistakes, moving through the list with the up and down keys, filtering the cards by the text, saving the continent after the app is closed, filtering the screen of your flags, and searching from the home screen.

## 2. HTML structure (`index.html`)

On the Learn screen, a new container holds the buttons. The icons are inline SVGs, like the one of **Home**:

```html
<div id="learn-buttons">
  <button id="home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <button id="search-button" class="home-button" type="button" aria-label="Search" data-label="search"><!-- magnifying glass icon --></button>
  <button id="filter-button" type="button" hidden><span id="filter-name"></span><!-- cross icon --></button>
</div>
```

The dialog goes after `<main>`:

```html
<dialog id="search" aria-labelledby="search-title">
  <div id="search-panel">
    <form id="search-form">
      <h2 id="search-title" data-text="search">Search</h2>
      <button id="search-close" type="button" data-text="close">Close</button>
      <input id="search-box" type="search" autocomplete="off" autocapitalize="none" spellcheck="false"
        enterkeyhint="go" autofocus data-label="searchBox" data-placeholder="searchBox">
    </form>
    <fieldset id="search-continents" class="continents">
      <legend data-text="continents">Continents</legend>
    </fieldset>
    <p id="search-count" role="status"></p>
    <ul id="search-results"></ul>
  </div>
</dialog>
```

`#search-panel` covers the whole dialog, so a click on the dialog itself is a click on the backdrop.

The continents are native checkboxes, made in JavaScript after the legend. They are outside the form, so Enter on one of them doesn't open a country. The `value` is the `continent` of `COUNTRIES`, and it is empty for **All**. The `name` is the id of the `fieldset`:

```html
<label><input type="checkbox" name="search-continents" value="">All</label>
<label><input type="checkbox" name="search-continents" value="Africa">Africa</label>
```

Each result is made in JavaScript, and `data-code` is the country's `code`:

```html
<li>
  <button type="button" data-code="es" aria-label="Spain, Madrid">
    <img src="assets/flags/es.svg" alt="Flag of Spain">
    <span class="result-name">Spain</span>
    <span class="result-capital">Madrid</span>
  </button>
</li>
```

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `search` | Search | Buscar |
| `close` | Close | Cerrar |
| `searchBox` | Country or capital | País o capital |
| `allContinents` | All | Todos |
| `removeFilter(continent)` | Europe: show all the countries | Europa: mostrar todos los países |
| `countryCount(count)` | 195 countries / 1 country / No countries found | 195 países / 1 país / No se ha encontrado ningún país |

The legend uses the `continents` text, and the names of the continents are the ones in `js/spanish.js`.

`renderTexts()` in `js/language.js` also sets the `placeholder` of the elements with `data-placeholder`.

## 4. Behaviour

### Matching

The text and the values are compared without accents (`normalize("NFD")`, without the `\p{M}` marks), in lowercase, and without extra spaces.

- A country matches when a word of its name or of its capital, in English or in Spanish, starts with the text. The text can go on into the next words: "north mac" finds North Macedonia.
- The countries whose name in the current language matches go first, and then the others. Each group is in the alphabetical order of the current language (`localeCompare`).
- An empty text matches every country.

The start of a word is used, and not any part of it, because short texts would find too much: "ma" would also give Germany and Romania.

### Continents

- The list of continents comes from `COUNTRIES`, so a new continent needs no change here. **All** goes first, and the others are in the alphabetical order of the current language.
- A country is shown when it matches the text and is in one of the chosen continents. The order of the results doesn't change.
- Opening the search empties the box, and chooses the continents that filter the cards.
- Changing the text keeps the continent, and changing the continent keeps the text.

### Filtered cards

- The filter changes when the search closes, in any way: choosing a country, **Close**, Escape or the backdrop. Until then the card behind doesn't change, so looking at several continents doesn't lose the country.
- If the country shown is in the continent, it stays, on the same side. If it isn't, the front of the first card of the continent is shown, from its top.
- The text never filters the cards: it only finds a country.
- The filter button removes the filter and keeps the country and its side.
- The continents are kept in memory, so they stay after going home, and they are gone when the app is opened again, like the country.

### `js/continents.js`

A new module, shared with the quiz. It is also added to `APP_FILES`, and counted in `APP_FILE_COUNT`.

| Function | Responsibility |
|---|---|
| `renderContinents(fieldset, chosen)` | Exported. Fills a group with **All** and the continents, with that one chosen, or **All** when it is empty. |
| `getContinent(fieldset)` | Exported. Returns the chosen continent, empty for **All**. |

### `js/search.js`

A new module. It is added to `APP_FILES` in `sw.js`, and `APP_FILE_COUNT` in `tests/pwa.spec.js` goes up by one. The flags are already saved by `js/pwa.js`.

| Function | Responsibility |
|---|---|
| `findCountries(text, continents)` | Returns the matching countries of the continents, or of all of them when the list is empty, sorted as above. |
| `renderResults()` | Fills `#search-results` and `#search-count`, and scrolls the list to its top. |
| `openSearch(continents)` | Exported. Empties the box, calls `renderContinentChoices()` with the continents, `showModal()` and then `renderResults()`. |
| `isSearchOpen()` | Exported. Says whether the dialog is open. |
| `onChoose(callback)` | Exported. Sets the function that receives the `code` of the chosen country. |
| `onClose(callback)` | Exported. Sets the function that receives the list of chosen continents, empty for **All**, when the search closes. |

| Trigger | Action |
|---|---|
| `input` on `#search-box` | `renderResults()` |
| `change` on `#search-continents` | `renderResults()` |
| `submit` on `#search-form` (Enter) | Prevent the default. If the box has text and there are results, choose the first one. |
| Click on a result | Close the dialog, then call the callback |
| Click `#search-close`, or on the backdrop | Close the dialog |
| Escape, or the back gesture on Android | Close the dialog, which the browser does by itself. In some browsers, Escape first empties a box with text. |
| `close` on `#search` | Call the callback of `onClose()` with the chosen continents |
| `touchmove` on `#search-results` | Take the focus off the box, which hides the on-screen keyboard. Otherwise, it covers the last countries. |

### `js/app.js`

| Change | Detail |
|---|---|
| `showCountry(code)` | New, passed to `onChoose()`. Sets `currentIndex`, shows the front with `showSide()`, calls `render()` and scrolls the page to its top. It doesn't slide, because the country isn't the next or the previous one. |
| `continents` | New variable: the continents that filter the cards, an empty list for all of them. |
| `indexAfter(step)` | Skips the countries of the other continents, and those that aren't among the flags chosen ([`specs/choice/spec.md`](../choice/spec.md)). `move()` and the early loading of the next flags use it. |
| `filterCards(value)` | New, passed to `onClose()`. Sets `continents` and calls `renderFilter()`. If the country isn't in the continent, it calls `showCountry()` with the first one of `getToLearn()`, or `showAllKnown()` if there is none. A country that is in the continent stays, even if it isn't among the flags chosen, because it can be the one just chosen in the search. |
| `renderFilter()` | New, also called by `render()`. Fills `#filter-button` in the current language, or hides it without a filter. |
| Click `#filter-button` | `filterCards([])`, and the focus goes to `#search-button`, because the filter button is hidden |
| Click `#search-button` | `openSearch(continents)` |
| `keydown` on `document` | Also ignored while `isSearchOpen()`: the arrow keys belong to the box. |

### Scenario mapping

| Scenario in `search.feature` | Satisfied by |
|---|---|
| Searching for a country opens its card | `findCountries()` → `renderResults()`; click → `showCountry()`; `move()` continues from `currentIndex` |
| The search starts with every country in alphabetical order | `openSearch()`, `autofocus`, and the empty text matches all |
| Names and capitals are found in both languages, with or without accents | "Matching" |
| Only the start of a word counts | "Matching" |
| Nothing is found | `countryCount(0)`; `submit` does nothing without results |
| Enter opens the first country found | `submit` on `#search-form` |
| Enter does nothing before I type | `submit` does nothing with an empty box |
| Seeing only the countries of a continent | `renderContinentChoices()`, and `findCountries()` with the chosen continents |
| The continent and the text work together | "Continents" |
| Enter opens the first country found in the continent | `submit` on `#search-form` chooses the first result shown |
| The cards are only those of the chosen continent | `close` → `filterCards()`; `move()` → `indexAfter()` |
| Closing the search without choosing a country also filters the cards | `close` → `filterCards()` → `showCountry()` |
| The country stays when it is in the chosen continent | `filterCards()` doesn't touch the card |
| The text doesn't filter the cards | `onClose()` gives only the continents |
| Removing the filter | click on `#filter-button` |
| Choosing all the continents again | `filterCards([])` |
| The filter stays until I open the app again | `continents` is a variable of the module |
| Choosing a continent with the keyboard | native checkboxes |
| Closing the search keeps the country | closing the dialog changes nothing in the card |
| A new search starts with an empty box and the same continent | `openSearch(continents)` |
| The arrow keys don't change the country while I search | `isSearchOpen()` in the `keydown` handler |
| A country chosen from the back of another card shows its front | `showSide()` and the scroll in `showCountry()` |
| The search is in Spanish | section 3, `translate()`, and `localeCompare` with the current language |
| The search is only on the Learn screen | `#search-button` is inside `#learn` |
| The search fits on a small phone | section 5 |
| Scrolling the list on a phone hides the keyboard | `touchmove` on `#search-results` |
| The search works with a screen reader | section 6 |
| The search works without a connection | `js/search.js` in `APP_FILES`, and the flags saved by `js/pwa.js` |

### Tests

In `tests/search.spec.js`: "Searching for a country opens its card", "The continent and the text work together", "The cards are only those of the chosen continent", and "The arrow keys don't change the country while I search", because Learn and the search share those keys.

## 5. Styling (`css/styles.css`)

- **Buttons:** `#learn-buttons` is a centred row. **Search** looks like **Home** at every width: a round button with an icon, or only the icon under 480px. The card stays at the same height as before.
- **Filter button:** a pill of 36px in the same row, with a tap target of 44px so that it doesn't touch the card on a phone, in the `--accent` colour like the chosen continent, with a cross after the name. The row fits in 320px with the longest name, "América del Norte".
- **Dialog:** a centred panel, `min(420px, 100vw - 2rem)` wide and `min(640px, 100dvh - 2rem)` high, in the `--surface` colour with the rounded corners and shadow of the card. Its height doesn't change with the number of results. Under 480px it fills the window.
- **Continents:** pills of at least 44px that wrap into as many rows as they need, two on a 320px phone, so none is hidden. The chosen one is in the `--accent` colour, with `--on-accent` text. The checkbox covers its pill and is transparent, and the pill shows its focus outline. The legend is only for screen readers.
- **Backdrop:** a new variable, `--backdrop`, half-transparent black in both themes.
- **List:** only the list scrolls, with `overscroll-behavior: contain`, so the title and the box stay in view. The page behind doesn't scroll while the dialog is open. On the Learn screen, `scrollbar-gutter: stable` keeps the place of its scrollbar, so nothing moves sideways.
- **Results:** full-width rows of at least 44px, with a 48×32px flag with a 1px border, the name, and the capital below it in smaller, muted text. Long names wrap.
- **Box:** 44px high, with the font size of the page (16px), so that Safari on iPhone doesn't zoom in. It has the same `:focus-visible` outline as the buttons.

## 6. Accessibility

- `showModal()` keeps the focus inside the dialog, and closing returns it to `#search-button`.
- The placeholder isn't a label, so the box also has an `aria-label`.
- The `aria-label` of each result gives only the name and the capital, so the flag's `alt` doesn't repeat the name.
- `#search-count` is a status, so the number of countries is announced after typing or choosing a continent.
- The `aria-label` of the filter button starts with its visible text and says what it does.
- The `fieldset` and its `legend` give the continents their name as a group, and each checkbox says whether it is chosen.
