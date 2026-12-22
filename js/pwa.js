import { COUNTRIES } from "./countries.js";

const CACHE = "flageeks"; // The same cache as in sw.js.

/** Saves the flags, maps and photos that aren't saved yet, so they are shown without a connection. */
async function saveImages() {
  const cache = await caches.open(CACHE);
  await Promise.all(
    COUNTRIES.flatMap(({ flag, map, peoples, religions, headOfState, leader, famous = [] }) => [
      flag,
      map,
      peoples.map,
      ...(religions ? [religions.map] : []),
      ...(headOfState?.people ?? []).map(({ photo }) => photo),
      ...leader.people.flatMap(({ photo }) => photo ?? []),
      ...famous.map(({ photo }) => photo),
    ]).map(
      async (image) => {
        if (!(await cache.match(image))) await cache.add(image);
      },
    ),
  );
}

async function start() {
  await Promise.all([navigator.serviceWorker.register("sw.js"), saveImages()]);
}

// Service workers or storage can be missing or blocked, and the connection can fail:
// the app still works, but only with a connection.
start().catch(() => {});
