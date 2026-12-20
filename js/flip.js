const HALF = 180; // ms that each half of the flip takes

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const turn = (degrees) => `perspective(1000px) rotateY(${degrees}deg)`;

/** Shows one side of the card at once. The other one can't be seen, focused or read aloud. */
export function showSide(shown, other) {
  for (const side of [shown, other]) side.getAnimations().forEach((animation) => animation.cancel());
  shown.inert = false;
  other.inert = true;
}

/** Turns the card over to show one side. Direction 1 turns it one way, and -1 turns it back. */
export function flip(shown, other, direction) {
  showSide(shown, other);
  if (reducedMotion.matches) return;
  // The old side turns until only its edge is seen. Then the new one takes over.
  other.animate(
    [
      { transform: turn(0), visibility: "visible" },
      { transform: turn(90 * direction), visibility: "visible" },
    ],
    { duration: HALF, easing: "ease-in" },
  );
  shown.animate([{ transform: turn(-90 * direction) }, { transform: turn(0) }], {
    duration: HALF,
    delay: HALF,
    easing: "ease-out",
    fill: "backwards",
  });
}
