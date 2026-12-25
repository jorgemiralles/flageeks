import { getLanguage, getTexts } from "./language.js";
import { getTotal, removeTotal } from "./points.js";
import {
  addProfile, AVATARS, checkName, editProfile, getAvatar, getName, getProfileId, getProfiles, onProfilesChange,
  removeProfile, useProfile,
} from "./profiles.js";
import { countFlags, getLevels, removeLevels } from "./progress.js";

const SVG = "http://www.w3.org/2000/svg";

const button = document.getElementById("profile-button");
const buttonAvatar = document.getElementById("profile-avatar");
const buttonName = document.getElementById("profile-name");
const dialog = document.getElementById("profiles");
const title = document.getElementById("profiles-title");
const choice = document.getElementById("profiles-choice");
const profilesList = document.getElementById("profiles-list");
const editButton = document.getElementById("profile-rename");
const deleteButton = document.getElementById("profile-delete");
const form = document.getElementById("profile-form");
const avatarOptions = document.getElementById("avatar-options");
const box = document.getElementById("profile-box");
const error = document.getElementById("profile-error");
const check = document.getElementById("profile-check");

let isNew = false; // Whether the form adds a profile or edits the one in use.
let startAgain = () => {};

const addressOf = (avatar) => `#avatar-${avatar}`;

/** Shows the profile in use on the home screen. */
export function showProfile() {
  buttonAvatar.setAttribute("href", addressOf(getAvatar()));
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

/** Returns the drawing of an avatar. Screen readers get a text from the element that holds it. */
function createAvatar(avatar) {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("class", "avatar");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(SVG, "use");
  use.setAttribute("href", addressOf(avatar));
  svg.append(use);
  return svg;
}

function createAvatarOption(avatar, isChosen) {
  const option = document.createElement("label");
  option.className = "avatar-option";
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "avatar";
  radio.value = avatar;
  radio.checked = isChosen;
  radio.setAttribute("aria-label", getTexts().avatars[avatar]);
  option.append(radio, createAvatar(avatar));
  return option;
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
  option.append(createAvatar(getAvatar(id)), name, " ", progress);
  item.append(option);
  return item;
}

function openProfiles() {
  const texts = getTexts();
  const profiles = getProfiles();
  profilesList.replaceChildren(...profiles.map(createProfile));
  editButton.textContent = texts.editProfile(getName());
  deleteButton.textContent = texts.deleteProfile(getName());
  deleteButton.hidden = profiles.length === 1;
  showStep(choice, texts.profiles, profilesList.querySelector("[aria-pressed=true]"));
}

function openForm(isAdding) {
  const texts = getTexts();
  isNew = isAdding;
  const chosen = isNew ? AVATARS[0] : getAvatar();
  avatarOptions.querySelectorAll(".avatar-option").forEach((option) => option.remove());
  avatarOptions.append(...AVATARS.map((avatar) => createAvatarOption(avatar, avatar === chosen)));
  box.value = isNew ? "" : getName();
  error.textContent = "";
  // Not the name: the keyboard of a phone would cover the avatars.
  showStep(form, isNew ? texts.addProfile : texts.editProfile(getName()), avatarOptions.querySelector(":checked"));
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

function saveProfile(event) {
  event.preventDefault();
  const name = box.value.trim().replace(/\s+/g, " ");
  const problem = checkName(name, isNew ? undefined : getProfileId());
  if (problem) {
    error.textContent = getTexts()[problem];
    box.focus();
    return;
  }
  const avatar = form.elements.avatar.value;
  if (isNew) {
    addProfile(name, avatar);
    finish();
  } else {
    editProfile(name, avatar);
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
editButton.addEventListener("click", () => openForm(false));
deleteButton.addEventListener("click", openCheck);
form.addEventListener("submit", saveProfile);
document.getElementById("profile-delete-confirm").addEventListener("click", deleteProfile);
dialog.querySelector(".window-close").addEventListener("click", () => dialog.close());
// The contents cover the whole dialog, so a click on the dialog itself is on the backdrop.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
