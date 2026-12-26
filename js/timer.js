import { getTexts } from "./language.js";

const STORAGE_KEY = "flageeks-timer";

const picker = document.getElementById("timer-select");
const time = document.getElementById("quiz-time");
const bar = document.getElementById("quiz-time-bar");

let interval = null;
let total = 0; // The seconds of the question.
let run = 0; // Changes when the timer starts or stops, so that a flag that loads too late doesn't start it.

export const isTimerOn = () => picker.value !== "off";

function showTime(seconds) {
  time.textContent = getTexts().quizSeconds(seconds);
  bar.style.scale = `${seconds / total} 1`;
}

/** Stops counting. The bar stays as it is. */
export function stopTimer() {
  clearInterval(interval);
  run += 1;
  time.hidden = true;
}

/** Shows the seconds of the question, and starts to count when the images have loaded or failed. */
export async function startTimer(images, onTimeUp, limit) {
  stopTimer();
  bar.classList.toggle("off", !isTimerOn());
  if (!isTimerOn()) return;
  const thisRun = run;
  total = limit;
  let seconds = limit;
  time.hidden = false;
  showTime(seconds);
  for (const slide of bar.getAnimations()) slide.finish(); // The bar is full at once.
  await Promise.allSettled(images.map((image) => image.decode()));
  if (run !== thisRun) return;
  interval = setInterval(() => {
    if (document.hidden) return; // The user is looking at something else.
    seconds -= 1;
    showTime(seconds);
    if (seconds === 0) {
      stopTimer();
      onTimeUp();
    }
  }, 1000);
}

// Storage can be blocked: the timer still changes, but isn't remembered.
picker.addEventListener("change", () => {
  try {
    if (picker.value === "off") localStorage.setItem(STORAGE_KEY, "off");
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
});

try {
  if (localStorage.getItem(STORAGE_KEY) === "off") picker.value = "off";
} catch {}
