import { getLanguage, getTexts } from "./language.js";
import { getTotal, replaceTotal } from "./points.js";
import { getName } from "./profiles.js";
import { countFlags, getLevels, replaceLevels } from "./progress.js";

const MARK = "#backup=";
// Version, points, the countries at level 0, 1, 2 and 3, and how many countries there are.
const CODE = /^1\.(\d{1,15})\.((?:[a-z]{2})*)\.((?:[a-z]{2})*)\.((?:[a-z]{2})*)\.((?:[a-z]{2})*)\.(\d+)$/;

const saveDialog = document.getElementById("save");
const saveText = document.getElementById("save-text");
const saveLink = document.getElementById("save-link");
const saveButtons = document.getElementById("save-buttons");
const copyButton = document.getElementById("copy-button");
const shareButton = document.getElementById("share-button");
const restoreDialog = document.getElementById("restore");
const form = document.getElementById("restore-form");
const box = document.getElementById("restore-box");
const error = document.getElementById("restore-error");
const check = document.getElementById("restore-check");

let found = null; // The progress of the link that is being checked.
let showHome = () => {};

/** Returns the levels and the points as the code of a link. */
function writeCode(levels, points) {
  const codes = Object.keys(levels).sort();
  const groups = [0, 1, 2, 3].map((level) => codes.filter((code) => levels[code] === level).join(""));
  return [1, points, ...groups, codes.length].join(".");
}

/** Returns the levels and the points of a link or a code, or null when it isn't right or whole. */
function readCode(text) {
  const parts = text.trim().split(MARK).at(-1).match(CODE);
  if (!parts) return null;
  const [, points, ...rest] = parts;
  const count = Number(rest.pop());
  const pairs = rest.flatMap((codes, level) => (codes.match(/../g) ?? []).map((code) => [code, level]));
  const levels = Object.fromEntries(pairs);
  const isWhole = pairs.length === count && Object.keys(levels).length === count;
  return isWhole ? { levels, points: Number(points) } : null;
}

function openSave() {
  const texts = getTexts();
  const levels = getLevels();
  const points = getTotal();
  const isEmpty = Object.keys(levels).length === 0 && points === 0;
  saveText.textContent = isEmpty ? texts.saveNothing : texts.saveText(getName());
  saveLink.hidden = isEmpty;
  saveButtons.hidden = isEmpty;
  saveLink.value = new URL(`./${MARK}${writeCode(levels, points)}`, document.baseURI).href;
  copyButton.textContent = texts.copy;
  shareButton.hidden = !navigator.share;
  saveDialog.showModal();
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(saveLink.value);
    copyButton.textContent = getTexts().copied;
  } catch {
    // It isn't allowed: the user can copy the selected link.
    saveLink.focus();
    saveLink.select();
  }
}

/** Shows the box to paste a link, with or without the error. */
function showForm(isWrong) {
  form.hidden = false;
  check.hidden = true;
  error.textContent = isWrong ? getTexts().wrongLink : "";
  if (!restoreDialog.open) restoreDialog.showModal();
  box.focus();
}

function openRestore() {
  box.value = "";
  showForm(false);
}

/** Shows what a link has beside what the device has, or that the link isn't right. */
function checkBackup(text) {
  found = readCode(text);
  if (!found) {
    showForm(true);
    return;
  }
  const { format } = new Intl.NumberFormat(getLanguage(), { useGrouping: "always" });
  const show = (place, levels, points) => {
    const { known, learning } = countFlags(levels);
    document.getElementById(`${place}-known`).textContent = format(known);
    document.getElementById(`${place}-learning`).textContent = format(learning);
    document.getElementById(`${place}-points`).textContent = format(points);
  };
  show("link", found.levels, found.points);
  show("device", getLevels(), getTotal());
  document.getElementById("restore-warning").textContent = getTexts().restoreWarning(getName());
  form.hidden = true;
  check.hidden = false;
  if (!restoreDialog.open) restoreDialog.showModal();
  check.focus(); // Not the button: a long press on Enter would restore without looking.
}

function restore() {
  replaceLevels(found.levels);
  replaceTotal(found.points);
  restoreDialog.close();
  showHome();
  document.getElementById("flags-button").focus();
}

/** Checks the link that opened the app, and takes its code out of the address. */
function openLink() {
  if (!location.hash.startsWith(MARK)) return;
  const code = location.hash;
  history.replaceState(null, "", location.pathname + location.search);
  for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
  showHome();
  box.value = "";
  checkBackup(code);
}

/** Sets the function that shows the home screen, and looks for a link in the address. */
export function onRestore(show) {
  showHome = show;
  addEventListener("hashchange", openLink);
  openLink();
}

document.getElementById("save-button").addEventListener("click", openSave);
document.getElementById("restore-button").addEventListener("click", openRestore);
copyButton.addEventListener("click", copyLink);
shareButton.addEventListener("click", () => {
  navigator.share({ url: saveLink.value }).catch(() => {}); // The user can close the share window.
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkBackup(box.value);
});
document.getElementById("restore-confirm").addEventListener("click", restore);
for (const dialog of [saveDialog, restoreDialog]) {
  dialog.querySelector(".window-close").addEventListener("click", () => dialog.close());
  // The contents cover the whole dialog, so a click on the dialog itself is on the backdrop.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
