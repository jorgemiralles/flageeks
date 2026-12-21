// The texts of the interface. Both languages have the same keys.
export const TEXTS = {
  en: {
    tagline: "Learn the flags of the world.",
    learn: "Learn",
    home: "Home",
    languagePicker: "Language",
    theme: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
    previous: "Previous country",
    next: "Next country",
    capital: "Capital",
    population: "Population",
    language: "Language",
    religion: "Main religion",
    currency: "Currency",
    hdi: "HDI",
    hdiTitle: "Human Development Index",
    gdp: "GDP per capita",
    seeMap: "Back",
    seeFlag: "Front",
    hintTap: "Tap the card to turn it over",
    hintClick: "Click the card to turn it over",
    noData: "No data",
    census: (year) => `${year} census`,
    estimate: (year) => `${year} estimate`,
    flagOf: (name) => `Flag of ${name}`,
    mapOf: (name, neighbours) =>
      `Map of ${name} and the surrounding area${neighbours.length ? `: ${neighbours.join(", ")}` : ""}`,
    photoOf: (name) => `Photo of ${name}`,
    newTab: "(opens in a new tab)",
    sportsperson: "Sportsperson",
    movieStar: "Movie star",
    famousPerson: "Famous person",
    peoplesByLanguage: "Peoples by language",
    regionalPeoples: "Regional peoples",
    basques: "Basques",
    catalans: "Catalans, Valencians and Balearics",
    galicians: "Galicians",
    spanishSpeakers: "Spanish speakers",
    northNavarre: "Basques in the north of Navarre",
    languagesMap:
      "Map of the peoples of Spain by language: Basques in the Basque Country and the north of Navarre; " +
      "Catalans, Valencians and Balearics in Catalonia, the Valencian Community and the Balearic Islands; " +
      "Galicians in Galicia; Spanish speakers in the rest of Spain",
    regionsMap:
      "Map of the regional peoples of Spain: Andalusians, Aragonese, Asturians, Balearics, Basques, " +
      "Canary Islanders, Cantabrians, Castilians, Catalans, Extremadurans, Galicians, Leonese, Murcians, " +
      "Navarrese, Riojans and Valencians",
    religionByNation: "Religion by nation",
    religionByRegion: "Religion by region",
    christians: "Christian",
    noReligion: "No religion",
    otherReligions: "Other religions",
    nation: "Nation",
    region: "Region",
    religionsNote: "Censuses of 2021, and of 2022 in Scotland. The rest didn't answer.",
    nationsMap:
      "Map of the largest answer about religion in each nation of the United Kingdom: " +
      "Christian in England and Northern Ireland; no religion in Scotland and Wales",
    englishRegionsMap:
      "Map of the largest answer about religion in each region of England and in the other nations of the United Kingdom: " +
      "Christian in every region of England and in Northern Ireland; no religion in Scotland and Wales",
  },
  es: {
    tagline: "Aprende las banderas del mundo.",
    learn: "Aprender",
    home: "Inicio",
    languagePicker: "Idioma",
    theme: "Tema",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
    previous: "País anterior",
    next: "País siguiente",
    capital: "Capital",
    population: "Población",
    language: "Idioma",
    religion: "Religión principal",
    currency: "Moneda",
    hdi: "IDH",
    hdiTitle: "Índice de Desarrollo Humano",
    gdp: "PIB per cápita",
    seeMap: "Reverso",
    seeFlag: "Anverso",
    hintTap: "Toca la tarjeta para darle la vuelta",
    hintClick: "Haz clic en la tarjeta para darle la vuelta",
    noData: "Sin datos",
    census: (year) => `censo de ${year}`,
    estimate: (year) => `estimación de ${year}`,
    flagOf: (name) => `Bandera de ${name}`,
    mapOf: (name, neighbours) =>
      `Mapa de ${name} y sus alrededores${neighbours.length ? `: ${neighbours.join(", ")}` : ""}`,
    photoOf: (name) => `Foto de ${name}`,
    newTab: "(se abre en una pestaña nueva)",
    sportsperson: "Deportista",
    movieStar: "Estrella de cine",
    famousPerson: "Personaje famoso",
    peoplesByLanguage: "Pueblos por lengua",
    regionalPeoples: "Pueblos de cada región",
    basques: "Vascos",
    catalans: "Catalanes, valencianos y baleares",
    galicians: "Gallegos",
    spanishSpeakers: "Castellanohablantes",
    northNavarre: "Vascos en el norte de Navarra",
    languagesMap:
      "Mapa de los pueblos de España por lengua: vascos en el País Vasco y el norte de Navarra; " +
      "catalanes, valencianos y baleares en Cataluña, la Comunidad Valenciana y las Islas Baleares; " +
      "gallegos en Galicia; castellanohablantes en el resto de España",
    regionsMap:
      "Mapa de los pueblos de cada región de España: andaluces, aragoneses, asturianos, baleares, vascos, " +
      "canarios, cántabros, castellanos, catalanes, extremeños, gallegos, leoneses, murcianos, navarros, " +
      "riojanos y valencianos",
    religionByNation: "Religión por nación",
    religionByRegion: "Religión por región",
    christians: "Cristianos",
    noReligion: "Sin religión",
    otherReligions: "Otras religiones",
    nation: "Nación",
    region: "Región",
    religionsNote: "Censos de 2021, y de 2022 en Escocia. El resto no respondió.",
    nationsMap:
      "Mapa de la respuesta más común sobre la religión en cada nación del Reino Unido: " +
      "cristianos en Inglaterra e Irlanda del Norte; sin religión en Escocia y Gales",
    englishRegionsMap:
      "Mapa de la respuesta más común sobre la religión en cada región de Inglaterra y en las otras naciones del Reino Unido: " +
      "cristianos en todas las regiones de Inglaterra y en Irlanda del Norte; sin religión en Escocia y Gales",
  },
};
