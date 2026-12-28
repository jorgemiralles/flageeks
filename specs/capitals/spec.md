# Technical Specification: Find the capital

**User story:** [`capitals.feature`](./capitals.feature)

**Builds on:** [`specs/quiz/spec.md`](../quiz/spec.md), [`specs/difficulty/spec.md`](../difficulty/spec.md) and [`specs/points/spec.md`](../points/spec.md). Only the changes are described here.

## 1. Overview

**Find the capital** is a third type of test. It names a country, shows its flag, and offers capitals to choose from. It has the time, the points, the sounds and the result screen of the other types.

| Difficulty | Capitals | Wrong options |
|---|---|---|
| Easy | 4 | Random |
| Medium | 4 | Of the same continent |
| Pro | 6 | Of the same continent |
| Total pro | 8 | Of the countries with a land border, and then of the same continent |

- **The levels are of the flags.** So this type asks about all the countries of the chosen continent, whatever their level, and never changes a level. Every continent has at least 12 countries, so a test always has 10 questions.
- **The flag is shown** because the question already names the country, and it helps to learn it.
- **With a continent chosen,** all the options are of that continent, also the neighbours. Easy and Medium then differ only in the time and the points.
- **Jerusalem and East Jerusalem,** the capitals of Israel and Palestine in `COUNTRIES`, are never options of the same question, because the question would not be about capitals. When the question is about another country, such as Jordan, which has a border with both, one of the two is left out at random.
- Some capitals have the name of their country, such as Mexico City. They are asked like the others.

### Out of scope

Levels for the capitals, finding the country of a capital, and the other cities of countries with several capitals.

## 2. HTML structure (`index.html`)

In `#quiz-types`, after `#quiz-flag-button`:

```html
<button id="quiz-capital-button" class="quiz-type" type="button"><span data-text="quizTypeCapital">Find the capital</span><small data-text="quizDifficulties">4 levels of difficulty</small></button>
```

The question uses `#quiz-flag` and the `.quiz-option` buttons that already exist. `#quiz-options` has the class `capitals` in this type.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `quizTypeCapital` | Find the capital | Encuentra la capital |
| `quizCapitalRules.easy` | 4 random capitals | 4 capitales al azar |
| `quizCapitalRules.medium` | 4 capitals of the same continent | 4 capitales del mismo continente |
| `quizCapitalRules.pro` | 6 capitals of the same continent | 6 capitales del mismo continente |
| `quizCapitalRules.totalPro` | 8 capitals, neighbours included | 8 capitales, con las vecinas |
| `quizCapitalQuestion(name)` | What is the capital of {name}? | ¿Cuál es la capital de {name}? |
| `quizCapitalRight(capital)` | Correct! It is {capital}. | ¡Correcto! Es {capital}. |
| `quizCapitalWrong(capital)` | Not this one. It is {capital}. | No es esa. Es {capital}. |
| `quizCapitalTimeUp(capital)` | Time's up! It is {capital}. | ¡Tiempo! Es {capital}. |
| `quizLimitsOfEach(flags, capitals)` | Flags: {flags}. Capitals: {capitals}. | Banderas: {flags}. Capitales: {capitals}. |

`quizLimits(questions)` is used when both numbers are the same. The capitals come from `translate("capital", capital)`. The next question uses `quizFlagNext`, "Next country".

## 4. Behaviour

| Module | Change |
|---|---|
| `js/difficulty.js` | `DIFFICULTIES` gets `capitals`, the number of options: 4, 4, 6 and 8. `chooseCapitals(difficulty, answer, countries, count)`, exported, returns the wrong options from countries in a random order, as in section 1. The neighbours are those in `neighbours` of `js/countries.js`. |
| `js/quiz.js` | The type of test is kept as `"country"`, `"flag"` or `"capital"`. `countQuestions(type, continent)` and `startQuiz()` use all of `COUNTRIES` for the capitals, instead of `getUnknown()`. `newQuestion()` writes the question, the flag with `flagOf` as its `alt`, and the capitals. `finish()` writes the result with the capital, and doesn't call `recordAnswer()` in this type. |
| `js/app.js` | `showDifficulties("capital")` uses `quizTypeCapital` and `quizCapitalRules`. `renderQuizLimits()` writes `quizLimitsOfEach` when fewer than 10 flags are left. Without any, it hides only the two types about flags, and still shows `#quiz-capital-button` and `#quiz-points-rule`. `showQuiz()` goes back to the types only when that type has no questions. |

| Trigger | Action |
|---|---|
| Click `#quiz-capital-button` | `showDifficulties("capital")` |

There are no new files, so `APP_FILES` doesn't change.

### Scenario mapping

| Scenario in `capitals.feature` | Satisfied by |
|---|---|
| The quiz offers to find the capital | `#quiz-capital-button` |
| Find the capital asks for the difficulty | `showDifficulties("capital")` |
| The question shows a country and four capitals | `newQuestion()`, `quizCapitalQuestion` |
| Choosing the right capital | `finish()`, `quizCapitalRight` |
| Choosing a wrong capital shows the right one | `finish()`, `quizCapitalWrong` |
| The time runs out | `startTimer()` → `finish()`, `quizCapitalTimeUp` |
| Each difficulty has its capitals, its time and its points | `DIFFICULTIES` |
| The capitals are of the same continent | `chooseCapitals()` |
| Total pro has the capitals of the neighbours | `chooseCapitals("totalPro")` |
| Total pro with a country without neighbours | the same |
| Two names for one city are never together | `chooseCapitals()` |
| The capitals of the chosen continent | `inContinent()` in `startQuiz()` and in the wrong options |
| The capitals don't change the levels of my flags | `finish()` doesn't call `recordAnswer()` |
| The quiz asks for the capitals of the flags that I know | `COUNTRIES` in `startQuiz()` and in the wrong options |
| I know all the flags | `renderQuizLimits()`, `countQuestions("capital", continent)` |
| Few flags left | `quizLimitsOfEach` |
| The points add to the same total | `scoreAnswer()` |
| Playing again | `#quiz-again-button` → `showQuiz()` |
| Find the capital is in Spanish | section 3, `translate()` |
| Find the capital works with the keyboard and with a screen reader | native buttons, `flagOf`, and the focus moves as in the other types |
| Find the capital works without a connection | the modules and flags are already saved |
| Find the capital fits on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Flag:** half the width of the card and centred, in every difficulty, because it isn't what the user has to guess.
- **Capitals:** two columns, like the names of the countries. The ✓ or the ✗ is in a circle on the corner, as on the flags, but smaller and centred on the corner, so that it doesn't cover the first letter of a long name, and the longest words, such as "Jayawardenapura", have the whole width of the button. Only the row of a name with three lines is taller.
- **Question:** takes at least two lines, as in **Find the flag**. On a phone 320px wide, that of the Democratic Republic of the Congo takes three.
- **Types screen:** on a window up to 600px high, the title is smaller and there is less space between the texts and the buttons, so that the three types are seen without scrolling. Each button is still at least 44px high.
