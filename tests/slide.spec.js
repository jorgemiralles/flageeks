// One test per scenario in specs/slide/slide.feature, with the same names and values.
import { expect, test } from "@playwright/test";
import { pressArrow } from "./helpers.js";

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
      return { name: card.querySelector("h2").textContent, from: xs[0], to: xs.at(-1) };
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

/** Lifts the finger that touch() left 30 pixels to the left of where it started. */
const liftFinger = (page) =>
  page.locator("#flag").evaluate((target) => {
    const box = target.getBoundingClientRect(); // Already moved along with the card.
    target.dispatchEvent(new PointerEvent("pointerup", {
      bubbles: true,
      pointerId: 2,
      pointerType: "touch",
      isPrimary: true,
      clientX: box.x + box.width / 2,
      clientY: box.y + box.height / 2,
    }));
  });

const swipeLeft = (page) => touch(page, [[-20, 0], [-60, 2], [-100, 4]]);
const swipeRight = (page) => touch(page, [[20, 0], [60, 2], [100, 4]]);

/** How far the card is from its place, in pixels. */
const cardOffset = (page) =>
  page.locator(".card:not(.ghost)").evaluate((card) => new DOMMatrix(getComputedStyle(card).transform).m41);

test("The cards slide in the direction I move", async ({ page }) => {
  for (const { current, control, out, from, next, action } of [
    { current: "Argentina", control: "next arrow", out: "left", from: "right", next: "Spain", action: () => pressArrow(page, "#next") },
    { current: "Spain", control: "previous arrow", out: "right", from: "left", next: "Argentina", action: () => pressArrow(page, "#prev") },
    { current: "Argentina", control: "right arrow key", out: "left", from: "right", next: "Spain", action: () => page.keyboard.press("ArrowRight") },
    { current: "Spain", control: "left arrow key", out: "right", from: "left", next: "Argentina", action: () => page.keyboard.press("ArrowLeft") },
  ]) {
    await test.step(control, async () => {
      await page.goto("./");
      await startLearning(page, current);
      const slide = await captureSlide(page, action);
      expectSlide(slide, { current, out, next, from });
    });
  }
});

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

test("The card follows my finger and goes back after a short swipe", async ({ page }) => {
  await startLearning(page, "Argentina");
  await touch(page, [[-15, 0], [-30, 0]], { lift: false });
  expect(await cardOffset(page)).toBe(-30);
  await expect(name(page)).toHaveText("Argentina");
  await liftFinger(page);
  await expect.poll(() => cardOffset(page)).toBe(0);
  await expect(name(page)).toHaveText("Argentina");
});

test("Scrolling up or down doesn't change the country", async ({ page }) => {
  await startLearning(page, "Argentina");
  await touch(page, [[-6, -20], [-30, -100], [-60, -200]], { lift: false });
  expect(await cardOffset(page)).toBe(0);
  await touch(page, [[-6, -20], [-30, -100], [-60, -200]]);
  expect(await cardOffset(page)).toBe(0);
  await expect(name(page)).toHaveText("Argentina");
});

test("Moving again doesn't wait for the slide to end", async ({ page }) => {
  await startLearning(page, "Vatican City");
  await page.locator("#next").evaluate((button) => {
    button.click();
    button.click();
  });
  await expect(name(page)).toHaveText("Spain");
  await expect(page.locator(".card")).toHaveCount(1);
  expect(await cardOffset(page)).toBe(0);
});

/** Counts the animations started from now on. */
async function countAnimations(page) {
  await page.evaluate(() => {
    window.animationCount = 0;
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      window.animationCount += 1;
      return animate.apply(this, args);
    };
  });
  return () => page.evaluate(() => window.animationCount);
}

test("Opening Learn doesn't slide the card", async ({ page }) => {
  const animations = await countAnimations(page);
  await page.locator("#learn-button").click();
  await expect(name(page)).toHaveText("Argentina");
  expect(await animations()).toBe(0);
  expect(await cardOffset(page)).toBe(0);
});

test("The cards don't slide when my device asks for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await startLearning(page, "Argentina");
  const animations = await countAnimations(page);
  await pressArrow(page, "#next");
  await expect(name(page)).toHaveText("Spain");
  expect(await animations()).toBe(0);
  expect(await cardOffset(page)).toBe(0);
});

/** Opens the app on another kind of device and goes to Argentina. */
async function learnOn(browser, device) {
  const context = await browser.newContext({ isMobile: false, hasTouch: false, ...device });
  const page = await context.newPage();
  page.on("pageerror", (error) => problems.push(`Page error: ${error.message}`));
  await page.goto("./");
  await startLearning(page, "Argentina");
  return page;
}

/** Whether a person can see and touch the element. toBeVisible() doesn't notice clipped elements. */
const isSeen = (page, id) =>
  page.locator(id).evaluate((element) => {
    element.scrollIntoView({ block: "center" });
    const { x, y, width, height } = element.getBoundingClientRect();
    return document.elementFromPoint(x + width / 2, y + height / 2) === element;
  });

const PHONE = { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true };

test("The arrows are hidden only on phones", async ({ browser }) => {
  for (const { device, options, seen } of [
    { device: "phone held upright", options: PHONE, seen: false },
    { device: "phone held sideways", options: { ...PHONE, viewport: { width: 844, height: 390 } }, seen: false },
    { device: "tablet", options: { ...PHONE, viewport: { width: 768, height: 1024 } }, seen: true },
    { device: "desktop computer", options: { viewport: { width: 1280, height: 900 } }, seen: true },
    { device: "desktop computer, small window", options: { viewport: { width: 400, height: 400 } }, seen: true },
  ]) {
    await test.step(device, async () => {
      const page = await learnOn(browser, options);
      expect(await isSeen(page, "#prev")).toBe(seen);
      expect(await isSeen(page, "#next")).toBe(seen);
      await page.context().close();
    });
  }
});

test("Screen readers can still use the arrows on a phone", async ({ browser }) => {
  const page = await learnOn(browser, PHONE);
  // Found by role and name, and activated without a tap, like a screen reader does.
  await page.getByRole("button", { name: "Next country" }).dispatchEvent("click");
  await expect(name(page)).toHaveText("Spain");
});

test("The arrows appear on a phone when I reach them with a keyboard", async ({ browser }) => {
  const page = await learnOn(browser, PHONE);
  expect(await isSeen(page, "#next")).toBe(false);
  await page.locator("#map-button").focus(); // The last control before the arrow.
  await page.keyboard.press("Tab");
  await expect(page.locator("#next")).toBeFocused();
  expect(await isSeen(page, "#next")).toBe(true);
});
