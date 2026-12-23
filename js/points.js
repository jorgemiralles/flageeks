import { getLanguage, getTexts } from "./language.js";

const STORAGE_KEY = "flageeks-points";
const POINTS = 10;
const ROW_POINTS = 15; // From the third right answer in a row.
const ROW_LENGTH = 3;

const pointsLabels = [document.getElementById("quiz-points"), document.getElementById("quiz-end-points")];
const totalLabels = [document.getElementById("quiz-total"), document.getElementById("quiz-end-total")];
const wonLabel = document.getElementById("quiz-points-won");

let total = 0; // The points of all the tests.
let points = 0; // The points of this test.
let row = 0; // The right answers in a row in this test.

/** Takes the saved total, which can be higher because of another tab. Storage can be blocked. */
function loadTotal() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (Number.isSafeInteger(saved) && saved > total) total = saved;
  } catch {}
}

function saveTotal() {
  try {
    localStorage.setItem(STORAGE_KEY, total);
  } catch {}
}

export function getTotal() {
  loadTotal();
  return total;
}

/** Changes the total, even for a lower one. */
export function replaceTotal(newTotal) {
  total = newTotal;
  saveTotal();
}

/** Shows the points of the test and the total, without the points won. */
export function showPoints() {
  loadTotal();
  const texts = getTexts();
  // Without "always", Spanish doesn't group the figures of numbers under 10,000.
  const { format } = new Intl.NumberFormat(getLanguage(), { useGrouping: "always" });
  for (const label of pointsLabels) label.textContent = texts.points(format(points));
  for (const label of totalLabels) label.textContent = texts.pointsTotal(format(total));
  wonLabel.textContent = "";
}

/** Starts a test without points. */
export function startPoints() {
  points = 0;
  row = 0;
}

/** Adds the points of an answer to the test and to the total, and shows them. */
export function scoreAnswer(isRight) {
  if (!isRight) {
    row = 0;
    return;
  }
  row += 1;
  const isLongRow = row >= ROW_LENGTH;
  const won = isLongRow ? ROW_POINTS : POINTS;
  loadTotal();
  total += won;
  points += won;
  saveTotal();
  showPoints();
  wonLabel.textContent = isLongRow ? getTexts().pointsWonRow(won, row) : getTexts().pointsWon(won);
}
