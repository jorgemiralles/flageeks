# Technical Specification: Famous people

**User story:** [`famous.feature`](./famous.feature)

**Builds on:** [`specs/leader/spec.md`](../leader/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

The back of the Argentina card shows, below its leader, three famous Argentines: a sportsperson, a movie star and a famous person, each with a label, a small photo and a name. Countries without famous people in the data show nothing new.

### Out of scope

Famous people for other countries, descriptions of what each person did, and more than one person per category.

## 2. Data model (`js/countries.js`)

A new optional field, only in Argentina for now:

```js
famous: [
  { role: "sportsperson", name: "Lionel Messi", photo: "assets/famous/ar-sportsperson.jpg" },
  { role: "movieStar", name: "Ricardo Darín", photo: "assets/famous/ar-movie-star.jpg" },
  { role: "famousPerson", name: "Pope Francis", photo: "assets/famous/ar-famous-person.jpg" },
],
```

| Field | Type | Notes |
|---|---|---|
| `famous` | array, optional | In the order shown. Left out when the country has none. |
| `famous[].role` | string | `"sportsperson"`, `"movieStar"` or `"famousPerson"`: the key of its label in `js/texts.js`. |
| `famous[].name` | string | The English name. |
| `famous[].photo` | string | `assets/famous/<code>-<role in kebab case>.jpg`. |

### Spanish (`js/spanish.js`)

A new `famousName` map gives the Spanish names that differ: `"Pope Francis": "Papa Francisco"`. Messi and Darín are the same in both languages.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `sportsperson` | Sportsperson | Deportista |
| `movieStar` | Movie star | Estrella de cine |
| `famousPerson` | Famous person | Personaje famoso |

The photo's `alt` uses the existing `photoOf(name)`, with the name in the language shown.

### Values

| Role | Name | Spanish name | Known for |
|---|---|---|---|
| Sportsperson | Lionel Messi | Lionel Messi | Footballer, captain of the 2022 World Cup winners, eight Ballon d'Or awards. |
| Movie star | Ricardo Darín | Ricardo Darín | Actor in *The Secret in Their Eyes* (Oscar 2010) and *Argentina, 1985*. |
| Famous person | Pope Francis | Papa Francisco | Jorge Mario Bergoglio, born in Buenos Aires, Pope from 2013 to his death in 2025, the first from the Americas. |

### Sources

| Data | Source |
|---|---|
| People | Their English and Spanish Wikipedia articles. |
| Photos | The image (`P18`) of each person in Wikidata, from Wikimedia Commons, with a free licence, as in the leader spec. |

## 3. Photos

- `assets/famous/<code>-<role>.jpg`: a square crop of the head and shoulders, 192 × 192 px, under 30 KB, as the leaders' photos.
- `assets/famous/license.txt`: for each photo, the person, author, source, licence and changes, with the same licences allowed as `assets/leaders/license.txt`.

## 4. HTML structure (`index.html`)

In the `<dl>` of `#card-back`, after `#second-leader`, three pairs, hidden until filled:

```html
<dt id="sportsperson-label" class="famous-label" data-text="sportsperson" hidden>Sportsperson</dt>
<dd id="sportsperson" class="president" hidden>
  <img id="sportsperson-photo" alt="">
  <span id="sportsperson-name"></span>
</dd>
<!-- the same for movie-star and famous-person -->
```

The ids are `sportsperson`, `movie-star` and `famous-person`, each with `-label`, `-photo` and `-name`.

## 5. Behaviour

### `js/app.js`

`renderFamous(country)`, called from `renderMap()`, goes through the three roles. For each, it finds the person in `country.famous`. If there is one, it shows the label and the `<dd>`, sets the name (translated with `SPANISH.famousName` in Spanish) and the photo's `src` and `alt`. If not, it hides both.

### `js/pwa.js`

`saveImages()` also saves the photo of every person in `famous`.

### Scenario mapping

| Scenario in `famous.feature` | Satisfied by |
|---|---|
| The back of the Argentina card shows three famous people | `famous` in `COUNTRIES`, `renderFamous()` |
| A country without famous people shows none | `renderFamous()` hides the labels and `<dd>`s |
| Famous people are in Spanish | `texts.js` labels, `SPANISH.famousName`, `photoOf()` |
| The photos are shown without a connection | `saveImages()` |
| Famous people fit on a small phone | `.president` styling, reused as in section 6 |
| The names of the famous people link to Wikipedia | section 7 |

### Tests

Only the first and third scenarios have tests, in `tests/famous.spec.js`. In `tests/pwa.spec.js`, `PHOTO_COUNT` becomes 49.

## 6. Styling (`css/styles.css`)

No new rules: each person reuses `.president` (photo and name on one row, full width) and each label takes the whole width, like the leader's title. Only the Argentina card grows taller.

## 7. Wikipedia links

The names of the famous people are links to their Wikipedia articles, in the same way as the leaders': see section 7 of [`specs/leader/spec.md`](../leader/spec.md) for the data (`wikipedia`, `SPANISH.wikipedia`), the address, the HTML, the `newTab` text and the styling. What changes here:

- `famous[]` entries get the optional `wikipedia` field. Pope Francis uses `Pope_Francis` and, in Spanish, `Francisco_(papa)`. Messi and Darín need no field in English and none in Spanish.
- The name `<span>` of each famous person (`#sportsperson-name`, `#movie-star-name`, `#famous-person-name`) gets the link inside it.
- `renderFamous()` sets the link, like `renderLeader()`.
- There are no automated tests for these scenarios, as for the leaders' links.

