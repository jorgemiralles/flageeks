# Technical Specification: Learn Countries

**User story:** [`learn.feature`](./learn.feature)

## 1. Overview

This first feature adds:

- A **home screen** with a **Learn** button.
- A **Learn screen** that shows one country at a time: its flag, name, capital and population, with the census year of the population.
- **Previous/next arrows** (and the keyboard ← and → keys) to move between countries. They wrap around at both ends.

The first data set is Argentina, Spain and Ghana, in that order.

### Out of scope

Quizzes, scores, routing/URLs, saving progress, a back-to-home button, and fetching data from an external API.

## 2. Data model (`js/countries.js`)

The order of `COUNTRIES` is the display order.

```js
export const COUNTRIES = [
  { code: "ar", name: "Argentina", capital: "Buenos Aires", population: 45892285, censusYear: 2022, flag: "assets/flags/ar.svg" },
  { code: "es", name: "Spain",     capital: "Madrid",       population: 47400798, censusYear: 2021, flag: "assets/flags/es.svg" },
  { code: "gh", name: "Ghana",     capital: "Accra",        population: 30832019, censusYear: 2021, flag: "assets/flags/gh.svg" },
];
```

| Field | Type | Notes |
|---|---|---|
| `code` | string | ISO 3166-1 alpha-2 code in lowercase. |
| `name` | string | English short name. |
| `capital` | string | English name of the capital. |
| `population` | integer | Official total from a national census. |
| `censusYear` | integer | Year of that census. |
| `flag` | string | Path to the SVG. |

**Population display:** `new Intl.NumberFormat("en-US").format(population)`, which gives `45,892,285` and matches the story. The year appears below it as `{censusYear} census`, for example `2022 census`.

## 3. Flags

- Simplifications are allowed:
  - **Argentina:** a plain Sun of May with rays and no face.
  - **Spain:** the civil flag, without the coat of arms.
  - **Ghana:** drawn exactly.
- Colours:

| Flag | Colours |
|---|---|
| Argentina | light blue `#74ACDF`, white `#FFFFFF`, sun `#F6B40E` |
| Spain | red `#AA151B`, yellow `#F1BF00` (1:2:1 stripes) |
| Ghana | red `#CE1126`, gold `#FCD116`, green `#006B3F`, black star `#000000` |

## 4. HTML structure (`index.html`)

```html
<html lang="en">
<body>
  <main>
    <section id="home">
      <h1>Flageeks</h1>
      <p>Learn the flags of the world.</p>
      <button id="learn-button" type="button">Learn</button>
    </section>

    <section id="learn" hidden>
      <button id="prev" type="button" aria-label="Previous country">←</button>
      <article class="card" aria-live="polite">
        <img id="flag" src="" alt="">
        <h2 id="country-name"></h2>
        <dl>
          <dt>Capital</dt>    <dd id="country-capital"></dd>
          <dt>Population</dt> <dd id="country-population"></dd>
                              <dd id="population-year"></dd>   <!-- e.g. "2022 census" -->
        </dl>
        <p id="position"></p>   <!-- e.g. "1 / 3" -->
      </article>
      <button id="next" type="button" aria-label="Next country">→</button>
    </section>
  </main>
</body>
</html>
```

## 5. Behaviour (`js/app.js`)

### State

- `currentIndex`: an integer from 0 to `COUNTRIES.length - 1`.

### Functions

| Function | Responsibility |
|---|---|
| `showLearn()` | Hide `#home`, show `#learn`, set `currentIndex = 0`, call `render()`. |
| `move(step)` | `currentIndex = (currentIndex + step + n) % n`, then `render()`. This handles the wrap-around both ways. |
| `render()` | Set the flag's `src`, its `alt` (`Flag of {name}`), the name, capital, formatted population, census year and `"{i+1} / {n}"`. |

### Events

| Trigger | Action |
|---|---|
| Click `#learn-button` | `showLearn()` |
| Click `#prev` | `move(-1)` |
| Click `#next` | `move(1)` |
| `keydown` on `document`, `ArrowLeft` | `move(-1)`, only while `#learn` is visible |
| `keydown` on `document`, `ArrowRight` | `move(1)`, only while `#learn` is visible |

### Scenario mapping

| Scenario in `learn.feature` | Satisfied by |
|---|---|
| The home page offers a way to start learning | `#home` visible on load, with `#learn-button` |
| Opening Learn shows the first country | `showLearn()` → index 0 → `render()` |
| Moving to the next country | `#next` → `move(1)` |
| Moving to the previous country | `#prev` → `move(-1)` |
| Next arrow wraps around after the last country | modulo in `move()` (2 → 0) |
| Previous arrow wraps around before the first country | modulo in `move()` (0 → 2) |
| Keyboard arrows move between countries | `keydown` handler |

## 6. Styling (`css/styles.css`)

- **Layout:** the body is centred with CSS Grid (`place-items: center`). The Learn screen is a Flexbox row: arrow, card, arrow.
- **Card:** `width: min(360px, 70vw)`, rounded corners and a soft shadow. The flag image is full width with a 1px border, so white stripes stay visible.
- **Census year:** smaller, muted text directly under the population.
- **Buttons:** the primary **Learn** button is a pill, and the arrows are round. Buttons size to their content, never to fixed widths.
- **Responsive:** under 480px, the arrows move below the card, side by side.
- **Font:** the system font stack.

## 7. Accessibility

- `aria-live="polite"` on the card makes screen readers announce each new country.
