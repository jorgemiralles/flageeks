import { COUNTRIES } from "./countries.js";

const CACHE = "flageeks"; // The same cache as in sw.js.

/** Saves the flags, maps and photos that aren't saved yet, so they are shown without a connection. */
async function saveImages() {
  const cache = await caches.open(CACHE);
  const save = async (image) => {
    if (!(await cache.match(image))) await cache.add(image);
  };
  // The flags go first, because they are the first thing people see. One that fails doesn't stop the rest.
  await Promise.allSettled(COUNTRIES.map(({ flag }) => save(flag)));
  await Promise.all(
    COUNTRIES.flatMap(({ map, peoples, religions, headOfState, leader, famous = [] }) => [
      map,
      peoples.map,
      religions.map,
      ...(headOfState?.people ?? []).map(({ photo }) => photo),
      ...leader.people.flatMap(({ photo }) => photo ?? []),
      ...famous.map(({ photo }) => photo),
    ]).map(save),
  );
}

async function start() {
  await Promise.all([navigator.serviceWorker.register("sw.js"), saveImages()]);
}

// Service workers or storage can be missing or blocked, and the connection can fail:
// the app still works, but only with a connection.
start().catch(() => {});
