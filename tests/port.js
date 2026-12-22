// The port of the test server. Each folder gets its own, always the same one, so
// sessions in different worktrees can run the app and the tests at the same time.
// Set the PORT environment variable to use another one.
import { createHash } from "node:crypto";

const FIRST_PORT = 20000;
const PORT_COUNT = 10000;

const hash = createHash("sha256").update(import.meta.dirname).digest();

export const PORT = Number(process.env.PORT ?? FIRST_PORT + (hash.readUInt32BE() % PORT_COUNT));
