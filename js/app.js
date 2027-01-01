import { onRestore } from "./backup.js";
import { onContinentChoices, renderContinentTiles } from "./continents.js";
import { COUNTRIES } from "./countries.js";
import { DIFFICULTIES } from "./difficulty.js";
import { flip, showSide } from "./flip.js";
import { preload, showImage } from "./images.js";
import { getLanguage, getTexts, translate } from "./language.js";
import { showPoints } from "./points.js";
import { onProfile, showProfile } from "./profile-window.js";
import { getFlags, isLevelOpen, openLevel, showFlags, showLevel } from "./progress.js";
import { countQuestions, onEnd, startQuiz, stopQuiz } from "./quiz.js";
import { isSearchOpen, onChoose, onClose, openSearch } from "./search.js";
import { SPANISH } from "./spanish.js";
import { onSwipe, slide } from "./slide.js";
import { isTimerOn } from "./timer.js";
import { wikipediaUrl } from "./wikipedia.js";
import { showWorld } from "./world-map.js";
import "./pwa.js";
import "./theme.js";
import "./version.js";

const home = document.getElementById("home");
const learnButton = document.getElementById("learn-button");
const learnChoice = document.getElementById("learn-choice");
const learnChoiceTitle = document.getElementById("learn-choice-title");
const learnContinents = document.getElementById("learn-continents");
const learnFlagOptions = document.getElementById("learn-flags");
const learnCount = document.getElementById("learn-count");
const learnStartCount = document.getElementById("learn-start-count");
const learnStartButton = document.getElementById("learn-start-button");
const learnChoiceYourFlagsButton = document.getElementById("learn-choice-your-flags-button");
const learn = document.getElementById("learn");
const quizTypes = document.getElementById("quiz-types");
const quizTypesTitle = document.getElementById("quiz-types-title");
const quizContinentTiles = document.getElementById("quiz-continents");
const quizFlagOptions = document.getElementById("quiz-flags");
const quizLimits = document.getElementById("quiz-limits");
const quizDifficulty = document.getElementById("quiz-difficulty");
const quizDifficultyTitle = document.getElementById("quiz-difficulty-title");
const difficultyButtons = [...document.querySelectorAll("[data-difficulty]")];
const quizTypeButtons = {
  country: document.getElementById("quiz-country-button"),
  flag: document.getElementById("quiz-flag-button"),
  capital: document.getElementById("quiz-capital-button"),
};
const quizYourFlagsButton = document.getElementById("quiz-your-flags-button");
const quiz = document.getElementById("quiz");
const quizEnd = document.getElementById("quiz-end");
const quizEndTitle = document.getElementById("quiz-end-title");
const quizButton = document.getElementById("quiz-button");
const version = document.getElementById("version");
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const menuHomeButton = document.getElementById("menu-home-button");
const flags = document.getElementById("flags");
const flagsTitle = document.getElementById("flags-title");
const flagsButton = document.getElementById("flags-button");
const flagsRule = document.getElementById("flags-rule");
const flagsViews = document.getElementById("flags-views");
const progress = document.getElementById("progress");
const flagsGroups = document.getElementById("flags-groups");
const world = document.getElementById("world");
const searchButton = document.getElementById("search-button");
const filterButton = document.getElementById("filter-button");
const filterName = document.getElementById("filter-name");
const learnAllKnown = document.getElementById("learn-all-known");
const learnYourFlagsButton = document.getElementById("learn-your-flags-button");
const countryBrowser = document.getElementById("country-browser");
const flipHint = document.getElementById("flip-hint");
const card = document.querySelector(".card");
const flag = document.getElementById("flag");
const countryName = document.getElementById("country-name");
const countryContinent = document.getElementById("country-continent");
const countryCapital = document.getElementById("country-capital");
const countryPopulation = document.getElementById("country-population");
const populationYear = document.getElementById("population-year");
const countryLanguage = document.getElementById("country-language");
const countryReligion = document.getElementById("country-religion");
const countryCurrency = document.getElementById("country-currency");
const countryHdi = document.getElementById("country-hdi");
const hdiYear = document.getElementById("hdi-year");
const countryGdp = document.getElementById("country-gdp");
const gdpYear = document.getElementById("gdp-year");
const cardFront = document.getElementById("card-front");
const cardBack = document.getElementById("card-back");
const mapButton = document.getElementById("map-button");
const flagButton = document.getElementById("flag-button");
const mapCountryName = document.getElementById("map-country-name");
const countryArticle = document.getElementById("country-article");
/** The elements that show one person: the prefix is the same in all their ids. */
function personSlot(prefix, item = prefix) {
  return {
    item: document.getElementById(item),
    photo: document.getElementById(`${prefix}-photo`),
    space: document.getElementById(`${prefix}-photo-space`), // Not for the second head of state.
    name: document.getElementById(`${prefix}-name`),
  };
}
// The second person of each office is only for Andorra's co-princes and San Marino's Captains Regent.
const headOfStateOffice = {
  label: document.getElementById("head-of-state-label"),
  slots: [personSlot("head-of-state"), personSlot("second-head-of-state")],
};
const leaderOffice = {
  label: document.getElementById("president-label"),
  slots: [personSlot("president", "country-president"), personSlot("second-leader")],
};
// One entry per kind of famous person, in the order shown.
const famousSlots = [
  ["sportsperson", "sportsperson"],
  ["movieStar", "movie-star"],
  ["famousPerson", "famous-person"],
].map(([role, id]) => ({
  role,
  label: document.getElementById(`${id}-label`),
  item: document.getElementById(id),
  photo: document.getElementById(`${id}-photo`),
  name: document.getElementById(`${id}-name`),
}));
const countryMap = document.getElementById("country-map");
const countryMapShape = document.getElementById("country-map-shape");
const countryMapNames = document.getElementById("country-map-names");
const languagesKey = document.getElementById("languages-key");
const languagesMap = document.getElementById("languages-map");
const languagesMapShape = document.getElementById("languages-map-shape");
const religionsMap = document.getElementById("religions-map");
const religionsMapShape = document.getElementById("religions-map-shape");
const religionsKey = document.getElementById("religions-key");
const territoriesSection = document.getElementById("territories");
const territoriesList = document.getElementById("territories-list");
const sameFlagTitle = document.getElementById("same-flag-title");
const sameFlagList = document.getElementById("same-flag-list");

const createFormats = (locale) => ({
  population: new Intl.NumberFormat(locale),
  hdi: new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
  gdp: new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }),
  share: new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }),
});

const FORMATS = { en: createFormats("en-US"), es: createFormats("es-ES") };

let quizType = "country"; // The type of the last test, or of the one whose difficulty is being chosen.
let quizDifficultyName = "medium"; // The difficulty of the last test, one of DIFFICULTIES.
let quizContinents = []; // The continents of the quiz. The list is empty for all of them.
let quizFlags = "toLearn"; // The flags of the quiz: "all", "toLearn" or "learned".
let currentIndex = 0;
let continents = []; // The continents that filter the cards. The list is empty for all of them.
let learnFlags = "toLearn"; // The flags on the cards: "all", "toLearn" or "learned".

const TAP_DISTANCE = 10; // px a press can move and still turn the card

/** Shows a figure with its year, or that there is no data when the figure is null. */
function renderFigure(figure, yearLabel, format, value, year) {
  const hasData = value !== null;
  figure.textContent = hasData ? format.format(value) : getTexts().noData;
  yearLabel.textContent = hasData ? year : "";
  yearLabel.hidden = !hasData;
}

/** Writes a name as a link to the Wikipedia article of a person, a territory or a country, in a new tab. */
function setNameLink(span, person, name) {
  span.textContent = "";
  if (!person) return;
  const link = document.createElement("a");
  link.href = wikipediaUrl(person, getLanguage());
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = name;
  link.setAttribute("aria-label", `${name} ${getTexts().newTab}`);
  span.append(link);
}

/** Shows the people who share an office: their title, and a photo and the name of each one. Without an office, nothing. */
function renderOffice({ label, slots }, office) {
  const [first] = office?.people ?? [];
  const spanishTitle = getLanguage() === "es" && SPANISH.titleOf[first?.name];
  label.hidden = !office;
  label.textContent = office ? spanishTitle || translate("title", office.title) : "";
  slots.forEach((slot, index) => {
    const person = office?.people[index];
    const name = person && translate("leaderName", person.name);
    slot.item.hidden = !person;
    setNameLink(slot.name, person, name);
    slot.photo.hidden = !person?.photo;
    if (slot.space) slot.space.hidden = Boolean(!person || person.photo);
    slot.photo.alt = person?.photo ? getTexts().photoOf(name) : "";
    if (person?.photo) showImage(slot.photo, person.photo);
    else slot.photo.removeAttribute("src");
  });
}

/** Shows the head of state, or Andorra's two, unless the head of government is also the head of state. */
function renderHeadOfState({ headOfState }) {
  renderOffice(headOfStateOffice, headOfState);
}

/** Shows who leads the government. */
function renderLeader({ leader }) {
  renderOffice(leaderOffice, leader);
}

/** Shows the famous people of the country, if it has any: a label, a photo and a name each. */
function renderFamous({ famous = [] }) {
  famousSlots.forEach((slot) => {
    const person = famous.find(({ role }) => role === slot.role);
    slot.label.hidden = !person;
    slot.item.hidden = !person;
    if (!person) {
      setNameLink(slot.name);
      slot.photo.alt = "";
      slot.photo.removeAttribute("src");
      return;
    }
    const name = translate("famousName", person.name);
    setNameLink(slot.name, person, name);
    slot.photo.alt = getTexts().photoOf(name);
    showImage(slot.photo, person.photo);
  });
}

/** Fills the key of a map: a swatch of its CSS colours and a text per line. */
function renderKey(list, lines) {
  list.replaceChildren(
    ...lines.map(({ colours, text }) => {
      const item = document.createElement("li");
      const swatch = document.createElement("span");
      swatch.className = `swatch colours-${colours.length}`;
      colours.forEach((colour, index) => swatch.style.setProperty(`--swatch-${index + 1}`, `var(${colour})`));
      const label = document.createElement("span");
      label.textContent = text;
      item.append(swatch, label);
      return item;
    }),
  );
}

/** Shows the map of peoples by language, and its key. */
function renderPeoples({ name, peoples }) {
  languagesMapShape.setAttribute("href", `${peoples.map}#languages`);
  const lines = peoples.key.map(({ colours, text }) => ({
    colours: colours.map((colour) => `--lang-${colour}`),
    text: translate("languageKey", text),
  }));
  renderKey(languagesKey, lines);
  languagesMap.setAttribute("aria-label", getTexts().languagesMapOf(translate("name", name), lines.map(({ text }) => text)));
}

/** Shows the map of the religions of the country, and its key. */
function renderReligions({ name, religions }) {
  religionsMapShape.setAttribute("href", `${religions.map}#religions`);
  const { share: format } = FORMATS[getLanguage()];
  const lines = religions.key.map((entry) => ({
    colours: entry.religions.map((religion) => `--religion-${religion.name.toLowerCase().replaceAll(" ", "-")}`),
    text: getTexts().religionsLine(
      entry.place && translate("area", entry.place),
      entry.religions.map((religion) => ({
        name: translate("religion", religion.name),
        share: religion.share === undefined ? "" : format.format(religion.share / 100),
      })),
    ),
  }));
  renderKey(religionsKey, lines);
  religionsMap.setAttribute("aria-label", getTexts().religionsMapOf(translate("name", name), lines.map(({ text }) => text)));
}

/** Makes the list item of a territory: its flag, if it has one of its own, and its name. */
function createTerritory(territory) {
  const name = translate("name", territory.name);
  const item = document.createElement("li");
  if (territory.flag) {
    const flag = document.createElement("img");
    flag.src = territory.flag;
    flag.alt = getTexts().flagOf(name);
    item.append(flag);
  }
  const label = document.createElement("span");
  setNameLink(label, territory, name);
  item.append(label);
  return item;
}

/** Shows the territories of the country, if it has any: first those with their own flag, and then the others. */
function renderTerritories({ code, territories = [] }) {
  const sorted = [...territories].sort((a, b) =>
    translate("name", a.name).localeCompare(translate("name", b.name), getLanguage()),
  );
  const sameFlag = sorted.filter(({ flag }) => !flag);
  territoriesSection.hidden = territories.length === 0;
  territoriesList.replaceChildren(...sorted.filter(({ flag }) => flag).map(createTerritory));
  sameFlagTitle.hidden = sameFlag.length === 0;
  sameFlagTitle.textContent = getTexts().sameFlag[code] ?? "";
  sameFlagList.hidden = sameFlag.length === 0;
  sameFlagList.replaceChildren(...sameFlag.map(createTerritory));
}

/** The name of a territory with that of its country, as on the maps: "French Guiana (France)". */
function nameWithCountry(territory) {
  const country = COUNTRIES.find(({ territories = [] }) => territories.some(({ name }) => name === territory));
  return `${translate("name", territory)} (${translate("name", country.name)})`;
}

/** Fills the back of the card. */
function renderMap(country) {
  const language = getLanguage();
  const texts = getTexts();
  const name = translate("name", country.name);
  const neighbours = country.neighbours.map((neighbour) => translate("name", neighbour));
  neighbours.sort((a, b) => a.localeCompare(b, language));
  const borderTerritories = (country.borderTerritories ?? []).map(nameWithCountry);
  mapCountryName.textContent = name;
  setNameLink(countryArticle, country, getTexts().readMore);
  countryMapShape.setAttribute("href", `${country.map}#map`);
  countryMapNames.setAttribute("href", `${country.map}#names-${language}`);
  countryMap.setAttribute("aria-label", texts.mapOf(name, [...neighbours, ...borderTerritories]));
  renderHeadOfState(country);
  renderLeader(country);
  renderFamous(country);
  renderPeoples(country);
  renderReligions(country);
  renderTerritories(country);
}

/** Says whether the country is in one of some continents. The list is empty for all of them. */
const isIn = ({ continent }, chosen) => chosen.length === 0 || chosen.includes(continent);

/** Says whether the country is in one of the chosen continents of Learn. */
const isShown = (country) => isIn(country, continents);

/** The countries that the arrows go through: those of the chosen continents and flags. */
const getToLearn = () => getFlags(learnFlags).filter(isShown);

/**
 * The index of the next country to learn, or of the previous one with step -1. After the last one comes the first one.
 * If there is no other, it is -1.
 */
function indexAfter(step) {
  const toLearn = new Set(getToLearn());
  for (let count = 1; count < COUNTRIES.length; count += 1) {
    const index = (currentIndex + step * count + COUNTRIES.length * count) % COUNTRIES.length;
    if (toLearn.has(COUNTRIES[index])) return index;
  }
  return -1;
}

/** Shows the continent that filters the cards, or how many there are. */
function renderFilter() {
  const [first = ""] = continents;
  const name = continents.length > 1 ? getTexts().continentCount(continents.length) : first && translate("continent", first);
  filterButton.hidden = continents.length === 0;
  filterName.textContent = name;
  filterButton.setAttribute("aria-label", getTexts().removeFilter(name));
}

/** Shows the card, or the text and the button that take its place when there is no country left to learn. */
function showCard(isCard) {
  countryBrowser.hidden = !isCard;
  flipHint.hidden = !isCard;
  learnAllKnown.hidden = isCard;
  learnYourFlagsButton.hidden = isCard;
}

/** Says why there are no flags for the chosen continents and kind of flags. */
function emptyText(chosen, which) {
  const texts = getTexts();
  if (which === "learned") return texts.noLearned;
  if (chosen.length > 1) return texts.allKnownInThese;
  return chosen.length === 1 ? texts.quizAllKnownIn(translate("continent", chosen[0])) : texts.quizAllKnown;
}

function showAllKnown() {
  learnAllKnown.textContent = emptyText(continents, learnFlags);
  showCard(false);
  renderFilter();
  learnAllKnown.focus(); // The arrows are hidden now.
}

function render() {
  showCard(true);
  const country = COUNTRIES[currentIndex];
  const texts = getTexts();
  const formats = FORMATS[getLanguage()];
  const name = translate("name", country.name);
  showImage(flag, country.flag);
  flag.alt = texts.flagOf(name);
  countryName.textContent = name;
  countryCapital.textContent = translate("capital", country.capital);
  countryContinent.textContent = translate("continent", country.continent);
  countryPopulation.textContent = formats.population.format(country.population);
  populationYear.textContent = texts[country.populationSource](country.populationYear);
  countryLanguage.textContent = translate("language", country.language);
  countryReligion.textContent = translate("religion", country.religion);
  countryCurrency.textContent = `${translate("currency", country.currency)} (${country.currencyCode})`;
  renderFigure(countryHdi, hdiYear, formats.hdi, country.hdi, country.hdiYear);
  renderFigure(countryGdp, gdpYear, formats.gdp, country.gdpPerCapita, country.gdpYear);
  showLevel(country.code);
  renderFilter();
  renderMap(country);
  preload([1, -1].map(indexAfter).filter((index) => index !== -1).map((index) => COUNTRIES[index].flag));
}

function showMap() {
  flip(cardBack, cardFront, 1);
  flagButton.focus({ preventScroll: true });
}

function showFlag() {
  flip(cardFront, cardBack, -1);
  mapButton.focus({ preventScroll: true });
}

/**
 * Turns the card over after a tap or a click anywhere on it. The buttons turn it themselves, links open instead,
 * and the button of the level opens its window.
 */
function turnCard(event) {
  const start = pressStart;
  pressStart = null;
  if (event.target.closest(".flip-button, a")) return;
  if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > TAP_DISTANCE) return;
  if (event.target.closest(".level-button")) {
    openLevel(COUNTRIES[currentIndex].code, showLevel);
    return;
  }
  // The focus stays where it is: moving it to the hidden button would show it.
  if (cardBack.inert) flip(cardBack, cardFront, 1);
  else flip(cardFront, cardBack, -1);
}

/** Writes the number of flags of each continent, and of each kind of flags in the chosen continents. */
function renderChoice(continentTiles, flagOptions, chosen, which) {
  const flags = getFlags(which);
  for (const label of continentTiles.querySelectorAll("label")) {
    const { value } = label.querySelector("input");
    label.querySelector("small").textContent = flags.filter(({ continent }) => !value || continent === value).length;
  }
  for (const label of flagOptions.querySelectorAll("label")) {
    const { value } = label.querySelector("input");
    label.querySelector("strong").textContent = getFlags(value).filter((country) => isIn(country, chosen)).length;
  }
}

/** Shows the last choice of a menu of continents and flags, in the current language. */
function showChoice(continentTiles, flagOptions, chosen, which) {
  renderContinentTiles(continentTiles, chosen);
  for (const input of flagOptions.querySelectorAll("input")) input.checked = input.value === which;
}

/** Says how many flags the choice has. Without any, it says why and offers Your flags instead of the cards. */
function renderLearnChoice() {
  const count = getToLearn().length;
  renderChoice(learnContinents, learnFlagOptions, continents, learnFlags);
  learnCount.textContent = count === 0 ? emptyText(continents, learnFlags) : getTexts().flagCount(count);
  learnStartCount.textContent = getTexts().flagCount(count);
  learnCount.classList.toggle("empty", count === 0);
  learnStartButton.hidden = count === 0;
  learnChoiceYourFlagsButton.hidden = count !== 0;
}

/** Shows the continents and the flags to choose from, before the cards. */
function showLearnChoice() {
  showChoice(learnContinents, learnFlagOptions, continents, learnFlags);
  renderLearnChoice();
  home.hidden = true;
  version.hidden = true;
  learnChoice.hidden = false;
  learnChoiceTitle.focus();
}

/** Shows the cards of the choice. */
function showLearn() {
  learnChoice.hidden = true;
  learn.hidden = false;
  showSide(cardFront, cardBack);
  if (!getToLearn().includes(COUNTRIES[currentIndex])) {
    const next = indexAfter(1);
    if (next === -1) {
      showAllKnown();
      return;
    }
    currentIndex = next;
  }
  render();
}

/** Says how long each type of test is. Without flags to ask for, it says why and offers Your flags instead of their types. */
function renderQuizTypes() {
  const texts = getTexts();
  renderChoice(quizContinentTiles, quizFlagOptions, quizContinents, quizFlags);
  for (const [type, button] of Object.entries(quizTypeButtons)) {
    const questions = countQuestions(type, quizContinents, quizFlags);
    button.querySelector("small").textContent = texts.questionCount(questions);
    button.hidden = questions === 0;
  }
  const flagQuestions = countQuestions("flag", quizContinents, quizFlags);
  const isEmpty = flagQuestions === 0;
  quizLimits.textContent = isEmpty ? emptyText(quizContinents, quizFlags) : texts.questionCount(flagQuestions);
  quizLimits.classList.toggle("empty", isEmpty);
  quizYourFlagsButton.hidden = !isEmpty;
}

/** Shows the continents, the flags and the types of test to choose from. */
function showQuizTypes() {
  showChoice(quizContinentTiles, quizFlagOptions, quizContinents, quizFlags);
  renderQuizTypes();
  showPoints();
  home.hidden = true;
  version.hidden = true;
  quizEnd.hidden = true;
  quizTypes.hidden = false;
  quizTypesTitle.focus();
}

/** Shows the difficulties of a type of test to choose from, with their rules. */
function showDifficulties(type) {
  quizType = type;
  const texts = getTexts();
  const [title, countRules] = {
    country: [texts.quizTypeCountry, texts.quizCountryRules],
    flag: [texts.quizTypeFlag, texts.quizRules],
    capital: [texts.quizTypeCapital, texts.quizCapitalRules],
  }[type];
  quizDifficultyTitle.textContent = title;
  for (const button of difficultyButtons) {
    const { difficulty } = button.dataset;
    const { seconds, points } = DIFFICULTIES[difficulty];
    const rules = [countRules[difficulty], texts.quizTimePoints(isTimerOn() && seconds, points)];
    button.querySelector("small").textContent = rules.join("\n"); // The stylesheet keeps the two lines.
  }
  quizTypes.hidden = true;
  quizDifficulty.hidden = false;
  quizDifficultyTitle.focus();
}

/** Starts a test. After the last flag, "Play again" has none to ask for. */
function showQuiz(type, difficulty) {
  if (countQuestions(type, quizContinents, quizFlags) === 0) {
    showQuizTypes();
    return;
  }
  quizType = type;
  quizDifficultyName = difficulty;
  quizTypes.hidden = true;
  quizDifficulty.hidden = true;
  quizEnd.hidden = true;
  quiz.hidden = false;
  startQuiz(type, quizContinents, quizFlags, difficulty);
}

/** Shows the result of a test. */
function showQuizEnd(right, questions) {
  quiz.hidden = true;
  quizEnd.hidden = false;
  quizEndTitle.textContent = getTexts().quizEnd(right, questions);
  quizEndTitle.focus();
}

function showMenu() {
  home.hidden = true;
  version.hidden = true;
  menu.hidden = false;
  menuHomeButton.focus();
}

/** Shows the flags in the chosen view: the list, or the world map. */
function showFlagsView() {
  const isMap = flagsViews.querySelector(":checked").value === "map";
  flagsRule.hidden = isMap; // The map has its own.
  progress.hidden = isMap; // So are these numbers.
  flagsGroups.hidden = isMap;
  world.hidden = !isMap;
  if (isMap) showWorld();
  else showFlags();
}

/** Shows the level of every flag, from the top of the screen. */
function showFlagsScreen() {
  home.hidden = true;
  version.hidden = true;
  learnChoice.hidden = true;
  learn.hidden = true;
  quizTypes.hidden = true;
  flags.hidden = false;
  showFlagsView();
  flagsTitle.focus({ preventScroll: true });
  document.body.scrollTop = 0; // The body scrolls on this screen, and it keeps the place of the home screen.
}

function showHome() {
  flags.hidden = true;
  learnChoice.hidden = true;
  learn.hidden = true;
  menu.hidden = true;
  quizTypes.hidden = true;
  quizDifficulty.hidden = true;
  quiz.hidden = true;
  quizEnd.hidden = true;
  stopQuiz();
  showProfile();
  home.hidden = false;
  version.hidden = false;
}

/** Shows the home screen of another profile. Learn and the quiz start again, without the choices of the previous one. */
function startProfile() {
  currentIndex = 0;
  continents = [];
  learnFlags = "toLearn";
  quizContinents = [];
  quizFlags = "toLearn";
  showHome();
}

/**
 * Runs an update of the back, and keeps the section in the middle of the window at the same height on the screen.
 * At the end of the page, it keeps the last section.
 */
function keepPlace(update) {
  const top = (section) => section.getBoundingClientRect().top;
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
  const limit = atEnd ? innerHeight : innerHeight / 2;
  // Not the territories, which few countries have, nor the button, below them: the religion, above them, keeps the place.
  const sections = [...cardBack.children].filter((child) => child !== territoriesSection && child !== flagButton);
  const section = sections.findLast((child) => top(child) < limit);
  if (scrollY === 0 || !section) {
    update();
    return;
  }
  const before = top(section);
  update();
  scrollBy({ top: top(section) - before, behavior: "instant" });
}

function move(step) {
  const next = indexAfter(step);
  if (next === -1) {
    // The last country to learn stays, until the user knows it too.
    if (getToLearn().length === 0) showAllKnown();
    return;
  }
  currentIndex = next;
  slide(card, step, () => {
    const onFront = cardBack.inert;
    // Stay on the same side, and end a turn that is still running: it would change the measures.
    showSide(onFront ? cardFront : cardBack, onFront ? cardBack : cardFront);
    if (onFront) render();
    else keepPlace(render);
  });
}

/** Shows the front of a country's card, from the top of the page. */
function showCountry(code) {
  currentIndex = COUNTRIES.findIndex((country) => country.code === code);
  showSide(cardFront, cardBack);
  render();
  scrollTo({ top: 0, behavior: "instant" });
}

/**
 * Leaves only the cards of some continents, or of all of them if the list is empty. A country of another one gives way
 * to the first one of the choice. A country of these continents stays, even if its flag isn't one of those chosen,
 * because it can be the one that was chosen in the search.
 */
function filterCards(value) {
  continents = value;
  const isCard = !countryBrowser.hidden;
  const [first] = getToLearn();
  if (isCard && isShown(COUNTRIES[currentIndex])) renderFilter();
  else if (first) showCountry(first.code);
  else showAllKnown();
}

learnButton.addEventListener("click", showLearnChoice);
onContinentChoices(learnContinents, (chosen) => {
  continents = chosen;
  renderLearnChoice();
});
learnFlagOptions.addEventListener("change", ({ target }) => {
  learnFlags = target.value;
  renderLearnChoice();
});
learnStartButton.addEventListener("click", showLearn);
document.getElementById("learn-choice-home-button").addEventListener("click", () => {
  showHome();
  learnButton.focus();
});
document.getElementById("home-button").addEventListener("click", showHome);
quizButton.addEventListener("click", showQuizTypes);
onContinentChoices(quizContinentTiles, (chosen) => {
  quizContinents = chosen;
  renderQuizTypes();
});
quizFlagOptions.addEventListener("change", ({ target }) => {
  quizFlags = target.value;
  renderQuizTypes();
});
for (const [type, button] of Object.entries(quizTypeButtons)) {
  button.addEventListener("click", () => showDifficulties(type));
}
for (const button of difficultyButtons) {
  button.addEventListener("click", () => showQuiz(quizType, button.dataset.difficulty));
}
document.getElementById("quiz-again-button").addEventListener("click", () => showQuiz(quizType, quizDifficultyName));
onEnd(showQuizEnd);
for (const id of ["quiz-types-home-button", "quiz-difficulty-home-button", "quiz-home-button", "quiz-end-home-button"]) {
  document.getElementById(id).addEventListener("click", () => {
    showHome();
    quizButton.focus();
  });
}
searchButton.addEventListener("click", () => openSearch(continents));
onChoose(showCountry);
onClose(filterCards);
filterButton.addEventListener("click", () => {
  filterCards([]);
  searchButton.focus(); // The filter button is hidden now.
});
for (const button of [flagsButton, learnChoiceYourFlagsButton, learnYourFlagsButton, quizYourFlagsButton]) {
  button.addEventListener("click", showFlagsScreen);
}
flagsViews.addEventListener("change", showFlagsView);
document.getElementById("flags-home-button").addEventListener("click", () => {
  showHome();
  flagsButton.focus();
});
menuButton.addEventListener("click", showMenu);
menuHomeButton.addEventListener("click", () => {
  showHome();
  menuButton.focus();
});
// Where the last press on the card started, to tell a tap from a swipe, a drag or a text selection.
let pressStart = null;
card.addEventListener("pointerdown", (event) => {
  if (event.isPrimary) pressStart = { x: event.clientX, y: event.clientY };
});
card.addEventListener("click", turnCard);
mapButton.addEventListener("click", showMap);
flagButton.addEventListener("click", showFlag);
document.getElementById("prev").addEventListener("click", () => move(-1));
document.getElementById("next").addEventListener("click", () => move(1));
onSwipe(card, move);

showProfile();
onProfile(startProfile);
onRestore(showHome);

document.addEventListener("keydown", (event) => {
  if (learn.hidden || isSearchOpen() || isLevelOpen()) return;
  // Leave browser shortcuts such as Alt+Left (back) alone.
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
});
