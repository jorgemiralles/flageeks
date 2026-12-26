import { getLanguage, getTexts } from "./language.js";
import { getProfileId, keyOf } from "./profiles.js";

const STORAGE_KEY = "flageeks-points";
const ROW_LENGTH = 3; // From this right answer in a row, each one wins more points.

const pointsLabels = [document.getElementById("quiz-points"), document.getElementById("quiz-end-points")];
const totalLabels = [document.getElementById("quiz-total"), document.getElementById("quiz-end-total")];
const wonLabel = document.getElementById("quiz-points-won");

const totals = new Map(); // The points of all the tests of each profile, by its id.
let points = 0; // The points of this test.
let row = 0; // The right answers in a row in this test.

/** Returns the total of a profile. The saved one can be higher because of another tab. Storage can be blocked. */
export function getTotal(id = getProfileId()) {
  const total = totals.get(id) ?? 0;
  try {
    const saved = Number(localStorage.getItem(keyOf(STORAGE_KEY, id)));
    if (Number.isSafeInteger(saved) && saved > total) return saved;
  } catch {}
  return total;
}

/** Changes the total of the profile in use, even for a lower one. */
export function replaceTotal(newTotal) {
  const id = getProfileId();
  totals.set(id, newTotal);
  try {
    localStorage.setItem(keyOf(STORAGE_KEY, id), newTotal);
  } catch {}
}

/** Deletes the total of a profile. */
export function removeTotal(id) {
  totals.delete(id);
  try {
    localStorage.removeItem(keyOf(STORAGE_KEY, id));
  } catch {}
}

/** Shows the points of the test and the total, without the points won. */
export function showPoints() {
  const texts = getTexts();
  // Without "always", Spanish doesn't group the figures of numbers under 10,000.
  const { format } = new Intl.NumberFormat(getLanguage(), { useGrouping: "always" });
  for (const label of pointsLabels) label.textContent = texts.points(format(points));
  for (const label of totalLabels) label.textContent = texts.pointsTotal(format(getTotal()));
  wonLabel.textContent = "";
}

/** Starts a test without points. */
export function startPoints() {
  points = 0;
  row = 0;
}

/** Adds the points of an answer to the test and to the total, and shows them. */
export function scoreAnswer(isRight, normalPoints, rowPoints) {
  if (!isRight) {
    row = 0;
    return;
  }
  row += 1;
  const isLongRow = row >= ROW_LENGTH;
  const won = isLongRow ? rowPoints : normalPoints;
  points += won;
  replaceTotal(getTotal() + won);
  showPoints();
  wonLabel.textContent = isLongRow ? getTexts().pointsWonRow(won, row) : getTexts().pointsWon(won);
}
