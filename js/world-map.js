import { COUNTRIES } from "./countries.js";
import { getLanguage, getTexts, translate } from "./language.js";
import { getLevels, openLevel, TOP_LEVEL } from "./progress.js";
import { WORLD } from "./world.js";

const GROUPS = ["known", "learning", "new"];
const TOP_ZOOM = 40;
const SMALL_DOT = 1.8; // Radius of the dots in the whole world, in pixels.
const LARGE_DOT = 5.5; // Their largest radius, close up.
const SMALL_COUNTRY = 16; // Countries up to this size are easier to press, in pixels.
const NEAR = 22; // How far from a small country a press on the sea still chooses it, in pixels: half a tap target.
const BESIDE = 11; // The same for a press on a large country.
const DRAG = 10; // A press that moves more than this is a drag, in pixels.

const zone = document.getElementById("world-zone");
const map = document.getElementById("world-map");
const zoomIn = document.getElementById("zoom-in");
const zoomOut = document.getElementById("zoom-out");
const continents = document.getElementById("world-continents");

const shapes = new Map(); // The shape and the dot of each country, by its code.
const rows = new Map(); // The count and the bar of each continent. The whole world is "".
const pointers = new Map(); // The place of each finger, or of the mouse, that is pressing the map.
let whole = [0, 0, ...WORLD.size]; // The part of the map that is seen without zoom: left, top, width and height.
let view = whole; // The part of the map that is seen now.
let chosen = ""; // The chosen continent, or empty for the whole world.
let hasDragged = false;

function createShape(name, attributes) {
  const shape = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attributes)) shape.setAttribute(key, value);
  return shape;
}

function createShapes() {
  for (const { code } of COUNTRIES) {
    const { x, y, path } = WORLD.countries[code];
    shapes.set(code, {
      area: createShape("path", { d: path, "data-country": code }),
      dot: createShape("circle", { cx: x, cy: y, "data-country": code }),
    });
  }
  const all = [...shapes.values()];
  // The dots go last, so that no country covers them.
  map.append(createShape("path", { d: WORLD.other, class: "other" }), ...all.map(({ area }) => area), ...all.map(({ dot }) => dot));
}

const placeName = (continent) => (continent ? translate("continent", continent) : getTexts().wholeWorld);
const isInPlay = (country) => !chosen || country.continent === chosen;

function createRow(continent) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "world-continent";
  input.value = continent;
  input.checked = continent === chosen;
  const name = document.createElement("span");
  name.textContent = placeName(continent);
  const count = document.createElement("small");
  const bar = document.createElement("span");
  bar.className = "world-bar";
  bar.setAttribute("aria-hidden", "true");
  const parts = GROUPS.map((group) => {
    const part = document.createElement("span");
    part.className = group;
    return part;
  });
  bar.append(...parts);
  label.append(input, name, count, bar);
  rows.set(continent, { count, parts });
  return label;
}

function createRows() {
  const names = [...new Set(COUNTRIES.map(({ continent }) => continent))].sort((a, b) =>
    placeName(a).localeCompare(placeName(b), getLanguage()),
  );
  continents.replaceChildren(continents.querySelector("legend"), ...["", ...names].map(createRow));
}

/** Gives each country the colour of its group, and writes the numbers. */
function paint() {
  const levels = getLevels();
  const groupOf = ({ code }) => (levels[code] === undefined ? "new" : levels[code] === TOP_LEVEL ? "known" : "learning");
  for (const country of COUNTRIES) {
    const { area, dot } = shapes.get(country.code);
    const group = isInPlay(country) ? groupOf(country) : "away";
    area.setAttribute("class", group);
    dot.setAttribute("class", group);
  }
  for (const [continent, { count, parts }] of rows) {
    const countries = COUNTRIES.filter((country) => !continent || country.continent === continent);
    const counts = GROUPS.map((group) => countries.filter((country) => groupOf(country) === group).length);
    count.textContent = getTexts().knownOf(counts[0], countries.length);
    counts.forEach((number, index) => {
      parts[index].hidden = number === 0;
      parts[index].style.flexGrow = number;
      if (continent === chosen) document.getElementById(`world-${GROUPS[index]}`).textContent = number;
    });
  }
  map.setAttribute("aria-label", getTexts().worldAlt(placeName(chosen)));
}

const pixel = () => view[2] / map.clientWidth; // How much of the map is in one pixel.

/** Returns the smallest part of the map with the proportions of its zone that has the whole box in its middle. */
function fit([left, top, width, height]) {
  const ratio = map.clientWidth / map.clientHeight;
  const fullWidth = Math.max(width, height * ratio);
  const fullHeight = fullWidth / ratio;
  return [left - (fullWidth - width) / 2, top - (fullHeight - height) / 2, fullWidth, fullHeight];
}

/** Shows a part of the map, without leaving it. The dots have a size on the screen, not on the map. */
function setView([left, top, width, height]) {
  const keep = (value, start, length, size) => Math.min(Math.max(value, start), start + length - size);
  view = [keep(left, whole[0], whole[2], width), keep(top, whole[1], whole[3], height), width, height];
  map.setAttribute("viewBox", view.join(" "));
  const zoom = whole[2] / width;
  const radius = Math.min(LARGE_DOT, SMALL_DOT * zoom ** 0.55);
  const smallest = radius * Math.min(0.8 + (zoom - 1) * 0.4, 1.6); // Fewer dots in the whole world, or they would cover Europe.
  for (const country of COUNTRIES) {
    const { dot } = shapes.get(country.code);
    dot.setAttribute("r", radius * pixel());
    dot.toggleAttribute("hidden", !isInPlay(country) || WORLD.countries[country.code].size / pixel() >= smallest);
  }
  const isWhole = zoom < 1.001;
  map.classList.toggle("zoomed", !isWhole);
  // A disabled button loses the focus, so the other one takes it.
  if (isWhole && document.activeElement === zoomOut) zoomIn.focus();
  zoomOut.disabled = isWhole;
  if (zoom > TOP_ZOOM - 0.001 && document.activeElement === zoomIn) zoomOut.focus();
  zoomIn.disabled = zoom > TOP_ZOOM - 0.001;
}

/** Comes closer, or goes away with a factor below 1, and leaves a point of the map in its place. */
function zoomBy(factor, [x, y] = [view[0] + view[2] / 2, view[1] + view[3] / 2]) {
  const width = Math.min(Math.max(view[2] / factor, whole[2] / TOP_ZOOM), whole[2]);
  const change = width / view[2];
  setView([x - (x - view[0]) * change, y - (y - view[1]) * change, width, view[3] * change]);
}

function showChosen() {
  whole = fit([0, 0, ...WORLD.size]);
  setView(chosen ? fit(WORLD.views[chosen]) : whole);
}

/** Shows the map with the progress of the profile in use. It must be visible, because it depends on its size. */
export function showWorld() {
  if (shapes.size === 0) createShapes();
  createRows();
  paint();
  showChosen();
}

/** Returns the point of the map at a point of the window. */
function toMap({ x, y }) {
  const { left, top } = map.getBoundingClientRect();
  return [view[0] + (x - left) * pixel(), view[1] + (y - top) * pixel()];
}

/** Returns the country at a press. A small one also takes the presses beside it, except those on another small one. */
function findCountry({ target, clientX, clientY }) {
  const [x, y] = toMap({ x: clientX, y: clientY });
  const small = COUNTRIES.filter((country) => isInPlay(country) && WORLD.countries[country.code].size / pixel() <= SMALL_COUNTRY);
  // Dots can cover each other, so a press on one also chooses the nearest.
  const pressed = target.matches("circle, .away") ? undefined : target.dataset.country;
  if (small.some(({ code }) => code === pressed)) return pressed;
  let nearest = pressed;
  let distance = pressed ? BESIDE : NEAR; // Less room when it takes it from a large country than from the sea.
  for (const { code } of small) {
    const country = WORLD.countries[code];
    const other = Math.hypot(country.x - x, country.y - y) / pixel();
    if (other <= distance) [nearest, distance] = [code, other];
  }
  return nearest;
}

/** Returns the middle of the fingers on the map, and how far they are from each other. */
function measure() {
  const [a, b = a] = pointers.values();
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) };
}

map.addEventListener("pointerdown", (event) => {
  if (pointers.size === 0) hasDragged = false;
  if (pointers.size < 2) pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY });
  if (pointers.size === 2) hasDragged = true;
});

// On the window, so that a drag goes on outside the map.
window.addEventListener("pointermove", (event) => {
  const pointer = pointers.get(event.pointerId);
  if (!pointer) return;
  if (Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) > DRAG) hasDragged = true;
  const before = measure();
  pointer.x = event.clientX;
  pointer.y = event.clientY;
  if (!hasDragged) return;
  const after = measure();
  const [x, y] = toMap(before);
  if (before.distance > 0 && after.distance > 0) zoomBy(after.distance / before.distance, [x, y]);
  setView([view[0] - (after.x - before.x) * pixel(), view[1] - (after.y - before.y) * pixel(), view[2], view[3]]);
});
for (const type of ["pointerup", "pointercancel"]) {
  window.addEventListener(type, (event) => pointers.delete(event.pointerId));
}

map.addEventListener("click", (event) => {
  if (hasDragged) return;
  const code = findCountry(event);
  if (code) openLevel(code, paint);
});

zoomIn.addEventListener("click", () => zoomBy(2));
zoomOut.addEventListener("click", () => zoomBy(0.5));
continents.addEventListener("change", ({ target }) => {
  chosen = target.value;
  paint();
  showChosen();
});

// The proportions of the map change with the window. It is not seen on the other screens.
new ResizeObserver(() => {
  if (shapes.size === 0 || map.clientWidth === 0) return;
  const [left, top, width, height] = view;
  const zoom = whole[2] / width;
  whole = fit([0, 0, ...WORLD.size]);
  const newHeight = whole[3] / zoom;
  setView([left + (width - whole[2] / zoom) / 2, top + (height - newHeight) / 2, whole[2] / zoom, newHeight]);
}).observe(zone);
