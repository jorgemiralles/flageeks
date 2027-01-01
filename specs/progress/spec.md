# Technical Specification: Progress of each flag

**User story:** [`progress.feature`](./progress.feature)

**Builds on:** [`specs/quiz/spec.md`](../quiz/spec.md) and [`specs/points/spec.md`](../points/spec.md). Only the changes are described here.

## 1. Overview

This feature gives each flag a **level**, from 0 to 3, that changes with the answers of the quiz:

| Answer | Level of the country of the question |
|---|---|
| Right | One more, up to 3 |
| Wrong, or no answer in time | One less, down to 0 |

The user can also choose the level of a flag, or make it new again. The quiz goes on from there.

The quiz leaves out the known flags, as [`specs/quiz/spec.md`](../quiz/spec.md) describes, so only the user can lower the level of one.

A flag without answers has no level, and its first answer starts from 0. The levels make three groups:

| Group | Flags |
|---|---|
| **Known** | Level 3 |
| **Learning** | Levels 0 to 2 |
| **New** | Without answers, or made new by the user |

The levels are remembered in that browser, and shown in two places:

- A **flags screen**, with every flag and its level. Above the list, it has a bar and the number of flags in each group. It opens from a button on the home screen, and from Learn and the quiz when there are no flags left.
- A **button on the front of each card** in Learn, with the level of that flag.

Pressing a flag on the flags screen, or the button in Learn, opens the **level window**, to choose its level.

The flags are those of `COUNTRIES`, so new countries start as new without changes.

### Out of scope

Levels that go down with time, changing the level of the wrong option chosen, levels for each type of test, a button to delete all the levels, choosing the level of several flags at once, opening a country from the flags screen, remembering the collapsed groups after closing the app, a button to collapse all of them, levels from the points won before this feature, and sharing the levels between devices or people.

## 2. HTML structure (`index.html`)

In `#home`, after `#quiz-button`:

```html
<button id="flags-button" type="button" data-text="yourFlags">Your flags</button>
```

After `#menu`, the flags screen. Its home button has the same icon as the others:

```html
<section id="flags" aria-labelledby="flags-title" hidden>
  <button id="flags-home-button" class="home-button" type="button" aria-label="Home" data-label="home">…</button>
  <h1 id="flags-title" tabindex="-1" data-text="yourFlags">Your flags</h1>
  <p id="flags-rule" data-text="levelRule">…</p>
  <div id="progress">
    <div id="progress-bar" aria-hidden="true">
      <span class="known"></span>
      <span class="learning"></span>
      <span class="new"></span>
    </div>
    <ul id="progress-counts">
      <li class="known"><strong id="known-count"></strong> <span data-text="known">Known</span></li>
      <li class="learning"><strong id="learning-count"></strong> <span data-text="learning">Learning</span></li>
      <li class="new"><strong id="new-count"></strong> <span data-text="newFlags">New</span></li>
    </ul>
  </div>
  <div id="flags-groups"></div>
</section>
```

`#flags-groups` has a `<section>` for each group with flags, in the order learning, known, new:

```html
<section>
  <h2 class="learning"><button type="button" aria-expanded="true">Learning · 2</button></h2>
  <ul>…</ul> <!-- hidden when the group is collapsed -->
</section>
```

Each `<li>` has a `<button type="button" data-code="es">` with the flag, the name and, unless the flag is new, `<span class="level" role="img" aria-label="Level 2 of 3" data-level="2">` with three `<span>` dots, of which the first ones are `class="on"`.

In `#card-front`, after `#country-name`:

```html
<button id="level-button" class="level-button" type="button" aria-haspopup="dialog"></button>
```

It has the text of the level and its dots, hidden from screen readers. A new flag has no dots.

After `#news`, the level window:

```html
<dialog id="level" aria-labelledby="level-title" aria-describedby="level-question">
  <div id="level-panel">
    <h2 id="level-title"></h2>
    <button id="level-close" type="button" data-text="close">Close</button>
    <img id="level-flag" alt="">
    <p id="level-question" data-text="levelQuestion">How well do you know this flag?</p>
    <div id="level-options">
      <button class="level-option" type="button"><span data-text="levelNew">New</span></button>
      <button class="level-option" type="button" data-level="0"><span data-text="level0">Level 0</span></button>
      <!-- The same for 1, 2 and 3, which is "Level 3: I know it". -->
    </div>
  </div>
</dialog>
```

The current level has `aria-pressed="true"`, and the others `"false"`. The options with a level also show its dots, hidden from screen readers.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `yourFlags` | Your flags | Tus banderas |
| `known` | Known | Aprendidas |
| `learning` | Learning | En progreso |
| `newFlags` | New | Nuevas |
| `levelRule` | Answer a flag right in the quiz to raise its level. At level 3, you know it, and the quiz leaves it out. Press a flag to choose its level yourself. | Acierta una bandera en el test para subir su nivel. En el nivel 3, ya te la sabes y no sale en el test. Pulsa una bandera para elegir tú su nivel. |
| `levelQuestion` | How well do you know this flag? | ¿Te sabes esta bandera? |
| `levelNew` | New | Nueva |
| `level0`, `level1`, `level2` | Level 0, Level 1, Level 2 | Nivel 0, Nivel 1, Nivel 2 |
| `level3` | Level 3: I know it | Nivel 3: me la sé |
| `newFlag` | New flag | Bandera nueva |
| `flagGroup(name, count)` | {name} · {count} | {name} · {count} |
| `level(level, top)` | Level {level} of {top} | Nivel {level} de {top} |

## 4. Behaviour

### The levels (`js/progress.js`, new)

The module holds the levels and shows them in both places. It is added to `APP_FILES` in `sw.js`, and `APP_FILE_COUNT` in `tests/pwa.spec.js` goes up by one.

State: `collapsed`, a `Set` with the groups of the flags screen that are collapsed, by name: `learning`, `known` or `new`. It starts empty, so all of them are expanded. It is kept in memory only, until the app is opened again, like the view and the continents, and it is the same for all the profiles.

State: `levels`, an object with the level of each answered flag by the code of its country, such as `{ "es": 2, "it": 0 }`. It is saved as JSON in `localStorage["flageeks-levels"]`.

| Function | Responsibility |
|---|---|
| `loadLevels()` | Take the saved levels, if there are any. Values that aren't whole numbers from 0 to 3, and text that isn't an object in JSON, are ignored. |
| `recordAnswer(code, isRight)` | Exported. Call `loadLevels()`, change the level of that country, and save them all. |
| `showLevel(code)` | Exported. Call `loadLevels()`, and write the level of a country on `#level-button`. |
| `openLevel(code, update)` | Exported. Open the window with the flag, the name and the current level of a country, with the focus on that level. |
| `chooseLevel(level)` | Call `loadLevels()`, set the level of the country of the window, or delete it for "New", and save them all. Close the window, and call the function that `openLevel()` received. |
| `updateFlags(code)` | That function on the flags screen: call `showFlags()`, and leave the screen at the same height, with the focus on the same flag, or on the title of its group if it is collapsed. In Learn, it is `showLevel()`. |
| `isLevelOpen()` | Exported. Whether the window is open. |
| `groupFlags()` | Return the countries of each group. |
| `getUnknown()` | Exported. Call `loadLevels()`, and return the countries without level 3, which are the ones that the quiz uses. Learn uses `getFlags()`, in [`specs/choice/spec.md`](../choice/spec.md). |
| `showProgress()` | Write the counts and the bar. |
| `createGroup(group, name, countries)` | Return the section of a group, expanded unless it is in `collapsed`. A click on its title adds the group to `collapsed` or takes it out, and then changes the `hidden` of its list and the `aria-expanded` of the title, without filling the screen again. |
| `showFlags()` | Exported. Call `loadLevels()` and `showProgress()`, and fill `#flags-groups`. The numbers change with it when a level is chosen. |

The saved levels are read again before changing them, so that two open tabs don't undo each other's answers. When storage is blocked, the levels are kept until the page is closed or reloaded.

In each group, the flags go from the lowest level to the highest, and then by name in the current language.

### The other modules

| Function | Change |
|---|---|
| `finish(index)` in `js/quiz.js` | Also calls `recordAnswer(answer.code, isRight)`. |
| `showHome()` in `js/app.js` | Also hides `#flags`. |
| `showFlagsScreen()` in `js/app.js`, new | Hide the home screen, the version, `#learn` and `#quiz-types`, show `#flags` from its top, call `showFlags()`, and move the focus to the title. |
| `render()` in `js/app.js` | Also calls `showLevel(country.code)`. |
| `turnCard(event)` in `js/app.js` | A press on `.level-button` calls `openLevel()` instead of turning the card. After a swipe or a drag, it does nothing. |
| `keydown` in `js/app.js` | Does nothing while the window is open. |

`#flags-home-button` calls `showHome()` and moves the focus to `#flags-button`.

### Scenario mapping

| Scenario in `progress.feature` | Satisfied by |
|---|---|
| The home page has a button to my flags | `#flags-button` in `#home` |
| I start with all the flags new | `showFlags()` → `showProgress()` |
| A right answer raises the level of the flag | `finish()` → `recordAnswer(code, true)` |
| I know a flag at level 3 | the limit of 3 in `recordAnswer()`, `groupFlags()`, `getUnknown()` |
| The level goes down without a right answer | `finish()` → `recordAnswer(code, false)` |
| A new flag that I answer wrong is one that I am learning | the limit of 0 in `recordAnswer()`, `groupFlags()` |
| Only the country of the question changes | `finish()` passes `answer.code` only |
| Both types of test change the same level | one `levels` for both types |
| Your flags sums up my flags | `showProgress()` |
| Your flags is up to date after a test | `showFlagsScreen()` → `showFlags()` → `showProgress()` |
| Seeing all my flags | `showFlagsScreen()`, `showFlags()`, `#flags-home-button` |
| Choosing the level of a flag myself | `openLevel()`, `chooseLevel()`, `updateFlags()` |
| Making a flag new again | `chooseLevel()` without a level |
| The quiz goes on from the level I choose | the same `levels` in `chooseLevel()` and `recordAnswer()` |
| Closing the window without choosing | `#level-close`, `<dialog>`, a click on the backdrop |
| Changing several flags keeps my place | `updateFlags()` keeps `document.body.scrollTop`, and moves the focus without scrolling |
| Choosing a level works with the keyboard | `<dialog>`, focus in `openLevel()` and `chooseLevel()` |
| Groups without flags are not shown | `showFlags()` |
| Collapsing and expanding a group | `createGroup()` |
| The titles stay in their place | section 5 |
| The app keeps my groups until I open it again | `collapsed` is a variable of the module |
| A flag that moves to a collapsed group | `updateFlags()` |
| Collapsing a group works with the keyboard and with a screen reader | a native button in the `<h2>`, `aria-expanded` |
| My levels are remembered | `localStorage`, `loadLevels()` |
| The levels work when they cannot be saved | `try`/`catch` around `localStorage`; the levels stay in `levels` |
| My flags are in Spanish | section 3, `translate()` |
| Screen readers say the level of each flag | focus on `#flags-title`, `aria-label` of `.level` |
| Learn shows my level of each flag | `render()` → `showLevel()` |
| Choosing the level in Learn | `turnCard()` → `openLevel()`, `chooseLevel()` → `showLevel()` |
| The arrow keys don't change the country while I choose a level | `isLevelOpen()` in `keydown` |
| Swiping from the level button changes the card | the distance checked in `turnCard()`, `onSwipe()` |
| Choosing a level in Spanish | section 3 |
| My flags work without a connection | `js/progress.js` in `APP_FILES`; the flags are already saved |
| My flags fit on a small phone | section 5 |

## 5. Styling (`css/styles.css`)

- **Colours:** the groups are steps of one colour, because they have an order: `--right` for known, the new `--learning` (a lighter green) for learning, and `--border` for new.
- **Button on the home screen:** as large as **Learn** and **Quiz**, below them, in `--right`, the green of the known flags. The place of the home screen in the window depends on its height: see [`specs/update/spec.md`](../update/spec.md).
- **Bar and counts:** at most 360 px wide, centred above the groups. The bar is 12 px high, with 2 px between its parts, and a group without flags has no part. The counts are in three columns, each as wide as its text: the number, and below it a dot of its colour and the name.
- **Flags screen:** a grid of cards, each with its flag, name and dots: two columns on a 320 px wide phone, and more on wider windows, up to 720 px. Long names use several lines. The lines of the rule have a similar length.
- **Titles of the groups:** each one is a button as wide as the grid and at least 44 px high, with the dot and the name on the left. On the right, an arrow drawn with CSS points down when the group is expanded, and to the right when it is collapsed. The groups open and close without an animation.
- **Top of the flags screen:** it starts at the top of the window, like Learn, instead of being centred. So the titles don't move when there is little left to see.
- **Button in Learn:** below the name, as wide as its text and at least 44 px high, with a border and round ends. It is styled by its class, because the copy of the card that slides out has no ids.
- **Level window:** as wide as the other windows at most, and as tall as its contents, on phones too. The options are one below the other, at least 44 px high, and the current one has a tick and a green border.

## 6. Accessibility

- The bar is hidden from screen readers, because the counts say the same.
- The title of each group is still a heading, so a screen reader can jump between them. The flags of a collapsed group are `hidden`, so the Tab key and screen readers skip them.
- The groups have names and numbers, and the levels have filled and empty dots, so nothing depends on the colour alone.
