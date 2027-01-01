// The versions of the app, from the newest to the oldest. The first one is the version of the app.
// "news" has the changes that people can notice, and every fix that they need. A version without any has no "news".
// Only data, without imports: js/version.js loads the published copy again to look for a new version.
export const VERSIONS = [
  {
    version: "0.40.0",
    date: "2027-01-02",
    news: {
      en: [
        "The quiz has the menu of Learn: you can choose several continents, each with its shape and its number of flags",
        "The quiz can also ask for the flags that you have already learned",
      ],
      es: [
        "El test tiene el menú de Aprender: puedes elegir varios continentes, cada uno con su forma y su número de banderas",
        "El test también puede preguntarte por las banderas que ya has aprendido",
      ],
    },
  },
  {
    version: "0.39.0",
    date: "2027-01-01",
    news: {
      en: ["Choosing what to learn is clearer: each continent has its shape and its number of flags"],
      es: ["Elegir qué aprender es más claro: cada continente tiene su forma y su número de banderas"],
    },
  },
  {
    version: "0.38.0",
    date: "2027-01-01",
    news: {
      en: ["The back of each card has a link to read more about the country on Wikipedia"],
      es: ["El reverso de cada tarjeta tiene un enlace para leer más sobre el país en Wikipedia"],
    },
  },
  {
    version: "0.37.0",
    date: "2027-01-01",
    news: {
      en: [
        "Learn asks first what you want to learn: one, several or all the continents, and all the flags, those not yet learned or those learned",
        "The search in Learn lets you choose several continents",
      ],
      es: [
        "Aprender te pregunta primero qué quieres aprender: uno, varios o todos los continentes, y todas las banderas, las que están por aprender o las aprendidas",
        "La búsqueda de Aprender te deja elegir varios continentes",
      ],
    },
  },
  { version: "0.36.2", date: "2026-12-31" },
  {
    version: "0.36.1",
    date: "2026-12-28",
    news: {
      en: [
        "In Find the capital, Jerusalem and East Jerusalem could be options of the same question, and now they never are",
        "In Find the capital, the mark of the answer covered the first letter of long names, and now they are seen whole",
      ],
      es: [
        "En Encuentra la capital, Jerusalén y Jerusalén Este podían ser opciones de la misma pregunta, y ahora nunca lo son",
        "En Encuentra la capital, la marca de la respuesta tapaba la primera letra de los nombres largos, y ahora se ven enteros",
      ],
    },
  },
  {
    version: "0.36.0",
    date: "2026-12-28",
    news: {
      en: ["The quiz has a new type of test, Find the capital, with 4 levels of difficulty"],
      es: ["Jugar tiene un nuevo tipo de test, Encuentra la capital, con 4 niveles de dificultad"],
    },
  },
  {
    version: "0.35.0",
    date: "2026-12-28",
    news: {
      en: ["The home page has a button to Your flags, which now shows how many flags you know above the list"],
      es: ["La página de inicio tiene un botón a Tus banderas, que ahora muestra cuántas banderas te sabes encima de la lista"],
    },
  },
  { version: "0.34.1", date: "2026-12-27" },
  {
    version: "0.34.0",
    date: "2026-12-27",
    news: {
      en: ["In the list of Your flags, press the title of a group to collapse or expand it"],
      es: ["En la lista de Tus banderas, pulsa el título de un grupo para plegarlo o desplegarlo"],
    },
  },
  {
    version: "0.33.0",
    date: "2026-12-27",
    news: {
      en: [
        "Your flags has a world map, with each country in the colour of your progress",
        "Choose a continent to see it closer, or press a country to see its flag and choose its level",
      ],
      es: [
        "Tus banderas tiene un mapa del mundo, con cada país del color de tu progreso",
        "Elige un continente para verlo más de cerca, o pulsa un país para ver su bandera y elegir su nivel",
      ],
    },
  },
  { version: "0.32.1", date: "2026-12-27" },
  {
    version: "0.32.0",
    date: "2026-12-27",
    news: {
      en: [
        "Name the country has four difficulties too: Easy, Medium, Pro and Total pro, from 4 countries with very different flags in 15 seconds to 8 with flags that look alike in 5",
      ],
      es: [
        "Nombra el país también tiene cuatro dificultades: Fácil, Medio, Pro y Total pro, desde 4 países con banderas muy distintas en 15 segundos hasta 8 con banderas parecidas en 5",
      ],
    },
  },
  {
    version: "0.31.1",
    date: "2026-12-27",
    news: {
      en: ["In Spanish, the hardest difficulty of Find the flag is now called Total pro"],
      es: ["La dificultad más alta de Encuentra la bandera ahora se llama Total pro"],
    },
  },
  {
    version: "0.31.0",
    date: "2026-12-26",
    news: {
      en: [
        "Find the flag has four difficulties: Easy, Medium, Pro and Total pro, from 4 very different flags in 15 seconds to 9 that look alike in 5",
        "The harder the difficulty, the more points you win",
      ],
      es: [
        "Encuentra la bandera tiene cuatro dificultades: Fácil, Medio, Pro y Total pro, desde 4 banderas muy distintas en 15 segundos hasta 9 parecidas en 5",
        "Cuanto mayor es la dificultad, más puntos ganas",
      ],
    },
  },
  {
    version: "0.30.3",
    date: "2026-12-26",
  },
  {
    version: "0.30.2",
    date: "2026-12-26",
  },
  {
    version: "0.30.1",
    date: "2026-12-26",
    news: {
      en: ["In Spanish, the Quiz button is now called Jugar"],
      es: ["El botón Test ahora se llama Jugar"],
    },
  },
  {
    version: "0.30.0",
    date: "2026-12-25",
    news: {
      en: [
        "Territories: the cards of seven countries, such as France, show their territories, with their flags and links to Wikipedia",
        "The maps name territories next to a country, such as French Guiana on the maps of Brazil and Suriname",
      ],
      es: [
        "Territorios: las tarjetas de siete países, como Francia, muestran sus territorios, con sus banderas y enlaces a Wikipedia",
        "Los mapas nombran los territorios junto a un país, como la Guayana Francesa en los mapas de Brasil y Surinam",
      ],
    },
  },
  {
    version: "0.29.0",
    date: "2026-12-25",
    news: {
      en: ["Five more wizards to choose as an avatar, each with a different hat and beard"],
      es: ["Cinco magos más para elegir como avatar, cada uno con un sombrero y una barba diferentes"],
    },
  },
  {
    version: "0.28.0",
    date: "2026-12-25",
    news: {
      en: ["Avatars: choose a drawing for each profile, such as an animal, a dragon or a wizard"],
      es: ["Avatares: elige un dibujo para cada perfil, como un animal, un dragón o un mago"],
    },
  },
  {
    version: "0.27.2",
    date: "2026-12-25",
    news: {
      en: ["Clearer names for the two types of quiz: Name the country and Find the flag"],
      es: ["Nombres más claros para los dos tipos de test: Nombra el país y Encuentra la bandera"],
    },
  },
  {
    version: "0.27.1",
    date: "2026-12-25",
    news: {
      en: ["The buttons on the home page no longer move when a message about an update appears"],
      es: ["Los botones de la página de inicio ya no se mueven cuando aparece un mensaje sobre una actualización"],
    },
  },
  {
    version: "0.27.0",
    date: "2026-12-25",
    news: {
      en: ["Profiles: several people can use the app on the same device, each with their own flags and points"],
      es: ["Perfiles: varias personas pueden usar la aplicación en el mismo dispositivo, cada una con sus banderas y sus puntos"],
    },
  },
  { version: "0.26.1", date: "2026-12-25" },
  {
    version: "0.26.0",
    date: "2026-12-25",
    news: {
      en: ["The app updates by itself, without interrupting a quiz or a card"],
      es: ["La aplicación se actualiza sola, sin interrumpir un test ni una tarjeta"],
    },
  },
  { version: "0.25.1", date: "2026-12-24" },
  {
    version: "0.25.0",
    date: "2026-12-24",
    news: {
      en: ["When you know all the flags, a button in Learn and in the quiz opens Your flags, to practise one again"],
      es: ["Cuando te sabes todas las banderas, un botón en Aprender y en el test abre Tus banderas, para volver a practicar una"],
    },
  },
  { version: "0.24.4", date: "2026-12-24" },
  { version: "0.24.3", date: "2026-12-24" },
  { version: "0.24.2", date: "2026-12-24" },
  { version: "0.24.1", date: "2026-12-24" },
  {
    version: "0.24.0",
    date: "2026-12-24",
    news: {
      en: ["61 new countries, in Asia and Oceania: now all the 195 countries of the world are here"],
      es: ["61 países nuevos, de Asia y Oceanía: ya están los 195 países del mundo"],
    },
  },
  { version: "0.23.1", date: "2026-12-24" },
  {
    version: "0.23.0",
    date: "2026-12-24",
    news: {
      en: ["Learn leaves out the countries that you already know, at level 3"],
      es: ["Aprender ya no muestra los países que ya te sabes, los del nivel 3"],
    },
  },
  {
    version: "0.22.0",
    date: "2026-12-24",
    news: {
      en: ["The app changes to a new version only when you press the Update button"],
      es: ["La aplicación solo cambia a una versión nueva cuando pulsas el botón Actualizar"],
    },
  },
  {
    version: "0.21.0",
    date: "2026-12-24",
    news: {
      en: [
        "The continent that you choose in the search also filters the cards in Learn",
        "The quiz can ask only for the flags of one continent",
      ],
      es: [
        "El continente que eliges en el buscador también filtra las tarjetas de Aprender",
        "El test puede preguntar solo por las banderas de un continente",
      ],
    },
  },
  {
    version: "0.20.0",
    date: "2026-12-24",
    news: {
      en: ["The search can show only the countries of one continent"],
      es: ["El buscador puede mostrar solo los países de un continente"],
    },
  },
  {
    version: "0.19.0",
    date: "2026-12-23",
    news: {
      en: ["Save your progress in a link, in the menu, to restore it after deleting the app or on another device"],
      es: ["Guarda tu progreso en un enlace, en el menú, para recuperarlo si borras la aplicación o en otro dispositivo"],
    },
  },
  {
    version: "0.18.0",
    date: "2026-12-23",
    news: {
      en: ["The quiz leaves out the flags that you know, so you practise only the ones you still have to learn"],
      es: ["El test deja fuera las banderas que ya te sabes, para que practiques solo las que te faltan por aprender"],
    },
  },
  {
    version: "0.17.0",
    date: "2026-12-23",
    news: {
      en: [
        "Your flags: the home page shows how many flags you know, and which ones you still have to learn",
        "Each flag has a level from 0 to 3, which goes up and down with your answers in the quiz",
        "You can also choose the level of a flag yourself, in Your flags and in Learn",
      ],
      es: [
        "Tus banderas: la página de inicio muestra cuántas banderas te sabes y cuáles te faltan por aprender",
        "Cada bandera tiene un nivel del 0 al 3, que sube y baja con tus respuestas en el test",
        "También puedes elegir tú el nivel de una bandera, en Tus banderas y en Aprender",
      ],
    },
  },
  {
    version: "0.16.0",
    date: "2026-12-23",
    news: {
      en: ["53 more countries: all those of Africa"],
      es: ["53 países más: todos los de África"],
    },
  },
  {
    version: "0.15.0",
    date: "2026-12-23",
    news: {
      en: ["34 more countries: all those of North America, Central America, the Caribbean and South America"],
      es: ["34 países más: todos los de América del Norte, América Central, el Caribe y América del Sur"],
    },
  },
  {
    version: "0.14.0",
    date: "2026-12-23",
    news: {
      en: [
        "Points in the quiz: 10 for each right answer, and 15 from the third in a row",
        "Each quiz has 10 questions, with 10 seconds for each one, and shows your result at the end",
        "You can turn the timer off in the menu",
      ],
      es: [
        "Puntos en el test: 10 por cada acierto, y 15 a partir del tercero seguido",
        "Cada test tiene 10 preguntas, con 10 segundos para cada una, y al final muestra tu resultado",
        "Puedes desactivar el cronómetro en el menú",
      ],
    },
  },
  {
    version: "0.13.1",
    date: "2026-12-23",
    news: {
      en: ["Flags and maps appear at once, even on a slow connection"],
      es: ["Las banderas y los mapas aparecen al momento, incluso con una conexión lenta"],
    },
  },
  {
    version: "0.13.0",
    date: "2026-12-23",
    news: {
      en: ["A new type of quiz: guess the flag of a country from four flags"],
      es: ["Un nuevo tipo de test: adivina la bandera de un país entre cuatro banderas"],
    },
  },
  {
    version: "0.12.1",
    date: "2026-12-23",
    news: {
      en: ["The buttons no longer stop working when the connection fails while the app opens"],
      es: ["Los botones ya no dejan de funcionar cuando falla la conexión al abrir la aplicación"],
    },
  },
  {
    version: "0.12.0",
    date: "2026-12-23",
    news: {
      en: ["A button on the home screen to check for updates"],
      es: ["Un botón en la pantalla de inicio para buscar actualizaciones"],
    },
  },
  {
    version: "0.11.1",
    date: "2026-12-23",
    news: {
      en: ["The answers in the quiz sound like a marimba"],
      es: ["Las respuestas del test suenan como una marimba"],
    },
  },
  {
    version: "0.11.0",
    date: "2026-12-23",
    news: {
      en: ["Sounds for right and wrong answers in the quiz, which you can turn off in the menu"],
      es: ["Sonidos al acertar y al fallar en el test, que puedes desactivar en el menú"],
    },
  },
  {
    version: "0.10.3",
    date: "2026-12-23",
    news: {
      en: ["The message of a new version appears sooner when you come back to the app"],
      es: ["El mensaje de una versión nueva aparece antes al volver a la aplicación"],
    },
  },
  {
    version: "0.10.2",
    date: "2026-12-23",
    news: {
      en: ["On phones, the card no longer flashes blue when you tap it"],
      es: ["En el móvil, la tarjeta ya no parpadea en azul al tocarla"],
    },
  },
  { version: "0.10.1", date: "2026-12-23" },
  {
    version: "0.10.0",
    date: "2026-12-23",
    news: {
      en: ["Map of religions with the main religion of each region, stripes where a second one is large, and a key with the percentages"],
      es: ["Mapa de religiones con la religión principal de cada región, rayas donde hay una segunda importante y una leyenda con los porcentajes"],
    },
  },
  {
    version: "0.9.0",
    date: "2026-12-23",
    news: {
      en: [
        "A message on the home screen when a new version is ready, with a button to update",
        "What's new: the changes of each version",
      ],
      es: [
        "Un mensaje en la pantalla de inicio cuando hay una versión nueva lista, con un botón para actualizar",
        "Novedades: los cambios de cada versión",
      ],
    },
  },
  { version: "0.8.1", date: "2026-12-23" },
  {
    version: "0.8.0",
    date: "2026-12-23",
    news: {
      en: ["Continent of each country on the Learn screen"],
      es: ["Continente de cada país en la pantalla Aprender"],
    },
  },
  {
    version: "0.7.3",
    date: "2026-12-22",
    news: {
      en: ["The Quiz button on the home screen is violet"],
      es: ["El botón Test de la pantalla de inicio es violeta"],
    },
  },
  {
    version: "0.7.2",
    date: "2026-12-22",
    news: {
      en: [
        "The flag of the previous country is no longer shown while the next one loads, and the next flag is ready sooner",
      ],
      es: ["Ya no se ve la bandera del país anterior mientras se carga la siguiente, que además está lista antes"],
    },
  },
  {
    version: "0.7.1",
    date: "2026-12-22",
    news: {
      en: ["The Home and Search buttons are icons"],
      es: ["Los botones Inicio y Buscar son iconos"],
    },
  },
  {
    version: "0.7.0",
    date: "2026-12-22",
    news: {
      en: [
        "Search on the Learn screen: find a country by its name or its capital, in English or Spanish, and open its card",
      ],
      es: [
        "Búsqueda en la pantalla Aprender: encuentra un país por su nombre o su capital, en inglés o en español, y abre su tarjeta",
      ],
    },
  },
  {
    version: "0.6.1",
    date: "2026-12-22",
    news: {
      en: ["After an update, the installed app no longer mixes files of the old and the new version"],
      es: [
        "Después de una actualización, la aplicación instalada ya no mezcla archivos de la versión antigua y de la nueva",
      ],
    },
  },
  {
    version: "0.6.0",
    date: "2026-12-22",
    news: {
      en: ["Quiz: guess the country of a random flag from four options"],
      es: ["Test: adivina de qué país es una bandera al azar entre cuatro opciones"],
    },
  },
  {
    version: "0.5.0",
    date: "2026-12-22",
    news: {
      en: ["Moving to another country from the back of a card shows the back of the next one, at the same section"],
      es: ["Al cambiar de país desde el reverso de una tarjeta, se ve el reverso de la siguiente, en la misma sección"],
    },
  },
  {
    version: "0.4.2",
    date: "2026-12-22",
    news: {
      en: ["The front of each card ends at its own contents, instead of being as tall as the back"],
      es: ["El anverso de cada tarjeta termina donde acaba su contenido, en lugar de ser tan alto como el reverso"],
    },
  },
  {
    version: "0.4.1",
    date: "2026-12-22",
    news: {
      en: ["The version at the bottom of the home screen is visible on phones without scrolling"],
      es: ["La versión, al final de la pantalla de inicio, se ve en el móvil sin desplazarse"],
    },
  },
  {
    version: "0.4.0",
    date: "2026-12-22",
    news: {
      en: ["Map of the main religion on every card, with its share of the population"],
      es: ["Mapa de la religión principal en cada tarjeta, con su porcentaje de la población"],
    },
  },
  {
    version: "0.3.0",
    date: "2026-12-22",
    news: {
      en: [
        "Government section with the head of state and the head of government",
        "Menu screen with the language and theme settings",
        "Country name above the flag",
      ],
      es: [
        "Sección Gobierno, con el jefe de Estado y el jefe de Gobierno",
        "Pantalla de menú con los ajustes de idioma y tema",
        "Nombre del país encima de la bandera",
      ],
    },
  },
];
