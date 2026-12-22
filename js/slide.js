const TIMING = { duration: 250, easing: "ease-out" };
const DECIDE_DISTANCE = 10; // px before a touch counts as a swipe or a scroll
const SWIPE_DISTANCE = 50; // px needed to change the card

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

/** Ends the running animation at once, if there is one. */
let finish = () => {};

/** Runs the animations, and cleans them up when they end or when the next move starts. */
function play(animations, cleanUp = () => {}) {
  const end = () => {
    finish = () => {};
    animations.forEach((animation) => animation.cancel());
    cleanUp();
  };
  finish = end;
  animations[0].onfinish = end;
}

const at = (x, opacity = 1) => ({ transform: `translateX(${x}px)`, opacity });

/** Takes the card back to its place and returns how far a finger had dragged it. */
function release(card) {
  const offset = new DOMMatrix(card.style.transform).m41;
  card.style.transform = "";
  return offset;
}

/** Copies the card as it looks now, invisible to screen readers and to id lookups. */
function createGhost(card) {
  const ghost = card.cloneNode(true);
  ghost.classList.add("ghost");
  ghost.setAttribute("aria-hidden", "true");
  ghost.removeAttribute("aria-live");
  ghost.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
  ghost.style.left = `${card.offsetLeft}px`;
  ghost.style.top = `${card.offsetTop}px`;
  ghost.style.width = `${card.offsetWidth}px`;
  ghost.style.height = `${card.offsetHeight}px`;
  return ghost;
}

/** Updates the card, sliding the old content out and the new one in. Step 1 slides left, -1 right. */
export function slide(card, step, update) {
  finish();
  const offset = release(card);
  if (reducedMotion.matches) {
    update();
    return;
  }
  const distance = step * card.offsetWidth;
  const ghost = createGhost(card);
  card.after(ghost);
  const { top } = ghost.getBoundingClientRect();
  update();
  // The update can scroll the page or move the card: the ghost stays where it was on the screen.
  ghost.style.top = `${ghost.offsetTop + top - ghost.getBoundingClientRect().top}px`;
  play(
    [
      card.animate([at(offset + distance, 0), at(0)], TIMING),
      ghost.animate([at(offset), at(-distance, 0)], TIMING),
    ],
    () => ghost.remove(),
  );
}

/** Lets a finger drag the card. Calls back with 1 after a swipe left, or -1 after a swipe right. */
export function onSwipe(card, callback) {
  let start = null;
  let dragging = false;

  function stop() {
    start = null;
    dragging = false;
  }

  function returnToPlace() {
    finish();
    const offset = release(card);
    if (!reducedMotion.matches) play([card.animate([at(offset), at(0)], TIMING)]);
  }

  card.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    start = { x: event.clientX, y: event.clientY };
    dragging = false;
  });

  card.addEventListener("pointermove", (event) => {
    if (!start || !event.isPrimary) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (!dragging) {
      if (Math.hypot(x, y) < DECIDE_DISTANCE) return;
      if (Math.abs(x) <= Math.abs(y)) {
        stop(); // A scroll: leave it to the browser.
        return;
      }
      dragging = true;
      finish();
    }
    card.style.transform = `translateX(${x}px)`;
  });

  card.addEventListener("pointerup", (event) => {
    if (!dragging || !event.isPrimary) return;
    const x = event.clientX - start.x;
    stop();
    if (Math.abs(x) >= SWIPE_DISTANCE) callback(x < 0 ? 1 : -1);
    else returnToPlace();
  });

  card.addEventListener("pointercancel", (event) => {
    if (!event.isPrimary) return;
    if (dragging) returnToPlace();
    stop();
  });
}
