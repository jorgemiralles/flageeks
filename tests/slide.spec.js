// The most important scenarios in specs/slide/slide.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow, tapCard } from "./helpers.js";

let problems = [];

test.beforeEach(async ({ page }) => {
  problems = [];
  page.on("pageerror", (error) => problems.push(`Page error: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("./");
});

test.afterEach(() => {
  expect(problems).toEqual([]);
});

const name = (page) => page.locator("#country-name");
const ghost = (page) => page.locator(".ghost");

/** Opens Learn and goes to the given country, with no slide running at the end. */
async function startLearning(page, country) {
  await page.locator("#learn-button").click();
  if (country === "Spain") await pressArrow(page, "#next");
  if (country === "Vatican City") await pressArrow(page, "#prev");
  await expect(name(page)).toHaveText(country);
  await expect(ghost(page)).toHaveCount(0);
}

/** Runs an action in the page, freezes the slide to read where each card starts and ends, then finishes it. */
async function captureSlide(page, action) {
  // Pause every animation as it is created, so that slow machines can't miss it.
  await page.evaluate(() => {
    const animate = Element.prototype.animate;
    window.restoreAnimate = () => (Element.prototype.animate = animate);
    Element.prototype.animate = function (...args) {
      const animation = animate.apply(this, args);
      animation.pause();
      return animation;
    };
  });
  await action();
  await expect(ghost(page)).toHaveCount(1);
  const slide = await page.evaluate(() => {
    const read = (card) => {
      const [animation] = card.getAnimations();
      const xs = animation.effect.getKeyframes().map(({ transform }) => new DOMMatrix(transform).m41);
      return { name: card.querySelector("h2").textContent, from: xs[0], to: xs.at(-1), top: card.getBoundingClientRect().top };
    };
    return {
      out: read(document.querySelector(".ghost")),
      in: read(document.querySelector(".card:not(.ghost)")),
    };
  });
  await page.evaluate(() => {
    window.restoreAnimate();
    document.getAnimations().forEach((animation) => animation.finish());
  });
  await expect(ghost(page)).toHaveCount(0);
  return slide;
}

function expectSlide(slide, { current, out, next, from }) {
  expect(slide.out.name).toBe(current);
  expect(Math.sign(slide.out.to - slide.out.from)).toBe(out === "left" ? -1 : 1);
  expect(slide.in.name).toBe(next);
  expect(Math.sign(slide.in.from)).toBe(from === "left" ? -1 : 1);
  expect(slide.in.to).toBe(0);
}

/** Sends a finger movement to the card, from its centre through each [x, y] offset. */
async function touch(page, offsets, { lift = true } = {}) {
  await page.locator("#flag").evaluate((target, { offsets, lift }) => {
    const box = target.getBoundingClientRect();
    const send = (type, [x, y]) =>
      target.dispatchEvent(new PointerEvent(type, {
        bubbles: true,
        pointerId: 2,
        pointerType: "touch",
        isPrimary: true,
        clientX: startX + x,
        clientY: startY + y,
      }));
    const startX = box.x + box.width / 2;
    const startY = box.y + box.height / 2;
    send("pointerdown", [0, 0]);
    offsets.forEach((offset) => send("pointermove", offset));
    if (lift) send("pointerup", offsets.at(-1));
  }, { offsets, lift });
}

const swipeLeft = (page) => touch(page, [[-20, 0], [-60, 2], [-100, 4]]);
const swipeRight = (page) => touch(page, [[20, 0], [60, 2], [100, 4]]);

test("Swiping moves between countries", async ({ page }) => {
  await startLearning(page, "Argentina");
  const left = await captureSlide(page, () => swipeLeft(page));
  expectSlide(left, { current: "Argentina", out: "left", next: "Spain", from: "right" });
  const right = await captureSlide(page, () => swipeRight(page));
  expectSlide(right, { current: "Spain", out: "right", next: "Argentina", from: "left" });
  await swipeRight(page);
  await expect(name(page)).toHaveText("Vatican City");
  await swipeLeft(page);
  await expect(name(page)).toHaveText("Argentina");
});

test("The back of the next card stays at the same section", async ({ page }) => {
  await startLearning(page, "Spain");
  await tapCard(page);
  // The turn changes the measures, so wait until it ends.
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
  const title = page.locator("#religions-title");
  const topOf = (locator) => locator.evaluate((element) => element.getBoundingClientRect().top);
  await title.evaluate((element) => scrollBy(0, element.getBoundingClientRect().top - 100));
  for (const { current, control, next, action } of [
    { current: "Spain", control: "a swipe", next: "Ghana", action: () => swipeLeft(page) },
    // Clicked from the page, because Playwright would scroll to the arrow first.
    { current: "Ghana", control: "the next arrow", next: "Albania", action: () => page.locator("#next").evaluate((arrow) => arrow.click()) },
    { current: "Albania", control: "the arrow key", next: "Andorra", action: () => page.keyboard.press("ArrowRight") },
  ]) {
    await test.step(`${current}, ${control}`, async () => {
      const sectionTop = await topOf(title);
      const cardTop = await topOf(page.locator(".card"));
      const slide = await captureSlide(page, action);
      expectSlide(slide, { current, out: "left", next, from: "right" });
      expect(Math.abs(slide.out.top - cardTop)).toBeLessThanOrEqual(1);
      await expect(page.locator("#map-country-name")).toHaveText(next);
      await expect(title).toBeInViewport();
      await expect(page.locator("#card-front")).toHaveAttribute("inert");
      expect(Math.abs((await topOf(title)) - sectionTop)).toBeLessThanOrEqual(1);
    });
  }
});
