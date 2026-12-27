# Technical Specification: World map of the progress

**User story:** [`world.feature`](./world.feature)

**Builds on:** [`specs/progress/spec.md`](../progress/spec.md) and [`specs/map/spec.md`](../map/spec.md). Only the changes are described here.

## 1. Overview

The flags screen gets a choice between **List**, which is what it had, and **Map**. The map colours each country by its group: known, learning or new. Below it, each continent has its count and its bar, and choosing one shows it closer. Pressing a country opens the level window that already exists.

### Out of scope

Names on the map, a different colour for levels 0, 1 and 2, opening a country in Learn from the map, sharing the map as a picture, a globe, and choosing countries of the map with the keyboard: the list does the same.

## 2. The shapes (`js/world.js`, new)

`tools/maps.py` writes this module, about 85 KB. It is a module and not an SVG file, because the page has to colour each country, and an `<img>` can't be coloured from outside.

```js
export const WORLD = {
  size: [10000, 4319],
  views: { "Europe": [x, y, width, height] }, // One per continent.
  other: "M…z", // Land that isn't of a country of the app.
  countries: { "es": { x, y, size, path: "M…z" } }, // The place of its dot, and the square root of the area of its largest part.
};
```

`uv run tools/maps.py --world` writes only this file. Running the script for all the countries writes it too. When a country is added, it has to be written again.

- **Source and borders:** the same data as the country maps, with the same choices about borders. The part of `main()` that prepares them moves to `read_world()`.
- **Projection:** Equal Earth, which keeps the areas, centred on 11° E. The edge is at 169° W, between Russia and Alaska, so that no large country is cut.
- **Shapes:** simplified together with `coverage_simplify()`, so that neighbours have no gaps between them. Coordinates are whole numbers, relative to the previous point. Small islands are left out, except the largest part of each country.
- **Left out:** Antarctica.
- **Dots:** on the largest part of the country. Those of Kiribati and Russia are on their capitals, because the middle of their largest part is outside the view of their continent.
- **Views:** a box of longitudes and latitudes per continent, written by hand. That of Europe ends at 50° E, and leaves out the east of Russia.

## 3. HTML structure (`index.html`)

In `#flags`, after `#flags-rule` and before `#progress`:

```html
<fieldset id="flags-views" class="continents">
  <legend data-text="view">View</legend>
  <label><input type="radio" name="flags-view" value="list" checked><span data-text="viewList">List</span></label>
  <label><input type="radio" name="flags-view" value="map"><span data-text="viewMap">Map</span></label>
</fieldset>
<div id="world" hidden>
  <ul id="world-counts"><!-- As #progress-counts, with #world-known, #world-learning and #world-new. --></ul>
  <div id="world-zone"><svg id="world-map" role="img"></svg></div>
  <div id="world-tools">
    <p data-text="worldRule">Press a country to see its flag and choose its level.</p>
    <button id="zoom-out" type="button" aria-label="Zoom out" data-label="zoomOut">…</button>
    <button id="zoom-in" type="button" aria-label="Zoom in" data-label="zoomIn">…</button>
  </div>
  <fieldset id="world-continents"><legend data-text="continent">Continent</legend></fieldset>
</div>
```

`#world-map` has a `<path class="other">`, and a `<path>` and a `<circle>` per country, both with `data-country="es"` and the class `known`, `learning`, `new` or `away`. `#world-continents` has a `<label>` per choice, with a radio button, the name, the count and the bar. The value of the whole world is empty.

## 4. Texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `view` | View | Vista |
| `viewList`, `viewMap` | List, Map | Lista, Mapa |
| `worldRule` | Press a country to see its flag and choose its level. | Pulsa un país para ver su bandera y elegir su nivel. |
| `wholeWorld` | The whole world | Todo el mundo |
| `knownOf(known, total)` | {known} of {total} known | {known} de {total} aprendidas |
| `zoomIn`, `zoomOut` | Zoom in, Zoom out | Acercar, Alejar |
| `worldAlt(place)` | Map of your progress: {place}. The list has the level of each flag. | Mapa de tu progreso: {place}. La lista tiene el nivel de cada bandera. |

## 5. Behaviour (`js/world-map.js`, new)

`js/world.js` and `js/world-map.js` are added to `APP_FILES` in `sw.js`, and `APP_FILE_COUNT` goes up by two.

| Function | Responsibility |
|---|---|
| `showWorld()` | Exported. Create the shapes the first time, colour them, and show the chosen continent or the whole world. |
| `createShapes()`, `createRows()` | Create the shapes of the map, and the rows of the continents in the current language. |
| `paint()` | Read the levels with `getLevels()`, and write the class of each shape, the counts, the bars and the description of the map. |
| `setView(view)` | Change the `viewBox` without leaving the map, the size of the dots, and which zoom buttons can be pressed. |
| `zoomBy(factor, point)` | Zoom around a point, from the whole map to 40 times closer, without leaving the map. |
| `findCountry(event)` | The country under the press. If it is larger than 16 px on the screen, the nearest smaller country goes first when its middle is at 11 px or less. On the sea and on a dot, the nearest smaller country at 22 px or less, because the dots can cover each other. Countries that are `away` don't count. |

- **Dots** have a size on the screen, from 1.8 px in the whole world to 5.5 px close up. They are shown only for the countries that would be smaller than them.
- **Dragging** moves the map when there is zoom. A press that has moved more than 10 px doesn't open a country. Without zoom, a finger on the map scrolls the page (`touch-action: pan-y`); with zoom, it moves the map (`none`).
- **After choosing a level**, `paint()` runs again and the view stays. The browser gives the focus back to `#world-map`, which has `tabindex="-1"`.
- **When the window changes its size**, a `ResizeObserver` keeps the middle of the map and its zoom.
- **The view and the continent** are kept in variables, so they last until the app is opened again. This continent isn't that of Learn or of the quiz.

| Function | Change |
|---|---|
| `showFlagsView()` in `js/app.js`, new | Show the list with `#progress`, or the map, which has its own counts, depending on `#flags-views`, and call `showFlags()` or `showWorld()`. It runs when the choice changes. |
| `showFlagsScreen()` in `js/app.js` | Calls `showFlagsView()` instead of `showFlags()`. |

### Scenario mapping

| Scenario in `world.feature` | Satisfied by |
|---|---|
| Your flags starts with the list | `checked` in `#flags-views` |
| Seeing the world map | `showWorld()`, `paint()` |
| Seeing the detail of each continent | `paint()` → `#world-continents` |
| Looking at one continent | `WORLD.views`, `setView()`, the class `away` |
| Seeing the detail of a country | `findCountry()` → `openLevel()` |
| Changing a level on the map | the function given to `openLevel()` → `paint()` |
| Very small countries can be seen and pressed | `<circle>`, `setView()` |
| A press beside a small country chooses it | the 22 px in `findCountry()` |
| Pressing the open sea does nothing | `findCountry()` finds none |
| Coming closer to the map | `#zoom-in`, two pointers → `zoomBy()` |
| Moving the map | pointer events, the limits in `setView()` |
| Going back to the whole map | `disabled` of `#zoom-out` |
| The page still scrolls on a phone | `touch-action` |
| Land without a flag in the app | `WORLD.other` |
| The app keeps my view until I open it again | the variables of the module, and `#flags-views` |
| The map is of the profile in use | `getLevels()` in `paint()` |
| Every country is on the map | `WORLD.countries`, checked in `tests/countries.spec.js` |
| The map is in Spanish | section 4, `translate()` |
| The map works with the keyboard and with a screen reader | radio buttons, `worldAlt`, the list |
| The map follows the theme | the CSS variables |
| The map works without a connection | `APP_FILES` |
| The map fits on a small phone | section 6 |

## 6. Styling (`css/styles.css`)

- **Colours:** those of the bar above the list: `--right`, `--learning` and `--border`, over `--map-sea`. Land without progress has `--surface`. Borders between countries have `--map-line`, always as thin, and dots have a `--text` outline, so that they can be seen on any colour.
- **Map:** 3:2 on phones and 2:1 from 640 px, up to 720 px wide. The buttons are below it, 44 px, so that they don't cover any country.
- **Rows:** one column on phones and two from 640 px. The chosen one has an `--accent` border.
- **The rule of the list** (`#flags-rule`) is hidden on the map, which has its own.

## 7. Accessibility

- The map is one picture for screen readers, with a description. Its numbers are in the rows, and the level of each country is in the list.
- Nothing depends on the colour alone: the rows have numbers, and the window of a country says its level.
