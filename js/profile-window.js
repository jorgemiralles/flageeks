import { getLanguage, getTexts } from "./language.js";
import { getTotal, removeTotal } from "./points.js";
import {
  addProfile, checkName, getName, getProfileId, getProfiles, onProfilesChange, removeProfile, renameProfile, useProfile,
} from "./profiles.js";
import { countFlags, getLevels, removeLevels } from "./progress.js";

const button = document.getElementById("profile-button");
const buttonName = document.getElementById("profile-name");
const dialog = document.getElementById("profiles");
const title = document.getElementById("profiles-title");
const choice = document.getElementById("profiles-choice");
const profilesList = document.getElementById("profiles-list");
const renameButton = document.getElementById("profile-rename");
const deleteButton = document.getElementById("profile-delete");
const form = document.getElementById("profile-form");
const box = document.getElementById("profile-box");
const error = document.getElementById("profile-error");
const check = document.getElementById("profile-check");

let isNew = false; // Whether the form adds a profile or renames the one in use.
let startAgain = () => {};

/** Shows the profile in use on the home screen. */
export function showProfile() {
  buttonName.textContent = getName();
  button.setAttribute("aria-label", getTexts().profileInUse(getName()));
}

/** Returns the known flags and the points of a profile, as a text. */
function describeProgress(id) {
  const { format } = new Intl.NumberFormat(getLanguage(), { useGrouping: "always" });
  return getTexts().profileProgress(format(countFlags(getLevels(id)).known), format(getTotal(id)));
}

/** Shows one step of the window, and moves the focus into it. */
function showStep(step, text, focused) {
  for (const other of [choice, form, check]) other.hidden = other !== step;
  title.textContent = text;
  if (!dialog.open) dialog.showModal();
  focused.focus();
}

function createProfile({ id }) {
  const item = document.createElement("li");
  const option = document.createElement("button");
  option.type = "button";
  option.className = "profile";
  option.setAttribute("aria-pressed", id === getProfileId());
  option.addEventListener("click", () => {
    useProfile(id);
    finish();
  });
  const name = document.createElement("strong");
  name.textContent = getName(id);
  const progress = document.createElement("span");
  progress.textContent = describeProgress(id);
  option.append(name, " ", progress);
  item.append(option);
  return item;
}

function openProfiles() {
  const texts = getTexts();
  const profiles = getProfiles();
  profilesList.replaceChildren(...profiles.map(createProfile));
  renameButton.textContent = texts.renameProfile(getName());
  deleteButton.textContent = texts.deleteProfile(getName());
  deleteButton.hidden = profiles.length === 1;
  showStep(choice, texts.profiles, profilesList.querySelector("[aria-pressed=true]"));
}

function openForm(isAdding) {
  const texts = getTexts();
  isNew = isAdding;
  box.value = isNew ? "" : getName();
  error.textContent = "";
  showStep(form, isNew ? texts.addProfile : texts.renameProfile(getName()), box);
  box.select();
}

function openCheck() {
  const texts = getTexts();
  document.getElementById("profile-check-progress").textContent = describeProgress(getProfileId());
  document.getElementById("profile-check-text").textContent = texts.deleteWarning(getName());
  // Not the button: a long press on Enter would delete without looking.
  showStep(check, texts.deleteProfile(getName()), check);
}

/** Closes the window, and starts again with the profile in use. */
function finish() {
  dialog.close();
  startAgain();
}

function saveName(event) {
  event.preventDefault();
  const name = box.value.trim().replace(/\s+/g, " ");
  const problem = checkName(name, isNew ? undefined : getProfileId());
  if (problem) {
    error.textContent = getTexts()[problem];
    box.focus();
    return;
  }
  if (isNew) {
    addProfile(name);
    finish();
  } else {
    renameProfile(name);
    dialog.close();
    showProfile();
  }
}

function deleteProfile() {
  const id = getProfileId();
  removeProfile();
  if (getProfileId() !== id) {
    removeLevels(id);
    removeTotal(id);
  }
  finish();
}

/** Sets the function that starts the app again with another profile. */
export function onProfile(start) {
  startAgain = start;
  onProfilesChange((isRemoved) => {
    if (!isRemoved) {
      showProfile();
      return;
    }
    for (const other of document.querySelectorAll("dialog[open]")) other.close();
    startAgain();
  });
}

button.addEventListener("click", openProfiles);
document.getElementById("profile-add").addEventListener("click", () => openForm(true));
renameButton.addEventListener("click", () => openForm(false));
deleteButton.addEventListener("click", openCheck);
form.addEventListener("submit", saveName);
document.getElementById("profile-delete-confirm").addEventListener("click", deleteProfile);
dialog.querySelector(".window-close").addEventListener("click", () => dialog.close());
// The contents cover the whole dialog, so a click on the dialog itself is on the backdrop.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
