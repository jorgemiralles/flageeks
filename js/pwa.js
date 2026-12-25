import { COUNTRIES } from "./countries.js";

const CACHE = "flageeks"; // The same as PICTURE_CACHE in sw.js.
const DOWNLOADS = 4; // How many maps and photos are saved at the same time.

/** Saves images a few at a time, so the flag on the screen doesn't share the connection with all of them. */
async function saveInTurns(images, save) {
  const left = [...images];
  const saveNext = async () => {
    while (left.length > 0) await save(left.shift()).catch(() => {}); // One that fails doesn't stop the rest.
  };
  await Promise.all(Array.from({ length: DOWNLOADS }, saveNext));
}

/** Saves the flags, maps and photos that aren't saved yet, so they are shown without a connection. */
async function saveImages() {
  const cache = await caches.open(CACHE);
  const save = async (image) => {
    if (!(await cache.match(image))) await cache.add(image);
  };
  // The flags go first, because they are the first thing people see. One that fails doesn't stop the rest.
  await Promise.allSettled(COUNTRIES.map(({ flag }) => save(flag)));
  await saveInTurns(
    COUNTRIES.flatMap(({ map, peoples, religions, headOfState, leader, famous = [], territories = [] }) => [
      map,
      peoples.map,
      religions.map,
      ...(headOfState?.people ?? []).flatMap(({ photo }) => photo ?? []),
      ...leader.people.flatMap(({ photo }) => photo ?? []),
      ...famous.map(({ photo }) => photo),
      ...territories.flatMap(({ flag }) => flag ?? []),
    ]),
    save,
  );
}

async function start() {
  await Promise.all([navigator.serviceWorker.register("sw.js"), saveImages()]);
}

// Service workers or storage can be missing or blocked, and the connection can fail:
// the app still works, but only with a connection.
start().catch(() => {});
