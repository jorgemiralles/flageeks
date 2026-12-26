# Technical Specification: Points

**User story:** [`points.feature`](./points.feature)

**Builds on:** [`specs/quiz/spec.md`](../quiz/spec.md), which has the 10 questions, the timer and the result screen. Only the changes are described here.

## 1. Overview

This feature adds **points** to the quiz. These are those of **Name the country**, and of the Medium difficulty of **Find the flag**. The other difficulties have their own, in [`specs/difficulty/spec.md`](../difficulty/spec.md):

| Answer | Points |
|---|---|
| Right, the first or second in a row | 10 |
| Right, from the third in a row | 15 |
| Wrong, or no answer in time | 0, and the row starts again |

Each test starts with 0 points and a new row, so its 10 questions give 140 points at most with these points. Every point is also added at once to a **total**, for both types of test, which only goes up and is remembered in that browser.

### Out of scope

Losing points, more points for a quick answer, a best score, levels, prizes, points in Learn, a button to set the total back to 0, and sharing the points between devices or people.

## 2. HTML structure (`index.html`)

In `#quiz-types`, `#quiz-total` goes after the title, and the rule after `#quiz-limits`:

```html
<p id="quiz-total"></p>
<p id="quiz-points-rule" data-text="pointsRule">From the third right answer in a row, you win half as many points again.</p>
```

In `#quiz-status`, after `#quiz-number` and after `#quiz-time`:

```html
<span id="quiz-points"></span>
<span id="quiz-points-won" role="status"></span>
```

In `#quiz-end`, after the title:

```html
<p id="quiz-end-points"></p>
<p id="quiz-end-total"></p>
```

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `points(points)` | Points: {points} | Puntos: {points} |
| `pointsTotal(points)` | Total points: {points} | Puntos totales: {points} |
| `pointsRule` | From the third right answer in a row, you win half as many points again. | A partir del tercer acierto seguido, ganas la mitad más de puntos. |
| `pointsWon(points)` | +{points} | +{points} |
| `pointsWonRow(points, row)`, from the third in a row | +{points} · {row} in a row | +{points} · {row} seguidos |

The points are formatted with `Intl.NumberFormat` in the current language.

## 4. Behaviour

### The points (`js/points.js`, new)

The module holds the state of the points and writes them on the three screens. It is added to `APP_FILES` in `sw.js`.

State:

- `total`: the total. It is saved as `localStorage["flageeks-points"]`.
- `points`: the points of this test.
- `row`: how many right answers there have been in a row in this test.

| Function | Responsibility |
|---|---|
| `loadTotal()` | Take the saved total, if it is a whole number higher than `total`. Anything else is ignored. |
| `showPoints()` | Exported. Call `loadTotal()`, write the points of the test and the total on the three screens, and remove the points won. |
| `startPoints()` | Exported. Set `points` and `row` to 0. |
| `scoreAnswer(isRight, points, rowPoints)` | Exported. Without a right answer, set `row` to 0. With one, add 1 to `row` and its points to the test and the total, save the total, and show them all with the points won. |

The saved total is read again before adding to it, so that two open tabs don't undo each other's points. When storage is blocked, the total is kept until the page is closed or reloaded.

### The quiz (`js/quiz.js`, `js/app.js`)

| Function | Change |
|---|---|
| `showQuizTypes()` | Also calls `showPoints()`. |
| `startQuiz(type)` | Also calls `startPoints()`. |
| `newQuestion()` | Also calls `showPoints()`. |
| `finish(index)` | Also calls `scoreAnswer()`, with the points of the difficulty. |

### Scenario mapping

| Scenario in `points.feature` | Satisfied by |
|---|---|
| I start without points | `showPoints()`, `pointsRule` |
| A right answer wins 10 points | `finish()` → `scoreAnswer(true)` |
| A wrong answer wins nothing and loses nothing | `finish()` → `scoreAnswer(false)` |
| From the third right answer in a row, each one wins 15 points | `row` in `scoreAnswer()`, `pointsWonRow` |
| The row ends without a right answer | `scoreAnswer(false)` |
| Each test starts with 0 points and a new row | `startQuiz()` → `startPoints()` |
| The points won disappear with the next question | `newQuestion()` → `showPoints()` |
| The result shows my points | `#quiz-end-points`, `#quiz-end-total` |
| Both types of test add to the same total | one `total` in `js/points.js` |
| Leaving a test keeps the points I have won | `scoreAnswer()` saves the total after each answer |
| My total is remembered | `localStorage`, `loadTotal()` |
| The points work when they cannot be saved | `try`/`catch` around `localStorage`; the total stays in `total` |
| The points are in Spanish | section 3, `Intl.NumberFormat` |
| Screen readers say the points won | `role="status"` on `#quiz-points-won` |
| The points work without a connection | `js/points.js` in `APP_FILES` |
| The points fit on a small phone | section 5 |
| The quiz stays in its place when I win points | section 5 |

## 5. Styling (`css/styles.css`)

- **Types screen:** the total is below the title, in bold, and the rule below the limits, in the `--muted` colour.
- **Status line:** the points of the test are beside the number of the question. After an answer, the points won take the place of the seconds, in bold and in the `--right` colour, so the line stays in one row and nothing moves.
- **Result screen:** the points of the test are below the title, in bold, and the total below them, in `--muted`.

## 6. Accessibility

- The points won are announced through `role="status"`, after the result. The points of the test aren't, so that each answer isn't too long to listen to.
- The points won have a plus sign, and don't depend on the colour.
