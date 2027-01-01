# Technical Specification: Choose what to learn

**User story:** [`choice.feature`](./choice.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/search/spec.md`](../search/spec.md) and [`specs/progress/spec.md`](../progress/spec.md). Only the changes are described here.

## 1. Overview

**Learn** opens a **choice screen** before the cards, with:

- The **continents**: **The whole world**, or one or several of them. Each is a tile with its shape on the map, its name and its number of flags. They are the same as those of the search in Learn, so a change in one place is seen in the other.
- The **flags**: **All**, **Not yet learned** or **Learned**, in one control with three parts, each with its number. A flag is learned at level 3, the "Known" group of [`specs/progress/spec.md`](../progress/spec.md). **Not yet learned** is chosen at first, which gives the same cards as before this feature.
- A **Start** button that opens the cards, with the number of flags of that choice.

The numbers of the continents count only the chosen flags, and those of the flags count only the chosen continents. So every number says what the cards would be after choosing that option.

Without flags for the choice, a text says why, and the **Your flags** button takes the place of **Start**.

### Out of scope

Choosing the flags by each level, filtering the results of the search by the flags chosen, showing the choice of flags above the card, and remembering the choice after the app is closed. The search keeps its pills. The quiz has the same menu, with a choice of its own: [`specs/quiz/spec.md`](../quiz/spec.md).

## 2. HTML structure (`index.html`)

Before `#learn`:

```html
<section id="learn-choice" class="choice" aria-labelledby="learn-choice-title" hidden>
  <button id="learn-choice-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 id="learn-choice-title" tabindex="-1" data-text="learn">Learn</h1>
  <fieldset id="learn-continents" class="continent-tiles">
    <legend data-text="continents">Continents</legend>
  </fieldset>
  <fieldset id="learn-flags" class="flag-choice">
    <legend data-text="flags">Flags</legend>
    <div>
      <label><input type="radio" name="learn-flags" value="all" autocomplete="off"><strong></strong> <span data-text="allFlags">All</span></label>
      <label><input type="radio" name="learn-flags" value="toLearn" autocomplete="off" checked><strong></strong> <span data-text="toLearn">Not yet learned</span></label>
      <label><input type="radio" name="learn-flags" value="learned" autocomplete="off"><strong></strong> <span data-text="learned">Learned</span></label>
    </div>
  </fieldset>
  <p id="learn-rule" class="flag-rule" data-text="learnedRule">A flag is learned at level 3.</p>
  <p id="learn-count" class="choice-status" role="status"></p>
  <button id="learn-start-button" type="button"><span data-text="start">Start</span> <small id="learn-start-count"></small></button>
  <button id="learn-choice-your-flags-button" type="button" data-text="yourFlags" hidden>Your flags</button>
</section>
```

JavaScript makes each tile of `#learn-continents`:

```html
<label>
  <input type="checkbox" name="learn-continents" value="Africa">
  <svg viewBox="…" aria-hidden="true"><path d="…"/></svg>
  <span>Africa</span>
  <small>54</small>
</label>
```

In `#learn-continents` and `#search-continents`, the continents are checkboxes instead of radio buttons, made in JavaScript, with the same values as before. The legend of `#search-continents` is also `continents`.

## 3. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `continents` | Continents | Continentes |
| `flags` | Flags | Banderas |
| `allFlags` | All | Todas |
| `toLearn` | Not yet learned | Por aprender |
| `learned` | Learned | Aprendidas |
| `learnedRule` | A flag is learned at level 3. | Una bandera está aprendida en el nivel 3. |
| `flagCount(count)` | 195 flags / 1 flag | 195 banderas / 1 bandera |
| `start` | Start | Empezar |
| `wholeWorld` (it exists) | The whole world | Todo el mundo |
| `noLearned` | You have no learned flags here yet. | Aún no tienes banderas aprendidas aquí. |
| `allKnownInThese` | You know all the flags of these continents! To practise one again, lower its level in Your flags. | ¡Ya te sabes todas las banderas de estos continentes! Para volver a practicar una, baja su nivel en Tus banderas. |
| `continentCount(count)` | 2 continents | 2 continentes |

`levelRule` no longer says that Learn leaves out the known flags, because the user chooses.

## 4. Behaviour

### Several continents (`js/continents.js`)

| Function | Responsibility |
|---|---|
| `renderContinentChoices(fieldset, chosen)` | Exported. Fill a group with **All** and the continents as checkboxes. `chosen` is a list of continents, empty for **All**. |
| `getContinentChoices(fieldset)` | Exported. Return the list of chosen continents, empty for **All**. |
| `onContinentChoices(fieldset, callback)` | Exported. After each change, keep the group consistent, and call the function with the list. |

| `renderContinentTiles(fieldset, chosen)` | Exported. `renderContinentChoices()`, and then turn each option into a tile: the shape, the name, which is `wholeWorld` instead of **All**, and an empty number. |
| `createShape(continent)` | The drawing of a continent: the shapes of its countries in `js/world.js`, in one path, seen through `WORLD.views`. Without a continent, those of every country, on the whole map. |

In the tiles, **All** is **The whole world**. The group is kept consistent like this:

- Choosing **All** takes out the continents, and choosing a continent takes out **All**.
- Without any continent, or with all of them, **All** is the one chosen.

### `js/progress.js`

`getFlags(which)`, exported, calls `loadLevels()` and returns the countries of `COUNTRIES` for `"all"`, `"toLearn"` or `"learned"`.

### `js/search.js`

`openSearch(continents)` receives a list, `findCountries()` compares with that list, and `onClose()` gives a list.

### `js/app.js`

State: `continents`, a list that replaces `continent`, and `learnFlags`, `"toLearn"` at first. Both are kept in memory until the app is opened again, and `startProfile()` resets them.

| Function | Change |
|---|---|
| `showLearnChoice()` | New. Render the tiles and the flags of the last choice, call `renderLearnChoice()`, hide `#home` and `#version`, show `#learn-choice`, and move the focus to its title. |
| `renderLearnChoice()` | New. Write the numbers with `renderChoice()`, shared with the quiz: that of each continent, for the chosen flags, and that of each kind of flags, for the chosen continents. Write `flagCount` in `#learn-count` and `#learn-start-count`, or `emptyText()` in `#learn-count` without flags. Show **Start** or **Your flags**. |
| `emptyText(continents, flags)` | New, shared with the quiz. `noLearned` with `"learned"`. Otherwise `quizAllKnown`, `quizAllKnownIn` with one continent, or `allKnownInThese` with several. `showAllKnown()` uses it too. |
| `getToLearn()` | Return `getFlags(learnFlags)` in the chosen continents. The arrows, the early loading of the flags and `filterCards()` use it. |
| `showLearn()` | It now opens from **Start**, and hides `#learn-choice`. The country on the card stays if it is part of the choice, and otherwise gives way to the next one that is. |
| `renderFilter()` | With several continents, the button says `continentCount`. Pressing it removes all of them. |
| `showHome()`, `showFlagsScreen()` | Also hide `#learn-choice`. |

| Trigger | Action |
|---|---|
| Click `#learn-button` | `showLearnChoice()` |
| `change` on `#learn-continents` or `#learn-flags` | Keep the choice, then `renderLearnChoice()` |
| Click `#learn-start-button` | `showLearn()` |
| Click `#learn-choice-your-flags-button` | `showFlagsScreen()` |
| Click `#learn-choice-home-button` | `showHome()`, and the focus goes to `#learn-button` |

### Scenario mapping

| Scenario in `choice.feature` | Satisfied by |
|---|---|
| Learn asks what I want to learn | `showLearnChoice()` → `renderContinentTiles()` |
| The numbers of the continents are those of the chosen flags | `renderLearnChoice()` |
| The numbers of the flags are those of the chosen continents | `renderLearnChoice()` |
| Learning the flags of several continents | `getContinentChoices()`, `getToLearn()`, `renderFilter()` |
| Taking out a continent | `onContinentChoices()` |
| Choosing the whole world at once | `onContinentChoices()` |
| Choosing the continents one by one until I have them all | `onContinentChoices()` |
| "The whole world" cannot be taken out | `onContinentChoices()` |
| Choosing which flags I see | `getFlags()`, `getToLearn()` |
| The continents and the flags work together | `getToLearn()` |
| I have no learned flags | `renderLearnChoice()` → `emptyText()` |
| I have learned all the flags of the continents | `renderLearnChoice()` → `emptyText()` |
| A learned flag that I lower stays until I move | `move()` → `indexAfter()` reads the levels each time |
| The last learned flag is no longer learned | `move()` → `showAllKnown()` → `emptyText()` |
| The choice stays until I open the app again | `continents` and `learnFlags` are variables of the module |
| Another profile starts with its own choice | `startProfile()` |
| The search and Learn share the continents | both use `continents`; `onClose()` → `filterCards()` |
| Going home without starting | `#learn-choice-home-button` |
| Choosing with the keyboard and a screen reader | section 6 |
| The choice is in Spanish | section 3, `translate()` |
| The choice fits on a small phone | section 5 |
| The text for an empty choice fits on a small phone | section 5 |

### Tests

In `tests/choice.spec.js`: "Learning the flags of several continents" and "Choosing which flags I see". The other tests open the cards with `openLearn()`, new in `tests/helpers.js`, which presses **Learn** and **Start**.

## 5. Styling (`css/styles.css`)

- **Screen:** at most 30rem wide. It starts at the top of the window, so that nothing moves under the finger when the text for an empty choice appears.
- **Titles:** **Continents** and **Flags** are small bold titles, aligned with the left side of their group.
- **Continents:** tiles in two columns, on `--surface`, with **The whole world** in a row of its own. The shape is on the left, in `--muted`, and the name and the number on the right. A chosen tile has an `--accent` border and shape, a light `--accent` background, and a tick in its corner, so that colour isn't the only sign.
- **Flags:** three equal parts on a `--border` background, with the number above the name. The chosen one has the `--accent` background. The rule below it is small and muted.
- **Start** and **Your flags:** the accent pill of **Learn**, as wide as the groups. The number in **Start** is smaller than its name.
- **Number:** `#learn-count` is seen only when it has the text for an empty choice. Otherwise it is only for screen readers, because **Start** shows the same number.
- **Short windows:** up to 700 px high, the spaces and the tiles are smaller, and the rule is hidden while there is a text for an empty choice, so that everything fits on a 320 × 568 px phone.

## 6. Accessibility

- The focus goes to the title, so a screen reader says where the user is, and the next Tab reaches the continents.
- Native checkboxes say that several continents can be chosen, and native radio buttons that only one kind of flags can. The legends name the groups, and the name of each option includes its number. The shapes are hidden from screen readers.
- `#learn-count` is a status, so the new number of flags, or the text that replaces it, is announced after each change, and the focus stays on the control.
