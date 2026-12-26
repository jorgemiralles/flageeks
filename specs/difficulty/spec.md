# Technical Specification: Difficulty of Find the flag

**User story:** [`difficulty.feature`](./difficulty.feature)

**Builds on:** [`specs/quiz/spec.md`](../quiz/spec.md) and [`specs/points/spec.md`](../points/spec.md). Only the changes are described here.

## 1. Overview

**Find the flag** opens a **difficulty screen** with four buttons, and each one starts a test:

| Difficulty | Flags | Wrong flags | Seconds | Points | From the third in a row |
|---|---|---|---|---|---|
| Easy | 4 | Different from the right one and from each other | 15 | 5 | 8 |
| Medium | 4 | Random | 10 | 10 | 15 |
| Pro | 6 | The 3 most like the right one, and 2 random ones | 8 | 15 | 23 |
| Total pro | 9 | The 8 most like the right one | 5 | 20 | 30 |

From the third in a row, the points are half as many again, rounded up. **Name the country** has no difficulties: it keeps 4 options, 10 seconds and the points of Medium.

The rules of [`specs/quiz/spec.md`](../quiz/spec.md) stay the same: a test uses only the chosen continent, and flags that the user knows are options only when there aren't enough others. So the more flags the user knows, the less alike those of Pro and Total pro can be.

Some flags are almost the same, such as those of Chad and Romania, or Monaco and Indonesia. They can be together in one question, on purpose: only the shade of a colour tells them apart.

### Out of scope

Difficulties for **Name the country**, remembering the last difficulty, and a best score for each one.

## 2. HTML structure (`index.html`)

The two types have a second line with their rules. The first is written by `js/app.js`:

```html
<button id="quiz-country-button" class="quiz-type" type="button"><span data-text="quizTypeCountry">Name the country</span><small id="quiz-country-rule"></small></button>
<button id="quiz-flag-button" class="quiz-type" type="button"><span data-text="quizTypeFlag">Find the flag</span><small data-text="quizDifficulties">4 levels of difficulty</small></button>
```

After `#quiz-types`:

```html
<section id="quiz-difficulty" aria-labelledby="quiz-difficulty-title" hidden>
  <button id="quiz-difficulty-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 id="quiz-difficulty-title" tabindex="-1" data-text="quizTypeFlag">Find the flag</h1>
  <p id="quiz-difficulty-text" data-text="quizDifficultyText">Choose the difficulty.</p>
  <button id="quiz-easy-button" class="quiz-type" type="button" data-difficulty="easy"><span data-text="easy">Easy</span><small></small></button>
  <!-- also quiz-medium-button, quiz-pro-button and quiz-total-pro-button, with "medium", "pro" and "totalPro" -->
</section>
```

`#quiz-options` has nine `.quiz-option` buttons instead of four. Those that a question doesn't use are empty and `hidden`.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `quizCountryRule(seconds, points)` | 4 countries · {seconds} s · {points} points | 4 países · {seconds} s · {points} puntos |
| `quizDifficulties` | 4 levels of difficulty | 4 niveles de dificultad |
| `quizDifficultyText` | Choose the difficulty. | Elige la dificultad. |
| `easy` | Easy | Fácil |
| `medium` | Medium | Medio |
| `pro` | Pro | Pro |
| `totalPro` | Total pro | Pro total |
| `quizRules.easy` | 4 very different flags | 4 banderas muy distintas |
| `quizRules.medium` | 4 random flags | 4 banderas al azar |
| `quizRules.pro` | 6 flags, some of them alike | 6 banderas, algunas parecidas |
| `quizRules.totalPro` | 9 flags that look alike | 9 banderas parecidas |
| `quizTimePoints(seconds, points)` | {seconds} s · {points} points | {seconds} s · {points} puntos |

With the timer off, the texts leave out the seconds. `quizLimitsTime` is removed, because the seconds depend on the test.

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
| `DIFFICULTIES` | Exported. The options, seconds, points and points in a row of `easy`, `medium`, `pro` and `totalPro`, as in section 1. |
| `likeness(country, other)` | Return a number from 0 to 1: 60% is the share of the grid with the same colour in the same place, and 40% the share of colours in common, wherever they are. In the same place, two close colours count as half: blue and light blue, maroon and red, orange and yellow, or orange and red. |
| `chooseOthers(difficulty, answer, countries, count)` | Exported. Return `count` wrong options from `countries`, which are in a random order. **Easy** takes those with a likeness under 0.35 to the answer and to those already taken, or else the least alike. **Medium** takes the first ones. **Pro** takes the 3 most alike, and then the first ones. **Total pro** takes the most alike. |

### Changes in other modules

| Module | Change |
|---|---|
| `js/quiz.js` | `startQuiz(type, continent, difficulty)` keeps the difficulty, which is `medium` for **Name the country**. `newQuestion()` gets the wrong options from `chooseOthers()`, among the flags that the user doesn't know. When there aren't enough, it takes all of those, and completes them with known ones at random. It hides the buttons left over, writes the number of options in `data-count` of `#quiz-options`, and gives the seconds to `startTimer()`. `finish()` gives the points to `scoreAnswer()`. |
| `js/timer.js` | `startTimer(images, onTimeUp, seconds)` counts from those seconds. `SECONDS` is removed. |
| `js/points.js` | `scoreAnswer(isRight, points, rowPoints)` adds those points. |
| `js/app.js` | `showDifficulties()` writes the rules of the buttons, hides `#quiz-types`, shows `#quiz-difficulty` and moves the focus to its title. `showQuiz(type, difficulty)` keeps both for **Play again**, and hides `#quiz-difficulty`. `showHome()` hides it too. |

| Trigger | Action |
|---|---|
| Click `#quiz-flag-button` | `showDifficulties()` |
| Click a button with `data-difficulty` | `showQuiz("flag", difficulty)` |
| Click `#quiz-again-button` | `showQuiz()` with the same type and difficulty |
| Click `#quiz-difficulty-home-button` | `showHome()`, then move the focus to `#quiz-button` |

### Scenario mapping

| Scenario in `difficulty.feature` | Satisfied by |
|---|---|
| Find the flag asks for the difficulty | `#quiz-flag-button` → `showDifficulties()` |
| Each difficulty has its flags, its time and its points | `DIFFICULTIES` in `newQuestion()` and `finish()` |
| The flags of Total pro look alike | `chooseOthers("totalPro")`, `likeness()` |
| Some flags of Pro look alike | `chooseOthers("pro")` |
| The flags of Easy look different | `chooseOthers("easy")` |
| The flags that I know stay out of every difficulty | `getUnknown()` in `newQuestion()` |
| The difficulty keeps the continent | `inContinent()` in `newQuestion()` |
| Flags that I know complete the options when there are no others | `newQuestion()` |
| Playing again keeps the difficulty | `#quiz-again-button` → `showQuiz()` |
| The time runs out in Total pro | `startTimer()` with 5 seconds → `finish()` |
| The difficulties without the timer | `isTimerOn()` in `showDifficulties()` |
| Going home without choosing a difficulty | `#quiz-difficulty-home-button` → `showHome()` |
| Name the country has no difficulties | `#quiz-country-button` → `showQuiz("country")` |
| The difficulties are in Spanish | section 3 |
| Choosing the difficulty with the keyboard | native buttons; `showDifficulties()` moves the focus |
| The difficulties work without a connection | both modules in `APP_FILES` |
| The difficulties fit on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Difficulty screen:** like the types screen. The four buttons are the same violet, one below the other, each with its name and two smaller lines: the flags, and the time and the points.
- **Types screen:** the second line of each type is smaller. The buttons are closer together, so that everything still fits on a phone 568 px high.
- **Flags:** 4 are in two columns, as before. 6 and 9 are in three columns with less space between them, so that they fit without scrolling. Each one is at least 44 px high.
- **Reserved space:** the same as in the quiz, so nothing moves after an answer.

## 6. Accessibility

- Each button says its rules, so nobody finds out about the 5 seconds in the middle of a test. With the timer off, every difficulty can be played without a limit of time.
- The difficulty screen moves the focus to its title, and the next Tab reaches **Easy**.
- The flags are numbered for screen readers, and named only after the answer, as before.
