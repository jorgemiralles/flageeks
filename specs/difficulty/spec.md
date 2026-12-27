# Technical Specification: Difficulty of the quiz

**User story:** [`difficulty.feature`](./difficulty.feature)

**Builds on:** [`specs/quiz/spec.md`](../quiz/spec.md) and [`specs/points/spec.md`](../points/spec.md). Only the changes are described here.

## 1. Overview

**Name the country** and **Find the flag** open a **difficulty screen** with four buttons, and each one starts a test:

| Difficulty | Flags in Find the flag | Names in Name the country | Wrong options | Seconds | Points | From the third in a row |
|---|---|---|---|---|---|---|
| Easy | 4 | 4 | Flags different from the right one and from each other | 15 | 5 | 8 |
| Medium | 4 | 4 | Random | 10 | 10 | 15 |
| Pro | 6 | 6 | The 3 flags most like the right one, and random ones | 8 | 15 | 23 |
| Total pro | 9 | 8 | The flags most like the right one | 5 | 20 | 30 |

From the third in a row, the points are half as many again, rounded up.

In **Name the country**, the wrong options are chosen by their flags too: they are the names of countries whose flags look like the one shown, or don't. Total pro has 8 names instead of 9, because names need two columns to be read on a phone, and 9 would leave one alone.

The rules of [`specs/quiz/spec.md`](../quiz/spec.md) stay the same: a test uses only the chosen continent, and flags that the user knows are options only when there aren't enough others. So the more flags the user knows, the less alike those of Pro and Total pro can be.

Some flags are almost the same, such as those of Chad and Romania, or Monaco and Indonesia. They can be together in one question, on purpose, in both types of test: only the shade of a colour tells them apart.

### Out of scope

Remembering the last difficulty, and a best score for each one.

## 2. HTML structure (`index.html`)

The two types have the same second line:

```html
<button id="quiz-country-button" class="quiz-type" type="button"><span data-text="quizTypeCountry">Name the country</span><small data-text="quizDifficulties">4 levels of difficulty</small></button>
<button id="quiz-flag-button" class="quiz-type" type="button"><span data-text="quizTypeFlag">Find the flag</span><small data-text="quizDifficulties">4 levels of difficulty</small></button>
```

After `#quiz-types`:

```html
<section id="quiz-difficulty" aria-labelledby="quiz-difficulty-title" hidden>
  <button id="quiz-difficulty-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 id="quiz-difficulty-title" tabindex="-1"></h1>
  <p id="quiz-difficulty-text" data-text="quizDifficultyText">Choose the difficulty.</p>
  <button id="quiz-easy-button" class="quiz-type" type="button" data-difficulty="easy"><span data-text="easy">Easy</span><small></small></button>
  <!-- also quiz-medium-button, quiz-pro-button and quiz-total-pro-button, with "medium", "pro" and "totalPro" -->
</section>
```

`js/app.js` writes the title, because both types use this screen.

`#quiz-options` has nine `.quiz-option` buttons instead of four. Those that a question doesn't use are empty and `hidden`.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `quizDifficulties` | 4 levels of difficulty | 4 niveles de dificultad |
| `quizDifficultyText` | Choose the difficulty. | Elige la dificultad. |
| `easy` | Easy | Fácil |
| `medium` | Medium | Medio |
| `pro` | Pro | Pro |
| `totalPro` | Total pro | Total pro |
| `quizCountryRules.easy` | 4 countries, very different flags | 4 países, banderas muy distintas |
| `quizCountryRules.medium` | 4 random countries | 4 países al azar |
| `quizCountryRules.pro` | 6 countries, some flags alike | 6 países, alguna bandera parecida |
| `quizCountryRules.totalPro` | 8 countries, flags that look alike | 8 países, banderas parecidas |
| `quizRules.easy` | 4 very different flags | 4 banderas muy distintas |
| `quizRules.medium` | 4 random flags | 4 banderas al azar |
| `quizRules.pro` | 6 flags, some of them alike | 6 banderas, algunas parecidas |
| `quizRules.totalPro` | 9 flags that look alike | 9 banderas parecidas |
| `quizTimePoints(seconds, points)` | {seconds} s · {points} points | {seconds} s · {points} puntos |

With the timer off, the texts leave out the seconds. `quizLimitsTime` and `quizCountryRule` are removed, because the seconds depend on the difficulty.

## 4. Behaviour

### How alike two flags are (`js/looks.js`, `tools/looks.js`, new)

`js/looks.js` exports `LOOKS`: for the code of each country, its flag as 96 letters, a grid of 12 columns and 8 rows, row by row. Each letter is the main colour of that part of the flag:

| Letter | Colour | Letter | Colour | Letter | Colour |
|---|---|---|---|---|---|
| `w` | white | `m` | maroon | `g` | green |
| `k` | black | `o` | orange | `b` | blue |
| `r` | red | `y` | yellow | `c` | light blue |

`tools/looks.js` writes the file from `assets/flags/`, with the Chromium of the tests: `node tools/looks.js`. It isn't a build step. It is run by hand when a flag is added or changed, and `AGENTS.md` says so. The file isn't edited by hand.

`tests/countries.spec.js` checks that every country has its 96 letters, and that there are no others.

### The difficulties (`js/difficulty.js`, new)

Both new modules are added to `APP_FILES` in `sw.js`.

| Export or function | Responsibility |
|---|---|
| `DIFFICULTIES` | Exported. The number of `flags` and of `countries` to choose from, and the seconds, points and points in a row of `easy`, `medium`, `pro` and `totalPro`, as in section 1. |
| `likeness(country, other)` | Return a number from 0 to 1: 60% is the share of the grid with the same colour in the same place, and 40% the share of colours in common, wherever they are. In the same place, two close colours count as half: blue and light blue, maroon and red, orange and yellow, or orange and red. |
| `chooseOthers(difficulty, answer, countries, count)` | Exported. Return `count` wrong options from `countries`, which are in a random order. **Easy** takes those with a likeness under 0.35 to the answer and to those already taken, or else the least alike. **Medium** takes the first ones. **Pro** takes the 3 most alike, and then the first ones. **Total pro** takes the most alike. |

### Changes in other modules

| Module | Change |
|---|---|
| `js/quiz.js` | `startQuiz(type, continent, difficulty)` keeps the difficulty. The number of options is `flags` or `countries`, depending on the type. `newQuestion()` gets the wrong options from `chooseOthers()`, among the flags that the user doesn't know. When there aren't enough, it takes all of those, and completes them with known ones at random. It hides the buttons left over, writes the number of options in `data-count` of `#quiz-options`, and gives the seconds to `startTimer()`. `finish()` gives the points to `scoreAnswer()`. |
| `js/timer.js` | `startTimer(images, onTimeUp, seconds)` counts from those seconds. `SECONDS` is removed. |
| `js/points.js` | `scoreAnswer(isRight, points, rowPoints)` adds those points. |
| `js/app.js` | `showDifficulties(type)` keeps the type, writes its name in the title and its rules in the buttons, from `quizCountryRules` or `quizRules`, hides `#quiz-types`, shows `#quiz-difficulty` and moves the focus to its title. `showQuiz(type, difficulty)` keeps both for **Play again**, and hides `#quiz-difficulty`. `showHome()` hides it too. |

| Trigger | Action |
|---|---|
| Click `#quiz-country-button` | `showDifficulties("country")` |
| Click `#quiz-flag-button` | `showDifficulties("flag")` |
| Click a button with `data-difficulty` | `showQuiz()` with the type kept by `showDifficulties()` and that difficulty |
| Click `#quiz-again-button` | `showQuiz()` with the same type and difficulty |
| Click `#quiz-difficulty-home-button` | `showHome()`, then move the focus to `#quiz-button` |

### Scenario mapping

| Scenario in `difficulty.feature` | Satisfied by |
|---|---|
| Find the flag asks for the difficulty | `#quiz-flag-button` → `showDifficulties("flag")` |
| Name the country asks for the difficulty | `#quiz-country-button` → `showDifficulties("country")` |
| Each difficulty has its flags, its time and its points | `DIFFICULTIES` in `newQuestion()` and `finish()` |
| Each difficulty of Name the country has its countries, its time and its points | the same, with `countries` instead of `flags` |
| The flags of Total pro look alike | `chooseOthers("totalPro")`, `likeness()` |
| Some flags of Pro look alike | `chooseOthers("pro")` |
| The flags of Easy look different | `chooseOthers("easy")` |
| The countries of Name the country have flags like the one shown | `chooseOthers()`, for both types |
| The flags that I know stay out of every difficulty | `getUnknown()` in `newQuestion()` |
| The difficulty keeps the continent | `inContinent()` in `newQuestion()` |
| Flags that I know complete the options when there are no others | `newQuestion()` |
| Playing again keeps the difficulty | `#quiz-again-button` → `showQuiz()` |
| Playing Name the country again keeps the difficulty | `#quiz-again-button` → `showQuiz()` |
| Each type of test has its own rules | `showDifficulties(type)` |
| The time runs out in Total pro | `startTimer()` with 5 seconds → `finish()` |
| The difficulties without the timer | `isTimerOn()` in `showDifficulties()` |
| The difficulties of Name the country without the timer | the same |
| Going home without choosing a difficulty | `#quiz-difficulty-home-button` → `showHome()` |
| The difficulties are in Spanish | section 3 |
| The difficulties of Name the country are in Spanish | section 3 |
| Choosing the difficulty with the keyboard | native buttons; `showDifficulties()` moves the focus |
| The difficulties work without a connection | both modules in `APP_FILES` |
| The difficulties fit on a small phone | section 5 |
| The countries fit on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Difficulty screen:** like the types screen. The four buttons are the same violet, one below the other, each with its name and two smaller lines: the flags, and the time and the points.
- **Types screen:** the second line of each type is smaller. The buttons are closer together, so that everything still fits on a phone 568 px high.
- **Flags:** 4 are in two columns, as before. 6 and 9 are in three columns with less space between them, so that they fit without scrolling. Each one is at least 44 px high.
- **Names:** always in two columns. With 6 and 8 names, the buttons are at least 44 px high instead of 56, with less space between them, and the flag is smaller, 80% and 60% of the width of the card, centred. So the card is about as high as with 4 names, and the flag and all the names are seen at once on a phone 568 px high.
- **Reserved space:** the same as in the quiz, so nothing moves after an answer.

## 6. Accessibility

- Each button says its rules, so nobody finds out about the 5 seconds in the middle of a test. With the timer off, every difficulty can be played without a limit of time.
- The difficulty screen moves the focus to its title, and the next Tab reaches **Easy**.
- The flags are numbered for screen readers, and named only after the answer, as before.
