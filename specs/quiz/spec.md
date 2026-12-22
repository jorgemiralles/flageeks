# Technical Specification: Quiz

**User story:** [`quiz.feature`](./quiz.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/menu/spec.md`](../menu/spec.md), [`specs/language/spec.md`](../language/spec.md) and [`specs/pwa/spec.md`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **Quiz** button on the home screen, below **Learn**.
- A **quiz screen**, which shows a random flag and four countries. After an answer, it marks the right country, and the chosen one if it was wrong, and offers the next flag.

The questions go on until the user leaves, and use every country in `COUNTRIES`, so new countries are included without changes.

### Out of scope

Scores, streaks, a fixed number of questions, a timer, difficulty levels, saving results, other kinds of question (capitals, maps), and choosing similar flags as wrong options on purpose.

## 2. HTML structure (`index.html`)

In `#home`, after `#learn-button`:

```html
<button id="quiz-button" type="button" data-text="quiz">Quiz</button>
```

A new section of `<main>`, after `#learn`:

```html
<section id="quiz" aria-labelledby="quiz-question" hidden>
  <button id="quiz-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <div id="quiz-card">
    <h2 id="quiz-question" tabindex="-1" data-text="quizQuestion">Which country has this flag?</h2>
    <img id="quiz-flag" alt="">
    <div id="quiz-options">
      <button class="quiz-option" type="button"></button> <!-- four of them -->
    </div>
    <p id="quiz-result" role="status"></p>
    <div id="quiz-next-place">
      <button id="quiz-next" type="button" data-text="quizNext" hidden>Next flag</button>
    </div>
  </div>
</section>
```

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `quiz` | Quiz | Test |
| `quizQuestion` | Which country has this flag? | ¿De qué país es esta bandera? |
| `quizFlag` | Flag to guess | Bandera por adivinar |
| `quizRight(name)` | Correct! This is the flag of {name}. | ¡Correcto! Es la bandera de {name}. |
| `quizWrong(name)` | Not this one. This is the flag of {name}. | No es esa. Es la bandera de {name}. |
| `quizNext` | Next flag | Siguiente bandera |

The names of the countries come from `translate("name", name)`.

## 4. Behaviour

### The quiz (`js/quiz.js`, new)

The module holds the state and the events of the quiz, and exports `newQuestion()`. It is added to `APP_FILES` in `sw.js`. The flags are already saved by `js/pwa.js`.

State:

- `answer`: the country of the flag shown. It is kept when going home, so that the next flag is a different one.
- `options`: the four countries, in the order of the buttons.

| Function | Responsibility |
|---|---|
| `shuffle(items)` | Return a shuffled copy (Fisher–Yates, with `Math.random()`). |
| `newQuestion()` | Choose a random `answer`, different from the previous one, and three other countries, and shuffle the four. Show the flag and the names, remove the marks and the result, enable the options, hide `#quiz-next`, and move the focus to `#quiz-question`. |
| `choose(index)` | Mark the option of `answer` as right and, if it is another one, the chosen option as wrong. Disable the four options, write the result, show `#quiz-next` and move the focus to it. |

The marks are `data-mark="right"` and `data-mark="wrong"` on the buttons.

### The screens (`js/app.js`)

| Function | Responsibility |
|---|---|
| `showQuiz()` | Hide `#home` and `#version`, show `#quiz`, call `newQuestion()`. |
| `showHome()` | Also hides `#quiz`. |

| Trigger | Action |
|---|---|
| Click `#quiz-button` | `showQuiz()` |
| Click `#quiz-home-button` | `showHome()`, then move the focus to `#quiz-button` |
| Click a `.quiz-option` | `choose(index)` |
| Click `#quiz-next` | `newQuestion()` |

### Scenario mapping

| Scenario in `quiz.feature` | Satisfied by |
|---|---|
| The home page offers the quiz | `#quiz-button` in `#home` |
| The quiz shows a flag and four countries | `showQuiz()` → `newQuestion()` |
| Choosing the right country | `choose()` → `data-mark="right"`, `quizRight` |
| Choosing a wrong country shows the right one | `choose()` → both marks, `quizWrong` |
| Each flag can be answered only once | `choose()` disables the options |
| Going on to another flag | `#quiz-next` → `newQuestion()` leaves out the previous `answer` |
| Flags and options are random | `shuffle()` |
| Going home and coming back starts with a new flag | `#quiz-home-button` → `showHome()`; `showQuiz()` → `newQuestion()` |
| The quiz doesn't change my country in Learn | the quiz doesn't use `currentIndex` |
| The quiz is in Spanish | section 3, `translate()` |
| Choosing a wrong country in Spanish | `quizWrong` |
| The quiz works with the keyboard | native buttons, and the focus moves in `newQuestion()`, `choose()` and `#quiz-home-button` |
| Screen readers don't give the answer away | `quizFlag` as the `alt`; `role="status"` on `#quiz-result` |
| The quiz works without a connection | `js/quiz.js` in `APP_FILES`; flags saved by `js/pwa.js` |
| The quiz fits on a small phone | section 5 |
| The quiz stays in its place when I answer | section 5, reserved space |

## 5. Styling (`css/styles.css`)

- **Home screen:** the two buttons are pills of the same width, one above the other. **Learn** keeps the accent colour, and **Quiz** is violet, in the `--quiz` colour (`--quiz-hover` under the pointer) with `--on-accent` text, so that it stands out as much and isn't confused with it.
- **Quiz screen:** centred in the window like the menu, and it scrolls inside when the window is too short. The **Home** button looks as it does on the other screens.
- **Card:** `min(360px, 100vw - 2rem)` wide, in the `--surface` colour with the same rounded corners and shadow as the country card. The flag is full width, 3:2, with a 1px border.
- **Options:** a grid of two columns and two rows of equal height, at least 44px high. Long names wrap inside their button. Under 480px the names are smaller (`0.875rem`), so that the longest words fit beside the mark.
- **Marks:** new variables `--right`, `--on-right`, `--wrong` and `--on-wrong`, for both themes, with a contrast of at least 4.5:1. The right option also has a ✓ before its name, and the wrong one a ✗. They are drawn with CSS, with an empty alternative text, because the result already says it.
- **Reserved space:** the result always takes two lines and `#quiz-next-place` the height of the button, so nothing moves after an answer.

## 6. Accessibility

- The `alt` of the flag never names the country.
- The result is announced through `role="status"`.
- The focus goes to the question with each new flag and to **Next flag** after an answer, so it is never lost on a disabled or hidden button.
