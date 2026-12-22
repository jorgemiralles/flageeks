// Static server for the tests. It serves the repository under /flageeks/, like
// GitHub Pages does, so a root-absolute path returns 404 here too.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { PORT } from "./port.js";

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

const server = createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(request.url.split("?")[0]);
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
});

server.listen(PORT, "127.0.0.1", () => console.log(`http://127.0.0.1:${PORT}${BASE}`));
