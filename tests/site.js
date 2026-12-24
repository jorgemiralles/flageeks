// The site that the tests open. It serves the repository under /flageeks/, like
// GitHub Pages does, so a root-absolute path returns 404 here too.
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const BASE = "/flageeks/";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json",
};

async function sendFile(path, response) {
  try {
    if (!path.startsWith(BASE)) throw new Error("Outside the site");

    const file = resolve(ROOT, path.slice(BASE.length) || "index.html");
    if (!file.startsWith(resolve(ROOT) + sep)) throw new Error("Outside the repository");

    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain" });
    response.end("Not found");
  }
}

/**
 * Starts the site, by default on any free port.
 * answer() and stop() act on the server, and not in the browser, because only Chromium lets a test
 * change the requests of a service worker.
 */
export async function startSite(port = 0) {
  const answers = [];
  const server = createServer((request, response) => {
    const path = decodeURIComponent(request.url.split("?")[0]);
    const answer = answers.find(({ start }) => path.startsWith(BASE + start) && (start || path === BASE));
    if (answer) answer.reply(response);
    else sendFile(path, response);
  });
  server.listen(port, "127.0.0.1");
  await once(server, "listening");
  return {
    url: `http://127.0.0.1:${server.address().port}${BASE}`,
    /** Answers the paths that start with a text, or only the page if it is "", with reply(response) instead of the file. */
    answer(start, reply) {
      answers.push({ start, reply });
    },
    /** Closes the server and its open connections: for the page and its worker, the connection is lost. */
    async stop() {
      if (!server.listening) return;
      const closed = once(server, "close");
      server.close();
      server.closeAllConnections();
      await closed;
    },
  };
}
