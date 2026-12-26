// Writes js/looks.js: the colours of each flag, to know which ones look alike. The app never uses this file.
//
//     node tools/looks.js  # after a flag is added or changed
//
// It divides each flag in a grid of 12 columns and 8 rows, and keeps the main colour of each part as a letter.
// It draws the flags with the Chromium of the tests. See specs/difficulty/spec.md.
import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
import { COUNTRIES } from "../js/countries.js";

const COLOURS = {
  w: [255, 255, 255], // White.
  k: [0, 0, 0], // Black.
  r: [210, 20, 40], // Red.
  m: [130, 20, 50], // Maroon.
  o: [255, 130, 30], // Orange.
  y: [252, 210, 20], // Yellow.
  g: [0, 130, 70], // Green.
  b: [0, 45, 140], // Blue.
  c: [80, 170, 225], // Light blue.
};

/** Runs in the browser. Returns the letters of a flag, row by row. */
async function readLook({ svg, colours }) {
  const COLUMNS = 12;
  const ROWS = 8;
  const SIZE = 15; // px of each part.
  const image = new Image();
  image.src = `data:image/svg+xml;base64,${svg}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = COLUMNS * SIZE;
  canvas.height = ROWS * SIZE;
  const context = canvas.getContext("2d");
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);

  const distance = (one, other) => one.reduce((sum, value, index) => sum + (value - other[index]) ** 2, 0);
  const closest = (pixel) =>
    Object.keys(colours).reduce((best, letter) =>
      distance(colours[letter], pixel) < distance(colours[best], pixel) ? letter : best,
    );
  let look = "";
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const { data } = context.getImageData(column * SIZE, row * SIZE, SIZE, SIZE);
      const counts = {};
      for (let index = 0; index < data.length; index += 4) {
        const letter = closest([data[index], data[index + 1], data[index + 2]]);
        counts[letter] = (counts[letter] ?? 0) + 1;
      }
      look += Object.keys(counts).reduce((best, letter) => (counts[letter] > counts[best] ? letter : best));
    }
  }
  return look;
}

const browser = await chromium.launch();
const page = await browser.newPage();
const lines = [];
for (const { code, flag } of COUNTRIES) {
  const svg = await readFile(new URL(`../${flag}`, import.meta.url), "base64");
  lines.push(`  ${code}: "${await page.evaluate(readLook, { svg, colours: COLOURS })}",`);
}
await browser.close();
const text = `// The colours of each flag, in a grid of 12 columns and 8 rows, row by row.
// Made by tools/looks.js from the files of the flags: don't edit it by hand.
export const LOOKS = {
${lines.join("\n")}
};
`;
await writeFile(new URL("../js/looks.js", import.meta.url), text);
console.log(`js/looks.js has the colours of ${lines.length} flags.`);
