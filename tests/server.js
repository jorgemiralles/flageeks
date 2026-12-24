// Serves the app for the tests, and to try it by hand.
import { PORT } from "./port.js";
import { startSite } from "./site.js";

const { url } = await startSite(PORT);
console.log(url);
