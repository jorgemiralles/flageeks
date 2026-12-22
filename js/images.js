const preloaded = new Map(); // Keeps the images in memory, so that the browser shows them at once.

/** Loads images before they are needed. */
export function preload(sources) {
  for (const src of sources) {
    if (preloaded.has(src)) continue;
    const image = new Image();
    preloaded.set(src, image);
    image.onerror = () => preloaded.delete(src); // It is tried again the next time.
    image.src = src;
  }
}

/**
 * Shows another image in an <img>. Browsers keep the old picture until the new one has loaded,
 * so the stylesheet hides it while the image has the class "loading".
 */
export function showImage(img, src) {
  // "complete" is still false when the event is from an image that has already been replaced.
  const update = () => img.classList.toggle("loading", !img.complete);
  img.onload = update;
  img.onerror = update; // Without a picture, the alternative text is shown.
  img.src = src;
  update();
}
