import { SPANISH } from "./spanish.js";

/**
 * The address of the Wikipedia article about a person, a territory or a country, in the language shown or,
 * if there isn't one, in English.
 */
export function wikipediaUrl({ name, wikipedia }, language) {
  const site = language === "es" && !SPANISH.noSpanishArticle.includes(name) ? "es" : "en";
  const spanishTitle = site === "es" ? (SPANISH.wikipedia[name] ?? SPANISH.name[name]) : undefined;
  const title = spanishTitle ?? wikipedia ?? name;
  return `https://${site}.wikipedia.org/wiki/${encodeURI(title.replaceAll(" ", "_"))}`;
}
