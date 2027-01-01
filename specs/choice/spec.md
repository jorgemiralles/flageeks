# Technical Specification: Choose what to learn

**User story:** [`choice.feature`](./choice.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/search/spec.md`](../search/spec.md) and [`specs/progress/spec.md`](../progress/spec.md). Only the changes are described here.

## 1. Overview

**Learn** opens a **choice screen** before the cards, with:

- The **continents**: **All**, or one or several of them. They are the same as those of the search in Learn, so a change in one place is seen in the other.
- The **flags**: **All**, **Not yet learned** or **Learned**. A flag is learned at level 3, the "Known" group of [`specs/progress/spec.md`](../progress/spec.md). **Not yet learned** is chosen at first, which gives the same cards as before this feature.
- The number of flags of that choice, and a **Start** button that opens the cards.

Without flags for the choice, a text says why, and the **Your flags** button takes the place of **Start**.

### Out of scope

Choosing several continents in the quiz, which keeps its own single choice, choosing the flags by each level, filtering the results of the search by the flags chosen, showing the choice of flags above the card, and remembering the choice after the app is closed.

## 2. HTML structure (`index.html`)

Before `#learn`:

```html
<section id="learn-choice" aria-labelledby="learn-choice-title" hidden>
  <button id="learn-choice-home-button" class="home-button" type="button" aria-label="Home" data-label="home"><!-- house icon --></button>
  <h1 id="learn-choice-title" tabindex="-1" data-text="learn">Learn</h1>
  <fieldset id="learn-continents" class="continents">
    <legend data-text="continents">Continents</legend>
  </fieldset>
  <fieldset id="learn-flags" class="continents">
    <legend data-text="flags">Flags</legend>
    <label><input type="radio" name="learn-flags" value="all" autocomplete="off"><span data-text="allFlags">All</span></label>
    <label><input type="radio" name="learn-flags" value="toLearn" autocomplete="off" checked><span data-text="toLearn">Not yet learned</span></label>
    <label><input type="radio" name="learn-flags" value="learned" autocomplete="off"><span data-text="learned">Learned</span></label>
  </fieldset>
  <p id="learn-rule" data-text="learnedRule">A flag is learned at level 3.</p>
  <p id="learn-count" role="status"></p>
  <button id="learn-start-button" type="button" data-text="start">Start</button>
  <button id="learn-choice-your-flags-button" type="button" data-text="yourFlags" hidden>Your flags</button>
</section>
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

The group is kept consistent like this:

- Choosing **All** takes out the continents, and choosing a continent takes out **All**.
- Without any continent, or with all of them, **All** is the one chosen.

`renderContinents()` and `getContinent()` stay as they are, for the quiz.

### `js/progress.js`

`getFlags(which)`, exported, calls `loadLevels()` and returns the countries of `COUNTRIES` for `"all"`, `"toLearn"` or `"learned"`. `getUnknown()` stays, for the quiz.

### `js/search.js`

`openSearch(continents)` receives a list, `findCountries()` compares with that list, and `onClose()` gives a list.

### `js/app.js`

State: `continents`, a list that replaces `continent`, and `learnFlags`, `"toLearn"` at first. Both are kept in memory until the app is opened again, and `startProfile()` resets them.

| Function | Change |
|---|---|
| `showLearnChoice()` | New. Render the continents and the flags of the last choice, call `renderLearnChoice()`, hide `#home` and `#version`, show `#learn-choice`, and move the focus to its title. |
| `renderLearnChoice()` | New. Write `flagCount` in `#learn-count`, or `emptyText()` without flags. Show **Start** or **Your flags**. |
| `emptyText()` | New. `noLearned` with `"learned"`. Otherwise `quizAllKnown`, `quizAllKnownIn` with one continent, or `allKnownInThese` with several. `showAllKnown()` uses it too. |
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
| Learn asks what I want to learn | `showLearnChoice()` |
| Learning the flags of several continents | `getContinentChoices()`, `getToLearn()`, `renderFilter()` |
| Taking out a continent | `onContinentChoices()` |
| Choosing all the continents at once | `onContinentChoices()` |
| Choosing the continents one by one until I have them all | `onContinentChoices()` |
| "All" cannot be taken out | `onContinentChoices()` |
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

### Tests

In `tests/choice.spec.js`: "Learning the flags of several continents" and "Choosing which flags I see". The other tests open the cards with `openLearn()`, new in `tests/helpers.js`, which presses **Learn** and **Start**.

## 5. Styling (`css/styles.css`)

- **Screen:** centred in the window, with the title and the continents like those of the quiz.
- **Groups:** the pills of the search. Their legends, **Continents** and **Flags**, are visible here as small bold titles, because there are two groups with an **All**.
- **Rule and number:** the rule is small and muted. The number of flags below it is larger and bold, and the texts for an empty choice have the normal size.
- **Start** and **Your flags:** the accent pill of **Learn**, at most 16rem wide.
- **Short windows:** up to 600 px high, the spaces are smaller, so that everything fits on a 320 × 568 px phone.

## 6. Accessibility

- The focus goes to the title, so a screen reader says where the user is, and the next Tab reaches the continents.
- Native checkboxes say that several continents can be chosen, and native radio buttons that only one kind of flags can. The legends name the groups.
- `#learn-count` is a status, so the new number of flags, or the text that replaces it, is announced after each change, and the focus stays on the control.
