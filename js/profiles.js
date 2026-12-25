import { getTexts } from "./language.js";

const STORAGE_KEY = "flageeks-profiles";
const FIRST_ID = 1; // The progress from before the profiles. It keeps the storage keys that it had.

/** The drawings at the end of index.html, in the order in which they are shown. The first one is for who hasn't chosen. */
export const AVATARS = [
  "person", "fox", "cat", "panda", "lion", "koala", "frog", "penguin", "owl", "rabbit", "elephant", "octopus",
  "wizard", "wizard-red", "wizard-purple", "wizard-orange", "wizard-green", "wizard-pink",
  "witch", "dragon", "unicorn", "potion", "cauldron", "crystal", "book",
];

let list = [{ id: FIRST_ID, name: "" }];
let next = FIRST_ID + 1; // The id of the next new profile. An id is never used again.
let currentId = FIRST_ID; // Each tab has its own.

const isProfile = ({ id, name }) => Number.isSafeInteger(id) && id >= FIRST_ID && typeof name === "string";

/** Takes the saved list, which can be newer because of another tab. Returns the profile saved as the one in use. */
function loadProfiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved.list.length === 0 || !saved.list.every(isProfile)) return currentId;
    list = saved.list;
    next = Math.max(next, Number.isSafeInteger(saved.next) ? saved.next : 0, ...list.map(({ id }) => id + 1));
    return saved.current;
  } catch {
    return currentId; // Nothing is saved, or storage is blocked.
  }
}

function saveProfiles() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ current: currentId, next, list }));
  } catch {}
}

const isInList = (id) => list.some((profile) => profile.id === id);

export function getProfiles() {
  loadProfiles();
  return list;
}

export const getProfileId = () => currentId;

/** Returns the name of a profile, by default the one in use. The first one has none until the user writes it. */
export function getName(id = currentId) {
  return list.find((profile) => profile.id === id)?.name || getTexts().firstProfile;
}

/** Returns the avatar of a profile, by default the one in use. A newer version can have saved one that isn't here. */
export function getAvatar(id = currentId) {
  const avatar = list.find((profile) => profile.id === id)?.avatar;
  return AVATARS.includes(avatar) ? avatar : AVATARS[0];
}

/** Returns the storage key of the data of a profile. */
export const keyOf = (key, id) => (id === FIRST_ID ? key : `${key}-${id}`);

export function useProfile(id) {
  loadProfiles();
  if (!isInList(id)) return; // Another tab has just deleted it.
  currentId = id;
  saveProfiles();
}

/** Adds a profile and uses it. */
export function addProfile(name, avatar) {
  loadProfiles();
  currentId = next;
  next += 1;
  list = [...list, { id: currentId, name, avatar }];
  saveProfiles();
}

/** Changes the name and the avatar of the profile in use. */
export function editProfile(name, avatar) {
  loadProfiles();
  list = list.map((profile) => (profile.id === currentId ? { ...profile, name, avatar } : profile));
  saveProfiles();
}

/** Removes the profile in use, unless it is the only one, and uses the first one that is left. */
export function removeProfile() {
  loadProfiles();
  const others = list.filter(({ id }) => id !== currentId);
  if (others.length === 0) return;
  list = others;
  currentId = list[0].id;
  saveProfiles();
}

/** Returns the key of the text that says what is wrong with a name, if anything is. A profile can keep its own name. */
export function checkName(name, ownId) {
  if (!name) return "nameEmpty";
  loadProfiles();
  const isSame = ({ id }) => id !== ownId && getName(id).toLowerCase() === name.toLowerCase();
  return list.some(isSame) ? "nameUsed" : undefined;
}

/** Calls the function when another tab changes the profiles, and says whether it has deleted the one in use here. */
export function onProfilesChange(callback) {
  addEventListener("storage", ({ key }) => {
    if (key !== STORAGE_KEY) return;
    loadProfiles();
    const isRemoved = !isInList(currentId);
    if (isRemoved) currentId = list[0].id;
    callback(isRemoved);
  });
}

const savedId = loadProfiles();
currentId = isInList(savedId) ? savedId : list[0].id;
