import { COUNTRIES } from "./countries.js";
import { showImage } from "./images.js";
import { getLanguage, getTexts, translate } from "./language.js";
import { getProfileId, keyOf } from "./profiles.js";

const STORAGE_KEY = "flageeks-levels";
export const TOP_LEVEL = 3; // The level of the flags that the user knows.

const flagGroups = document.getElementById("flags-groups");
const levelButton = document.getElementById("level-button");
const dialog = document.getElementById("level");
const dialogTitle = document.getElementById("level-title");
const dialogFlag = document.getElementById("level-flag");
const options = [...document.querySelectorAll(".level-option")];

const levelsOf = new Map(); // The levels of each profile, by its id, for when storage is blocked.
let levels = {}; // The level of each flag answered by the profile in use, by the code of its country.
let chosenCode = ""; // The country of the level window.
const collapsed = new Set(); // The groups of the flags screen that are collapsed, until the app is opened again.
let onLevel = () => {}; // Shows the new level where the window was opened.

/** Returns the levels of a profile. The saved ones can be newer because of another tab. Storage can be blocked. */
export function getLevels(id = getProfileId()) {
  try {
    const saved = JSON.parse(localStorage.getItem(keyOf(STORAGE_KEY, id)));
    if (saved !== null && typeof saved === "object") {
      const isLevel = (level) => Number.isInteger(level) && level >= 0 && level <= TOP_LEVEL;
      levelsOf.set(id, Object.fromEntries(Object.entries(saved).filter(([, level]) => isLevel(level))));
    }
  } catch {}
  return levelsOf.get(id) ?? {};
}

function loadLevels() {
  levels = getLevels();
}

function saveLevels() {
  const id = getProfileId();
  levelsOf.set(id, levels);
  try {
    localStorage.setItem(keyOf(STORAGE_KEY, id), JSON.stringify(levels));
  } catch {}
}

/** Deletes the levels of a profile. */
export function removeLevels(id) {
  levelsOf.delete(id);
  try {
    localStorage.removeItem(keyOf(STORAGE_KEY, id));
  } catch {}
}

/** Raises the level of a flag after a right answer, and lowers it after any other. */
export function recordAnswer(code, isRight) {
  loadLevels();
  const level = levels[code] ?? 0;
  levels[code] = isRight ? Math.min(level + 1, TOP_LEVEL) : Math.max(level - 1, 0);
  saveLevels();
}

export function replaceLevels(newLevels) {
  levels = newLevels;
  saveLevels();
}

/** Counts the flags that are known, and those that are being learnt. Countries that the app doesn't have are left out. */
export function countFlags(someLevels) {
  const answered = COUNTRIES.map(({ code }) => someLevels[code]).filter((level) => level !== undefined);
  const known = answered.filter((level) => level === TOP_LEVEL).length;
  return { known, learning: answered.length - known };
}

/** Returns the countries whose flags the user doesn't know yet: the ones that the quiz uses. */
export function getUnknown() {
  return getFlags("toLearn");
}

/** Returns all the countries with "all", those that the user knows with "learned", or the others with "toLearn". */
export function getFlags(which) {
  loadLevels();
  if (which === "all") return COUNTRIES;
  return COUNTRIES.filter(({ code }) => (levels[code] === TOP_LEVEL) === (which === "learned"));
}

/** Returns the countries of each group, in the order of the flags screen. */
function groupFlags() {
  const groups = { learning: [], known: [], new: [] };
  for (const country of COUNTRIES) {
    const level = levels[country.code];
    if (level === undefined) groups.new.push(country);
    else if (level === TOP_LEVEL) groups.known.push(country);
    else groups.learning.push(country);
  }
  return groups;
}

/** Shows the number of flags of each group above the list, and the bar. */
function showProgress() {
  for (const [group, countries] of Object.entries(groupFlags())) {
    document.getElementById(`${group}-count`).textContent = countries.length;
    const part = document.querySelector(`#progress-bar .${group}`);
    part.hidden = countries.length === 0;
    part.style.flexGrow = countries.length;
  }
}

/** Returns the dots of a level, as many full ones as the level. Beside a text that says the same, they have no name. */
function createLevel(level, hasText = false) {
  const dots = document.createElement("span");
  dots.className = "level";
  dots.dataset.level = level;
  if (hasText) dots.setAttribute("aria-hidden", "true");
  else {
    dots.setAttribute("role", "img");
    dots.setAttribute("aria-label", getTexts().level(level, TOP_LEVEL));
  }
  for (let number = 1; number <= TOP_LEVEL; number += 1) {
    const dot = document.createElement("span");
    dot.classList.toggle("on", number <= level);
    dots.append(dot);
  }
  return dots;
}

function createFlag({ code, flag, name }) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.code = code;
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => openLevel(code, updateFlags));
  const image = document.createElement("img");
  image.src = flag;
  image.alt = getTexts().flagOf(translate("name", name));
  const label = document.createElement("span");
  label.textContent = translate("name", name);
  button.append(image, label);
  if (code in levels) button.append(createLevel(levels[code]));
  item.append(button);
  return item;
}

/** Returns the section of a group. Its title is a button that collapses and expands the list of flags. */
function createGroup(group, name, countries) {
  const section = document.createElement("section");
  const title = document.createElement("h2");
  title.className = group;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.textContent = getTexts().flagGroup(name, countries.length);
  title.append(toggle);
  const list = document.createElement("ul");
  list.append(...countries.map(createFlag));
  const showList = () => {
    list.hidden = collapsed.has(group);
    toggle.setAttribute("aria-expanded", !list.hidden);
  };
  toggle.addEventListener("click", () => {
    if (!collapsed.delete(group)) collapsed.add(group);
    showList();
  });
  showList();
  section.append(title, list);
  return section;
}

/** Fills the flags screen with the groups that have flags, each from the lowest level to the highest. */
export function showFlags() {
  loadLevels();
  showProgress();
  const texts = getTexts();
  const names = { learning: texts.learning, known: texts.known, new: texts.newFlags };
  const byLevelAndName = (a, b) =>
    (levels[a.code] ?? 0) - (levels[b.code] ?? 0) ||
    translate("name", a.name).localeCompare(translate("name", b.name), getLanguage());
  flagGroups.replaceChildren(
    ...Object.entries(groupFlags())
      .filter(([, countries]) => countries.length > 0)
      .map(([group, countries]) => createGroup(group, names[group], countries.sort(byLevelAndName))),
  );
}

/** Shows a flag in its new group, and leaves the screen where it was. A collapsed group stays so, and its title gets the focus. */
function updateFlags(code) {
  const top = document.body.scrollTop;
  showFlags();
  const flag = flagGroups.querySelector(`[data-code="${code}"]`);
  const list = flag.closest("ul");
  const target = list.hidden ? list.parentElement.querySelector("h2 button") : flag;
  target.focus({ preventScroll: true });
  document.body.scrollTop = top;
}

/** Shows the level of a country on the button of its card in Learn. */
export function showLevel(code) {
  loadLevels();
  const level = levels[code];
  const label = document.createElement("span");
  label.textContent = getTexts()[level === undefined ? "newFlag" : `level${level}`];
  levelButton.replaceChildren(label);
  if (level !== undefined) levelButton.append(createLevel(level, true));
}

/** Returns the level of an option, or undefined for "New". */
const readLevel = ({ dataset }) => (dataset.level === undefined ? undefined : Number(dataset.level));

/** Opens the window to choose the level of a country. After a choice, it calls the function with the code. */
export function openLevel(code, update) {
  loadLevels();
  chosenCode = code;
  onLevel = update;
  const country = COUNTRIES.find((other) => other.code === code);
  const name = translate("name", country.name);
  dialogTitle.textContent = name;
  showImage(dialogFlag, country.flag);
  dialogFlag.alt = getTexts().flagOf(name);
  for (const option of options) option.setAttribute("aria-pressed", readLevel(option) === levels[code]);
  dialog.showModal();
  options.find((option) => readLevel(option) === levels[code]).focus();
}

export const isLevelOpen = () => dialog.open;

function chooseLevel(level) {
  loadLevels();
  if (level === undefined) delete levels[chosenCode];
  else levels[chosenCode] = level;
  saveLevels();
  dialog.close();
  onLevel(chosenCode);
}

for (const option of options) {
  const level = readLevel(option);
  if (level !== undefined) option.append(createLevel(level, true));
  option.addEventListener("click", () => chooseLevel(level));
}
document.getElementById("level-close").addEventListener("click", () => dialog.close());
// The contents cover the whole dialog, so a click on the dialog itself is on the backdrop.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
