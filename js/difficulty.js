import { LOOKS } from "./looks.js";

/** The difficulties: how many flags, countries or capitals there are to choose from, and their limits. The row points are from the third right answer in a row. */
export const DIFFICULTIES = {
  easy: { flags: 4, countries: 4, capitals: 4, seconds: 15, points: 5, rowPoints: 8 },
  medium: { flags: 4, countries: 4, capitals: 4, seconds: 10, points: 10, rowPoints: 15 },
  pro: { flags: 6, countries: 6, capitals: 6, seconds: 8, points: 15, rowPoints: 23 },
  totalPro: { flags: 9, countries: 8, capitals: 8, seconds: 5, points: 20, rowPoints: 30 },
};

const CLOSE_COLOURS = new Set(["bc", "cb", "mr", "rm", "oy", "yo", "or", "ro"]);
const PLACE_WEIGHT = 0.6; // For the same colours in the same place. The rest is for the same colours anywhere.
const DIFFERENT = 0.35; // Two flags under this likeness look different.
const PRO_ALIKE = 3; // The wrong flags of "pro" that look like the right one.

const SAME_CITY = ["il", "ps"]; // Jerusalem and East Jerusalem are never options of the same question.

const countLetter = (look, letter) => look.split(letter).length - 1;

/** Returns how alike the flags of two countries are, from 0 to 1. */
function likeness(country, other) {
  const look = LOOKS[country.code];
  const otherLook = LOOKS[other.code];
  let samePlace = 0;
  [...look].forEach((letter, index) => {
    if (letter === otherLook[index]) samePlace += 1;
    else if (CLOSE_COLOURS.has(letter + otherLook[index])) samePlace += 0.5;
  });
  let shared = 0;
  for (const letter of new Set(look)) shared += Math.min(countLetter(look, letter), countLetter(otherLook, letter));
  return (PLACE_WEIGHT * samePlace + (1 - PLACE_WEIGHT) * shared) / look.length;
}

/** Returns the countries from the most to the least alike to another one. */
function sortByLikeness(countries, answer) {
  const values = new Map(countries.map((country) => [country, likeness(country, answer)]));
  return [...countries].sort((one, other) => values.get(other) - values.get(one));
}

/** Returns countries whose flags look different from the answer and from each other, or else the least alike. */
function chooseDifferent(answer, countries, count) {
  const values = new Map(countries.map((country) => [country, likeness(country, answer)])); // The highest to any chosen one.
  const chosen = [];
  while (chosen.length < count && values.size > 0) {
    const left = [...values.keys()];
    const next =
      left.find((country) => values.get(country) < DIFFERENT) ??
      left.reduce((best, country) => (values.get(country) < values.get(best) ? country : best));
    chosen.push(next);
    values.delete(next);
    for (const [country, value] of values) values.set(country, Math.max(value, likeness(country, next)));
  }
  return chosen;
}

/** Returns the wrong options of a question, from countries in a random order. */
export function chooseOthers(difficulty, answer, countries, count) {
  if (difficulty === "easy") return chooseDifferent(answer, countries, count);
  if (difficulty === "medium") return countries.slice(0, count);
  const sorted = sortByLikeness(countries, answer);
  if (difficulty === "totalPro") return sorted.slice(0, count);
  const alike = sorted.slice(0, PRO_ALIKE);
  return [...alike, ...countries.filter((country) => !alike.includes(country))].slice(0, count);
}

/** Returns the countries of the wrong capitals of a question, from countries in a random order. */
export function chooseCapitals(difficulty, answer, countries, count) {
  const isSameCity = ({ code }) => SAME_CITY.includes(code);
  const kept = isSameCity(answer) ? answer : countries.find(isSameCity); // The only one that can be in the question.
  const others = countries.filter((country) => !isSameCity(country) || country === kept);
  if (difficulty === "easy") return others.slice(0, count);
  const isNeighbour = ({ name }) => difficulty === "totalPro" && answer.neighbours.includes(name);
  const near = others.filter(isNeighbour);
  const sameContinent = others.filter((country) => country.continent === answer.continent && !isNeighbour(country));
  return [...near, ...sameContinent].slice(0, count);
}
