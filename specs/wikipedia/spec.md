# Technical specification: link to the Wikipedia article of a country

Implements [`wikipedia.feature`](wikipedia.feature). It builds on [`specs/leader/spec.md`](../leader/spec.md), whose section 7 describes the links to Wikipedia, and on [`specs/map/spec.md`](../map/spec.md), for the back of the card.

## 1. Overview

The back of the card has a link to the Wikipedia article of the country, between the map and the government. Its text is `Read more on Wikipedia`, or `Leer más en Wikipedia` in Spanish, and a line separates it from the government. It looks and behaves like the links that the leaders, the famous people and the territories already have.

The name of the country stays as text on both sides, so pressing it turns the card over.

### Out of scope

Links from the front of the card, the quiz, the search, the flags screen or the names on the map, and showing the text of the article in the app.

## 2. Data model

A country has an article in both Wikipedias, and in most cases its title is the name that the app shows. These are the exceptions. Every title was checked on 1 January 2027 against the Wikidata item with the ISO code of the country.

| Country | English title, `wikipedia` in `js/countries.js` | Spanish title, `SPANISH.wikipedia` in `js/spanish.js` | The plain name is |
|---|---|---|---|
| Georgia | `Georgia_(country)` | `Georgia`, so that Spanish doesn't use the English title | In English, a list of meanings |
| Ireland | `Republic_of_Ireland` | Not needed | In English, the island |
| Micronesia | `Federated_States_of_Micronesia` | `Estados_Federados_de_Micronesia` | The region |
| Grenada | Not needed | `Granada_(país)` | In Spanish, the city in Spain |

- Where the article has another name, such as `Chequia`, whose article is `República Checa`, Wikipedia redirects to it, so no title is stored.
- The Netherlands links to `Netherlands` and `Países Bajos`, the articles about the country, and not to those about the Kingdom, which also includes Aruba, Curaçao and Sint Maarten.

## 3. Address (`js/wikipedia.js`)

`wikipediaUrl(entry, language)` also takes a country. In Spanish, it uses the first title that exists of:

1. `SPANISH.wikipedia[name]`
2. `SPANISH.name[name]`, which is new: without it, every country with another name in Spanish would need a title. It goes before `entry.wikipedia`, so Ireland gets `Irlanda` and not its English title.
3. `entry.wikipedia`
4. `name`

In English, only the last two. The addresses of the people and the territories don't change.

## 4. HTML structure (`index.html`)

A new paragraph between `#country-map` and `#government`:

```html
<p id="country-article" class="article"></p>
```

`setNameLink()` writes the link inside it:

```html
<a href="https://en.wikipedia.org/wiki/Argentina" target="_blank" rel="noopener"
   aria-label="Read more on Wikipedia (opens in a new tab)">Read more on Wikipedia</a>
```

## 5. Rendering and texts (`js/app.js`, `js/texts.js`)

`renderMap()` calls `setNameLink(countryArticle, country, getTexts().readMore)`, with `readMore` as a new text in both languages. `turnCard()` already ignores the presses on links.

## 6. Styles (`css/styles.css`)

- The link has the colours, the outline and the 44 px of height of the other links of the card, with `.card .article a` in the same rules.
- Its area to press is taller than its text, so a negative margin above it keeps the text at the usual distance from the map.
- The line below is like the one below the government, `1px solid var(--border)`.

## 7. Scenario mapping

| Scenario | Satisfied by |
|---|---|
| The back of the card has a link to the article of the country | `#country-article`, `renderMap()`, `setNameLink()`, `readMore` in `js/texts.js`, `wikipediaUrl()`, `.card .article` |
| A name with several meanings links to the country | `wikipedia` in `COUNTRIES`, `SPANISH.wikipedia`, `wikipediaUrl()` |
| Pressing the link doesn't turn the card | `turnCard()`, `target="_blank"` |
| The link changes with the country | `renderMap()` |
| The link tells screen reader users that it opens in a new tab | `setNameLink()`, `newTab` in `js/texts.js`, `:focus-visible` |
