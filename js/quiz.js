import { COUNTRIES } from "./countries.js";
import { showImage } from "./images.js";
import { getTexts, translate } from "./language.js";
import { scoreAnswer, showPoints, startPoints } from "./points.js";
import { recordAnswer } from "./progress.js";
import { playRight, playWrong } from "./sound.js";
import { startTimer, stopTimer } from "./timer.js";

export const QUESTIONS = 10; // In each test.

const numberLabel = document.getElementById("quiz-number");
const question = document.getElementById("quiz-question");
const flag = document.getElementById("quiz-flag");
const optionList = document.getElementById("quiz-options");
const buttons = [...document.querySelectorAll(".quiz-option")];
const result = document.getElementById("quiz-result");
const next = document.getElementById("quiz-next");

let asksFlag = false; // Whether the options are flags instead of names.
let countries = []; // The countries that the test asks for, without repeating any.
let number = 0; // The number of the question, from 1.
let rightCount = 0;
let showEnd = () => {};
let answer = null; // The country of the question. It is kept when going home, so the next one is another.
let options = []; // The countries of the buttons, in the same order.

/** Returns a copy of the items in a random order. */
function shuffle(items) {
  const copy = [...items];
  for (let last = copy.length - 1; last > 0; last -= 1) {
    const other = Math.floor(Math.random() * (last + 1));
    [copy[last], copy[other]] = [copy[other], copy[last]];
  }
  return copy;
}

/** Shows the flag of an option, without saying which country it is. */
function showFlagOption(button, index) {
  const image = document.createElement("img");
  showImage(image, options[index].flag);
  image.alt = getTexts().quizFlagOption(index + 1);
  button.replaceChildren(image);
}

/** Asks for the next country of the test, with three others to choose from. */
function newQuestion() {
  answer = countries[number];
  number += 1;
  const others = shuffle(COUNTRIES.filter((country) => country !== answer));
  options = shuffle([answer, ...others.slice(0, buttons.length - 1)]);
  const texts = getTexts();
  numberLabel.textContent = texts.quizNumber(number, QUESTIONS);
  question.textContent = asksFlag ? texts.quizFlagQuestion(translate("name", answer.name)) : texts.quizQuestion;
  next.textContent = asksFlag ? texts.quizFlagNext : texts.quizNext;
  optionList.classList.toggle("flags", asksFlag);
  flag.hidden = asksFlag;
  if (!asksFlag) {
    showImage(flag, answer.flag);
    flag.alt = texts.quizFlag; // It never names the country.
  }
  buttons.forEach((button, index) => {
    if (asksFlag) showFlagOption(button, index);
    else button.textContent = translate("name", options[index].name);
    button.disabled = false;
    delete button.dataset.mark;
  });
  showPoints();
  result.textContent = "";
  next.hidden = true;
  question.focus();
  startTimer(asksFlag ? buttons.map((button) => button.firstChild) : [flag], () => finish());
}

/** Starts a type of test: "country", to guess the country of a flag, or "flag", to guess the flag of a country. */
export function startQuiz(type) {
  asksFlag = type === "flag";
  countries = shuffle(COUNTRIES.filter((country) => country !== answer)).slice(0, QUESTIONS);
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
  if (number < QUESTIONS) newQuestion();
  else showEnd(rightCount, QUESTIONS);
}

/** Returns what to say without a right answer: the country of the flag shown, or of the flag chosen. */
function wrongText(index) {
  if (index === undefined) return getTexts().quizTimeUp(translate("name", answer.name));
  if (asksFlag) return getTexts().quizFlagWrong(translate("name", options[index].name));
  return getTexts().quizWrong(translate("name", answer.name));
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
  result.textContent = isRight ? getTexts().quizRight(translate("name", answer.name)) : wrongText(index);
  if (asksFlag) {
    buttons.forEach((button, place) => {
      button.firstChild.alt = getTexts().flagOf(translate("name", options[place].name));
    });
  }
  scoreAnswer(isRight);
  recordAnswer(answer.code, isRight);
  if (number === QUESTIONS) next.textContent = getTexts().quizSeeEnd;
  next.hidden = false;
  next.focus();
  for (const button of buttons) button.disabled = true;
}

buttons.forEach((button, index) => button.addEventListener("click", () => finish(index)));
next.addEventListener("click", showNext);
