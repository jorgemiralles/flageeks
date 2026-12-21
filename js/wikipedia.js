import { SPANISH } from "./spanish.js";

/** The address of the Wikipedia article about a person, in the language shown or, if there isn't one, in English. */
export function wikipediaUrl(person, language) {
  const site = language === "es" && !SPANISH.noSpanishArticle.includes(person.name) ? "es" : "en";
  const title =
    (site === "es" ? SPANISH.wikipedia[person.name] : undefined) ?? person.wikipedia ?? person.name.replaceAll(" ", "_");
  return `https://${site}.wikipedia.org/wiki/${encodeURI(title)}`;
}
