import { COUNTRIES } from "./countries.js";
import { showImage } from "./images.js";
import { getTexts, translate } from "./language.js";
import { playRight, playWrong } from "./sound.js";

const question = document.getElementById("quiz-question");
const flag = document.getElementById("quiz-flag");
const buttons = [...document.querySelectorAll(".quiz-option")];
const result = document.getElementById("quiz-result");
const next = document.getElementById("quiz-next");

let answer = null; // The country of the flag shown. It is kept when going home, so the next flag is another one.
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

/** Shows another random flag, with its country and three others to choose from. */
export function newQuestion() {
  [answer] = shuffle(COUNTRIES.filter((country) => country !== answer));
  const others = shuffle(COUNTRIES.filter((country) => country !== answer));
  options = shuffle([answer, ...others.slice(0, buttons.length - 1)]);
  showImage(flag, answer.flag);
  flag.alt = getTexts().quizFlag; // It never names the country.
  buttons.forEach((button, index) => {
    button.textContent = translate("name", options[index].name);
    button.disabled = false;
    delete button.dataset.mark;
  });
  result.textContent = "";
  next.hidden = true;
  question.focus();
}

/** Plays the sound of the answer. Marks the right country, and the chosen one if it is another. */
function choose(index) {
  const isRight = options[index] === answer;
  const name = translate("name", answer.name);
  if (isRight) playRight();
  else playWrong();
  if (!isRight) buttons[index].dataset.mark = "wrong";
  buttons[options.indexOf(answer)].dataset.mark = "right";
  result.textContent = isRight ? getTexts().quizRight(name) : getTexts().quizWrong(name);
  next.hidden = false;
  next.focus();
  for (const button of buttons) button.disabled = true;
}

buttons.forEach((button, index) => button.addEventListener("click", () => choose(index)));
next.addEventListener("click", newQuestion);
