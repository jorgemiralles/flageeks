import { COUNTRIES } from "./countries.js";
import { showImage } from "./images.js";
import { getTexts, translate } from "./language.js";
import { playRight, playWrong } from "./sound.js";

const question = document.getElementById("quiz-question");
const flag = document.getElementById("quiz-flag");
const optionList = document.getElementById("quiz-options");
const buttons = [...document.querySelectorAll(".quiz-option")];
const result = document.getElementById("quiz-result");
const next = document.getElementById("quiz-next");

let asksFlag = false; // Whether the options are flags instead of names.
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

/** Asks for another random country, with three others to choose from. */
function newQuestion() {
  [answer] = shuffle(COUNTRIES.filter((country) => country !== answer));
  const others = shuffle(COUNTRIES.filter((country) => country !== answer));
  options = shuffle([answer, ...others.slice(0, buttons.length - 1)]);
  const texts = getTexts();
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
  result.textContent = "";
  next.hidden = true;
  question.focus();
}

/** Starts a type of test: "country", to guess the country of a flag, or "flag", to guess the flag of a country. */
export function startQuiz(type) {
  asksFlag = type === "flag";
  newQuestion();
}

/** Returns what to say about a wrong answer: the country of the flag shown, or of the flag chosen. */
function wrongText(index) {
  if (asksFlag) return getTexts().quizFlagWrong(translate("name", options[index].name));
  return getTexts().quizWrong(translate("name", answer.name));
}

/** Plays the sound of the answer. Marks the right country, and the chosen one if it is another. */
function choose(index) {
  const isRight = options[index] === answer;
  if (isRight) playRight();
  else playWrong();
  if (!isRight) buttons[index].dataset.mark = "wrong";
  buttons[options.indexOf(answer)].dataset.mark = "right";
  result.textContent = isRight ? getTexts().quizRight(translate("name", answer.name)) : wrongText(index);
  if (asksFlag) {
    buttons.forEach((button, place) => {
      button.firstChild.alt = getTexts().flagOf(translate("name", options[place].name));
    });
  }
  next.hidden = false;
  next.focus();
  for (const button of buttons) button.disabled = true;
}

buttons.forEach((button, index) => button.addEventListener("click", () => choose(index)));
next.addEventListener("click", newQuestion);
