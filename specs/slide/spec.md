# Technical Specification: Slide Between Countries

**User story:** [`slide.feature`](./slide.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md). Only the changes are described here.

## 1. Overview

This feature adds:

- A **slide animation** each time the country changes. Moving to the next country slides the cards to the left; moving to the previous one slides them to the right. Wrapping around keeps the direction of the move.
- A **swipe gesture** on the card for touch screens: left for the next country, right for the previous one. The card follows the finger.
- **No arrows on phones**, where swiping replaces them. Tablets and desktop computers keep them.

The keyboard and the order of the countries don't change.

### Out of scope

Dragging with a mouse or a pen (a mouse drag still selects text), showing the neighbouring card while dragging, and changing speed with the strength of the swipe.

## 2. HTML structure (`index.html`)

No changes. The card is found with `.card`, and the ids stay on the one real card.

While a slide runs, `#country-browser` also contains a temporary **ghost**: a copy of the card that is leaving. It has the class `ghost`, `aria-hidden="true"`, and neither ids nor `aria-live`. It is removed when the slide ends.

## 3. Behaviour

### `js/slide.js`

A new module, imported by `js/app.js`. It knows nothing about countries.

| Export | Responsibility |
|---|---|
| `slide(card, step, update)` | Finish any running slide, copy the card into a ghost, call `update()`, then animate the ghost out and the card in. With reduced motion, only call `update()`. |
| `onSwipe(card, callback)` | Follow horizontal touches on the card, and call `callback(1)` for a swipe left or `callback(-1)` for a swipe right. |

**Slide**

- Uses the Web Animations API (`element.animate()`) on `transform` and `opacity`, for 250 ms with `ease-out`.
- The ghost starts where the finger left the card, or at 0 for the arrows and keys, and fades out one card width away from the card's place. The real card starts one card width behind the ghost, fades in and ends at 0.
- `update()` runs at the start, so the new country is in the page at once and never waits for the animation.
- Reduced motion is read on every move with `matchMedia("(prefers-reduced-motion: reduce)")`.

**Swipe**

- Uses pointer events, only for the primary pointer with `pointerType === "touch"`.
- The first 10 px decide the gesture: mostly horizontal starts a drag, mostly vertical is left to the browser as a scroll.
- During a drag, the card moves by the same distance as the finger.
- On release, 50 px or more calls the callback. Less than that, or a `pointercancel`, moves the card back to its place with the same duration, or at once with reduced motion.

### `js/app.js`

| Change | Detail |
|---|---|
| `move(step)` | Updates `currentIndex` as before, then calls `slide(card, step, render)` instead of `render()`. |
| On load | `onSwipe(card, move)` |

`showLearn()` still calls `render()` directly, so opening Learn doesn't slide.

### Scenario mapping

| Scenario in `slide.feature` | Satisfied by |
|---|---|
| The cards slide in the direction I move | `move(step)` → `slide()`, with the direction taken from `step` |
| Swiping moves between countries | `onSwipe()` → `move(1)` or `move(-1)`, with the modulo in `move()` |
| The card follows my finger and goes back after a short swipe | `pointermove` sets the card's `transform`; 50 px threshold on release |
| Scrolling up or down doesn't change the country | direction check in the first 10 px, and `touch-action` |
| Moving again doesn't wait for the slide to end | `slide()` finishes the running slide and removes its ghost first |
| Opening Learn doesn't slide the card | `showLearn()` → `render()` |
| The cards don't slide when my device asks for less motion | reduced motion check in `slide()` |
| The arrows are hidden only on phones | phone media query in section 4 |
| Screen readers can still use the arrows on a phone | the arrows are hidden visually, not with `display: none` |
| The arrows appear on a phone when I reach them with a keyboard | the rule skips `:focus-visible` |

## 4. Styling (`css/styles.css`)

- **Card:** `touch-action: pan-y pinch-zoom`, so the browser keeps vertical scrolling and zooming, and leaves horizontal movement to the app.
- **Card contents:** the flag and the name are styled with `.card img` and `.card h2` instead of their ids, because the ghost has no ids.
- **Ghost:** `position: absolute` over the card's place, with the card's size and `pointer-events: none`, so it doesn't affect the layout. `#country-browser` is `position: relative`.
- **Arrows:** stay above the moving cards. On phones, `#prev` and `#next` are visually hidden (`position: absolute` and `clip-path: inset(50%)`), except while they have `:focus-visible`. Under 480px wide they then appear over the bottom of the card, so the page keeps its length: otherwise, the tap that hides them would move the page and be lost.
- **Phones:** a device counts as a phone when touch is its main input and its short side is under 480px. This covers both orientations, and leaves out tablets and small desktop windows:

  ```css
  @media (hover: none) and (pointer: coarse) and (max-width: 479px),
         (hover: none) and (pointer: coarse) and (max-height: 479px) { … }
  ```
- **Overflow:** `overflow-x: clip` on both `html` and `body`, so moving cards never make the page scroll sideways. The browser applies the value on `html` to the window, where it only hides the scrollbar; the one on `body` does the clipping.

## 5. Accessibility

- On phones, screen readers use swipes for their own navigation, so the arrow buttons stay available to them. Connected keyboards can use the arrow keys, or the buttons, which appear when focused.
- Everywhere else, the visible arrow buttons and the arrow keys do the same as swiping.
- `prefers-reduced-motion` turns the animations off.
- The ghost is hidden from screen readers, so each country is announced once, by the real card.
