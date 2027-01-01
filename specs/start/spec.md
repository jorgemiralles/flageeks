# Technical Specification: Learn Countries

**User story:** [`learn.feature`](./learn.feature)

## 1. Overview

This first feature adds:

- A **home screen** with a **Learn** button.
- A **Learn screen** that shows one country at a time: its flag, name, capital, continent, population, language, main religion, currency, Human Development Index (HDI) and GDP per capita. The population, HDI and GDP per capita show their year.
- **Previous/next arrows** (and the keyboard ← and → keys) to move between countries. They wrap around at both ends.
- A **Home** button on the Learn screen. Learning again continues with the same country.
- [`specs/choice/spec.md`](../choice/spec.md) adds a screen between **Learn** and the cards, to choose the continents and the flags.

The first countries are Argentina, Spain and Ghana, in that order. [`specs/europe/spec.md`](../europe/spec.md) adds the rest.

### Out of scope

Quizzes, scores, routing/URLs, saving progress after the page is closed or reloaded, and fetching data from an external API.

## 2. Data model (`js/countries.js`)

The order of `COUNTRIES` is the display order.

```js
export const COUNTRIES = [
  {
    code: "ar", name: "Argentina", continent: "South America", capital: "Buenos Aires", population: 45892285, populationYear: 2022, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Argentine peso", currencyCode: "ARS",
    hdi: 0.861, hdiYear: 2025, gdpPerCapita: 14944.08, gdpYear: 2025, flag: "assets/flags/ar.svg",
  },
  {
    code: "es", name: "Spain", continent: "Europe", capital: "Madrid", population: 47400798, populationYear: 2021, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.926, hdiYear: 2025, gdpPerCapita: 38689.55, gdpYear: 2025, flag: "assets/flags/es.svg",
  },
  {
    code: "gh", name: "Ghana", continent: "Africa", capital: "Accra", population: 30832019, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Ghanaian cedi", currencyCode: "GHS",
    hdi: 0.64, hdiYear: 2025, gdpPerCapita: 3257.16, gdpYear: 2025, flag: "assets/flags/gh.svg",
  },
  // The European countries follow: see specs/europe/spec.md.
];
```

| Field | Type | Notes |
|---|---|---|
| `code` | string | ISO 3166-1 alpha-2 code in lowercase. |
| `name` | string | English short name. |
| `continent` | string | English name of one continent: `"Africa"`, `"Asia"`, `"Europe"`, `"North America"`, `"Oceania"` or `"South America"`. A country in two continents has only the one where the source puts it. |
| `capital` | string | English name of the capital. |
| `population` | integer | Official total from a national census, or an estimate when there is none. |
| `populationYear` | integer | Year of that total. |
| `populationSource` | string | `"census"` or `"estimate"`. |
| `language` | string | English name of the official language used nationwide, or all of them separated by commas. Regional languages are left out. |
| `religion` | string | Religion with the most followers. A branch, such as Catholicism, is named only when more than half of the population belongs to it. |
| `currency` | string | English name of the currency, with a capital first letter. |
| `currencyCode` | string | ISO 4217 code. |
| `hdi` | number | Human Development Index, from 0 to 1. |
| `hdiYear` | integer | Year the HDI describes, not the year of the report. |
| `gdpPerCapita` | number | Nominal GDP per capita in current US dollars, not adjusted for purchasing power. |
| `gdpYear` | integer | Year of the GDP figure. |
| `flag` | string | Path to the SVG. |

**Population display:** `new Intl.NumberFormat("en-US").format(population)`, which gives `45,892,285` and matches the story. The year appears below it as `{populationYear} {populationSource}`, for example `2022 census`.

**Currency display:** `{currency} ({currencyCode})`, for example `Euro (EUR)`.

**HDI display:** `Intl.NumberFormat("en-US")` with `minimumFractionDigits` and `maximumFractionDigits` set to 3, so that `0.64` is shown as `0.640`. `{hdiYear}` appears below it.

**GDP per capita display:** `Intl.NumberFormat("en-US")` with `style: "currency"`, `currency: "USD"` and `maximumFractionDigits: 0`, which gives `$14,944`. `{gdpYear}` appears below it.

### Sources

| Data | Source |
|---|---|
| Continents | [United Nations M49 standard](https://unstats.un.org/unsd/methodology/m49/overview/). It groups the Americas in one region, so South America is its sub-region. |
| HDI | [UNDP Human Development Report 2026](https://hdr.undp.org/data-center/country-insights) |
| GDP per capita | [World Bank, NY.GDP.PCAP.CD](https://data.worldbank.org/indicator/NY.GDP.PCAP.CD) |
| Religion, Argentina | [CONICET survey, 2019](https://www.conicet.gov.ar/wp-content/uploads/Infografía-Encuesta-Religión-1.pdf): 62.9% Catholic |
| Religion, Spain | CIS barometers, 2026, [as reported by Aleteia](https://aleteia.org/2026/06/06/what-is-the-situation-of-the-catholic-church-in-spain/): about 55% Catholic |
| Religion, Ghana | 2021 census, [as cited by Wikipedia](https://en.wikipedia.org/wiki/Religion_in_Ghana): 71.3% Christian, with no branch over half |
| Languages | [List of official languages](https://en.wikipedia.org/wiki/List_of_official_languages) |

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
      <button id="home-button" class="home-button" type="button" aria-label="Home"><!-- house icon --></button>
      <div id="country-browser">
        <button id="prev" type="button" aria-label="Previous country">←</button>
        <article class="card" aria-live="polite">
          <h2 id="country-name"></h2>
          <img id="flag" src="" alt="">
          <dl>
            <dt>Capital</dt>    <dd id="country-capital"></dd>
            <dt>Continent</dt>  <dd id="country-continent"></dd>
            <dt>Population</dt> <dd id="country-population"></dd>
                                <dd id="population-year" class="year"></dd>   <!-- e.g. "2022 census" -->
            <dt>Language</dt>   <dd id="country-language"></dd>
            <dt>Main religion</dt> <dd id="country-religion"></dd>
            <dt>Currency</dt>   <dd id="country-currency"></dd>     <!-- e.g. "Euro (EUR)" -->
            <dt><abbr title="Human Development Index">HDI</abbr></dt>
                                <dd id="country-hdi"></dd>
                                <dd id="hdi-year" class="year"></dd>   <!-- e.g. "2025" -->
            <dt>GDP per capita</dt> <dd id="country-gdp"></dd>
                                <dd id="gdp-year" class="year"></dd>   <!-- e.g. "2025" -->
          </dl>
        </article>
        <button id="next" type="button" aria-label="Next country">→</button>
      </div>
      <p id="learn-all-known" tabindex="-1" hidden></p>  <!-- instead of the card, when there is no country left to learn -->
      <button id="learn-your-flags-button" type="button" data-text="yourFlags" hidden>Your flags</button>
    </section>
  </main>
</body>
</html>
```

## 5. Behaviour (`js/app.js`)

### State

- `currentIndex`: an integer from 0 to `COUNTRIES.length - 1`. It starts at 0 and is kept when going back to the home screen.

### Functions

| Function | Responsibility |
|---|---|
| `getToLearn()` | Return the countries that the arrows go through: those of the continents and the flags chosen ([`specs/choice/spec.md`](../choice/spec.md)). |
| `showLearn()` | Hide `#learn-choice`, show `#learn`. If the country isn't to learn, go to the next one that is. Call `render()`, or `showAllKnown()` if there is none. |
| `showAllKnown()` | Hide `#country-browser` and `#flip-hint`, and show `#learn-all-known` with the text of `emptyText()`, in [`specs/choice/spec.md`](../choice/spec.md). Also show `#learn-your-flags-button`, whose text is `yourFlags`, the title of the screen it opens. |
| `showHome()` | Hide `#learn`, show `#home`. |
| `indexAfter(step)` | The index of the next country to learn, or of the previous one, wrapping around at both ends. If there is no other, `-1`. |
| `move(step)` | Go to `indexAfter(step)`, then `render()`. If there is no other country to learn, do nothing when the one on the screen still is, and call `showAllKnown()` when it isn't. |
| `render()` | Set the flag's `src`, its `alt` (`Flag of {name}`), the name, and every fact and year formatted as in section 2. |

### Loading the images (`js/images.js`)

When the `src` of an `<img>` changes, browsers keep the old picture until the new one has loaded. So the flags of Learn and the quiz, and the photos on the back of the card, never set `src` directly.

| Function | Responsibility |
|---|---|
| `showImage(img, src)` | Set the `src`, and give the image the class `loading` until it has loaded or failed. An image that is already in memory loses the class before the next frame is drawn, so its frame is never seen empty. |
| `preload(sources)` | Load images that will be needed soon, and keep them in memory. `render()` calls it with the flags of the next and the previous country. |

`.loading` moves the old picture out of its frame with `object-position`, so the frame keeps its place and size, and screen readers still find the image. If the image fails, its alternative text is shown.

### Events

| Trigger | Action |
|---|---|
| Click `#learn-button` | `showLearnChoice()` ([`specs/choice/spec.md`](../choice/spec.md)) |
| Click `#learn-start-button` | `showLearn()` |
| Click `#home-button` | `showHome()` |
| Click `#prev` | `move(-1)` |
| Click `#next` | `move(1)` |
| Click `#learn-your-flags-button` | `showFlagsScreen()` ([`specs/progress/spec.md`](../progress/spec.md)), which also hides `#learn` |
| `keydown` on `document`, `ArrowLeft` | `move(-1)`, only while `#learn` is visible |
| `keydown` on `document`, `ArrowRight` | `move(1)`, only while `#learn` is visible |

### Scenario mapping

| Scenario in `learn.feature` | Satisfied by |
|---|---|
| The home page offers a way to start learning | `#home` visible on load, with `#learn-button` |
| Starting to learn shows the first country | `showLearn()` → index 0 → `render()` |
| Each country shows its facts | `#next` → `move(1)` → `render()` sets every fact and year |
| The arrows wrap around at both ends | `#prev` and `#next` → modulo in `move()` (0 → last, last → 0) |
| The flag of another country is never shown | `showImage()` and the class `loading` |
| The next flag is ready before I move | `render()` → `preload()` |
| Keyboard arrows move between countries | `keydown` handler |
| The Home and Search buttons are icons with a name | `aria-label` and `data-label` on both buttons, and section 6 |
| Going home and coming back to the same country | `#home-button` → `showHome()`; `showLearn()` doesn't change `currentIndex` while the country is to learn |
| Learn leaves out the countries that I know | `indexAfter()`, `getToLearn()` |
| Learn opens at the first country that I don't know | `showLearn()` |
| A country that I get to know stays until I move | the level window only calls `showLevel()`; `move()` → `indexAfter()` |
| Coming back to Learn after getting to know the country in the quiz | `showLearn()` |
| A country that I no longer know comes back to Learn | `getToLearn()` reads the levels each time |
| Seeing a country that I know with the search | `showCountry()` shows any country; `move()` → `indexAfter()` |
| The countries of a continent that I know are left out too | `filterCards()`, `getToLearn()` |
| Only one country left | `move()` |
| I know all the countries | `renderLearnChoice()` |
| Going to Your flags to practise a flag again | `#learn-choice-your-flags-button` → `showFlagsScreen()`; `showLearn()` |
| Going to Your flags with the keyboard | a native button; `showFlagsScreen()` moves the focus to `#flags-title` |
| The button to Your flags is only there when no country is left | `renderLearnChoice()` |
| The button to Your flags fits on a small phone | section 5 of [`specs/choice/spec.md`](../choice/spec.md) |
| I know all the countries of a continent | `filterCards()` → `showAllKnown()` |

## 6. Styling (`css/styles.css`)

- **Layout:** the body is centred with CSS Grid (`place-items: center`). The Learn screen starts at the top of the window instead (`specs/map/spec.md`). There, the **Home** button is centred above `#country-browser`, a Flexbox row: arrow, card, arrow.
- **Card:** `width: min(360px, 70vw)`, rounded corners and a soft shadow. The country's name is at the top, above the flag. The flag image is full width with a 1px border, so white stripes stay visible.
- **No countries left:** `#learn-all-known` is a centred text, at most 16rem wide, below the buttons at the top. `#learn-your-flags-button` is centred below it: a pill in the accent colour, as wide as its text and at least 44px high.
- **Years:** the `.year` class gives smaller, muted text directly under the figure.
- **Facts:** labels and values are two columns. Long values wrap inside their column, so the card never scrolls sideways at 320px.
- **Buttons:** the primary **Learn** button is a pill, and the arrows are round. The **Home** button is a house icon: an inline SVG drawn with `currentColor`, like the one of the menu button. It is 44×44px, round and in the surface colour. Under 480px it has no background or shadow, and the icon is in the accent colour. Buttons with text size to their content, never to fixed widths.
- **Responsive:** under 480px, the arrows move below the card, side by side.
- **Font:** the system font stack.

## 7. Accessibility

- `showAllKnown()` moves the focus to `#learn-all-known`, so that it is announced, and because the arrow that had the focus is hidden. The next Tab reaches `#learn-your-flags-button`.
- `aria-live="polite"` on the card makes screen readers announce each new country.
