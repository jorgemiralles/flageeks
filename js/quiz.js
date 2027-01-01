import { COUNTRIES } from "./countries.js";
import { chooseCapitals, chooseOthers, DIFFICULTIES } from "./difficulty.js";
import { showImage } from "./images.js";
import { getTexts, translate } from "./language.js";
import { scoreAnswer, showPoints, startPoints } from "./points.js";
import { getFlags, recordAnswer } from "./progress.js";
import { playRight, playWrong } from "./sound.js";
import { startTimer, stopTimer } from "./timer.js";

const MAX_QUESTIONS = 10; // In each test. There are fewer when fewer flags are left to learn.

const numberLabel = document.getElementById("quiz-number");
const question = document.getElementById("quiz-question");
const flag = document.getElementById("quiz-flag");
const optionList = document.getElementById("quiz-options");
const buttons = [...document.querySelectorAll(".quiz-option")];
const result = document.getElementById("quiz-result");
const next = document.getElementById("quiz-next");

let continents = []; // The continents of the test. The list is empty for all of them.
let flags = "toLearn"; // The flags of the test: "all", "toLearn" or "learned".
let type = "country"; // What the test asks for, and what the options are: "country", "flag" or "capital".
let difficulty = "medium"; // One of DIFFICULTIES.
let countries = []; // The countries that the test asks for, without repeating any.
let number = 0; // The number of the question, from 1.
let rightCount = 0;
let showEnd = () => {};
let answer = null; // The country of the question. It is kept when going home, so the next one is another.
let options = []; // The countries of the buttons, in the same order. The buttons left over are hidden.

/** Returns a copy of the items in a random order. */
function shuffle(items) {
  const copy = [...items];
  for (let last = copy.length - 1; last > 0; last -= 1) {
    const other = Math.floor(Math.random() * (last + 1));
    [copy[last], copy[other]] = [copy[other], copy[last]];
  }
  return copy;
}

/** Returns the countries of some continents, or all of them if the list is empty. */
const inContinents = (list, chosen) => list.filter(({ continent }) => chosen.length === 0 || chosen.includes(continent));

/** Returns the countries that a type of test can ask for. The levels are of the flags, so the capitals don't depend on them. */
const getAskable = (chosenType, chosen, chosenFlags) =>
  inContinents(chosenType === "capital" ? COUNTRIES : getFlags(chosenFlags), chosen);

/** Returns the number of questions of the next test. For the flags, it is 0 when the choice has none. */
export const countQuestions = (chosenType, chosen, chosenFlags) =>
  Math.min(getAskable(chosenType, chosen, chosenFlags).length, MAX_QUESTIONS);

const getName = (country) => translate("name", country.name);
const getCapital = (country) => translate("capital", country.capital);

/** Shows the flag of an option, without saying which country it is. */
function showFlagOption(button, index) {
  const image = document.createElement("img");
  showImage(image, options[index].flag);
  image.alt = getTexts().quizFlagOption(index + 1);
  button.replaceChildren(image);
}

/** Returns the wrong options of the question, of the same continents: others than the chosen flags only if there aren't enough. */
function chooseWrong() {
  const counts = DIFFICULTIES[difficulty];
  const count = { flag: counts.flags, country: counts.countries, capital: counts.capitals }[type] - 1;
  const isOther = (country) => country !== answer;
  const askable = shuffle(getAskable(type, continents, flags).filter(isOther));
  if (type === "capital") return chooseCapitals(difficulty, answer, askable, count);
  if (askable.length >= count) return chooseOthers(difficulty, answer, askable, count);
  const rest = inContinents(COUNTRIES, continents).filter((country) => isOther(country) && !askable.includes(country));
  return [...askable, ...shuffle(rest)].slice(0, count);
}

/** Returns the question about the country of the answer. */
function questionText() {
  const texts = getTexts();
  if (type === "capital") return texts.quizCapitalQuestion(getName(answer));
  return type === "flag" ? texts.quizFlagQuestion(getName(answer)) : texts.quizQuestion;
}

/** Asks for the next country of the test, with others to choose from. */
function newQuestion() {
  answer = countries[number];
  number += 1;
  options = shuffle([answer, ...chooseWrong()]);
  const texts = getTexts();
  const asksFlag = type === "flag";
  const asksCapital = type === "capital";
  numberLabel.textContent = texts.quizNumber(number, countries.length);
  question.textContent = questionText();
  next.textContent = type === "country" ? texts.quizNext : texts.quizFlagNext;
  optionList.classList.toggle("flags", asksFlag);
  optionList.classList.toggle("capitals", asksCapital);
  optionList.dataset.count = options.length;
  flag.hidden = asksFlag;
  if (!asksFlag) {
    showImage(flag, answer.flag);
    flag.alt = asksCapital ? texts.flagOf(getName(answer)) : texts.quizFlag; // It never gives the answer away.
  }
  buttons.forEach((button, index) => {
    button.hidden = index >= options.length;
    if (button.hidden) button.replaceChildren();
    else if (asksFlag) showFlagOption(button, index);
    else button.textContent = (asksCapital ? getCapital : getName)(options[index]);
    button.disabled = false;
    delete button.dataset.mark;
  });
  showPoints();
  result.textContent = "";
  next.hidden = true;
  question.focus();
  const images = asksFlag ? [...optionList.querySelectorAll("img")] : [flag];
  startTimer(images, () => finish(), DIFFICULTIES[difficulty].seconds);
}

/** Starts a type of test: "country", to guess the country of a flag, "flag", to guess the flag of a country, or "capital", to guess its capital. It uses the flags of some continents, or of all of them if the list is empty. */
export function startQuiz(chosenType, chosen, chosenFlags, chosenDifficulty) {
  continents = chosen;
  flags = chosenFlags;
  type = chosenType;
  difficulty = chosenDifficulty;
  countries = shuffle(getAskable(type, continents, flags));
  if (countries[0] === answer) countries.push(countries.shift()); // The first one is not the last one asked.
  countries = countries.slice(0, MAX_QUESTIONS);
  number = 0;
  rightCount = 0;
  startPoints();
  newQuestion();
}

/** Stops the time of the question, when the user leaves the test. */
export const stopQuiz = stopTimer;

/** Calls the function with the number of right answers and of questions at the end of each test. */
export function onEnd(show) {
  showEnd = show;
}

function showNext() {
  if (number < countries.length) newQuestion();
  else showEnd(rightCount, countries.length);
}

/** Returns what to say after the answer with an option, or without one when the time runs out. */
function resultText(index) {
  const texts = getTexts();
  const isTimeUp = index === undefined;
  const isRight = options[index] === answer;
  if (type === "capital") {
    const capital = getCapital(answer);
    if (isTimeUp) return texts.quizCapitalTimeUp(capital);
    return isRight ? texts.quizCapitalRight(capital) : texts.quizCapitalWrong(capital);
  }
  if (isTimeUp) return texts.quizTimeUp(getName(answer));
  if (isRight) return texts.quizRight(getName(answer));
  return type === "flag" ? texts.quizFlagWrong(getName(options[index])) : texts.quizWrong(getName(answer));
}

/**
 * Ends the question with the chosen option, or without one when the time runs out.
 * Plays the sound of the answer. Marks the right country, and the chosen one if it is another.
 */
function finish(index) {
  stopTimer();
  const isRight = options[index] === answer;
  if (isRight) {
    rightCount += 1;
    playRight();
  } else playWrong();
  if (!isRight && index !== undefined) buttons[index].dataset.mark = "wrong";
  buttons[options.indexOf(answer)].dataset.mark = "right";
  result.textContent = resultText(index);
  if (type === "flag") {
    options.forEach((country, place) => {
      buttons[place].firstChild.alt = getTexts().flagOf(getName(country));
    });
  }
  scoreAnswer(isRight, DIFFICULTIES[difficulty].points, DIFFICULTIES[difficulty].rowPoints);
  if (type !== "capital") recordAnswer(answer.code, isRight);
  if (number === countries.length) next.textContent = getTexts().quizSeeEnd;
  next.hidden = false;
  next.focus();
  for (const button of buttons) button.disabled = true;
}

buttons.forEach((button, index) => button.addEventListener("click", () => finish(index)));
next.addEventListener("click", showNext);
