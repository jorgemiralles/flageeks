# Technical Specification: Quiz

**User story:** [`quiz.feature`](./quiz.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/menu/spec.md`](../menu/spec.md), [`specs/language/spec.md`](../language/spec.md) and [`specs/pwa/spec.md`](../pwa/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **Quiz** button on the home screen, below **Learn**.
- A **types screen**, which opens from that button and offers the types of test: **Name the country** and **Find the flag**, described here, and **Find the capital**, in [`specs/capitals/spec.md`](../capitals/spec.md).
- A **quiz screen**. **Name the country** shows a random flag and four countries. **Find the flag** asks for a random country and shows four flags. After an answer, it marks the right option, and the chosen one if it was wrong, and offers the next question.
- A **sound** with each answer, one for a right answer and another for a wrong one.
- A **sound picker** in the settings of the menu, to turn the sounds off. The choice is remembered in that browser.

- **Two limits:** a test has 10 questions, or fewer when the user has fewer flags left to learn, with a limit of time for each one, and ends in a **result screen**.
- A **timer picker** in the settings, to answer without the limit of time. The choice is remembered in that browser.

The quiz uses the countries in `COUNTRIES` whose flag the user **doesn't know yet**, so new countries are included without changes. A known flag is one with level 3, as in [`specs/progress/spec.md`](../progress/spec.md). It is never the question. It is a wrong option only when there are fewer flags left than options, to complete them. When the user knows all the flags, the types screen says so and offers only **Find the capital**, which doesn't depend on the levels.

The types screen also lets the user choose a **continent**, with buttons like those of the search, but only one at a time. The quiz then uses only its countries, for the questions and for all the options, because options of other continents would give the answer away. It is a different choice from the one that filters the cards in [`specs/search/spec.md`](../search/spec.md): each one keeps its own continent. Both are kept in memory only, until the app is opened again.

### Out of scope

Choosing the number of questions or seconds, a history of results, a volume control (the device has one), other types of test (maps), remembering the last type, and mixing both types. The points are in [`specs/points/spec.md`](../points/spec.md), and the difficulties, with their numbers of options and seconds, in [`specs/difficulty/spec.md`](../difficulty/spec.md). Here, both types of test are as in the Medium difficulty.

## 2. HTML structure (`index.html`)

In `#home`, after `#learn-button`:

```html
<button id="quiz-button" type="button" data-text="quiz">Quiz</button>
```

Three new sections of `<main>`, after `#learn`:

```html
<section id="quiz-types" aria-labelledby="quiz-types-title" hidden>
  <button id="quiz-types-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 id="quiz-types-title" tabindex="-1" data-text="quiz">Quiz</h1>
  <fieldset id="quiz-continents" class="continents">
    <legend data-text="continent">Continent</legend>
  </fieldset>
  <p id="quiz-limits" role="status"></p>
  <button id="quiz-country-button" class="quiz-type" type="button"><span data-text="quizTypeCountry">Name the country</span><small data-text="quizDifficulties">4 levels of difficulty</small></button>
  <button id="quiz-flag-button" class="quiz-type" type="button"><span data-text="quizTypeFlag">Find the flag</span><small data-text="quizDifficulties">4 levels of difficulty</small></button>
  <button id="quiz-your-flags-button" class="quiz-type" type="button" data-text="yourFlags" hidden>Your flags</button>
</section>

<section id="quiz" aria-labelledby="quiz-question" hidden>
  <button id="quiz-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <div id="quiz-card">
    <div id="quiz-status">
      <span id="quiz-number"></span>
      <span id="quiz-time"></span>
    </div>
    <div id="quiz-time-bar" aria-hidden="true"></div>
    <h2 id="quiz-question" tabindex="-1"></h2>
    <img id="quiz-flag" alt="">
    <div id="quiz-options">
      <button class="quiz-option" type="button"></button> <!-- four of them -->
    </div>
    <p id="quiz-result" role="status"></p>
    <div id="quiz-next-place">
      <button id="quiz-next" type="button" hidden></button>
    </div>
  </div>
</section>

<section id="quiz-end" aria-labelledby="quiz-end-title" hidden>
  <button id="quiz-end-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 id="quiz-end-title" tabindex="-1"></h1>
  <button id="quiz-again-button" class="quiz-type" type="button" data-text="quizAgain">Play again</button>
</section>
```

`js/quiz.js` writes the question and the text of `#quiz-next`, because they depend on the type of test. In **Find the flag**, each `.quiz-option` contains an `<img>` instead of a name.

In `#settings`, on the menu screen, after `#theme-picker`:

```html
<div id="sound-picker">
  <label for="sound-select" data-text="sound">Sound</label>
  <select id="sound-select" autocomplete="off">
    <option value="on" data-text="soundOn">On</option>
    <option value="off" data-text="soundOff">Off</option>
  </select>
</div>
<div id="timer-picker">
  <label for="timer-select" data-text="timer">Timer</label>
  <select id="timer-select" autocomplete="off">
    <option value="on" data-text="timerOn">On</option>
    <option value="off" data-text="timerOff">Off</option>
  </select>
</div>
```

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `quiz` | Quiz | Jugar |
| `quizQuestion` | Which country has this flag? | ¿De qué país es esta bandera? |
| `quizFlag` | Flag to guess | Bandera por adivinar |
| `quizRight(name)` | Correct! This is the flag of {name}. | ¡Correcto! Es la bandera de {name}. |
| `quizWrong(name)` | Not this one. This is the flag of {name}. | No es esa. Es la bandera de {name}. |
| `quizNext` | Next flag | Siguiente bandera |
| `quizTypeCountry` | Name the country | Nombra el país |
| `quizTypeFlag` | Find the flag | Encuentra la bandera |
| `quizFlagQuestion(name)` | Which is the flag of {name}? | ¿Cuál es la bandera de {name}? |
| `quizFlagOption(number)` | Flag {number} | Bandera {number} |
| `quizFlagWrong(name)` | Not this one. That is the flag of {name}. | No es esa. Esa es la bandera de {name}. |
| `quizFlagNext` | Next country | Siguiente país |
| `sound` | Sound | Sonido |
| `soundOn` | On | Activado |
| `soundOff` | Off | Desactivado |
| `timer` | Timer | Cronómetro |
| `timerOn` | On | Activado |
| `timerOff` | Off | Desactivado |
| `quizLimits(questions)` | {questions} questions. | {questions} preguntas. |
| `quizAllKnown` | You know all the flags! To practise one again, lower its level in Your flags. | ¡Ya te sabes todas las banderas! Para volver a practicar una, baja su nivel en Tus banderas. |
| `quizAllKnownIn(continent)` | You know all the flags of {continent}! To practise one again, lower its level in Your flags. | ¡Ya te sabes todas las banderas de {continent}! Para volver a practicar una, baja su nivel en Tus banderas. |
| `quizNumber(number, questions)` | {number}/{questions} | {number}/{questions} |
| `quizSeconds(seconds)` | {seconds} s | {seconds} s |
| `quizTimeUp(name)` | Time's up! This is the flag of {name}. | ¡Tiempo! Es la bandera de {name}. |
| `quizSeeEnd` | See result | Ver resultado |
| `quizEnd(right, questions)` | {right} of {questions} right | {right} de {questions} aciertos |
| `quizAgain` | Play again | Jugar otra vez |

The names of the countries come from `translate("name", name)`. In `quizWrong`, the name is that of the right country. In `quizFlagWrong`, it is that of the chosen flag, because the question already names the right one. **Find the flag** also uses `quizRight` and the existing `flagOf`.

## 4. Behaviour

### The quiz (`js/quiz.js`, new)

The module holds the state and the events of the quiz, and exports `startQuiz(type, continent)`. It is added to `APP_FILES` in `sw.js`. The flags are already saved by `js/pwa.js`.

State:

- `answer`: the country of the question. It is kept when going home, also for the other type, so that the next one is different.
- `options`: the four countries, in the order of the buttons.
- `continent`: the continent of the test, empty for all of them.
- `asksFlag`: whether the type of test is **Find the flag**.
- `countries`: the countries of the test, 10 at most, in a random order and without repeating any. The test has as many questions as countries.
- `number` and `rightCount`: the number of the question, and the right answers so far.

| Function | Responsibility |
|---|---|
| `shuffle(items)` | Return a shuffled copy (Fisher–Yates, with `Math.random()`). |
| `inContinent(countries, continent)` | Return the countries of the continent, or all of them when it is empty. |
| `countQuestions(type, continent)` | Exported. Return the number of questions of the next test: the countries left in the continent, up to 10. |
| `startQuiz(type, continent)` | Exported. Keep the type, `"country"` or `"flag"`, and the continent, choose up to 10 `countries` of it from `getUnknown()` in `js/progress.js`, the first one different from the previous `answer` unless it is the only one left, set the counts to 0, and call `newQuestion()`. |
| `newQuestion()` | Take the next `answer` from `countries` and three other countries of the continent at random from `getUnknown()`, completed with known ones when there aren't enough, and shuffle the four. Show the flag and the names or, in **Find the flag**, the question with the name and the four flags. Remove the marks and the result, enable the options, hide `#quiz-next`, move the focus to `#quiz-question`, write the number of the question, and call `startTimer()` with the flags. |
| `finish(index)` | End the question, with the chosen option or, when the time runs out, without one. Stop the timer. Play the sound of a right or a wrong answer. Mark the option of `answer` as right and, if it is another one, the chosen option as wrong. Disable the four options, write the result (`quizTimeUp` without an option, in both types), and in **Find the flag** name the country in the `alt` of each flag. Then show `#quiz-next`, which says `quizSeeEnd` after the last question, and move the focus to it. |
| `showNext()` | Call `newQuestion()` or, after the last question, the function given to `onEnd()`. |
| `onEnd(show)` | Exported. Keep the function that shows the result screen. It receives the number of right answers and of questions. |
| `stopQuiz()` | Exported. Stop the timer, when the user goes home. |

The marks are `data-mark="right"` and `data-mark="wrong"` on the buttons.

### The sounds (`js/sound.js`, new)

The browser makes the sounds with the Web Audio API, so there are no audio files to save or license. The module is added to `APP_FILES` in `sw.js`.

| Function | Responsibility |
|---|---|
| `playRight()`, `playWrong()` | Exported. Play the notes of that answer. |
| `play(notes)` | Do nothing if the picker shows `off`. Otherwise, create the only `AudioContext` the first time, resume it if the browser has paused it, and play the notes one after another. |
| `playTone(frequency, start, length, loudness)` | Play one tone that fades out. |

| Answer | Notes | Time between notes |
|---|---|---|
| Right | 523.25 Hz (C5), 659.26 Hz (E5), 783.99 Hz (G5) | 0.09 s |
| Wrong | 392 Hz (G4), 311.13 Hz (E♭4) | 0.14 s |

The notes sound like a marimba. Each one is two `sine` oscillators: the note itself, at a volume of `0.32` for 0.28 s, and a much shorter tone two octaves higher, at 35% of that volume for 0.07 s, which is the knock of the wood. The volume of both rises in 8 ms and fades out, so that they don't click.

Browsers allow sound only after the user has pressed something. The context is therefore created in the first answer, not when the page loads. If sound isn't available, `play()` does nothing and the quiz goes on.

The sound is on until the user turns it off. **Off** is saved as `localStorage["flageeks-sound"] = "off"`, and **On** removes it. When the module loads, it shows the saved choice in the picker. When storage is blocked, the picker still works, but the choice lasts only until the page is closed or reloaded.

### The timer (`js/timer.js`, new)

The module is added to `APP_FILES` in `sw.js`.

| Function | Responsibility |
|---|---|
| `isTimerOn()` | Exported. Whether the picker shows `on`. |
| `startTimer(images, onTimeUp)` | Exported. With the timer on, show 10 seconds and a full bar, and wait until the images have loaded or failed. Then, every second, take one away, and at 0 stop and call `onTimeUp()`. A second in which `document.hidden` is true doesn't count. With the timer off, hide the seconds and the bar. |
| `stopTimer()` | Exported. Stop counting, and hide the seconds. |

A flag that loads after the user has answered or left doesn't start the timer.

The timer is on until the user turns it off. **Off** is saved as `localStorage["flageeks-timer"] = "off"`, and **On** removes it, as with the sound.

### The screens (`js/app.js`)

| Function | Responsibility |
|---|---|
| `renderQuizLimits()` | Write `quizLimits`, with `countQuestions("flag", quizContinent)`. Without questions, write `quizAllKnown`, or `quizAllKnownIn` with a continent, hide the two types about flags, and show `#quiz-your-flags-button`. |
| `showQuizTypes()` | Fill `#quiz-continents` with `renderContinents()`, and call `renderQuizLimits()`. Hide `#home`, `#version` and `#quiz-end`, show `#quiz-types`, move the focus to `#quiz-types-title`. |
| `showQuiz(type)` | Without questions, call `showQuizTypes()` instead, which happens when **Play again** follows the last flag. Otherwise, hide `#quiz-types` and `#quiz-end`, show `#quiz`, call `startQuiz(type, quizContinent)`. |
| `showQuizEnd(right, questions)` | Hide `#quiz`, show `#quiz-end`, write `quizEnd` and move the focus to it. |
| `showHome()` | Also hides `#quiz-types`, `#quiz` and `#quiz-end`, and calls `stopQuiz()`. |

| Trigger | Action |
|---|---|
| Click `#quiz-button` | `showQuizTypes()` |
| `change` on `#quiz-continents` | Set `quizContinent` to the chosen continent, then `renderQuizLimits()`. The focus stays on the continent. |
| Click `#quiz-country-button` | `showDifficulties("country")` ([`specs/difficulty/spec.md`](../difficulty/spec.md)) |
| Click `#quiz-flag-button` | `showDifficulties("flag")` ([`specs/difficulty/spec.md`](../difficulty/spec.md)) |
| Click `#quiz-again-button` | `showQuiz()` with the same type |
| Click `#quiz-your-flags-button` | `showFlagsScreen()` ([`specs/progress/spec.md`](../progress/spec.md)), which also hides `#quiz-types` |
| Click `#quiz-types-home-button`, `#quiz-home-button` or `#quiz-end-home-button` | `showHome()`, then move the focus to `#quiz-button` |
| Click a `.quiz-option` | `finish(index)` |
| The time runs out | `finish()` |
| Click `#quiz-next` | `showNext()` |

### Scenario mapping

| Scenario in `quiz.feature` | Satisfied by |
|---|---|
| The home page offers the quiz | `#quiz-button` in `#home` |
| The quiz asks which type of test I want | `#quiz-button` → `showQuizTypes()` |
| Going home without choosing a type of test | `#quiz-types-home-button` → `showHome()` |
| The quiz shows a flag and four countries | `showQuiz("country")` → `startQuiz()` → `newQuestion()` |
| Choosing the right country | `finish()` → `data-mark="right"`, `quizRight` |
| Choosing a wrong country shows the right one | `finish()` → both marks, `quizWrong` |
| Each flag can be answered only once | `finish()` disables the options |
| A right answer has a cheerful sound | `finish()` → `playRight()` |
| A wrong answer has a different sound | `finish()` → `playWrong()` |
| Only the answers have a sound | only `finish()` plays sounds, and it runs once per flag |
| Turning the sounds off is remembered | `#sound-select`, `localStorage`, `play()` |
| Turning the sounds on again | `change` on `#sound-select` removes the saved choice |
| The sounds can be turned off when choices cannot be saved | `try`/`catch` around `localStorage`; `play()` reads the picker |
| The sounds work without a connection | no audio files; `js/sound.js` in `APP_FILES` |
| The quiz works when it cannot play sounds | `play()` ignores errors |
| Going on to another flag | `#quiz-next` → `newQuestion()` takes another country from `countries` |
| Flags and options are random | `shuffle()` |
| A test has 10 questions | `quizLimits`, `quizNumber`, `quizSeeEnd` in `finish()` |
| The result of a test | `showNext()` → `showQuizEnd()` |
| Playing again | `#quiz-again-button` → `showQuiz()` |
| No country is asked twice in a test | `countries` in `startQuiz()` |
| The quiz leaves out the flags that I know | `getUnknown()` in `startQuiz()` and `newQuestion()` |
| A flag that I get to know leaves the next tests | `recordAnswer()` → `getUnknown()` |
| A flag that I no longer know comes back to the quiz | `chooseLevel()` → `getUnknown()` |
| The test is shorter when I have few flags left | `countQuestions()`, `countries.length` in `newQuestion()`, `finish()` and `showNext()` |
| Flags that I know complete the options when there are no others | `newQuestion()` |
| Only one flag left | `quizLimitsOfEach` ([`specs/capitals/spec.md`](../capitals/spec.md)) |
| I know all the flags | `renderQuizLimits()`, `quizAllKnown`, `#quiz-your-flags-button` → `showFlagsScreen()` |
| Playing again after learning the last flag | `showQuiz()` → `showQuizTypes()` |
| The flags left are in Spanish | section 3 |
| The quiz asks only for flags of the chosen continent | `inContinent()` in `startQuiz()` and `newQuestion()` |
| Playing again keeps the continent | `showQuiz()` passes `quizContinent` |
| The quiz lets me choose a continent | `showQuizTypes()` → `renderContinents()` |
| The quiz and Learn have their own continents | `quizContinent` and `continents` in `js/app.js` |
| The continent of the quiz stays until I open the app again | `quizContinent` is a variable of the module |
| The test is shorter when I have few flags left in the continent | `countQuestions("flag", continent)`, `newQuestion()` |
| I know all the flags of the continent | `renderQuizLimits()`, `quizAllKnownIn`, `#quiz-your-flags-button` |
| Choosing the continent of the quiz with the keyboard | native radio buttons |
| The continents of the quiz fit on a small phone | section 5 |
| The continents of the quiz are in Spanish | section 3, `translate()` |
| Leaving a test doesn't keep my place in it | `startQuiz()` sets the counts to 0 |
| I see the time that I have left | `startTimer()`, `#quiz-time`, `#quiz-time-bar` |
| The time runs out | `startTimer()` → `finish()`, `quizTimeUp`, `playWrong()` |
| The time stops when I answer | `finish()` → `stopTimer()` |
| The time starts when I can see the flag | `startTimer()` waits for the images |
| The time stops while I am not looking at the app | `document.hidden` in `startTimer()` |
| Leaving a test stops the time | `showHome()` → `stopQuiz()` |
| Turning the timer off is remembered | `#timer-select`, `localStorage`, `isTimerOn()` |
| The bar moves without an animation when my device asks for less motion | section 5 |
| The limits are in Spanish | section 3 |
| The result works with the keyboard and with a screen reader | `showQuizEnd()` moves the focus to `#quiz-end-title` |
| Going home and coming back starts with a new flag | `#quiz-home-button` → `showHome()`; `startQuiz()` leaves out the previous `answer` |
| The quiz doesn't change my country in Learn | the quiz doesn't use `currentIndex` |
| The quiz is in Spanish | section 3, `translate()` |
| Choosing a wrong country in Spanish | `quizWrong` |
| The quiz works with the keyboard | native buttons, and the focus moves in `showQuizTypes()`, `newQuestion()`, `finish()` and the two **Home** buttons |
| Screen readers don't give the answer away | `quizFlag` as the `alt`; `role="status"` on `#quiz-result` |
| The quiz works without a connection | `js/quiz.js` in `APP_FILES`; flags saved by `js/pwa.js` |
| The quiz fits on a small phone | section 5 |
| The quiz stays in its place when I answer | section 5, reserved space |
| Guessing the flag of a country | `showQuiz("flag")` → `startQuiz()` → `newQuestion()`, `quizFlagQuestion` |
| Choosing the right flag | `finish()` → `data-mark="right"`, `quizRight`, `playRight()` |
| Choosing a wrong flag shows the right one | `finish()` → both marks, `quizFlagWrong`, `playWrong()` |
| Each country can be answered only once | `finish()` disables the options |
| Going on to another country | `#quiz-next` → `newQuestion()` takes another country from `countries` |
| Changing the type of test | `startQuiz("flag")` leaves out the previous `answer` |
| Guessing the flag in Spanish | section 3, `translate()` |
| Choosing a wrong flag in Spanish | `quizFlagWrong` |
| Guessing the flag works with the keyboard | native buttons, and the focus moves as in the other type |
| Screen readers don't say which flag is which before I answer | `quizFlagOption` as the `alt`, and `flagOf` after the answer |
| Guessing the flag works without a connection | flags saved by `js/pwa.js` |
| Guessing the flag fits on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Home screen:** the two buttons are pills of the same width, one above the other. **Learn** keeps the accent colour, and **Quiz** is violet, in the `--quiz` colour (`--quiz-hover` under the pointer) with `--on-accent` text, so that it stands out as much and isn't confused with it.
- **Sound picker:** a row in the settings, like the theme picker.
- **Quiz screen:** centred in the window like the menu, and it scrolls inside when the window is too short. The **Home** button looks as it does on the other screens.
- **Card:** `min(360px, 100vw - 2rem)` wide, in the `--surface` colour with the same rounded corners and shadow as the country card. The flag is full width, 3:2, with a 1px border.
- **Types screen:** centred in the window, with the title of the size of the menu's. The two buttons are violet pills like **Quiz**, `min(16rem, 100vw - 2rem)` wide, one above the other, so that the Spanish names fit on one line. **Your flags**, which takes the place of the types about flags when there are none left, looks the same.
- **Continents:** the pills of the search, centred below the title of the types screen, in two rows at every width.
- **Options:** a grid of two columns and two rows of equal height, at least 44px high. Long names wrap inside their button. Under 480px the names are smaller (`0.875rem`), so that the longest words fit beside the mark.
- **Marks:** new variables `--right`, `--on-right`, `--wrong` and `--on-wrong`, for both themes, with a contrast of at least 4.5:1. The right option also has a ✓ before its name, and the wrong one a ✗. They are drawn with CSS, with an empty alternative text, because the result already says it.
- **Flags as options:** each button has a flag of its full width, 3:2, with a 1px border and a margin of `0.375rem`, which takes the colour of the mark. The ✓ or the ✗ is in a circle of the same colour on the top left corner, so it is clear on any flag. The question always takes two lines, so the flags are in the same place for every country.
- **Limits:** `#quiz-limits` is below the title of the types screen, in the `--muted` colour.
- **Status line:** at the top of the card, at `0.875rem` and in `--muted`, with the number of the question on the left and the seconds on the right. It never wraps. Below it, a bar 4px high in the `--quiz` colour gets shorter towards the left, sliding for each second, or without sliding under `prefers-reduced-motion: reduce`. With a new question it is full at once, without sliding. The line and the bar keep their space after an answer and with the timer off.
- **Result screen:** like the types screen, with a **Play again** button like those of the types.
- **Reserved space:** the result always takes two lines and `#quiz-next-place` the height of the button, so nothing moves after an answer.

## 6. Accessibility

- The `alt` of the flag never names the country. In **Find the flag**, the four flags are numbered, and named only after the answer.
- The types screen moves the focus to its title, so a screen reader says where the user is, and the next Tab reaches the continents, and then the first type.
- `#quiz-limits` is a status, so the new number of questions is announced after choosing a continent.
- The result is announced through `role="status"`.
- The focus goes to the question with each new flag and to **Next flag** after an answer, so it is never lost on a disabled or hidden button.
- The timer can be turned off in the menu, because 10 seconds aren't enough for everyone. The difficulty screen says the limits before a test starts. The seconds aren't announced, so that they don't interrupt the question.
- The result screen moves the focus to its title, so a screen reader says the result.
- The sounds only repeat what the marks and the result already say, so nobody needs to hear them.
