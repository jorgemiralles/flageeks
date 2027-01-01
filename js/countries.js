// The order of this array is the display order.
export const COUNTRIES = [
  {
    code: "ar", name: "Argentina", continent: "South America", capital: "Buenos Aires", population: 45892285, populationYear: 2022, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Argentine peso", currencyCode: "ARS",
    hdi: 0.861, hdiYear: 2025, gdpPerCapita: 14944.08, gdpYear: 2025, flag: "assets/flags/ar.svg",
    neighbours: ["Bolivia", "Brazil", "Chile", "Paraguay", "Uruguay"], map: "assets/maps/ar.svg",
    peoples: {
      map: "assets/maps/ar-peoples.svg",
      key: [
        { colours: [0], text: "Spanish" },
        { colours: [1], text: "Spanish, Qom, Moqoit and Wichí" },
        { colours: [2], text: "Spanish and Guaraní" },
      ],
    },
    religions: {
      map: "assets/maps/ar-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 62.9 }] }],
    },
    leader: { title: "President", people: [{ name: "Javier Milei", photo: "assets/leaders/ar.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Lionel Messi", photo: "assets/famous/ar-sportsperson.jpg" },
      { role: "movieStar", name: "Ricardo Darín", photo: "assets/famous/ar-movie-star.jpg" },
      { role: "famousPerson", name: "Pope Francis", photo: "assets/famous/ar-famous-person.jpg" },
    ],
  },
  {
    code: "es", name: "Spain", continent: "Europe", capital: "Madrid", population: 47400798, populationYear: 2021, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.926, hdiYear: 2025, gdpPerCapita: 38689.55, gdpYear: 2025, flag: "assets/flags/es.svg",
    neighbours: ["Andorra", "France", "Morocco", "Portugal"], map: "assets/maps/es.svg",
    borderTerritories: ["Gibraltar"],
    peoples: {
      map: "assets/maps/es-peoples.svg",
      key: [
        { colours: [1], text: "Basques" },
        { colours: [2], text: "Catalans, Valencians and Balearics" },
        { colours: [3], text: "Galicians" },
        { colours: [0], text: "Spanish speakers" },
        { colours: [0, 1], text: "Basques in the north of Navarre" },
      ],
    },
    religions: {
      map: "assets/maps/es-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 54.4 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Felipe VI", photo: "assets/leaders/es-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Pedro Sánchez", photo: "assets/leaders/es.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Rafael Nadal", photo: "assets/famous/es-sportsperson.jpg" },
      { role: "movieStar", name: "Penélope Cruz", photo: "assets/famous/es-movie-star.jpg" },
      { role: "famousPerson", name: "Pablo Picasso", photo: "assets/famous/es-famous-person.jpg" },
    ],
  },
  {
    code: "gh", name: "Ghana", continent: "Africa", capital: "Accra", population: 30832019, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Ghanaian cedi", currencyCode: "GHS",
    hdi: 0.64, hdiYear: 2025, gdpPerCapita: 3257.16, gdpYear: 2025, flag: "assets/flags/gh.svg",
    neighbours: ["Burkina Faso", "Ivory Coast", "Togo"], map: "assets/maps/gh.svg",
    peoples: {
      map: "assets/maps/gh-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/gh-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 80.5 }] },
        { place: "Northern, Savannah and North East", religions: [{ name: "Islam", share: 65.1 }, { name: "Christianity", share: 22.3 }] },
        { place: "Upper East and Upper West", religions: [{ name: "Christianity", share: 48 }, { name: "Islam", share: 36 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "John Mahama", photo: "assets/leaders/gh.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Abedi Pele", photo: "assets/famous/gh-sportsperson.jpg" },
      { role: "movieStar", name: "Majid Michel", photo: "assets/famous/gh-movie-star.jpg" },
      { role: "famousPerson", name: "Kofi Annan", photo: "assets/famous/gh-famous-person.jpg" },
    ],
  },
  // The other European countries, in alphabetical order.
  {
    code: "al", name: "Albania", continent: "Europe", capital: "Tirana", population: 2402113, populationYear: 2023, populationSource: "census",
    language: "Albanian", religion: "Islam", currency: "Albanian lek", currencyCode: "ALL",
    hdi: 0.864, hdiYear: 2025, gdpPerCapita: 12985.73, gdpYear: 2025, flag: "assets/flags/al.svg",
    neighbours: ["Greece", "Montenegro", "North Macedonia", "Serbia"], map: "assets/maps/al.svg",
    peoples: {
      map: "assets/maps/al-peoples.svg",
      key: [{ colours: [0], text: "Albanian" }],
    },
    religions: {
      map: "assets/maps/al-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 52.9 }] },
        { place: "Lezhë", religions: [{ name: "Catholicism", share: 74.4 }] },
        { place: "Shkodër", religions: [{ name: "Islam", share: 47.3 }, { name: "Catholicism", share: 43.5 }] },
        { place: "Gjirokastër", religions: [{ name: "Islam", share: 35.4 }, { name: "Eastern Orthodoxy", share: 25.3 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Bajram Begaj", photo: "assets/leaders/al-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Edi Rama", photo: "assets/leaders/al.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Lorik Cana", photo: "assets/famous/al-sportsperson.jpg" },
      { role: "famousPerson", name: "Skanderbeg", photo: "assets/famous/al-famous-person.jpg" },
    ],
  },
  {
    code: "ad", name: "Andorra", continent: "Europe", capital: "Andorra la Vella", population: 90021, populationYear: 2026, populationSource: "estimate",
    language: "Catalan", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.923, hdiYear: 2025, gdpPerCapita: 55144.33, gdpYear: 2025, flag: "assets/flags/ad.svg",
    neighbours: ["France", "Spain"], map: "assets/maps/ad.svg",
    peoples: {
      map: "assets/maps/ad-peoples.svg",
      key: [{ colours: [0], text: "Catalan" }],
    },
    religions: {
      map: "assets/maps/ad-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 64 }] }],
    },
    headOfState: {
      title: "Co-Princes",
      people: [
        { name: "Josep-Lluís Serrano Pentinat", photo: "assets/leaders/ad-head-of-state.jpg" },
        { name: "Emmanuel Macron", photo: "assets/leaders/fr-head-of-state.jpg" },
      ],
    },
    leader: { title: "Prime Minister", people: [{ name: "Xavier Espot Zamora", photo: "assets/leaders/ad.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Joan Verdú", wikipedia: "Joan_Verdú_(alpine_skier)", photo: "assets/famous/ad-sportsperson.jpg" },
    ],
  },
  {
    code: "at", name: "Austria", continent: "Europe", capital: "Vienna", population: 8969068, populationYear: 2021, populationSource: "census",
    language: "German", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.926, hdiYear: 2025, gdpPerCapita: 63601.52, gdpYear: 2025, flag: "assets/flags/at.svg",
    neighbours: ["Czechia", "Germany", "Hungary", "Italy", "Liechtenstein", "Slovakia", "Slovenia", "Switzerland"], map: "assets/maps/at.svg",
    peoples: {
      map: "assets/maps/at-peoples.svg",
      key: [
        { colours: [0], text: "German" },
        { colours: [0, 1], text: "German, and Slovene in some towns" },
        { colours: [0, 2], text: "German, and Croatian and Hungarian in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/at-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 55.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Alexander Van der Bellen", photo: "assets/leaders/at-head-of-state.jpg" }] },
    leader: { title: "Chancellor", people: [{ name: "Christian Stocker", photo: "assets/leaders/at.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Marcel Hirscher", photo: "assets/famous/at-sportsperson.jpg" },
      { role: "movieStar", name: "Christoph Waltz", photo: "assets/famous/at-movie-star.jpg" },
      { role: "famousPerson", name: "Wolfgang Amadeus Mozart", photo: "assets/famous/at-famous-person.jpg" },
    ],
  },
  {
    code: "by", name: "Belarus", continent: "Europe", capital: "Minsk", population: 9413446, populationYear: 2019, populationSource: "census",
    language: "Belarusian, Russian", religion: "Eastern Orthodoxy", currency: "Belarusian ruble", currencyCode: "BYN",
    hdi: 0.836, hdiYear: 2025, gdpPerCapita: 10282.99, gdpYear: 2025, flag: "assets/flags/by.svg",
    neighbours: ["Latvia", "Lithuania", "Poland", "Russia", "Ukraine"], map: "assets/maps/by.svg",
    peoples: {
      map: "assets/maps/by-peoples.svg",
      key: [{ colours: [0], text: "Belarusian and Russian" }],
    },
    religions: {
      map: "assets/maps/by-religions.svg",
      key: [{ religions: [{ name: "Eastern Orthodoxy", share: 53 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Alexander Lukashenko", photo: "assets/leaders/by-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Alexander Turchin", photo: "assets/leaders/by.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Aryna Sabalenka", photo: "assets/famous/by-sportsperson.jpg" },
      { role: "famousPerson", name: "Marc Chagall", photo: "assets/famous/by-famous-person.jpg" },
    ],
  },
  {
    code: "be", name: "Belgium", continent: "Europe", capital: "Brussels", population: 11521238, populationYear: 2021, populationSource: "census",
    language: "Dutch, French, German", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.956, hdiYear: 2025, gdpPerCapita: 60864.33, gdpYear: 2025, flag: "assets/flags/be.svg",
    neighbours: ["France", "Germany", "Luxembourg", "Netherlands"], map: "assets/maps/be.svg",
    peoples: {
      map: "assets/maps/be-peoples.svg",
      key: [
        { colours: [0], text: "Dutch" },
        { colours: [1], text: "French" },
        { colours: [0, 1], text: "Dutch and French" },
        { colours: [1, 2], text: "French and German" },
      ],
    },
    religions: {
      map: "assets/maps/be-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 34 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Philippe", wikipedia: "Philippe_of_Belgium", photo: "assets/leaders/be-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Bart De Wever", photo: "assets/leaders/be.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Eddy Merckx", photo: "assets/famous/be-sportsperson.jpg" },
      { role: "movieStar", name: "Jean-Claude Van Damme", photo: "assets/famous/be-movie-star.jpg" },
      { role: "famousPerson", name: "Hergé", photo: "assets/famous/be-famous-person.jpg" },
    ],
  },
  {
    code: "ba", name: "Bosnia and Herzegovina", continent: "Europe", capital: "Sarajevo", population: 3531159, populationYear: 2013, populationSource: "census",
    language: "Bosnian, Croatian, Serbian", religion: "Islam", currency: "Convertible mark", currencyCode: "BAM",
    hdi: 0.822, hdiYear: 2025, gdpPerCapita: 10671.64, gdpYear: 2025, flag: "assets/flags/ba.svg",
    neighbours: ["Croatia", "Montenegro", "Serbia"], map: "assets/maps/ba.svg",
    peoples: {
      map: "assets/maps/ba-peoples.svg",
      key: [{ colours: [0], text: "Bosnian, Croatian and Serbian" }],
    },
    religions: {
      map: "assets/maps/ba-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 87.2 }] },
        { place: "Republika Srpska", religions: [{ name: "Eastern Orthodoxy", share: 81.4 }] },
        { place: "Central Bosnia", religions: [{ name: "Islam", share: 58 }, { name: "Catholicism", share: 37.7 }] },
        { place: "Posavina, West Herzegovina and Canton 10", religions: [{ name: "Catholicism", share: 85.7 }] },
        { place: "Herzegovina-Neretva", religions: [{ name: "Catholicism", share: 52.7 }, { name: "Islam", share: 41.2 }] },
        { place: "Brčko District", religions: [{ name: "Islam", share: 42.9 }, { name: "Eastern Orthodoxy", share: 34.5 }] },
      ],
    },
    headOfState: { title: "Chairwoman of the Presidency", people: [{ name: "Željka Cvijanović", photo: "assets/leaders/ba-head-of-state.jpg" }] },
    leader: { title: "Chairwoman of the Council of Ministers", people: [{ name: "Borjana Krišto", photo: "assets/leaders/ba.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Edin Džeko", photo: "assets/famous/ba-sportsperson.jpg" },
      { role: "famousPerson", name: "Ivo Andrić", photo: "assets/famous/ba-famous-person.jpg" },
    ],
  },
  {
    code: "bg", name: "Bulgaria", continent: "Europe", capital: "Sofia", population: 6519789, populationYear: 2021, populationSource: "census",
    language: "Bulgarian", religion: "Eastern Orthodoxy", currency: "Euro", currencyCode: "EUR",
    hdi: 0.848, hdiYear: 2025, gdpPerCapita: 20430.66, gdpYear: 2025, flag: "assets/flags/bg.svg",
    neighbours: ["Greece", "North Macedonia", "Romania", "Serbia", "Turkey"], map: "assets/maps/bg.svg",
    peoples: {
      map: "assets/maps/bg-peoples.svg",
      key: [{ colours: [0], text: "Bulgarian" }],
    },
    religions: {
      map: "assets/maps/bg-religions.svg",
      key: [
        { religions: [{ name: "Eastern Orthodoxy", share: 66.2 }] },
        { place: "Shumen, Silistra and Targovishte", religions: [{ name: "Eastern Orthodoxy", share: 44.5 }, { name: "Islam", share: 35.4 }] },
        { place: "Razgrad and Smolyan", religions: [{ name: "Islam", share: 46.3 }, { name: "Eastern Orthodoxy", share: 28.2 }] },
        { place: "Kardzhali", religions: [{ name: "Islam", share: 62.8 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Iliana Iotova", photo: "assets/leaders/bg-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Rumen Radev", photo: "assets/leaders/bg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Hristo Stoichkov", photo: "assets/famous/bg-sportsperson.jpg" },
      { role: "movieStar", name: "Nina Dobrev", photo: "assets/famous/bg-movie-star.jpg" },
      { role: "famousPerson", name: "Vasil Levski", photo: "assets/famous/bg-famous-person.jpg" },
    ],
  },
  {
    code: "hr", name: "Croatia", continent: "Europe", capital: "Zagreb", population: 3871833, populationYear: 2021, populationSource: "census",
    language: "Croatian", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.893, hdiYear: 2025, gdpPerCapita: 27418.87, gdpYear: 2025, flag: "assets/flags/hr.svg",
    neighbours: ["Bosnia and Herzegovina", "Hungary", "Montenegro", "Serbia", "Slovenia"], map: "assets/maps/hr.svg",
    peoples: {
      map: "assets/maps/hr-peoples.svg",
      key: [
        { colours: [0], text: "Croatian" },
        { colours: [0, 1], text: "Croatian, and Italian in some towns" },
        { colours: [0, 2], text: "Croatian, and Hungarian and Serbian in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/hr-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 83 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Zoran Milanović", photo: "assets/leaders/hr-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Andrej Plenković", photo: "assets/leaders/hr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Luka Modrić", photo: "assets/famous/hr-sportsperson.jpg" },
      { role: "movieStar", name: "Goran Višnjić", photo: "assets/famous/hr-movie-star.jpg" },
      { role: "famousPerson", name: "Nikola Tesla", photo: "assets/famous/hr-famous-person.jpg" },
    ],
  },
  {
    code: "cy", name: "Cyprus", continent: "Europe", capital: "Nicosia", population: 923381, populationYear: 2021, populationSource: "census",
    language: "Greek, Turkish", religion: "Eastern Orthodoxy", currency: "Euro", currencyCode: "EUR",
    hdi: 0.935, hdiYear: 2025, gdpPerCapita: 43879.51, gdpYear: 2025, flag: "assets/flags/cy.svg",
    neighbours: [], map: "assets/maps/cy.svg",
    peoples: {
      map: "assets/maps/cy-peoples.svg",
      key: [{ colours: [0], text: "Greek and Turkish" }],
    },
    religions: {
      map: "assets/maps/cy-religions.svg",
      key: [{ religions: [{ name: "Eastern Orthodoxy", share: 74.5 }] }],
    },
    leader: { title: "President", people: [{ name: "Nikos Christodoulides", photo: "assets/leaders/cy.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Marcos Baghdatis", photo: "assets/famous/cy-sportsperson.jpg" },
      { role: "famousPerson", name: "Zeno of Citium", photo: "assets/famous/cy-famous-person.jpg" },
    ],
  },
  {
    code: "cz", name: "Czechia", continent: "Europe", capital: "Prague", population: 10524167, populationYear: 2021, populationSource: "census",
    language: "Czech", religion: "Christianity", currency: "Czech koruna", currencyCode: "CZK",
    hdi: 0.91, hdiYear: 2025, gdpPerCapita: 35832.38, gdpYear: 2025, flag: "assets/flags/cz.svg",
    neighbours: ["Austria", "Germany", "Poland", "Slovakia"], map: "assets/maps/cz.svg",
    peoples: {
      map: "assets/maps/cz-peoples.svg",
      key: [{ colours: [0], text: "Czech" }],
    },
    religions: {
      map: "assets/maps/cz-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 11.7 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Petr Pavel", photo: "assets/leaders/cz-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Andrej Babiš", photo: "assets/leaders/cz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Jaromír Jágr", photo: "assets/famous/cz-sportsperson.jpg" },
      { role: "famousPerson", name: "Václav Havel", photo: "assets/famous/cz-famous-person.jpg" },
    ],
  },
  {
    code: "dk", name: "Denmark", continent: "Europe", capital: "Copenhagen", population: 5840045, populationYear: 2021, populationSource: "census",
    language: "Danish", religion: "Lutheranism", currency: "Danish krone", currencyCode: "DKK",
    hdi: 0.964, hdiYear: 2025, gdpPerCapita: 78371.63, gdpYear: 2025, flag: "assets/flags/dk.svg",
    neighbours: ["Germany"], map: "assets/maps/dk.svg",
    peoples: {
      map: "assets/maps/dk-peoples.svg",
      key: [{ colours: [0], text: "Danish" }],
    },
    religions: {
      map: "assets/maps/dk-religions.svg",
      key: [{ religions: [{ name: "Lutheranism", share: 69.8 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Frederik X", photo: "assets/leaders/dk-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mette Frederiksen", photo: "assets/leaders/dk.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Caroline Wozniacki", photo: "assets/famous/dk-sportsperson.jpg" },
      { role: "movieStar", name: "Mads Mikkelsen", photo: "assets/famous/dk-movie-star.jpg" },
      { role: "famousPerson", name: "Hans Christian Andersen", photo: "assets/famous/dk-famous-person.jpg" },
    ],
    territories: [
      { name: "Faroe Islands", flag: "assets/flags/fo.svg" },
      { name: "Greenland", flag: "assets/flags/gl.svg" },
    ],
  },
  {
    code: "ee", name: "Estonia", continent: "Europe", capital: "Tallinn", population: 1331824, populationYear: 2021, populationSource: "census",
    language: "Estonian", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.904, hdiYear: 2025, gdpPerCapita: 34655.66, gdpYear: 2025, flag: "assets/flags/ee.svg",
    neighbours: ["Latvia", "Russia"], map: "assets/maps/ee.svg",
    peoples: {
      map: "assets/maps/ee-peoples.svg",
      key: [{ colours: [0], text: "Estonian" }],
    },
    religions: {
      map: "assets/maps/ee-religions.svg",
      key: [
        { place: "Harju and Ida-Viru", religions: [{ name: "Eastern Orthodoxy", share: 24.8 }] },
        { religions: [{ name: "Lutheranism", share: 10.1 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Ülle Madise", photo: "assets/leaders/ee-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Kristen Michal", photo: "assets/leaders/ee.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ott Tänak", photo: "assets/famous/ee-sportsperson.jpg" },
      { role: "famousPerson", name: "Arvo Pärt", photo: "assets/famous/ee-famous-person.jpg" },
    ],
  },
  {
    code: "fi", name: "Finland", continent: "Europe", capital: "Helsinki", population: 5533793, populationYear: 2020, populationSource: "census",
    language: "Finnish, Swedish", religion: "Lutheranism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.95, hdiYear: 2025, gdpPerCapita: 56411.41, gdpYear: 2025, flag: "assets/flags/fi.svg",
    neighbours: ["Norway", "Russia", "Sweden"], map: "assets/maps/fi.svg",
    peoples: {
      map: "assets/maps/fi-peoples.svg",
      key: [
        { colours: [0], text: "Finnish" },
        { colours: [1], text: "Swedish" },
        { colours: [0, 1], text: "Finnish and Swedish" },
        { colours: [0, 2], text: "Finnish, and Sámi in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/fi-religions.svg",
      key: [{ religions: [{ name: "Lutheranism", share: 62.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Alexander Stubb", photo: "assets/leaders/fi-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Petteri Orpo", photo: "assets/leaders/fi.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kimi Räikkönen", photo: "assets/famous/fi-sportsperson.jpg" },
      { role: "famousPerson", name: "Jean Sibelius", photo: "assets/famous/fi-famous-person.jpg" },
    ],
  },
  {
    code: "fr", name: "France", continent: "Europe", capital: "Paris", population: 68094000, populationYear: 2023, populationSource: "census",
    language: "French", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.924, hdiYear: 2025, gdpPerCapita: 48985.03, gdpYear: 2025, flag: "assets/flags/fr.svg",
    neighbours: ["Andorra", "Belgium", "Germany", "Italy", "Luxembourg", "Monaco", "Spain", "Switzerland"], map: "assets/maps/fr.svg",
    peoples: {
      map: "assets/maps/fr-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/fr-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 38 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Emmanuel Macron", photo: "assets/leaders/fr-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Sébastien Lecornu", photo: "assets/leaders/fr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kylian Mbappé", photo: "assets/famous/fr-sportsperson.jpg" },
      { role: "movieStar", name: "Marion Cotillard", photo: "assets/famous/fr-movie-star.jpg" },
      { role: "famousPerson", name: "Napoleon", photo: "assets/famous/fr-famous-person.jpg" },
    ],
    territories: [
      { name: "French Guiana" },
      { name: "French Polynesia", flag: "assets/flags/pf.svg" },
      { name: "Guadeloupe" },
      { name: "Martinique", flag: "assets/flags/mq.svg" },
      { name: "Mayotte" },
      { name: "New Caledonia", flag: "assets/flags/nc.svg" },
      { name: "Réunion" },
      { name: "Saint Barthélemy" },
      { name: "Saint Martin", wikipedia: "Collectivity_of_Saint_Martin" },
      { name: "Saint Pierre and Miquelon" },
      { name: "Wallis and Futuna" },
    ],
  },
  {
    code: "de", name: "Germany", continent: "Europe", capital: "Berlin", population: 82719540, populationYear: 2022, populationSource: "census",
    language: "German", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.963, hdiYear: 2025, gdpPerCapita: 61283.11, gdpYear: 2025, flag: "assets/flags/de.svg",
    neighbours: ["Austria", "Belgium", "Czechia", "Denmark", "France", "Luxembourg", "Netherlands", "Poland", "Switzerland"], map: "assets/maps/de.svg",
    peoples: {
      map: "assets/maps/de-peoples.svg",
      key: [
        { colours: [0], text: "German" },
        { colours: [0, 1], text: "German, and Sorbian in some towns" },
        { colours: [0, 2], text: "German, and North Frisian in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/de-religions.svg",
      key: [
        { religions: [{ name: "Protestantism", share: 25.4 }] },
        { place: "Baden-Württemberg, North Rhine-Westphalia and Rhineland-Palatinate", religions: [{ name: "Catholicism", share: 32.9 }, { name: "Protestantism", share: 23.5 }] },
        { place: "Bavaria and Saarland", religions: [{ name: "Catholicism", share: 44.6 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Frank-Walter Steinmeier", photo: "assets/leaders/de-head-of-state.jpg" }] },
    leader: { title: "Chancellor", people: [{ name: "Friedrich Merz", photo: "assets/leaders/de.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Michael Schumacher", photo: "assets/famous/de-sportsperson.jpg" },
      { role: "movieStar", name: "Diane Kruger", photo: "assets/famous/de-movie-star.jpg" },
      { role: "famousPerson", name: "Albert Einstein", photo: "assets/famous/de-famous-person.jpg" },
    ],
  },
  {
    code: "gr", name: "Greece", continent: "Europe", capital: "Athens", population: 10482487, populationYear: 2021, populationSource: "census",
    language: "Greek", religion: "Eastern Orthodoxy", currency: "Euro", currencyCode: "EUR",
    hdi: 0.917, hdiYear: 2025, gdpPerCapita: 27063.66, gdpYear: 2025, flag: "assets/flags/gr.svg",
    neighbours: ["Albania", "Bulgaria", "North Macedonia", "Turkey"], map: "assets/maps/gr.svg",
    peoples: {
      map: "assets/maps/gr-peoples.svg",
      key: [{ colours: [0], text: "Greek" }],
    },
    religions: {
      map: "assets/maps/gr-religions.svg",
      key: [{ religions: [{ name: "Eastern Orthodoxy", share: 81.4 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Konstantinos Tasoulas", photo: "assets/leaders/gr-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Kyriakos Mitsotakis", photo: "assets/leaders/gr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Giannis Antetokounmpo", photo: "assets/famous/gr-sportsperson.jpg" },
      { role: "movieStar", name: "Melina Mercouri", photo: "assets/famous/gr-movie-star.jpg" },
      { role: "famousPerson", name: "Aristotle", photo: "assets/famous/gr-famous-person.jpg" },
    ],
  },
  {
    code: "hu", name: "Hungary", continent: "Europe", capital: "Budapest", population: 9603634, populationYear: 2022, populationSource: "census",
    language: "Hungarian", religion: "Christianity", currency: "Hungarian forint", currencyCode: "HUF",
    hdi: 0.878, hdiYear: 2025, gdpPerCapita: 25908.25, gdpYear: 2025, flag: "assets/flags/hu.svg",
    neighbours: ["Austria", "Croatia", "Romania", "Serbia", "Slovakia", "Slovenia", "Ukraine"], map: "assets/maps/hu.svg",
    peoples: {
      map: "assets/maps/hu-peoples.svg",
      key: [{ colours: [0], text: "Hungarian" }],
    },
    religions: {
      map: "assets/maps/hu-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 31.4 }] },
        { place: "Szabolcs-Szatmár-Bereg", religions: [{ name: "Calvinism", share: 29.7 }, { name: "Catholicism", share: 25.8 }] },
        { place: "Hajdú-Bihar", religions: [{ name: "Calvinism", share: 23.7 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "András Baka", photo: "assets/leaders/hu-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Péter Magyar", photo: "assets/leaders/hu.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ferenc Puskás", photo: "assets/famous/hu-sportsperson.jpg" },
      { role: "movieStar", name: "Zsa Zsa Gabor", photo: "assets/famous/hu-movie-star.jpg" },
      { role: "famousPerson", name: "Ernő Rubik", photo: "assets/famous/hu-famous-person.jpg" },
    ],
  },
  {
    code: "is", name: "Iceland", continent: "Europe", capital: "Reykjavík", population: 359122, populationYear: 2021, populationSource: "census",
    language: "Icelandic", religion: "Lutheranism", currency: "Icelandic króna", currencyCode: "ISK",
    hdi: 0.975, hdiYear: 2025, gdpPerCapita: 98168.13, gdpYear: 2025, flag: "assets/flags/is.svg",
    neighbours: [], map: "assets/maps/is.svg",
    peoples: {
      map: "assets/maps/is-peoples.svg",
      key: [{ colours: [0], text: "Icelandic" }],
    },
    religions: {
      map: "assets/maps/is-religions.svg",
      key: [{ religions: [{ name: "Lutheranism", share: 61.6 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Halla Tómasdóttir", photo: "assets/leaders/is-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Kristrún Frostadóttir", photo: "assets/leaders/is.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Hafþór Júlíus Björnsson", photo: "assets/famous/is-sportsperson.jpg" },
      { role: "famousPerson", name: "Björk", photo: "assets/famous/is-famous-person.jpg" },
    ],
  },
  {
    code: "ie", name: "Ireland", wikipedia: "Republic_of_Ireland", continent: "Europe", capital: "Dublin", population: 5149139, populationYear: 2022, populationSource: "census",
    language: "Irish, English", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.956, hdiYear: 2025, gdpPerCapita: 124327.97, gdpYear: 2025, flag: "assets/flags/ie.svg",
    neighbours: ["United Kingdom"], map: "assets/maps/ie.svg",
    peoples: {
      map: "assets/maps/ie-peoples.svg",
      key: [{ colours: [0], text: "Irish and English" }],
    },
    religions: {
      map: "assets/maps/ie-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 69.1 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Catherine Connolly", photo: "assets/leaders/ie-head-of-state.jpg" }] },
    leader: { title: "Taoiseach", people: [{ name: "Micheál Martin", photo: "assets/leaders/ie.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Conor McGregor", photo: "assets/famous/ie-sportsperson.jpg" },
      { role: "movieStar", name: "Cillian Murphy", photo: "assets/famous/ie-movie-star.jpg" },
      { role: "famousPerson", name: "James Joyce", photo: "assets/famous/ie-famous-person.jpg" },
    ],
  },
  {
    code: "it", name: "Italy", continent: "Europe", capital: "Rome", population: 59030133, populationYear: 2021, populationSource: "census",
    language: "Italian", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.921, hdiYear: 2025, gdpPerCapita: 43421.75, gdpYear: 2025, flag: "assets/flags/it.svg",
    neighbours: ["Austria", "France", "San Marino", "Slovenia", "Switzerland", "Vatican City"], map: "assets/maps/it.svg",
    peoples: {
      map: "assets/maps/it-peoples.svg",
      key: [
        { colours: [0], text: "Italian" },
        { colours: [1], text: "Italian and French" },
        { colours: [2, 3], text: "German and Italian, and Ladin in some towns" },
        { colours: [0, 4], text: "Italian, and Slovene in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/it-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 79.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Sergio Mattarella", photo: "assets/leaders/it-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Giorgia Meloni", photo: "assets/leaders/it.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Valentino Rossi", photo: "assets/famous/it-sportsperson.jpg" },
      { role: "movieStar", name: "Sophia Loren", photo: "assets/famous/it-movie-star.jpg" },
      { role: "famousPerson", name: "Leonardo da Vinci", photo: "assets/famous/it-famous-person.jpg" },
    ],
  },
  {
    code: "lv", name: "Latvia", continent: "Europe", capital: "Riga", population: 1893223, populationYear: 2021, populationSource: "census",
    language: "Latvian", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.887, hdiYear: 2025, gdpPerCapita: 26623.14, gdpYear: 2025, flag: "assets/flags/lv.svg",
    neighbours: ["Belarus", "Estonia", "Lithuania", "Russia"], map: "assets/maps/lv.svg",
    peoples: {
      map: "assets/maps/lv-peoples.svg",
      key: [{ colours: [0], text: "Latvian" }],
    },
    religions: {
      map: "assets/maps/lv-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 68.8 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Edgars Rinkēvičs", photo: "assets/leaders/lv-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Andris Kulbergs", photo: "assets/leaders/lv.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kristaps Porziņģis", photo: "assets/famous/lv-sportsperson.jpg" },
      { role: "famousPerson", name: "Mark Rothko", photo: "assets/famous/lv-famous-person.jpg" },
    ],
  },
  {
    code: "li", name: "Liechtenstein", continent: "Europe", capital: "Vaduz", population: 39055, populationYear: 2020, populationSource: "census",
    language: "German", religion: "Catholicism", currency: "Swiss franc", currencyCode: "CHF",
    hdi: 0.937, hdiYear: 2025, gdpPerCapita: 220161.78, gdpYear: 2024, flag: "assets/flags/li.svg",
    neighbours: ["Austria", "Switzerland"], map: "assets/maps/li.svg",
    peoples: {
      map: "assets/maps/li-peoples.svg",
      key: [{ colours: [0], text: "German" }],
    },
    religions: {
      map: "assets/maps/li-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 69.6 }] }],
    },
    headOfState: { title: "Prince", people: [{ name: "Hans-Adam II", wikipedia: "Hans-Adam_II_of_Liechtenstein", photo: "assets/leaders/li-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Brigitte Haas", photo: "assets/leaders/li.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Tina Weirather", photo: "assets/famous/li-sportsperson.jpg" },
    ],
  },
  {
    code: "lt", name: "Lithuania", continent: "Europe", capital: "Vilnius", population: 2810761, populationYear: 2021, populationSource: "census",
    language: "Lithuanian", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.895, hdiYear: 2025, gdpPerCapita: 33288.71, gdpYear: 2025, flag: "assets/flags/lt.svg",
    neighbours: ["Belarus", "Latvia", "Poland", "Russia"], map: "assets/maps/lt.svg",
    peoples: {
      map: "assets/maps/lt-peoples.svg",
      key: [{ colours: [0], text: "Lithuanian" }],
    },
    religions: {
      map: "assets/maps/lt-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 74.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Gitanas Nausėda", photo: "assets/leaders/lt-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mindaugas Sinkevičius", photo: "assets/leaders/lt.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Arvydas Sabonis", photo: "assets/famous/lt-sportsperson.jpg" },
      { role: "movieStar", name: "Donatas Banionis", photo: "assets/famous/lt-movie-star.jpg" },
    ],
  },
  {
    code: "lu", name: "Luxembourg", continent: "Europe", capital: "Luxembourg City", population: 643941, populationYear: 2021, populationSource: "census",
    language: "Luxembourgish, French, German", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.938, hdiYear: 2025, gdpPerCapita: 147360.29, gdpYear: 2025, flag: "assets/flags/lu.svg",
    neighbours: ["Belgium", "France", "Germany"], map: "assets/maps/lu.svg",
    peoples: {
      map: "assets/maps/lu-peoples.svg",
      key: [{ colours: [0], text: "Luxembourgish, French and German" }],
    },
    religions: {
      map: "assets/maps/lu-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 53 }] }],
    },
    headOfState: { title: "Grand Duke", people: [{ name: "Guillaume V", wikipedia: "Guillaume_V_of_Luxembourg", photo: "assets/leaders/lu-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Luc Frieden", photo: "assets/leaders/lu.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Andy Schleck", photo: "assets/famous/lu-sportsperson.jpg" },
      { role: "movieStar", name: "Vicky Krieps", photo: "assets/famous/lu-movie-star.jpg" },
      { role: "famousPerson", name: "Gabriel Lippmann", photo: "assets/famous/lu-famous-person.jpg" },
    ],
  },
  {
    code: "mt", name: "Malta", continent: "Europe", capital: "Valletta", population: 588254, populationYear: 2025, populationSource: "census",
    language: "Maltese, English", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.936, hdiYear: 2025, gdpPerCapita: 47997.86, gdpYear: 2025, flag: "assets/flags/mt.svg",
    neighbours: [], map: "assets/maps/mt.svg",
    peoples: {
      map: "assets/maps/mt-peoples.svg",
      key: [{ colours: [0], text: "Maltese and English" }],
    },
    religions: {
      map: "assets/maps/mt-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 82.6 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Myriam Spiteri Debono", photo: "assets/leaders/mt-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Robert Abela", photo: "assets/leaders/mt.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Tony Drago", photo: "assets/famous/mt-sportsperson.jpg" },
      { role: "famousPerson", name: "Edward de Bono", photo: "assets/famous/mt-famous-person.jpg" },
    ],
  },
  {
    code: "md", name: "Moldova", continent: "Europe", capital: "Chișinău", population: 2409207, populationYear: 2024, populationSource: "census",
    language: "Romanian", religion: "Eastern Orthodoxy", currency: "Moldovan leu", currencyCode: "MDL",
    hdi: 0.81, hdiYear: 2025, gdpPerCapita: 8561.58, gdpYear: 2025, flag: "assets/flags/md.svg",
    neighbours: ["Romania", "Ukraine"], map: "assets/maps/md.svg",
    peoples: {
      map: "assets/maps/md-peoples.svg",
      key: [
        { colours: [0], text: "Romanian" },
        { colours: [1], text: "Gagauz, Romanian and Russian" },
        { colours: [0, 2], text: "Russian and Ukrainian in Transnistria, not under Moldovan law" },
      ],
    },
    religions: {
      map: "assets/maps/md-religions.svg",
      key: [{ religions: [{ name: "Eastern Orthodoxy", share: 94.3 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Maia Sandu", photo: "assets/leaders/md-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Vasile Tofan", photo: "assets/leaders/md.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Dan Balan", photo: "assets/famous/md-famous-person.jpg" },
    ],
  },
  {
    code: "mc", name: "Monaco", continent: "Europe", capital: "Monaco", population: 38857, populationYear: 2025, populationSource: "census",
    language: "French", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: null, hdiYear: null, gdpPerCapita: 312316.95, gdpYear: 2025, flag: "assets/flags/mc.svg",
    neighbours: ["France"], map: "assets/maps/mc.svg",
    peoples: {
      map: "assets/maps/mc-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/mc-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 82.3 }] }],
    },
    headOfState: { title: "Sovereign Prince", people: [{ name: "Albert II", wikipedia: "Albert_II_of_Monaco", photo: "assets/leaders/mc-head-of-state.jpg" }] },
    leader: { title: "Minister of State", people: [{ name: "Christophe Mirmand", photo: "assets/leaders/mc.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Charles Leclerc", photo: "assets/famous/mc-sportsperson.jpg" },
    ],
  },
  {
    code: "me", name: "Montenegro", continent: "Europe", capital: "Podgorica", population: 623633, populationYear: 2023, populationSource: "census",
    language: "Montenegrin", religion: "Eastern Orthodoxy", currency: "Euro", currencyCode: "EUR",
    hdi: 0.872, hdiYear: 2025, gdpPerCapita: 14995.46, gdpYear: 2025, flag: "assets/flags/me.svg",
    neighbours: ["Albania", "Bosnia and Herzegovina", "Croatia", "Serbia"], map: "assets/maps/me.svg",
    peoples: {
      map: "assets/maps/me-peoples.svg",
      key: [
        { colours: [0], text: "Montenegrin, Serbian, Bosnian and Croatian" },
        { colours: [0, 1], text: "Also Albanian in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/me-religions.svg",
      key: [
        { religions: [{ name: "Eastern Orthodoxy", share: 82.1 }] },
        { place: "Bar, Berane, Bijelo Polje and Petnjica", religions: [{ name: "Eastern Orthodoxy", share: 58.4 }, { name: "Islam", share: 35.4 }] },
        { place: "Gusinje, Plav, Rožaje and Ulcinj", religions: [{ name: "Islam", share: 86.4 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Jakov Milatović", photo: "assets/leaders/me-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Milojko Spajić", photo: "assets/leaders/me.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Predrag Mijatović", photo: "assets/famous/me-sportsperson.jpg" },
    ],
  },
  {
    code: "nl", name: "Netherlands", continent: "Europe", capital: "Amsterdam", population: 17475415, populationYear: 2021, populationSource: "census",
    language: "Dutch", religion: "Christianity", currency: "Euro", currencyCode: "EUR",
    hdi: 0.96, hdiYear: 2025, gdpPerCapita: 73131.3, gdpYear: 2025, flag: "assets/flags/nl.svg",
    neighbours: ["Belgium", "Germany"], map: "assets/maps/nl.svg",
    peoples: {
      map: "assets/maps/nl-peoples.svg",
      key: [
        { colours: [0], text: "Dutch" },
        { colours: [1], text: "Dutch and West Frisian" },
      ],
    },
    religions: {
      map: "assets/maps/nl-religions.svg",
      key: [
        { religions: [{ name: "Protestantism", share: 17.8 }] },
        { place: "Limburg, North Brabant and North Holland", religions: [{ name: "Catholicism", share: 26 }] },
      ],
    },
    headOfState: { title: "King", people: [{ name: "Willem-Alexander", wikipedia: "Willem-Alexander_of_the_Netherlands", photo: "assets/leaders/nl-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Rob Jetten", photo: "assets/leaders/nl.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Max Verstappen", photo: "assets/famous/nl-sportsperson.jpg" },
      { role: "movieStar", name: "Rutger Hauer", photo: "assets/famous/nl-movie-star.jpg" },
      { role: "famousPerson", name: "Vincent van Gogh", photo: "assets/famous/nl-famous-person.jpg" },
    ],
    territories: [
      { name: "Aruba", flag: "assets/flags/aw.svg" },
      { name: "Caribbean Netherlands" },
      { name: "Curaçao", flag: "assets/flags/cw.svg" },
      { name: "Sint Maarten", flag: "assets/flags/sx.svg" },
    ],
  },
  {
    code: "mk", name: "North Macedonia", continent: "Europe", capital: "Skopje", population: 1836713, populationYear: 2021, populationSource: "census",
    language: "Macedonian, Albanian", religion: "Christianity", currency: "Macedonian denar", currencyCode: "MKD",
    hdi: 0.826, hdiYear: 2025, gdpPerCapita: 11107.95, gdpYear: 2025, flag: "assets/flags/mk.svg",
    neighbours: ["Albania", "Bulgaria", "Greece", "Serbia"], map: "assets/maps/mk.svg",
    peoples: {
      map: "assets/maps/mk-peoples.svg",
      key: [
        { colours: [0], text: "Macedonian and Albanian" },
        { colours: [0, 1], text: "Also Turkish or Romani in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/mk-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 84.2 }] },
        { religions: [{ name: "Islam", share: 85.6 }] },
        { religions: [{ name: "Christianity", share: 61.9 }, { name: "Islam", share: 30.4 }] },
        { religions: [{ name: "Islam", share: 63.6 }, { name: "Christianity", share: 30.6 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Gordana Siljanovska-Davkova", photo: "assets/leaders/mk-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Hristijan Mickoski", photo: "assets/leaders/mk.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Goran Pandev", photo: "assets/famous/mk-sportsperson.jpg" },
      { role: "famousPerson", name: "Mother Teresa", photo: "assets/famous/mk-famous-person.jpg" },
    ],
  },
  {
    code: "no", name: "Norway", continent: "Europe", capital: "Oslo", population: 5391369, populationYear: 2021, populationSource: "census",
    language: "Norwegian", religion: "Lutheranism", currency: "Norwegian krone", currencyCode: "NOK",
    hdi: 0.973, hdiYear: 2025, gdpPerCapita: 94594.19, gdpYear: 2025, flag: "assets/flags/no.svg",
    neighbours: ["Finland", "Russia", "Sweden"], map: "assets/maps/no.svg",
    peoples: {
      map: "assets/maps/no-peoples.svg",
      key: [
        { colours: [0], text: "Norwegian" },
        { colours: [0, 1], text: "Norwegian, and Sámi in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/no-religions.svg",
      key: [{ religions: [{ name: "Lutheranism", share: 61.7 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Haakon VIII", photo: "assets/leaders/no-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Jonas Gahr Støre", photo: "assets/leaders/no.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Erling Haaland", photo: "assets/famous/no-sportsperson.jpg" },
      { role: "movieStar", name: "Liv Ullmann", photo: "assets/famous/no-movie-star.jpg" },
      { role: "famousPerson", name: "Edvard Munch", photo: "assets/famous/no-famous-person.jpg" },
    ],
  },
  {
    code: "pl", name: "Poland", continent: "Europe", capital: "Warsaw", population: 38036118, populationYear: 2021, populationSource: "census",
    language: "Polish", religion: "Catholicism", currency: "Polish złoty", currencyCode: "PLN",
    hdi: 0.918, hdiYear: 2025, gdpPerCapita: 28591.91, gdpYear: 2025, flag: "assets/flags/pl.svg",
    neighbours: ["Belarus", "Czechia", "Germany", "Lithuania", "Russia", "Slovakia", "Ukraine"], map: "assets/maps/pl.svg",
    peoples: {
      map: "assets/maps/pl-peoples.svg",
      key: [
        { colours: [0], text: "Polish" },
        { colours: [0, 1], text: "Polish, and German in some towns" },
        { colours: [0, 2], text: "Polish, and Kashubian in some towns" },
        { colours: [0, 3], text: "Polish, and Lithuanian and Belarusian in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/pl-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 71.4 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Karol Nawrocki", photo: "assets/leaders/pl-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Donald Tusk", photo: "assets/leaders/pl.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Robert Lewandowski", photo: "assets/famous/pl-sportsperson.jpg" },
      { role: "movieStar", name: "Pola Negri", photo: "assets/famous/pl-movie-star.jpg" },
      { role: "famousPerson", name: "Marie Curie", photo: "assets/famous/pl-famous-person.jpg" },
    ],
  },
  {
    code: "pt", name: "Portugal", continent: "Europe", capital: "Lisbon", population: 10343066, populationYear: 2021, populationSource: "census",
    language: "Portuguese", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.892, hdiYear: 2025, gdpPerCapita: 30567.63, gdpYear: 2025, flag: "assets/flags/pt.svg",
    neighbours: ["Spain"], map: "assets/maps/pt.svg",
    peoples: {
      map: "assets/maps/pt-peoples.svg",
      key: [{ colours: [0], text: "Portuguese" }],
    },
    religions: {
      map: "assets/maps/pt-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 80.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "António José Seguro", photo: "assets/leaders/pt-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Luís Montenegro", photo: "assets/leaders/pt.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Cristiano Ronaldo", photo: "assets/famous/pt-sportsperson.jpg" },
      { role: "movieStar", name: "Joaquim de Almeida", photo: "assets/famous/pt-movie-star.jpg" },
      { role: "famousPerson", name: "Vasco da Gama", photo: "assets/famous/pt-famous-person.jpg" },
    ],
  },
  {
    code: "ro", name: "Romania", continent: "Europe", capital: "Bucharest", population: 19053815, populationYear: 2021, populationSource: "census",
    language: "Romanian", religion: "Eastern Orthodoxy", currency: "Romanian leu", currencyCode: "RON",
    hdi: 0.847, hdiYear: 2025, gdpPerCapita: 22670.66, gdpYear: 2025, flag: "assets/flags/ro.svg",
    neighbours: ["Bulgaria", "Hungary", "Moldova", "Serbia", "Ukraine"], map: "assets/maps/ro.svg",
    peoples: {
      map: "assets/maps/ro-peoples.svg",
      key: [{ colours: [0], text: "Romanian" }],
    },
    religions: {
      map: "assets/maps/ro-religions.svg",
      key: [
        { religions: [{ name: "Eastern Orthodoxy", share: 76.6 }] },
        { place: "Mureș", religions: [{ name: "Eastern Orthodoxy", share: 48.4 }, { name: "Calvinism", share: 22.1 }] },
        { place: "Satu Mare", religions: [{ name: "Eastern Orthodoxy", share: 46.2 }, { name: "Catholicism", share: 20.9 }] },
        { place: "Harghita", religions: [{ name: "Catholicism", share: 61.3 }] },
        { place: "Covasna", religions: [{ name: "Catholicism", share: 32.2 }, { name: "Calvinism", share: 30.3 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Nicușor Dan", photo: "assets/leaders/ro-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Luca Niculescu", photo: "assets/leaders/ro.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Nadia Comăneci", photo: "assets/famous/ro-sportsperson.jpg" },
      { role: "movieStar", name: "Sebastian Stan", photo: "assets/famous/ro-movie-star.jpg" },
      { role: "famousPerson", name: "Constantin Brâncuși", photo: "assets/famous/ro-famous-person.jpg" },
    ],
  },
  {
    code: "ru", name: "Russia", continent: "Europe", capital: "Moscow", population: 144699673, populationYear: 2021, populationSource: "census",
    language: "Russian", religion: "Eastern Orthodoxy", currency: "Russian ruble", currencyCode: "RUB",
    hdi: 0.853, hdiYear: 2025, gdpPerCapita: 17546.61, gdpYear: 2025, flag: "assets/flags/ru.svg",
    neighbours: ["Azerbaijan", "Belarus", "China", "Estonia", "Finland", "Georgia", "Kazakhstan", "Latvia", "Lithuania", "Mongolia", "North Korea", "Norway", "Poland", "Ukraine"], map: "assets/maps/ru.svg",
    peoples: {
      map: "assets/maps/ru-peoples.svg",
      key: [
        { colours: [0], text: "Russian" },
        { colours: [1], text: "Tatar" },
        { colours: [2], text: "Bashkir" },
        { colours: [3], text: "Chechen" },
        { colours: [4], text: "Chuvash" },
        { colours: [5], text: "Yakut" },
        { colours: [6], text: "Languages of Dagestan" },
        { colours: [7], text: "Languages of the other republics" },
      ],
    },
    religions: {
      map: "assets/maps/ru-religions.svg",
      key: [{ religions: [{ name: "Eastern Orthodoxy", share: 67 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Vladimir Putin", photo: "assets/leaders/ru-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mikhail Mishustin", photo: "assets/leaders/ru.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Maria Sharapova", photo: "assets/famous/ru-sportsperson.jpg" },
      { role: "famousPerson", name: "Yuri Gagarin", photo: "assets/famous/ru-famous-person.jpg" },
    ],
  },
  {
    code: "sm", name: "San Marino", continent: "Europe", capital: "City of San Marino", population: 33605, populationYear: 2026, populationSource: "estimate",
    language: "Italian", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.893, hdiYear: 2025, gdpPerCapita: 59871.33, gdpYear: 2023, flag: "assets/flags/sm.svg",
    neighbours: ["Italy"], map: "assets/maps/sm.svg",
    peoples: {
      map: "assets/maps/sm-peoples.svg",
      key: [{ colours: [0], text: "Italian" }],
    },
    religions: {
      map: "assets/maps/sm-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 85.5 }] }],
    },
    leader: { title: "Captains Regent", people: [{ name: "Gerardo Giovagnoli" }, { name: "William Casali" }] },
    famous: [
      { role: "sportsperson", name: "Massimo Bonini", photo: "assets/famous/sm-sportsperson.jpg" },
    ],
  },
  {
    code: "rs", name: "Serbia", continent: "Europe", capital: "Belgrade", population: 6647003, populationYear: 2022, populationSource: "census",
    language: "Serbian", religion: "Eastern Orthodoxy", currency: "Serbian dinar", currencyCode: "RSD",
    hdi: 0.842, hdiYear: 2025, gdpPerCapita: 15503.66, gdpYear: 2025, flag: "assets/flags/rs.svg",
    neighbours: ["Albania", "Bosnia and Herzegovina", "Bulgaria", "Croatia", "Hungary", "Montenegro", "North Macedonia", "Romania"], map: "assets/maps/rs.svg",
    peoples: {
      map: "assets/maps/rs-peoples.svg",
      key: [
        { colours: [0], text: "Serbian" },
        { colours: [0, 1], text: "Serbian, and Hungarian, Slovak, Romanian, Croatian and Rusyn in some towns" },
        { colours: [0, 2], text: "Serbian, and Albanian, Bosnian or Bulgarian in some towns" },
        { colours: [0, 3], text: "Albanian and Serbian in Kosovo" },
      ],
    },
    religions: {
      map: "assets/maps/rs-religions.svg",
      key: [
        { religions: [{ name: "Eastern Orthodoxy", share: 85.2 }] },
        { place: "Kosovo", religions: [{ name: "Islam", share: 93.5 }] },
        { place: "Raška and Pčinja", religions: [{ name: "Eastern Orthodoxy", share: 56.6 }, { name: "Islam", share: 36.7 }] },
        { place: "North Bačka", religions: [{ name: "Catholicism", share: 46.8 }, { name: "Eastern Orthodoxy", share: 30.8 }] },
        { place: "North Banat", religions: [{ name: "Eastern Orthodoxy", share: 45.3 }, { name: "Catholicism", share: 43.5 }] },
      ],
    },
    headOfState: { title: "Acting President", people: [{ name: "Aleksandar Čupić", photo: "assets/leaders/rs-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Đuro Macut", photo: "assets/leaders/rs.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Novak Djokovic", photo: "assets/famous/rs-sportsperson.jpg" },
      { role: "famousPerson", name: "Marina Abramović", photo: "assets/famous/rs-famous-person.jpg" },
    ],
  },
  {
    code: "sk", name: "Slovakia", continent: "Europe", capital: "Bratislava", population: 5449270, populationYear: 2021, populationSource: "census",
    language: "Slovak", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.889, hdiYear: 2025, gdpPerCapita: 28540.42, gdpYear: 2025, flag: "assets/flags/sk.svg",
    neighbours: ["Austria", "Czechia", "Hungary", "Poland", "Ukraine"], map: "assets/maps/sk.svg",
    peoples: {
      map: "assets/maps/sk-peoples.svg",
      key: [{ colours: [0], text: "Slovak" }],
    },
    religions: {
      map: "assets/maps/sk-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 59.8 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Peter Pellegrini", photo: "assets/leaders/sk-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Robert Fico", photo: "assets/leaders/sk.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Peter Sagan", photo: "assets/famous/sk-sportsperson.jpg" },
      { role: "famousPerson", name: "Milan Rastislav Štefánik", photo: "assets/famous/sk-famous-person.jpg" },
    ],
  },
  {
    code: "si", name: "Slovenia", continent: "Europe", capital: "Ljubljana", population: 2108977, populationYear: 2021, populationSource: "census",
    language: "Slovene", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: 0.936, hdiYear: 2025, gdpPerCapita: 37703.92, gdpYear: 2025, flag: "assets/flags/si.svg",
    neighbours: ["Austria", "Croatia", "Hungary", "Italy"], map: "assets/maps/si.svg",
    peoples: {
      map: "assets/maps/si-peoples.svg",
      key: [
        { colours: [0], text: "Slovene" },
        { colours: [0, 1], text: "Slovene and Italian" },
        { colours: [0, 2], text: "Slovene and Hungarian" },
      ],
    },
    religions: {
      map: "assets/maps/si-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 53.8 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Nataša Pirc Musar", photo: "assets/leaders/si-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Janez Janša", photo: "assets/leaders/si.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Luka Dončić", photo: "assets/famous/si-sportsperson.jpg" },
      { role: "famousPerson", name: "Slavoj Žižek", photo: "assets/famous/si-famous-person.jpg" },
    ],
  },
  {
    code: "se", name: "Sweden", continent: "Europe", capital: "Stockholm", population: 10452326, populationYear: 2021, populationSource: "census",
    language: "Swedish", religion: "Lutheranism", currency: "Swedish krona", currencyCode: "SEK",
    hdi: 0.962, hdiYear: 2025, gdpPerCapita: 63844.93, gdpYear: 2025, flag: "assets/flags/se.svg",
    neighbours: ["Finland", "Norway"], map: "assets/maps/se.svg",
    peoples: {
      map: "assets/maps/se-peoples.svg",
      key: [{ colours: [0], text: "Swedish" }],
    },
    religions: {
      map: "assets/maps/se-religions.svg",
      key: [{ religions: [{ name: "Lutheranism", share: 50.7 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Carl XVI Gustaf", photo: "assets/leaders/se-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ulf Kristersson", photo: "assets/leaders/se.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Zlatan Ibrahimović", photo: "assets/famous/se-sportsperson.jpg" },
      { role: "movieStar", name: "Ingrid Bergman", photo: "assets/famous/se-movie-star.jpg" },
      { role: "famousPerson", name: "Alfred Nobel", photo: "assets/famous/se-famous-person.jpg" },
    ],
  },
  {
    code: "ch", name: "Switzerland", continent: "Europe", capital: "Bern", population: 8670300, populationYear: 2020, populationSource: "census",
    language: "German, French, Italian, Romansh", religion: "Christianity", currency: "Swiss franc", currencyCode: "CHF",
    hdi: 0.971, hdiYear: 2025, gdpPerCapita: 114829.34, gdpYear: 2025, flag: "assets/flags/ch.svg",
    neighbours: ["Austria", "France", "Germany", "Italy", "Liechtenstein"], map: "assets/maps/ch.svg",
    peoples: {
      map: "assets/maps/ch-peoples.svg",
      key: [
        { colours: [0], text: "German" },
        { colours: [1], text: "French" },
        { colours: [2], text: "Italian" },
        { colours: [0, 1], text: "German and French" },
        { colours: [0, 3, 2], text: "German, Romansh and Italian" },
      ],
    },
    religions: {
      map: "assets/maps/ch-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 39.3 }] },
        { religions: [{ name: "Protestantism", share: 25.1 }, { name: "Catholicism", share: 23.5 }] },
        { place: "Bern and Schaffhausen", religions: [{ name: "Protestantism", share: 43.5 }] },
        { place: "Grisons", religions: [{ name: "Catholicism", share: 38.9 }, { name: "Protestantism", share: 28.5 }] },
      ],
    },
    leader: { title: "President of the Confederation", people: [{ name: "Ignazio Cassis", photo: "assets/leaders/ch.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Roger Federer", photo: "assets/famous/ch-sportsperson.jpg" },
      { role: "movieStar", name: "Ursula Andress", photo: "assets/famous/ch-movie-star.jpg" },
      { role: "famousPerson", name: "Henry Dunant", photo: "assets/famous/ch-famous-person.jpg" },
    ],
  },
  {
    code: "ua", name: "Ukraine", continent: "Europe", capital: "Kyiv", population: 48457102, populationYear: 2001, populationSource: "census",
    language: "Ukrainian", religion: "Eastern Orthodoxy", currency: "Ukrainian hryvnia", currencyCode: "UAH",
    hdi: 0.807, hdiYear: 2025, gdpPerCapita: 5865.88, gdpYear: 2025, flag: "assets/flags/ua.svg",
    neighbours: ["Belarus", "Hungary", "Moldova", "Poland", "Romania", "Russia", "Slovakia"], map: "assets/maps/ua.svg",
    peoples: {
      map: "assets/maps/ua-peoples.svg",
      key: [
        { colours: [0], text: "Ukrainian" },
        { colours: [0, 1], text: "Ukrainian, Russian and Crimean Tatar" },
      ],
    },
    religions: {
      map: "assets/maps/ua-religions.svg",
      key: [{ religions: [{ name: "Eastern Orthodoxy", share: 72 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Volodymyr Zelenskyy", photo: "assets/leaders/ua-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Serhii Koretskyi", photo: "assets/leaders/ua.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Andriy Shevchenko", photo: "assets/famous/ua-sportsperson.jpg" },
      { role: "movieStar", name: "Mila Kunis", photo: "assets/famous/ua-movie-star.jpg" },
      { role: "famousPerson", name: "Taras Shevchenko", photo: "assets/famous/ua-famous-person.jpg" },
    ],
  },
  {
    code: "gb", name: "United Kingdom", continent: "Europe", capital: "London", population: 66912637, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Pound sterling", currencyCode: "GBP",
    hdi: 0.948, hdiYear: 2025, gdpPerCapita: 57679.2, gdpYear: 2025, flag: "assets/flags/gb.svg",
    neighbours: ["Ireland"], map: "assets/maps/gb.svg",
    peoples: {
      map: "assets/maps/gb-peoples.svg",
      key: [
        { colours: [0], text: "English" },
        { colours: [1], text: "Welsh and English" },
        { colours: [2], text: "Scottish Gaelic, Scots and English" },
        { colours: [3], text: "Irish and English" },
      ],
    },
    religions: {
      map: "assets/maps/gb-religions.svg",
      key: [
        { place: "England", religions: [{ name: "Christianity", share: 46.3 }] },
        { place: "Northern Ireland", religions: [{ name: "Catholicism", share: 42.3 }, { name: "Protestantism", share: 37.4 }] },
        { place: "Scotland", religions: [{ name: "Christianity", share: 38.8 }] },
        { place: "Wales", religions: [{ name: "Christianity", share: 43.6 }] },
      ],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Andy Burnham", photo: "assets/leaders/gb.jpg" }] },
    famous: [
      { role: "sportsperson", name: "David Beckham", photo: "assets/famous/gb-sportsperson.jpg" },
      { role: "movieStar", name: "Daniel Craig", photo: "assets/famous/gb-movie-star.jpg" },
      { role: "famousPerson", name: "William Shakespeare", photo: "assets/famous/gb-famous-person.jpg" },
    ],
    territories: [
      { name: "Anguilla", flag: "assets/flags/ai.svg" },
      { name: "Bermuda", flag: "assets/flags/bm.svg" },
      { name: "British Virgin Islands", flag: "assets/flags/vg.svg" },
      { name: "Cayman Islands", flag: "assets/flags/ky.svg" },
      { name: "Falkland Islands", flag: "assets/flags/fk.svg" },
      { name: "Gibraltar", flag: "assets/flags/gi.svg" },
      { name: "Guernsey", wikipedia: "Bailiwick_of_Guernsey", flag: "assets/flags/gg.svg" },
      { name: "Isle of Man", flag: "assets/flags/im.svg" },
      { name: "Jersey", flag: "assets/flags/je.svg" },
      { name: "Montserrat", flag: "assets/flags/ms.svg" },
      { name: "Pitcairn Islands", flag: "assets/flags/pn.svg" },
      { name: "Saint Helena, Ascension and Tristan da Cunha" },
      { name: "Turks and Caicos Islands", flag: "assets/flags/tc.svg" },
    ],
  },
  {
    code: "va", name: "Vatican City", continent: "Europe", capital: "Vatican City", population: 882, populationYear: 2024, populationSource: "estimate",
    language: "Italian", religion: "Catholicism", currency: "Euro", currencyCode: "EUR",
    hdi: null, hdiYear: null, gdpPerCapita: null, gdpYear: null, flag: "assets/flags/va.svg",
    neighbours: ["Italy"], map: "assets/maps/va.svg",
    peoples: {
      map: "assets/maps/va-peoples.svg",
      key: [{ colours: [0], text: "Italian and Latin" }],
    },
    religions: {
      map: "assets/maps/va-religions.svg",
      key: [{ religions: [{ name: "Catholicism" }] }],
    },
    headOfState: { title: "Pope", people: [{ name: "Leo XIV", wikipedia: "Pope_Leo_XIV", photo: "assets/leaders/va-head-of-state.jpg" }] },
    leader: { title: "President of the Governorate", people: [{ name: "Raffaella Petrini", photo: "assets/leaders/va.jpg" }] },
  },
  // The other American countries, in alphabetical order.
  {
    code: "ag", name: "Antigua and Barbuda", continent: "North America", capital: "St. John's", population: 85567, populationYear: 2011, populationSource: "census",
    language: "English, Spanish", religion: "Protestantism", currency: "Eastern Caribbean dollar", currencyCode: "XCD",
    hdi: 0.857, hdiYear: 2025, gdpPerCapita: 23876.97, gdpYear: 2025, flag: "assets/flags/ag.svg",
    neighbours: [], map: "assets/maps/ag.svg",
    peoples: {
      map: "assets/maps/ag-peoples.svg",
      key: [{ colours: [0], text: "English and Spanish" }],
    },
    religions: {
      map: "assets/maps/ag-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 71.3 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Gaston Browne", photo: "assets/leaders/ag.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Viv Richards", photo: "assets/famous/ag-sportsperson.jpg" },
      { role: "famousPerson", name: "Jamaica Kincaid", photo: "assets/famous/ag-famous-person.jpg" },
    ],
  },
  {
    code: "bs", name: "Bahamas", continent: "North America", capital: "Nassau", population: 398165, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Protestantism", currency: "Bahamian dollar", currencyCode: "BSD",
    hdi: 0.848, hdiYear: 2025, gdpPerCapita: 42722.80, gdpYear: 2025, flag: "assets/flags/bs.svg",
    neighbours: [], map: "assets/maps/bs.svg",
    peoples: {
      map: "assets/maps/bs-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/bs-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 75.1 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Philip Davis", photo: "assets/leaders/bs.jpg", wikipedia: "Philip_Davis_(Bahamian_politician)" }] },
    famous: [
      { role: "sportsperson", name: "Shaunae Miller-Uibo", photo: "assets/famous/bs-sportsperson.jpg" },
      { role: "movieStar", name: "Sidney Poitier", photo: "assets/famous/bs-movie-star.jpg" },
      { role: "famousPerson", name: "Lynden Pindling", photo: "assets/famous/bs-famous-person.jpg" },
    ],
  },
  {
    code: "bb", name: "Barbados", continent: "North America", capital: "Bridgetown", population: 269090, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Barbadian dollar", currencyCode: "BBD",
    hdi: 0.794, hdiYear: 2025, gdpPerCapita: 28364.82, gdpYear: 2025, flag: "assets/flags/bb.svg",
    neighbours: [], map: "assets/maps/bb.svg",
    peoples: {
      map: "assets/maps/bb-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/bb-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 75.6 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Jeffrey Bostic", photo: "assets/leaders/bb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mia Mottley", photo: "assets/leaders/bb.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Garfield Sobers", photo: "assets/famous/bb-sportsperson.jpg" },
      { role: "famousPerson", name: "Rihanna", photo: "assets/famous/bb-famous-person.jpg" },
    ],
  },
  {
    code: "bz", name: "Belize", continent: "North America", capital: "Belmopan", population: 397483, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Belize dollar", currencyCode: "BZD",
    hdi: 0.721, hdiYear: 2025, gdpPerCapita: 7884.28, gdpYear: 2025, flag: "assets/flags/bz.svg",
    neighbours: ["Guatemala", "Mexico"], map: "assets/maps/bz.svg",
    peoples: {
      map: "assets/maps/bz-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/bz-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 61.9 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Johnny Briceño", photo: "assets/leaders/bz.jpg" }] },
    famous: [
      { role: "movieStar", name: "Arlen Escarpeta", photo: "assets/famous/bz-movie-star.jpg" },
      { role: "famousPerson", name: "Andy Palacio", photo: "assets/famous/bz-famous-person.jpg" },
    ],
  },
  {
    code: "bo", name: "Bolivia", continent: "South America", capital: "Sucre", population: 11365333, populationYear: 2024, populationSource: "census",
    language: "Spanish, Quechua, Aymara, Guaraní", religion: "Catholicism", currency: "Bolivian boliviano", currencyCode: "BOB",
    hdi: 0.742, hdiYear: 2025, gdpPerCapita: 5147.81, gdpYear: 2025, flag: "assets/flags/bo.svg",
    neighbours: ["Argentina", "Brazil", "Chile", "Paraguay", "Peru"], map: "assets/maps/bo.svg",
    peoples: {
      map: "assets/maps/bo-peoples.svg",
      key: [{ colours: [0], text: "Spanish and 36 Indigenous languages" }],
    },
    religions: {
      map: "assets/maps/bo-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 81.4 }] }],
    },
    leader: { title: "President", people: [{ name: "Rodrigo Paz", photo: "assets/leaders/bo.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Marco Etcheverry", photo: "assets/famous/bo-sportsperson.jpg" },
      { role: "famousPerson", name: "Jaime Escalante", photo: "assets/famous/bo-famous-person.jpg" },
    ],
  },
  {
    code: "br", name: "Brazil", continent: "South America", capital: "Brasília", population: 203080756, populationYear: 2022, populationSource: "census",
    language: "Portuguese", religion: "Catholicism", currency: "Brazilian real", currencyCode: "BRL",
    hdi: 0.798, hdiYear: 2025, gdpPerCapita: 10713.29, gdpYear: 2025, flag: "assets/flags/br.svg",
    neighbours: ["Argentina", "Bolivia", "Colombia", "Guyana", "Paraguay", "Peru", "Suriname", "Uruguay", "Venezuela"], map: "assets/maps/br.svg",
    borderTerritories: ["French Guiana"],
    peoples: {
      map: "assets/maps/br-peoples.svg",
      key: [
        { colours: [0], text: "Portuguese" },
        { colours: [1], text: "Portuguese and Indigenous languages" },
      ],
    },
    religions: {
      map: "assets/maps/br-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 56.5 }, { name: "Protestantism", share: 27 }] },
        { place: "Acre and Rondônia", religions: [{ name: "Protestantism", share: 42.2 }, { name: "Catholicism", share: 40.2 }] },
        { place: "Piauí and Sergipe", religions: [{ name: "Catholicism", share: 73.5 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Luiz Inácio Lula da Silva", photo: "assets/leaders/br.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Pelé", photo: "assets/famous/br-sportsperson.jpg" },
      { role: "movieStar", name: "Wagner Moura", photo: "assets/famous/br-movie-star.jpg" },
      { role: "famousPerson", name: "Paulo Coelho", photo: "assets/famous/br-famous-person.jpg" },
    ],
  },
  {
    code: "ca", name: "Canada", continent: "North America", capital: "Ottawa", population: 36991981, populationYear: 2021, populationSource: "census",
    language: "English, French", religion: "Christianity", currency: "Canadian dollar", currencyCode: "CAD",
    hdi: 0.938, hdiYear: 2025, gdpPerCapita: 55728.44, gdpYear: 2025, flag: "assets/flags/ca.svg",
    neighbours: ["United States"], map: "assets/maps/ca.svg",
    borderTerritories: ["Greenland"],
    peoples: {
      map: "assets/maps/ca-peoples.svg",
      key: [
        { colours: [0], text: "English and French" },
        { colours: [1], text: "English, French and nine Indigenous languages" },
        { colours: [2], text: "English, French and Inuktut" },
      ],
    },
    religions: {
      map: "assets/maps/ca-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 53.3 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mark Carney", photo: "assets/leaders/ca.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Wayne Gretzky", photo: "assets/famous/ca-sportsperson.jpg" },
      { role: "movieStar", name: "Ryan Reynolds", photo: "assets/famous/ca-movie-star.jpg" },
      { role: "famousPerson", name: "Celine Dion", photo: "assets/famous/ca-famous-person.jpg" },
    ],
  },
  {
    code: "cl", name: "Chile", continent: "South America", capital: "Santiago", population: 18480432, populationYear: 2024, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Chilean peso", currencyCode: "CLP",
    hdi: 0.897, hdiYear: 2025, gdpPerCapita: 17994.59, gdpYear: 2025, flag: "assets/flags/cl.svg",
    neighbours: ["Argentina", "Bolivia", "Peru"], map: "assets/maps/cl.svg",
    peoples: {
      map: "assets/maps/cl-peoples.svg",
      key: [
        { colours: [0], text: "Spanish" },
        { colours: [0, 1], text: "Spanish, and Mapudungun in some towns" },
      ],
    },
    religions: {
      map: "assets/maps/cl-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 56.1 }] },
        { place: "Biobío, La Araucanía, Los Ríos and Ñuble", religions: [{ name: "Catholicism", share: 45.4 }, { name: "Protestantism", share: 29.6 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "José Antonio Kast", photo: "assets/leaders/cl.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Alexis Sánchez", photo: "assets/famous/cl-sportsperson.jpg" },
      { role: "movieStar", name: "Pedro Pascal", photo: "assets/famous/cl-movie-star.jpg" },
      { role: "famousPerson", name: "Pablo Neruda", photo: "assets/famous/cl-famous-person.jpg" },
    ],
  },
  {
    code: "co", name: "Colombia", continent: "South America", capital: "Bogotá", population: 48258494, populationYear: 2018, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Colombian peso", currencyCode: "COP",
    hdi: 0.798, hdiYear: 2025, gdpPerCapita: 8555.73, gdpYear: 2025, flag: "assets/flags/co.svg",
    neighbours: ["Brazil", "Ecuador", "Panama", "Peru", "Venezuela"], map: "assets/maps/co.svg",
    peoples: {
      map: "assets/maps/co-peoples.svg",
      key: [{ colours: [0], text: "Spanish, and Indigenous languages, English and Creole in their territories" }],
    },
    religions: {
      map: "assets/maps/co-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 63.6 }] }],
    },
    leader: { title: "President", people: [{ name: "Abelardo de la Espriella", photo: "assets/leaders/co.jpg" }] },
    famous: [
      { role: "sportsperson", name: "James Rodríguez", photo: "assets/famous/co-sportsperson.jpg" },
      { role: "movieStar", name: "Sofía Vergara", photo: "assets/famous/co-movie-star.jpg" },
      { role: "famousPerson", name: "Gabriel García Márquez", photo: "assets/famous/co-famous-person.jpg" },
    ],
  },
  {
    code: "cr", name: "Costa Rica", continent: "North America", capital: "San José", population: 5044197, populationYear: 2022, populationSource: "estimate",
    language: "Spanish", religion: "Christianity", currency: "Costa Rican colón", currencyCode: "CRC",
    hdi: 0.838, hdiYear: 2025, gdpPerCapita: 19970.10, gdpYear: 2025, flag: "assets/flags/cr.svg",
    neighbours: ["Nicaragua", "Panama"], map: "assets/maps/cr.svg",
    peoples: {
      map: "assets/maps/cr-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/cr-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 72.6 }] }],
    },
    leader: { title: "President", people: [{ name: "Laura Fernández", photo: "assets/leaders/cr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Keylor Navas", photo: "assets/famous/cr-sportsperson.jpg" },
      { role: "movieStar", name: "Harry Shum Jr.", photo: "assets/famous/cr-movie-star.jpg" },
      { role: "famousPerson", name: "Franklin Chang-Díaz", photo: "assets/famous/cr-famous-person.jpg" },
    ],
  },
  {
    code: "cu", name: "Cuba", continent: "North America", capital: "Havana", population: 11167325, populationYear: 2012, populationSource: "census",
    language: "Spanish", religion: "Christianity", currency: "Cuban peso", currencyCode: "CUP",
    hdi: 0.761, hdiYear: 2025, gdpPerCapita: 9605.28, gdpYear: 2020, flag: "assets/flags/cu.svg",
    neighbours: [], map: "assets/maps/cu.svg",
    peoples: {
      map: "assets/maps/cu-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/cu-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 58.9 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Miguel Díaz-Canel", photo: "assets/leaders/cu-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Manuel Marrero", photo: "assets/leaders/cu.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Javier Sotomayor", photo: "assets/famous/cu-sportsperson.jpg" },
      { role: "movieStar", name: "Ana de Armas", photo: "assets/famous/cu-movie-star.jpg" },
      { role: "famousPerson", name: "José Martí", photo: "assets/famous/cu-famous-person.jpg" },
    ],
  },
  {
    code: "dm", name: "Dominica", continent: "North America", capital: "Roseau", population: 71293, populationYear: 2011, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Eastern Caribbean dollar", currencyCode: "XCD",
    hdi: 0.769, hdiYear: 2025, gdpPerCapita: 11206.75, gdpYear: 2025, flag: "assets/flags/dm.svg",
    neighbours: [], map: "assets/maps/dm.svg",
    peoples: {
      map: "assets/maps/dm-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/dm-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 94.4 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Sylvanie Burton", photo: "assets/leaders/dm-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Roosevelt Skerrit", photo: "assets/leaders/dm.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Thea LaFond", photo: "assets/famous/dm-sportsperson.jpg" },
      { role: "famousPerson", name: "Jean Rhys", photo: "assets/famous/dm-famous-person.jpg" },
    ],
  },
  {
    code: "do", name: "Dominican Republic", continent: "North America", capital: "Santo Domingo", population: 10773983, populationYear: 2022, populationSource: "census",
    language: "Spanish", religion: "Christianity", currency: "Dominican peso", currencyCode: "DOP",
    hdi: 0.789, hdiYear: 2025, gdpPerCapita: 11059.21, gdpYear: 2025, flag: "assets/flags/do.svg",
    neighbours: ["Haiti"], map: "assets/maps/do.svg",
    peoples: {
      map: "assets/maps/do-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/do-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 72.9 }] }],
    },
    leader: { title: "President", people: [{ name: "Luis Abinader", photo: "assets/leaders/do.jpg" }] },
    famous: [
      { role: "sportsperson", name: "David Ortiz", photo: "assets/famous/do-sportsperson.jpg" },
      { role: "movieStar", name: "María Montez", photo: "assets/famous/do-movie-star.jpg" },
      { role: "famousPerson", name: "Juan Luis Guerra", photo: "assets/famous/do-famous-person.jpg" },
    ],
  },
  {
    code: "ec", name: "Ecuador", continent: "South America", capital: "Quito", population: 16938986, populationYear: 2022, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.784, hdiYear: 2025, gdpPerCapita: 7125.28, gdpYear: 2025, flag: "assets/flags/ec.svg",
    neighbours: ["Colombia", "Peru"], map: "assets/maps/ec.svg",
    peoples: {
      map: "assets/maps/ec-peoples.svg",
      key: [{ colours: [0], text: "Spanish, and Indigenous languages in their territories" }],
    },
    religions: {
      map: "assets/maps/ec-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 68.2 }] }],
    },
    leader: { title: "President", people: [{ name: "Daniel Noboa", photo: "assets/leaders/ec.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Moisés Caicedo", photo: "assets/famous/ec-sportsperson.jpg" },
      { role: "movieStar", name: "Roberto Manrique", photo: "assets/famous/ec-movie-star.jpg" },
      { role: "famousPerson", name: "Oswaldo Guayasamín", photo: "assets/famous/ec-famous-person.jpg" },
    ],
  },
  {
    code: "sv", name: "El Salvador", continent: "North America", capital: "San Salvador", population: 6029976, populationYear: 2024, populationSource: "census",
    language: "Spanish", religion: "Christianity", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.681, hdiYear: 2025, gdpPerCapita: 5766.73, gdpYear: 2025, flag: "assets/flags/sv.svg",
    neighbours: ["Guatemala", "Honduras"], map: "assets/maps/sv.svg",
    peoples: {
      map: "assets/maps/sv-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/sv-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 81.5 }] }],
    },
    leader: { title: "President", people: [{ name: "Nayib Bukele", photo: "assets/leaders/sv.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Marcelo Arévalo", photo: "assets/famous/sv-sportsperson.jpg" },
      { role: "famousPerson", name: "Óscar Romero", photo: "assets/famous/sv-famous-person.jpg" },
    ],
  },
  {
    code: "gd", name: "Grenada", continent: "North America", capital: "St. George's", population: 109021, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Eastern Caribbean dollar", currencyCode: "XCD",
    hdi: 0.813, hdiYear: 2025, gdpPerCapita: 12449.35, gdpYear: 2025, flag: "assets/flags/gd.svg",
    neighbours: [], map: "assets/maps/gd.svg",
    peoples: {
      map: "assets/maps/gd-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/gd-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 96.6 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Dickon Mitchell", photo: "assets/leaders/gd.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kirani James", photo: "assets/famous/gd-sportsperson.jpg" },
      { role: "famousPerson", name: "Maurice Bishop", photo: "assets/famous/gd-famous-person.jpg" },
    ],
  },
  {
    code: "gt", name: "Guatemala", continent: "North America", capital: "Guatemala City", population: 14901286, populationYear: 2018, populationSource: "census",
    language: "Spanish", religion: "Christianity", currency: "Guatemalan quetzal", currencyCode: "GTQ",
    hdi: 0.666, hdiYear: 2025, gdpPerCapita: 6598.18, gdpYear: 2025, flag: "assets/flags/gt.svg",
    neighbours: ["Belize", "El Salvador", "Honduras", "Mexico"], map: "assets/maps/gt.svg",
    peoples: {
      map: "assets/maps/gt-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/gt-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 88.1 }] }],
    },
    leader: { title: "President", people: [{ name: "Bernardo Arévalo", photo: "assets/leaders/gt.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kevin Cordón", photo: "assets/famous/gt-sportsperson.jpg" },
      { role: "movieStar", name: "Oscar Isaac", photo: "assets/famous/gt-movie-star.jpg" },
      { role: "famousPerson", name: "Rigoberta Menchú", photo: "assets/famous/gt-famous-person.jpg" },
    ],
  },
  {
    code: "gy", name: "Guyana", continent: "South America", capital: "Georgetown", population: 878674, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Guyanese dollar", currencyCode: "GYD",
    hdi: 0.778, hdiYear: 2025, gdpPerCapita: 32016.02, gdpYear: 2025, flag: "assets/flags/gy.svg",
    neighbours: ["Brazil", "Suriname", "Venezuela"], map: "assets/maps/gy.svg",
    peoples: {
      map: "assets/maps/gy-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/gy-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 90.8 }] },
        { religions: [{ name: "Christianity", share: 58.7 }, { name: "Hinduism", share: 29.4 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Irfaan Ali", photo: "assets/leaders/gy.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Clive Lloyd", photo: "assets/famous/gy-sportsperson.jpg" },
      { role: "movieStar", name: "Letitia Wright", photo: "assets/famous/gy-movie-star.jpg" },
      { role: "famousPerson", name: "Eddy Grant", photo: "assets/famous/gy-famous-person.jpg" },
    ],
  },
  {
    code: "ht", name: "Haiti", continent: "North America", capital: "Port-au-Prince", population: 8373750, populationYear: 2003, populationSource: "census",
    language: "French, Haitian Creole", religion: "Christianity", currency: "Haitian gourde", currencyCode: "HTG",
    hdi: 0.554, hdiYear: 2025, gdpPerCapita: 2694.19, gdpYear: 2025, flag: "assets/flags/ht.svg",
    neighbours: ["Dominican Republic"], map: "assets/maps/ht.svg",
    peoples: {
      map: "assets/maps/ht-peoples.svg",
      key: [{ colours: [0], text: "French and Haitian Creole" }],
    },
    religions: {
      map: "assets/maps/ht-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 87 }] }],
    },
    leader: { title: "Acting Prime Minister", people: [{ name: "Alix Didier Fils-Aimé", photo: "assets/leaders/ht.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Duckens Nazon", photo: "assets/famous/ht-sportsperson.jpg" },
      { role: "movieStar", name: "Garcelle Beauvais", photo: "assets/famous/ht-movie-star.jpg" },
      { role: "famousPerson", name: "Toussaint Louverture", photo: "assets/famous/ht-famous-person.jpg" },
    ],
  },
  {
    code: "hn", name: "Honduras", continent: "North America", capital: "Tegucigalpa", population: 8303771, populationYear: 2013, populationSource: "census",
    language: "Spanish", religion: "Protestantism", currency: "Honduran lempira", currencyCode: "HNL",
    hdi: 0.632, hdiYear: 2025, gdpPerCapita: 3598.21, gdpYear: 2025, flag: "assets/flags/hn.svg",
    neighbours: ["El Salvador", "Guatemala", "Nicaragua"], map: "assets/maps/hn.svg",
    peoples: {
      map: "assets/maps/hn-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/hn-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 55 }] }],
    },
    leader: { title: "President", people: [{ name: "Nasry Asfura", photo: "assets/leaders/hn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Wilson Palacios", photo: "assets/famous/hn-sportsperson.jpg" },
      { role: "famousPerson", name: "Francisco Morazán", photo: "assets/famous/hn-famous-person.jpg" },
    ],
  },
  {
    code: "jm", name: "Jamaica", continent: "North America", capital: "Kingston", population: 2774538, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Protestantism", currency: "Jamaican dollar", currencyCode: "JMD",
    hdi: 0.73, hdiYear: 2025, gdpPerCapita: 8002.92, gdpYear: 2025, flag: "assets/flags/jm.svg",
    neighbours: [], map: "assets/maps/jm.svg",
    peoples: {
      map: "assets/maps/jm-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/jm-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 64.8 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Andrew Holness", photo: "assets/leaders/jm.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Usain Bolt", photo: "assets/famous/jm-sportsperson.jpg" },
      { role: "movieStar", name: "Grace Jones", photo: "assets/famous/jm-movie-star.jpg" },
      { role: "famousPerson", name: "Bob Marley", photo: "assets/famous/jm-famous-person.jpg" },
    ],
  },
  {
    code: "mx", name: "Mexico", continent: "North America", capital: "Mexico City", population: 126014024, populationYear: 2020, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Mexican peso", currencyCode: "MXN",
    hdi: 0.802, hdiYear: 2025, gdpPerCapita: 13907.41, gdpYear: 2025, flag: "assets/flags/mx.svg",
    neighbours: ["Belize", "Guatemala", "United States"], map: "assets/maps/mx.svg",
    peoples: {
      map: "assets/maps/mx-peoples.svg",
      key: [{ colours: [0], text: "Spanish and 68 Indigenous languages" }],
    },
    religions: {
      map: "assets/maps/mx-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 79.9 }] },
        { place: "Campeche, Chiapas, Quintana Roo and Tabasco", religions: [{ name: "Catholicism", share: 56.8 }, { name: "Protestantism", share: 28.6 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Claudia Sheinbaum", photo: "assets/leaders/mx.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Canelo Álvarez", photo: "assets/famous/mx-sportsperson.jpg" },
      { role: "movieStar", name: "Salma Hayek", photo: "assets/famous/mx-movie-star.jpg" },
      { role: "famousPerson", name: "Frida Kahlo", photo: "assets/famous/mx-famous-person.jpg" },
    ],
  },
  {
    code: "ni", name: "Nicaragua", continent: "North America", capital: "Managua", population: 5142098, populationYear: 2005, populationSource: "census",
    language: "Spanish", religion: "Christianity", currency: "Nicaraguan córdoba", currencyCode: "NIO",
    hdi: 0.691, hdiYear: 2025, gdpPerCapita: 3173.34, gdpYear: 2025, flag: "assets/flags/ni.svg",
    neighbours: ["Costa Rica", "Honduras"], map: "assets/maps/ni.svg",
    peoples: {
      map: "assets/maps/ni-peoples.svg",
      key: [
        { colours: [0], text: "Spanish" },
        { colours: [0, 1], text: "Spanish, and Miskito, Mayangna, Rama, Garifuna and Creole in their communities" },
      ],
    },
    religions: {
      map: "assets/maps/ni-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 84.8 }] }],
    },
    leader: { title: "Co-Presidents", people: [{ name: "Daniel Ortega", photo: "assets/leaders/ni.jpg" }, { name: "Rosario Murillo", photo: "assets/leaders/ni-2.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Alexis Argüello", photo: "assets/famous/ni-sportsperson.jpg" },
      { role: "movieStar", name: "Barbara Carrera", photo: "assets/famous/ni-movie-star.jpg" },
      { role: "famousPerson", name: "Rubén Darío", photo: "assets/famous/ni-famous-person.jpg" },
    ],
  },
  {
    code: "pa", name: "Panama", continent: "North America", capital: "Panama City", population: 4064780, populationYear: 2023, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Panamanian balboa", currencyCode: "PAB",
    hdi: 0.842, hdiYear: 2025, gdpPerCapita: 19841.40, gdpYear: 2025, flag: "assets/flags/pa.svg",
    neighbours: ["Colombia", "Costa Rica"], map: "assets/maps/pa.svg",
    peoples: {
      map: "assets/maps/pa-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/pa-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 63.2 }] }],
    },
    leader: { title: "President", people: [{ name: "José Raúl Mulino", photo: "assets/leaders/pa.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Mariano Rivera", photo: "assets/famous/pa-sportsperson.jpg" },
      { role: "famousPerson", name: "Rubén Blades", photo: "assets/famous/pa-famous-person.jpg" },
    ],
  },
  {
    code: "py", name: "Paraguay", continent: "South America", capital: "Asunción", population: 6109903, populationYear: 2022, populationSource: "census",
    language: "Spanish, Guaraní", religion: "Catholicism", currency: "Paraguayan guaraní", currencyCode: "PYG",
    hdi: 0.767, hdiYear: 2025, gdpPerCapita: 7026.62, gdpYear: 2025, flag: "assets/flags/py.svg",
    neighbours: ["Argentina", "Bolivia", "Brazil"], map: "assets/maps/py.svg",
    peoples: {
      map: "assets/maps/py-peoples.svg",
      key: [{ colours: [0], text: "Spanish and Guaraní" }],
    },
    religions: {
      map: "assets/maps/py-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 87.4 }] }],
    },
    leader: { title: "President", people: [{ name: "Pedro Alliana", photo: "assets/leaders/py.jpg" }] },
    famous: [
      { role: "sportsperson", name: "José Luis Chilavert", photo: "assets/famous/py-sportsperson.jpg" },
      { role: "movieStar", name: "Arnaldo André", photo: "assets/famous/py-movie-star.jpg" },
      { role: "famousPerson", name: "Augusto Roa Bastos", photo: "assets/famous/py-famous-person.jpg" },
    ],
  },
  {
    code: "pe", name: "Peru", continent: "South America", capital: "Lima", population: 34157732, populationYear: 2025, populationSource: "census",
    language: "Spanish, Quechua, Aymara", religion: "Catholicism", currency: "Peruvian sol", currencyCode: "PEN",
    hdi: 0.802, hdiYear: 2025, gdpPerCapita: 9684.41, gdpYear: 2025, flag: "assets/flags/pe.svg",
    neighbours: ["Bolivia", "Brazil", "Chile", "Colombia", "Ecuador"], map: "assets/maps/pe.svg",
    peoples: {
      map: "assets/maps/pe-peoples.svg",
      key: [{ colours: [0], text: "Spanish, and Quechua, Aymara and other Indigenous languages where they are most spoken" }],
    },
    religions: {
      map: "assets/maps/pe-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 77.6 }] },
        { religions: [{ name: "Catholicism", share: 66.2 }, { name: "Protestantism", share: 24.1 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Keiko Fujimori", photo: "assets/leaders/pe.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Paolo Guerrero", photo: "assets/famous/pe-sportsperson.jpg" },
      { role: "movieStar", name: "Magaly Solier", photo: "assets/famous/pe-movie-star.jpg" },
      { role: "famousPerson", name: "Mario Vargas Llosa", photo: "assets/famous/pe-famous-person.jpg" },
    ],
  },
  {
    code: "kn", name: "Saint Kitts and Nevis", continent: "North America", capital: "Basseterre", population: 51320, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Protestantism", currency: "Eastern Caribbean dollar", currencyCode: "XCD",
    hdi: 0.844, hdiYear: 2025, gdpPerCapita: 25009.99, gdpYear: 2025, flag: "assets/flags/kn.svg",
    neighbours: [], map: "assets/maps/kn.svg",
    peoples: {
      map: "assets/maps/kn-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/kn-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 81.3 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Terrance Drew", photo: "assets/leaders/kn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kim Collins", photo: "assets/famous/kn-sportsperson.jpg" },
      { role: "famousPerson", name: "Joan Armatrading", photo: "assets/famous/kn-famous-person.jpg" },
    ],
  },
  {
    code: "lc", name: "Saint Lucia", continent: "North America", capital: "Castries", population: 172948, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Catholicism", currency: "Eastern Caribbean dollar", currencyCode: "XCD",
    hdi: 0.753, hdiYear: 2025, gdpPerCapita: 14745.84, gdpYear: 2025, flag: "assets/flags/lc.svg",
    neighbours: [], map: "assets/maps/lc.svg",
    peoples: {
      map: "assets/maps/lc-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/lc-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 50.3 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Philip J. Pierre", photo: "assets/leaders/lc.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Julien Alfred", photo: "assets/famous/lc-sportsperson.jpg" },
      { role: "movieStar", name: "Joseph Marcell", photo: "assets/famous/lc-movie-star.jpg" },
      { role: "famousPerson", name: "Derek Walcott", photo: "assets/famous/lc-famous-person.jpg" },
    ],
  },
  {
    code: "vc", name: "Saint Vincent and the Grenadines", continent: "North America", capital: "Kingstown", population: 109296, populationYear: 2023, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Eastern Caribbean dollar", currencyCode: "XCD",
    hdi: 0.807, hdiYear: 2025, gdpPerCapita: 11964.24, gdpYear: 2025, flag: "assets/flags/vc.svg",
    neighbours: [], map: "assets/maps/vc.svg",
    peoples: {
      map: "assets/maps/vc-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/vc-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 82.4 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Godwin Friday", photo: "assets/leaders/vc.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Adonal Foyle", photo: "assets/famous/vc-sportsperson.jpg" },
      { role: "famousPerson", name: "Ralph Gonsalves", photo: "assets/famous/vc-famous-person.jpg" },
    ],
  },
  {
    code: "sr", name: "Suriname", continent: "South America", capital: "Paramaribo", population: 541638, populationYear: 2012, populationSource: "census",
    language: "Dutch", religion: "Christianity", currency: "Surinamese dollar", currencyCode: "SRD",
    hdi: 0.734, hdiYear: 2025, gdpPerCapita: 7416.08, gdpYear: 2025, flag: "assets/flags/sr.svg",
    neighbours: ["Brazil", "Guyana"], map: "assets/maps/sr.svg",
    borderTerritories: ["French Guiana"],
    peoples: {
      map: "assets/maps/sr-peoples.svg",
      key: [{ colours: [0], text: "Dutch" }],
    },
    religions: {
      map: "assets/maps/sr-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 48.1 }] },
        { place: "Saramacca and Wanica", religions: [{ name: "Hinduism", share: 40.6 }, { name: "Christianity", share: 28.7 }] },
        { place: "Nickerie", religions: [{ name: "Hinduism", share: 43.2 }, { name: "Islam", share: 22.5 }] },
        { place: "Commewijne", religions: [{ name: "Islam", share: 40.4 }, { name: "Hinduism", share: 24.5 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Jennifer Geerlings-Simons", photo: "assets/leaders/sr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Clarence Seedorf", photo: "assets/famous/sr-sportsperson.jpg" },
      { role: "famousPerson", name: "Anton de Kom", photo: "assets/famous/sr-famous-person.jpg" },
    ],
  },
  {
    code: "tt", name: "Trinidad and Tobago", continent: "North America", capital: "Port of Spain", population: 1328019, populationYear: 2011, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Trinidad and Tobago dollar", currencyCode: "TTD",
    hdi: 0.816, hdiYear: 2025, gdpPerCapita: 18954.77, gdpYear: 2025, flag: "assets/flags/tt.svg",
    neighbours: [], map: "assets/maps/tt.svg",
    peoples: {
      map: "assets/maps/tt-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/tt-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 63.9 }] },
        { religions: [{ name: "Christianity", share: 45.4 }, { name: "Hinduism", share: 28.1 }] },
        { place: "Penal-Debe", religions: [{ name: "Hinduism", share: 43 }, { name: "Christianity", share: 34.6 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Christine Kangaloo", photo: "assets/leaders/tt-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Kamla Persad-Bissessar", photo: "assets/leaders/tt.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Brian Lara", photo: "assets/famous/tt-sportsperson.jpg" },
      { role: "movieStar", name: "Winston Duke", photo: "assets/famous/tt-movie-star.jpg" },
      { role: "famousPerson", name: "V. S. Naipaul", photo: "assets/famous/tt-famous-person.jpg" },
    ],
  },
  {
    code: "us", name: "United States", continent: "North America", capital: "Washington, D.C.", population: 331449281, populationYear: 2020, populationSource: "census",
    language: "English", religion: "Christianity", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.94, hdiYear: 2025, gdpPerCapita: 90026.52, gdpYear: 2025, flag: "assets/flags/us.svg",
    neighbours: ["Canada", "Mexico"], map: "assets/maps/us.svg",
    peoples: {
      map: "assets/maps/us-peoples.svg",
      key: [
        { colours: [0], text: "English" },
        { colours: [1], text: "English and Hawaiian" },
        { colours: [2], text: "English and Alaska Native languages" },
        { colours: [3], text: "English and Sioux" },
      ],
    },
    religions: {
      map: "assets/maps/us-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 65 }] }],
    },
    leader: { title: "President", people: [{ name: "Donald Trump", photo: "assets/leaders/us.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Serena Williams", photo: "assets/famous/us-sportsperson.jpg" },
      { role: "movieStar", name: "Tom Hanks", photo: "assets/famous/us-movie-star.jpg" },
      { role: "famousPerson", name: "Abraham Lincoln", photo: "assets/famous/us-famous-person.jpg" },
    ],
    territories: [
      { name: "American Samoa", flag: "assets/flags/as.svg" },
      { name: "Guam", flag: "assets/flags/gu.svg" },
      { name: "Northern Mariana Islands", flag: "assets/flags/mp.svg" },
      { name: "Puerto Rico", flag: "assets/flags/pr.svg" },
      { name: "United States Virgin Islands", flag: "assets/flags/vi.svg" },
    ],
  },
  {
    code: "uy", name: "Uruguay", continent: "South America", capital: "Montevideo", population: 3499451, populationYear: 2023, populationSource: "census",
    language: "Spanish", religion: "Christianity", currency: "Uruguayan peso", currencyCode: "UYU",
    hdi: 0.859, hdiYear: 2025, gdpPerCapita: 25215.55, gdpYear: 2025, flag: "assets/flags/uy.svg",
    neighbours: ["Argentina", "Brazil"], map: "assets/maps/uy.svg",
    peoples: {
      map: "assets/maps/uy-peoples.svg",
      key: [{ colours: [0], text: "Spanish" }],
    },
    religions: {
      map: "assets/maps/uy-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 48 }] }],
    },
    leader: { title: "President", people: [{ name: "Yamandú Orsi", photo: "assets/leaders/uy.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Luis Suárez", photo: "assets/famous/uy-sportsperson.jpg", wikipedia: "Luis_Suárez_(Uruguayan_footballer)" },
      { role: "movieStar", name: "Natalia Oreiro", photo: "assets/famous/uy-movie-star.jpg" },
      { role: "famousPerson", name: "Eduardo Galeano", photo: "assets/famous/uy-famous-person.jpg" },
    ],
  },
  {
    code: "ve", name: "Venezuela", continent: "South America", capital: "Caracas", population: 27227930, populationYear: 2011, populationSource: "census",
    language: "Spanish", religion: "Catholicism", currency: "Venezuelan bolívar", currencyCode: "VES",
    hdi: 0.719, hdiYear: 2025, gdpPerCapita: 3494.81, gdpYear: 2025, flag: "assets/flags/ve.svg",
    neighbours: ["Brazil", "Colombia", "Guyana"], map: "assets/maps/ve.svg",
    peoples: {
      map: "assets/maps/ve-peoples.svg",
      key: [{ colours: [0], text: "Spanish, and Indigenous languages in their territories" }],
    },
    religions: {
      map: "assets/maps/ve-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 72 }] }],
    },
    leader: { title: "Acting President", people: [{ name: "Delcy Rodríguez", photo: "assets/leaders/ve.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Miguel Cabrera", photo: "assets/famous/ve-sportsperson.jpg" },
      { role: "movieStar", name: "Édgar Ramírez", photo: "assets/famous/ve-movie-star.jpg" },
      { role: "famousPerson", name: "Simón Bolívar", photo: "assets/famous/ve-famous-person.jpg" },
    ],
  },
  // The other African countries, in alphabetical order.
  {
    code: "dz", name: "Algeria", continent: "Africa", capital: "Algiers", population: 34080030, populationYear: 2008, populationSource: "census",
    language: "Arabic, Tamazight", religion: "Islam", currency: "Algerian dinar", currencyCode: "DZD",
    hdi: 0.775, hdiYear: 2025, gdpPerCapita: 6051.00, gdpYear: 2025, flag: "assets/flags/dz.svg",
    neighbours: ["Libya", "Mali", "Mauritania", "Morocco", "Niger", "Tunisia", "Western Sahara"], map: "assets/maps/dz.svg",
    peoples: {
      map: "assets/maps/dz-peoples.svg",
      key: [{ colours: [0], text: "Arabic and Tamazight" }],
    },
    religions: {
      map: "assets/maps/dz-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 98.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Abdelmadjid Tebboune", photo: "assets/leaders/dz-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Sifi Ghrieb", photo: "assets/leaders/dz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Riyad Mahrez", photo: "assets/famous/dz-sportsperson.jpg" },
      { role: "movieStar", name: "Sofia Boutella", photo: "assets/famous/dz-movie-star.jpg" },
      { role: "famousPerson", name: "Assia Djebar", photo: "assets/famous/dz-famous-person.jpg" },
    ],
  },
  {
    code: "ao", name: "Angola", continent: "Africa", capital: "Luanda", population: 36604681, populationYear: 2024, populationSource: "census",
    language: "Portuguese", religion: "Christianity", currency: "Angolan kwanza", currencyCode: "AOA",
    hdi: 0.624, hdiYear: 2025, gdpPerCapita: 3106.40, gdpYear: 2025, flag: "assets/flags/ao.svg",
    neighbours: ["Democratic Republic of the Congo", "Namibia", "Republic of the Congo", "Zambia"], map: "assets/maps/ao.svg",
    peoples: {
      map: "assets/maps/ao-peoples.svg",
      key: [{ colours: [0], text: "Portuguese" }],
    },
    religions: {
      map: "assets/maps/ao-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 52.9 }, { name: "Protestantism", share: 31.8 }] },
        { religions: [{ name: "Protestantism", share: 40.3 }, { name: "Catholicism", share: 34.8 }] },
        { place: "Cunene", religions: [{ name: "Catholicism", share: 72 }] },
        { place: "Lunda Norte", religions: [{ name: "Protestantism", share: 45 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "João Lourenço", photo: "assets/leaders/ao.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Akwá", photo: "assets/famous/ao-sportsperson.jpg" },
      { role: "famousPerson", name: "Agostinho Neto", photo: "assets/famous/ao-famous-person.jpg" },
    ],
  },
  {
    code: "bj", name: "Benin", continent: "Africa", capital: "Porto-Novo", population: 10008749, populationYear: 2013, populationSource: "census",
    language: "French", religion: "Christianity", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.516, hdiYear: 2025, gdpPerCapita: 1963.53, gdpYear: 2025, flag: "assets/flags/bj.svg",
    neighbours: ["Burkina Faso", "Niger", "Nigeria", "Togo"], map: "assets/maps/bj.svg",
    peoples: {
      map: "assets/maps/bj-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/bj-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 65.3 }] },
        { place: "Atlantique and Zou", religions: [{ name: "Christianity", share: 52.3 }, { name: "Traditional religions", share: 34.2 }] },
        { place: "Atakora, Kouffo and Mono", religions: [{ name: "Traditional religions", share: 52.8 }, { name: "Christianity", share: 26.7 }] },
        { place: "Alibori, Borgou and Donga", religions: [{ name: "Islam", share: 71.2 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Romuald Wadagni", photo: "assets/leaders/bj.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Stéphane Sessègnon", photo: "assets/famous/bj-sportsperson.jpg" },
      { role: "movieStar", name: "Djimon Hounsou", photo: "assets/famous/bj-movie-star.jpg" },
      { role: "famousPerson", name: "Angélique Kidjo", photo: "assets/famous/bj-famous-person.jpg" },
    ],
  },
  {
    code: "bw", name: "Botswana", continent: "Africa", capital: "Gaborone", population: 2359609, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Botswana pula", currencyCode: "BWP",
    hdi: 0.733, hdiYear: 2025, gdpPerCapita: 7777.23, gdpYear: 2025, flag: "assets/flags/bw.svg",
    neighbours: ["Namibia", "South Africa", "Zambia", "Zimbabwe"], map: "assets/maps/bw.svg",
    peoples: {
      map: "assets/maps/bw-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/bw-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 86.5 }] }],
    },
    leader: { title: "President", people: [{ name: "Duma Boko", photo: "assets/leaders/bw.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Letsile Tebogo", photo: "assets/famous/bw-sportsperson.jpg" },
      { role: "famousPerson", name: "Seretse Khama", photo: "assets/famous/bw-famous-person.jpg" },
    ],
  },
  {
    code: "bf", name: "Burkina Faso", continent: "Africa", capital: "Ouagadougou", population: 20505155, populationYear: 2019, populationSource: "census",
    language: "Mooré, Dyula, Fula, Bissa", religion: "Islam", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.464, hdiYear: 2025, gdpPerCapita: 1147.57, gdpYear: 2025, flag: "assets/flags/bf.svg",
    neighbours: ["Benin", "Ghana", "Ivory Coast", "Mali", "Niger", "Togo"], map: "assets/maps/bf.svg",
    peoples: {
      map: "assets/maps/bf-peoples.svg",
      key: [{ colours: [0], text: "All the national languages, such as Mooré, Dyula, Fula and Bissa" }],
    },
    religions: {
      map: "assets/maps/bf-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 79.1 }] },
        { religions: [{ name: "Islam", share: 61.7 }, { name: "Christianity", share: 33 }] },
        { place: "Est", religions: [{ name: "Christianity", share: 43.3 }, { name: "Islam", share: 34.6 }] },
        { place: "Sud-Ouest", religions: [{ name: "Traditional religions", share: 48.1 }, { name: "Christianity", share: 30.1 }] },
      ],
    },
    headOfState: { title: "Interim President", people: [{ name: "Ibrahim Traoré", photo: "assets/leaders/bf-head-of-state.jpg" }] },
    leader: { title: "Interim Prime Minister", people: [{ name: "Jean Emmanuel Ouédraogo", photo: "assets/leaders/bf.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Hugues Fabrice Zango", photo: "assets/famous/bf-sportsperson.jpg" },
      { role: "famousPerson", name: "Thomas Sankara", photo: "assets/famous/bf-famous-person.jpg" },
    ],
  },
  {
    code: "bi", name: "Burundi", continent: "Africa", capital: "Gitega", population: 12332788, populationYear: 2024, populationSource: "census",
    language: "Kirundi, French, English", religion: "Catholicism", currency: "Burundian franc", currencyCode: "BIF",
    hdi: 0.443, hdiYear: 2025, gdpPerCapita: 253.80, gdpYear: 2025, flag: "assets/flags/bi.svg",
    neighbours: ["Democratic Republic of the Congo", "Rwanda", "Tanzania"], map: "assets/maps/bi.svg",
    peoples: {
      map: "assets/maps/bi-peoples.svg",
      key: [{ colours: [0], text: "Kirundi, French and English" }],
    },
    religions: {
      map: "assets/maps/bi-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 63.7 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Évariste Ndayishimiye", photo: "assets/leaders/bi-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Nestor Ntahontuye", photo: "assets/leaders/bi.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Francine Niyonsaba", photo: "assets/famous/bi-sportsperson.jpg" },
      { role: "famousPerson", name: "Khadja Nin", photo: "assets/famous/bi-famous-person.jpg" },
    ],
  },
  {
    code: "cm", name: "Cameroon", continent: "Africa", capital: "Yaoundé", population: 17463836, populationYear: 2005, populationSource: "census",
    language: "French, English", religion: "Christianity", currency: "Central African CFA franc", currencyCode: "XAF",
    hdi: 0.595, hdiYear: 2025, gdpPerCapita: 1982.67, gdpYear: 2025, flag: "assets/flags/cm.svg",
    neighbours: ["Central African Republic", "Chad", "Equatorial Guinea", "Gabon", "Nigeria", "Republic of the Congo"], map: "assets/maps/cm.svg",
    peoples: {
      map: "assets/maps/cm-peoples.svg",
      key: [{ colours: [0], text: "French and English" }],
    },
    religions: {
      map: "assets/maps/cm-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 69.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Paul Biya", photo: "assets/leaders/cm-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Joseph Ngute", photo: "assets/leaders/cm.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Samuel Eto'o", photo: "assets/famous/cm-sportsperson.jpg" },
      { role: "famousPerson", name: "Manu Dibango", photo: "assets/famous/cm-famous-person.jpg" },
    ],
  },
  {
    code: "cv", name: "Cape Verde", continent: "Africa", capital: "Praia", population: 491233, populationYear: 2021, populationSource: "census",
    language: "Portuguese", religion: "Catholicism", currency: "Cape Verdean escudo", currencyCode: "CVE",
    hdi: 0.703, hdiYear: 2025, gdpPerCapita: 5796.47, gdpYear: 2025, flag: "assets/flags/cv.svg",
    neighbours: [], map: "assets/maps/cv.svg",
    peoples: {
      map: "assets/maps/cv-peoples.svg",
      key: [{ colours: [0], text: "Portuguese" }],
    },
    religions: {
      map: "assets/maps/cv-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 72.5 }] }],
    },
    headOfState: { title: "President", people: [{ name: "José Maria Neves", photo: "assets/leaders/cv-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Francisco Carvalho", photo: "assets/leaders/cv.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Edy Tavares", photo: "assets/famous/cv-sportsperson.jpg" },
      { role: "famousPerson", name: "Cesária Évora", photo: "assets/famous/cv-famous-person.jpg" },
    ],
  },
  {
    code: "cf", name: "Central African Republic", continent: "Africa", capital: "Bangui", population: 3895139, populationYear: 2003, populationSource: "census",
    language: "French, Sango", religion: "Christianity", currency: "Central African CFA franc", currencyCode: "XAF",
    hdi: 0.432, hdiYear: 2025, gdpPerCapita: 873.59, gdpYear: 2025, flag: "assets/flags/cf.svg",
    neighbours: ["Cameroon", "Chad", "Democratic Republic of the Congo", "Republic of the Congo", "South Sudan", "Sudan"], map: "assets/maps/cf.svg",
    peoples: {
      map: "assets/maps/cf-peoples.svg",
      key: [{ colours: [0], text: "French and Sango" }],
    },
    religions: {
      map: "assets/maps/cf-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 73.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Faustin-Archange Touadéra", photo: "assets/leaders/cf-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Félix Moloua", photo: "assets/leaders/cf.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Geoffrey Kondogbia", photo: "assets/famous/cf-sportsperson.jpg" },
      { role: "famousPerson", name: "Barthélemy Boganda", photo: "assets/famous/cf-famous-person.jpg" },
    ],
  },
  {
    code: "td", name: "Chad", continent: "Africa", capital: "N'Djamena", population: 11039873, populationYear: 2009, populationSource: "census",
    language: "French, Arabic", religion: "Islam", currency: "Central African CFA franc", currencyCode: "XAF",
    hdi: 0.435, hdiYear: 2025, gdpPerCapita: 1021.99, gdpYear: 2025, flag: "assets/flags/td.svg",
    neighbours: ["Cameroon", "Central African Republic", "Libya", "Niger", "Nigeria", "Sudan"], map: "assets/maps/td.svg",
    peoples: {
      map: "assets/maps/td-peoples.svg",
      key: [{ colours: [0], text: "French and Arabic" }],
    },
    religions: {
      map: "assets/maps/td-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 58.4 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Mahamat Déby", photo: "assets/leaders/td-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Allamaye Halina", photo: "assets/leaders/td.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Marius Mouandilmadji", photo: "assets/famous/td-sportsperson.jpg" },
      { role: "famousPerson", name: "Mahamat-Saleh Haroun", photo: "assets/famous/td-famous-person.jpg" },
    ],
  },
  {
    code: "km", name: "Comoros", continent: "Africa", capital: "Moroni", population: 758316, populationYear: 2017, populationSource: "census",
    language: "Comorian, French, Arabic", religion: "Islam", currency: "Comorian franc", currencyCode: "KMF",
    hdi: 0.621, hdiYear: 2025, gdpPerCapita: 2034.06, gdpYear: 2025, flag: "assets/flags/km.svg",
    neighbours: [], map: "assets/maps/km.svg",
    peoples: {
      map: "assets/maps/km-peoples.svg",
      key: [{ colours: [0], text: "Comorian, French and Arabic" }],
    },
    religions: {
      map: "assets/maps/km-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99.6 }] }],
    },
    leader: { title: "President", people: [{ name: "Azali Assoumani", photo: "assets/leaders/km.jpg" }] },
    famous: [
      { role: "sportsperson", name: "El Fardou Ben Nabouhane", photo: "assets/famous/km-sportsperson.jpg" },
      { role: "famousPerson", name: "Ahmed Abdallah Mohamed Sambi", photo: "assets/famous/km-famous-person.jpg" },
    ],
  },
  {
    code: "cd", name: "Democratic Republic of the Congo", continent: "Africa", capital: "Kinshasa", population: 112832473, populationYear: 2025, populationSource: "estimate",
    language: "French", religion: "Christianity", currency: "Congolese franc", currencyCode: "CDF",
    hdi: 0.534, hdiYear: 2025, gdpPerCapita: 822.76, gdpYear: 2025, flag: "assets/flags/cd.svg",
    neighbours: ["Angola", "Burundi", "Central African Republic", "Republic of the Congo", "Rwanda", "South Sudan", "Tanzania", "Uganda", "Zambia"], map: "assets/maps/cd.svg",
    peoples: {
      map: "assets/maps/cd-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/cd-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 95.9 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Félix Tshisekedi", photo: "assets/leaders/cd-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Judith Suminwa", photo: "assets/leaders/cd.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Dikembe Mutombo", photo: "assets/famous/cd-sportsperson.jpg" },
      { role: "famousPerson", name: "Patrice Lumumba", photo: "assets/famous/cd-famous-person.jpg" },
    ],
  },
  {
    code: "dj", name: "Djibouti", continent: "Africa", capital: "Djibouti", population: 1066809, populationYear: 2024, populationSource: "census",
    language: "French, Arabic", religion: "Islam", currency: "Djiboutian franc", currencyCode: "DJF",
    hdi: 0.521, hdiYear: 2025, gdpPerCapita: 3791.46, gdpYear: 2025, flag: "assets/flags/dj.svg",
    neighbours: ["Eritrea", "Ethiopia", "Somalia"], map: "assets/maps/dj.svg",
    peoples: {
      map: "assets/maps/dj-peoples.svg",
      key: [{ colours: [0], text: "French and Arabic" }],
    },
    religions: {
      map: "assets/maps/dj-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 94 }] }],
    },
    leader: { title: "President", people: [{ name: "Ismaïl Omar Guelleh", photo: "assets/leaders/dj.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ayanleh Souleiman", photo: "assets/famous/dj-sportsperson.jpg" },
      { role: "famousPerson", name: "Hassan Gouled Aptidon", photo: "assets/famous/dj-famous-person.jpg" },
    ],
  },
  {
    code: "eg", name: "Egypt", continent: "Africa", capital: "Cairo", population: 94798827, populationYear: 2017, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Egyptian pound", currencyCode: "EGP",
    hdi: 0.741, hdiYear: 2025, gdpPerCapita: 3085.81, gdpYear: 2025, flag: "assets/flags/eg.svg",
    neighbours: ["Israel", "Libya", "Palestine", "Sudan"], map: "assets/maps/eg.svg",
    peoples: {
      map: "assets/maps/eg-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/eg-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 90 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Abdel Fattah el-Sisi", photo: "assets/leaders/eg-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mostafa Madbouly", photo: "assets/leaders/eg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Mohamed Salah", photo: "assets/famous/eg-sportsperson.jpg" },
      { role: "movieStar", name: "Omar Sharif", photo: "assets/famous/eg-movie-star.jpg" },
      { role: "famousPerson", name: "Cleopatra", photo: "assets/famous/eg-famous-person.jpg" },
    ],
  },
  {
    code: "gq", name: "Equatorial Guinea", continent: "Africa", capital: "Ciudad de la Paz", population: 1225377, populationYear: 2015, populationSource: "census",
    language: "Spanish, French, Portuguese", religion: "Christianity", currency: "Central African CFA franc", currencyCode: "XAF",
    hdi: 0.668, hdiYear: 2025, gdpPerCapita: 6615.25, gdpYear: 2025, flag: "assets/flags/gq.svg",
    neighbours: ["Cameroon", "Gabon"], map: "assets/maps/gq.svg",
    peoples: {
      map: "assets/maps/gq-peoples.svg",
      key: [{ colours: [0], text: "Spanish, French and Portuguese" }],
    },
    religions: {
      map: "assets/maps/gq-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 88.7 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Teodoro Obiang", photo: "assets/leaders/gq-head-of-state.jpg", wikipedia: "Teodoro_Obiang_Nguema_Mbasogo" }] },
    leader: { title: "Prime Minister", people: [{ name: "Manuel Osa Nsue Nsua", photo: "assets/leaders/gq.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Emilio Nsue", photo: "assets/famous/gq-sportsperson.jpg" },
      { role: "famousPerson", name: "Donato Ndongo-Bidyogo", photo: "assets/famous/gq-famous-person.jpg" },
    ],
  },
  {
    code: "er", name: "Eritrea", continent: "Africa", capital: "Asmara", population: 3607003, populationYear: 2025, populationSource: "estimate",
    language: "Tigrinya, Arabic, English", religion: "Christianity", currency: "Eritrean nakfa", currencyCode: "ERN",
    hdi: 0.51, hdiYear: 2025, gdpPerCapita: 688.68, gdpYear: 2011, flag: "assets/flags/er.svg",
    neighbours: ["Djibouti", "Ethiopia", "Sudan"], map: "assets/maps/er.svg",
    peoples: {
      map: "assets/maps/er-peoples.svg",
      key: [{ colours: [0], text: "Tigrinya, Arabic and English, the working languages" }],
    },
    religions: {
      map: "assets/maps/er-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 61.4 }] }],
    },
    leader: { title: "President", people: [{ name: "Isaias Afwerki", photo: "assets/leaders/er.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Biniam Girmay", photo: "assets/famous/er-sportsperson.jpg" },
      { role: "famousPerson", name: "Abraham Afewerki", photo: "assets/famous/er-famous-person.jpg" },
    ],
  },
  {
    code: "sz", name: "Eswatini", continent: "Africa", capital: "Mbabane", population: 1093238, populationYear: 2017, populationSource: "census",
    language: "Swazi, English", religion: "Protestantism", currency: "Swazi lilangeni", currencyCode: "SZL",
    hdi: 0.686, hdiYear: 2025, gdpPerCapita: 4299.56, gdpYear: 2025, flag: "assets/flags/sz.svg",
    neighbours: ["Mozambique", "South Africa"], map: "assets/maps/sz.svg",
    peoples: {
      map: "assets/maps/sz-peoples.svg",
      key: [{ colours: [0], text: "Swazi and English" }],
    },
    religions: {
      map: "assets/maps/sz-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 84.2 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Mswati III", photo: "assets/leaders/sz-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Russell Dlamini", photo: "assets/leaders/sz.jpg" }] },
    famous: [
      { role: "movieStar", name: "Richard E. Grant", photo: "assets/famous/sz-movie-star.jpg" },
      { role: "famousPerson", name: "Sobhuza II", photo: "assets/famous/sz-famous-person.jpg" },
    ],
  },
  {
    code: "et", name: "Ethiopia", continent: "Africa", capital: "Addis Ababa", population: 73750932, populationYear: 2007, populationSource: "census",
    language: "Amharic, Oromo, Somali, Tigrinya, Afar", religion: "Christianity", currency: "Ethiopian birr", currencyCode: "ETB",
    hdi: 0.533, hdiYear: 2025, gdpPerCapita: 932.73, gdpYear: 2025, flag: "assets/flags/et.svg",
    neighbours: ["Djibouti", "Eritrea", "Kenya", "Somalia", "South Sudan", "Sudan"], map: "assets/maps/et.svg",
    peoples: {
      map: "assets/maps/et-peoples.svg",
      key: [
        { colours: [0], text: "Amharic" },
        { colours: [1], text: "Oromo" },
        { colours: [2], text: "Somali" },
        { colours: [3], text: "Tigrinya" },
        { colours: [4], text: "Afar" },
        { colours: [1, 5], text: "Oromo and Harari" },
        { colours: [0, 1], text: "Amharic, Oromo and Somali" },
      ],
    },
    religions: {
      map: "assets/maps/et-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 82.4 }] },
        { place: "Oromia and Benishangul-Gumuz", religions: [{ name: "Christianity", share: 48.2 }, { name: "Islam", share: 47.4 }] },
        { place: "Dire Dawa and Harari", religions: [{ name: "Islam", share: 70.2 }, { name: "Christianity", share: 29.5 }] },
        { place: "Afar and Somali", religions: [{ name: "Islam", share: 97.6 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Taye Atske Selassie", photo: "assets/leaders/et-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Abiy Ahmed", photo: "assets/leaders/et.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Haile Gebrselassie", photo: "assets/famous/et-sportsperson.jpg" },
      { role: "famousPerson", name: "Haile Selassie", photo: "assets/famous/et-famous-person.jpg" },
    ],
  },
  {
    code: "ga", name: "Gabon", continent: "Africa", capital: "Libreville", population: 1811079, populationYear: 2013, populationSource: "census",
    language: "French", religion: "Christianity", currency: "Central African CFA franc", currencyCode: "XAF",
    hdi: 0.746, hdiYear: 2025, gdpPerCapita: 9159.68, gdpYear: 2025, flag: "assets/flags/ga.svg",
    neighbours: ["Cameroon", "Equatorial Guinea", "Republic of the Congo"], map: "assets/maps/ga.svg",
    peoples: {
      map: "assets/maps/ga-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/ga-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 80.2 }] }],
    },
    leader: { title: "President", people: [{ name: "Brice Oligui Nguema", photo: "assets/leaders/ga.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Pierre-Emerick Aubameyang", photo: "assets/famous/ga-sportsperson.jpg" },
      { role: "famousPerson", name: "Omar Bongo", photo: "assets/famous/ga-famous-person.jpg" },
    ],
  },
  {
    code: "gm", name: "Gambia", continent: "Africa", capital: "Banjul", population: 2422712, populationYear: 2024, populationSource: "census",
    language: "English", religion: "Islam", currency: "Gambian dalasi", currencyCode: "GMD",
    hdi: 0.543, hdiYear: 2025, gdpPerCapita: 992.79, gdpYear: 2025, flag: "assets/flags/gm.svg",
    neighbours: ["Senegal"], map: "assets/maps/gm.svg",
    peoples: {
      map: "assets/maps/gm-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/gm-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 95.7 }] }],
    },
    leader: { title: "President", people: [{ name: "Adama Barrow", photo: "assets/leaders/gm.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Musa Barrow", photo: "assets/famous/gm-sportsperson.jpg" },
      { role: "famousPerson", name: "Dawda Jawara", photo: "assets/famous/gm-famous-person.jpg" },
    ],
  },
  {
    code: "gn", name: "Guinea", continent: "Africa", capital: "Conakry", population: 17521167, populationYear: 2025, populationSource: "census",
    language: "French", religion: "Islam", currency: "Guinean franc", currencyCode: "GNF",
    hdi: 0.513, hdiYear: 2025, gdpPerCapita: 2811.38, gdpYear: 2025, flag: "assets/flags/gn.svg",
    neighbours: ["Guinea-Bissau", "Ivory Coast", "Liberia", "Mali", "Senegal", "Sierra Leone"], map: "assets/maps/gn.svg",
    peoples: {
      map: "assets/maps/gn-peoples.svg",
      key: [{ colours: [0], text: "French and the national languages" }],
    },
    religions: {
      map: "assets/maps/gn-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 96.5 }] },
        { place: "Nzérékoré", religions: [{ name: "Islam", share: 46.7 }, { name: "Christianity", share: 28.1 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Mamady Doumbouya", photo: "assets/leaders/gn-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Bah Oury", photo: "assets/leaders/gn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Naby Keïta", photo: "assets/famous/gn-sportsperson.jpg" },
      { role: "famousPerson", name: "Ahmed Sékou Touré", photo: "assets/famous/gn-famous-person.jpg" },
    ],
  },
  {
    code: "gw", name: "Guinea-Bissau", continent: "Africa", capital: "Bissau", population: 1520830, populationYear: 2009, populationSource: "census",
    language: "Portuguese", religion: "Islam", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.526, hdiYear: 2025, gdpPerCapita: 1122.66, gdpYear: 2025, flag: "assets/flags/gw.svg",
    neighbours: ["Guinea", "Senegal"], map: "assets/maps/gw.svg",
    peoples: {
      map: "assets/maps/gw-peoples.svg",
      key: [{ colours: [0], text: "Portuguese" }],
    },
    religions: {
      map: "assets/maps/gw-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 77.2 }] },
        { place: "Oio and Tombali", religions: [{ name: "Islam", share: 42.4 }, { name: "Traditional religions", share: 21.8 }] },
        { place: "Biombo and Cacheu", religions: [{ name: "Traditional religions", share: 36 }, { name: "Christianity", share: 30.5 }] },
        { place: "Bissau", religions: [{ name: "Christianity", share: 40.2 }, { name: "Islam", share: 34.2 }] },
        { place: "Bolama", religions: [{ name: "Christianity", share: 30.7 }, { name: "Traditional religions", share: 24.6 }] },
      ],
    },
    headOfState: { title: "Transitional President", people: [{ name: "Horta Inta-A Na Man", photo: "assets/leaders/gw-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ilídio Vieira Té", photo: "assets/leaders/gw.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Mama Baldé", photo: "assets/famous/gw-sportsperson.jpg" },
      { role: "famousPerson", name: "Amílcar Cabral", photo: "assets/famous/gw-famous-person.jpg" },
    ],
  },
  {
    code: "ci", name: "Ivory Coast", continent: "Africa", capital: "Yamoussoukro", population: 29389150, populationYear: 2021, populationSource: "census",
    language: "French", religion: "Islam", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.59, hdiYear: 2025, gdpPerCapita: 3050.10, gdpYear: 2025, flag: "assets/flags/ci.svg",
    neighbours: ["Burkina Faso", "Ghana", "Guinea", "Liberia", "Mali"], map: "assets/maps/ci.svg",
    peoples: {
      map: "assets/maps/ci-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/ci-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 42.5 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Alassane Ouattara", photo: "assets/leaders/ci-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Robert Beugré Mambé", photo: "assets/leaders/ci.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Didier Drogba", photo: "assets/famous/ci-sportsperson.jpg" },
      { role: "movieStar", name: "Isaach de Bankolé", photo: "assets/famous/ci-movie-star.jpg" },
      { role: "famousPerson", name: "Alpha Blondy", photo: "assets/famous/ci-famous-person.jpg" },
    ],
  },
  {
    code: "ke", name: "Kenya", continent: "Africa", capital: "Nairobi", population: 47564296, populationYear: 2019, populationSource: "census",
    language: "Swahili, English", religion: "Christianity", currency: "Kenyan shilling", currencyCode: "KES",
    hdi: 0.635, hdiYear: 2025, gdpPerCapita: 2362.86, gdpYear: 2025, flag: "assets/flags/ke.svg",
    neighbours: ["Ethiopia", "Somalia", "South Sudan", "Tanzania", "Uganda"], map: "assets/maps/ke.svg",
    peoples: {
      map: "assets/maps/ke-peoples.svg",
      key: [{ colours: [0], text: "Swahili and English" }],
    },
    religions: {
      map: "assets/maps/ke-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 93.9 }] },
        { place: "Coast", religions: [{ name: "Christianity", share: 56.8 }, { name: "Islam", share: 36.9 }] },
        { place: "North Eastern", religions: [{ name: "Islam", share: 98.7 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "William Ruto", photo: "assets/leaders/ke.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Eliud Kipchoge", photo: "assets/famous/ke-sportsperson.jpg" },
      { role: "movieStar", name: "Lupita Nyong'o", photo: "assets/famous/ke-movie-star.jpg" },
      { role: "famousPerson", name: "Wangari Maathai", photo: "assets/famous/ke-famous-person.jpg" },
    ],
  },
  {
    code: "ls", name: "Lesotho", continent: "Africa", capital: "Maseru", population: 2007201, populationYear: 2016, populationSource: "census",
    language: "Sesotho, English", religion: "Christianity", currency: "Lesotho loti", currencyCode: "LSL",
    hdi: 0.56, hdiYear: 2025, gdpPerCapita: 1065.86, gdpYear: 2025, flag: "assets/flags/ls.svg",
    neighbours: ["South Africa"], map: "assets/maps/ls.svg",
    peoples: {
      map: "assets/maps/ls-peoples.svg",
      key: [{ colours: [0], text: "Sesotho, English, Xhosa and Phuthi" }],
    },
    religions: {
      map: "assets/maps/ls-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 92.1 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Letsie III", photo: "assets/leaders/ls-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Sam Matekane", photo: "assets/leaders/ls.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Tebello Ramakongoana", photo: "assets/famous/ls-sportsperson.jpg" },
      { role: "famousPerson", name: "Moshoeshoe I", photo: "assets/famous/ls-famous-person.jpg" },
    ],
  },
  {
    code: "lr", name: "Liberia", continent: "Africa", capital: "Monrovia", population: 5250187, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Protestantism", currency: "Liberian dollar", currencyCode: "LRD",
    hdi: 0.522, hdiYear: 2025, gdpPerCapita: 910.11, gdpYear: 2025, flag: "assets/flags/lr.svg",
    neighbours: ["Guinea", "Ivory Coast", "Sierra Leone"], map: "assets/maps/lr.svg",
    peoples: {
      map: "assets/maps/lr-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/lr-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 76.3 }] }],
    },
    leader: { title: "President", people: [{ name: "Joseph Boakai", photo: "assets/leaders/lr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "George Weah", photo: "assets/famous/lr-sportsperson.jpg" },
      { role: "famousPerson", name: "Ellen Johnson Sirleaf", photo: "assets/famous/lr-famous-person.jpg" },
    ],
  },
  {
    code: "ly", name: "Libya", continent: "Africa", capital: "Tripoli", population: 5657692, populationYear: 2006, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Libyan dinar", currencyCode: "LYD",
    hdi: 0.722, hdiYear: 2025, gdpPerCapita: 5973.52, gdpYear: 2025, flag: "assets/flags/ly.svg",
    neighbours: ["Algeria", "Chad", "Egypt", "Niger", "Sudan", "Tunisia"], map: "assets/maps/ly.svg",
    peoples: {
      map: "assets/maps/ly-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/ly-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 96.6 }] }],
    },
    headOfState: { title: "Chairman of the Presidential Council", people: [{ name: "Mohamed al-Menfi", photo: "assets/leaders/ly-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Abdul Hamid Dbeibeh", photo: "assets/leaders/ly.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Moatasem Al-Musrati", photo: "assets/famous/ly-sportsperson.jpg" },
      { role: "famousPerson", name: "Omar al-Mukhtar", photo: "assets/famous/ly-famous-person.jpg" },
    ],
  },
  {
    code: "mg", name: "Madagascar", continent: "Africa", capital: "Antananarivo", population: 25674196, populationYear: 2018, populationSource: "census",
    language: "Malagasy, French", religion: "Christianity", currency: "Malagasy ariary", currencyCode: "MGA",
    hdi: 0.48, hdiYear: 2025, gdpPerCapita: 594.94, gdpYear: 2025, flag: "assets/flags/mg.svg",
    neighbours: [], map: "assets/maps/mg.svg",
    peoples: {
      map: "assets/maps/mg-peoples.svg",
      key: [{ colours: [0], text: "Malagasy and French" }],
    },
    religions: {
      map: "assets/maps/mg-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 85 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Michael Randrianirina", photo: "assets/leaders/mg-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mamitiana Rajaonarison", photo: "assets/leaders/mg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Carolus Andriamatsinoro", photo: "assets/famous/mg-sportsperson.jpg" },
      { role: "famousPerson", name: "Ranavalona III", photo: "assets/famous/mg-famous-person.jpg" },
    ],
  },
  {
    code: "mw", name: "Malawi", continent: "Africa", capital: "Lilongwe", population: 17563749, populationYear: 2018, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Malawian kwacha", currencyCode: "MWK",
    hdi: 0.516, hdiYear: 2025, gdpPerCapita: 636.47, gdpYear: 2025, flag: "assets/flags/mw.svg",
    neighbours: ["Mozambique", "Tanzania", "Zambia"], map: "assets/maps/mw.svg",
    peoples: {
      map: "assets/maps/mw-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/mw-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 82.8 }] },
        { place: "Southern Region", religions: [{ name: "Christianity", share: 70.3 }, { name: "Islam", share: 24.2 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Peter Mutharika", photo: "assets/leaders/mw.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Tabitha Chawinga", photo: "assets/famous/mw-sportsperson.jpg" },
      { role: "famousPerson", name: "William Kamkwamba", photo: "assets/famous/mw-famous-person.jpg" },
    ],
  },
  {
    code: "ml", name: "Mali", continent: "Africa", capital: "Bamako", population: 22395489, populationYear: 2022, populationSource: "census",
    language: "Bambara", religion: "Islam", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.427, hdiYear: 2025, gdpPerCapita: 1195.86, gdpYear: 2025, flag: "assets/flags/ml.svg",
    neighbours: ["Algeria", "Burkina Faso", "Guinea", "Ivory Coast", "Mauritania", "Niger", "Senegal"], map: "assets/maps/ml.svg",
    peoples: {
      map: "assets/maps/ml-peoples.svg",
      key: [{ colours: [0], text: "13 national languages, such as Bambara" }],
    },
    religions: {
      map: "assets/maps/ml-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 96.4 }] }],
    },
    leader: { title: "President", people: [{ name: "Assimi Goïta", photo: "assets/leaders/ml.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Seydou Keita", photo: "assets/famous/ml-sportsperson.jpg" },
      { role: "famousPerson", name: "Mansa Musa", photo: "assets/famous/ml-famous-person.jpg" },
    ],
  },
  {
    code: "mr", name: "Mauritania", continent: "Africa", capital: "Nouakchott", population: 4927532, populationYear: 2023, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Mauritanian ouguiya", currencyCode: "MRU",
    hdi: 0.578, hdiYear: 2025, gdpPerCapita: 2325.09, gdpYear: 2025, flag: "assets/flags/mr.svg",
    neighbours: ["Algeria", "Mali", "Senegal", "Western Sahara"], map: "assets/maps/mr.svg",
    peoples: {
      map: "assets/maps/mr-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/mr-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 100 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Mohamed Ould Ghazouani", photo: "assets/leaders/mr-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mokhtar Ould Djay", photo: "assets/leaders/mr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Aboubakar Kamara", photo: "assets/famous/mr-sportsperson.jpg" },
      { role: "famousPerson", name: "Abderrahmane Sissako", photo: "assets/famous/mr-famous-person.jpg" },
    ],
  },
  {
    code: "mu", name: "Mauritius", continent: "Africa", capital: "Port Louis", population: 1235260, populationYear: 2022, populationSource: "census",
    language: "English, French", religion: "Hinduism", currency: "Mauritian rupee", currencyCode: "MUR",
    hdi: 0.822, hdiYear: 2025, gdpPerCapita: 14164.18, gdpYear: 2025, flag: "assets/flags/mu.svg",
    neighbours: [], map: "assets/maps/mu.svg",
    peoples: {
      map: "assets/maps/mu-peoples.svg",
      key: [{ colours: [0], text: "English and French" }],
    },
    religions: {
      map: "assets/maps/mu-religions.svg",
      key: [{ religions: [{ name: "Hinduism", share: 47.9 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Dharam Gokhool", photo: "assets/leaders/mu-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Navin Ramgoolam", photo: "assets/leaders/mu.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Stéphan Buckland", photo: "assets/famous/mu-sportsperson.jpg" },
      { role: "famousPerson", name: "Seewoosagur Ramgoolam", photo: "assets/famous/mu-famous-person.jpg" },
    ],
  },
  {
    code: "ma", name: "Morocco", continent: "Africa", capital: "Rabat", population: 36157337, populationYear: 2024, populationSource: "census",
    language: "Arabic, Tamazight", religion: "Islam", currency: "Moroccan dirham", currencyCode: "MAD",
    hdi: 0.722, hdiYear: 2025, gdpPerCapita: 4713.42, gdpYear: 2025, flag: "assets/flags/ma.svg",
    neighbours: ["Algeria", "Spain", "Western Sahara"], map: "assets/maps/ma.svg",
    peoples: {
      map: "assets/maps/ma-peoples.svg",
      key: [{ colours: [0], text: "Arabic and Tamazight" }],
    },
    religions: {
      map: "assets/maps/ma-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99.7 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Mohammed VI", photo: "assets/leaders/ma-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Fatima Ezzahra El Mansouri", photo: "assets/leaders/ma.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Achraf Hakimi", photo: "assets/famous/ma-sportsperson.jpg" },
      { role: "movieStar", name: "Gad Elmaleh", photo: "assets/famous/ma-movie-star.jpg" },
      { role: "famousPerson", name: "Ibn Battuta", photo: "assets/famous/ma-famous-person.jpg" },
    ],
  },
  {
    code: "mz", name: "Mozambique", continent: "Africa", capital: "Maputo", population: 26899105, populationYear: 2017, populationSource: "census",
    language: "Portuguese", religion: "Christianity", currency: "Mozambican metical", currencyCode: "MZN",
    hdi: 0.503, hdiYear: 2025, gdpPerCapita: 660.60, gdpYear: 2025, flag: "assets/flags/mz.svg",
    neighbours: ["Eswatini", "Malawi", "South Africa", "Tanzania", "Zambia", "Zimbabwe"], map: "assets/maps/mz.svg",
    peoples: {
      map: "assets/maps/mz-peoples.svg",
      key: [{ colours: [0], text: "Portuguese" }],
    },
    religions: {
      map: "assets/maps/mz-religions.svg",
      key: [
        { religions: [{ name: "Christianity", share: 72.9 }] },
        { place: "Cabo Delgado and Niassa", religions: [{ name: "Islam", share: 55.3 }, { name: "Christianity", share: 38.1 }] },
        { place: "Nampula", religions: [{ name: "Christianity", share: 46.8 }, { name: "Islam", share: 39.7 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Daniel Chapo", photo: "assets/leaders/mz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Maria Mutola", photo: "assets/famous/mz-sportsperson.jpg" },
      { role: "famousPerson", name: "Samora Machel", photo: "assets/famous/mz-famous-person.jpg" },
    ],
  },
  {
    code: "na", name: "Namibia", continent: "Africa", capital: "Windhoek", population: 3022401, populationYear: 2023, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Namibian dollar", currencyCode: "NAD",
    hdi: 0.738, hdiYear: 2025, gdpPerCapita: 4875.93, gdpYear: 2025, flag: "assets/flags/na.svg",
    neighbours: ["Angola", "Botswana", "South Africa", "Zambia"], map: "assets/maps/na.svg",
    peoples: {
      map: "assets/maps/na-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/na-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 87.9 }] }],
    },
    leader: { title: "President", people: [{ name: "Netumbo Nandi-Ndaitwah", photo: "assets/leaders/na.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Frankie Fredericks", photo: "assets/famous/na-sportsperson.jpg" },
      { role: "famousPerson", name: "Sam Nujoma", photo: "assets/famous/na-famous-person.jpg" },
    ],
  },
  {
    code: "ne", name: "Niger", continent: "Africa", capital: "Niamey", population: 17138707, populationYear: 2012, populationSource: "census",
    language: "Hausa", religion: "Islam", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.466, hdiYear: 2025, gdpPerCapita: 760.43, gdpYear: 2025, flag: "assets/flags/ne.svg",
    neighbours: ["Algeria", "Benin", "Burkina Faso", "Chad", "Libya", "Mali", "Nigeria"], map: "assets/maps/ne.svg",
    peoples: {
      map: "assets/maps/ne-peoples.svg",
      key: [{ colours: [0], text: "Hausa" }],
    },
    religions: {
      map: "assets/maps/ne-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99.3 }] }],
    },
    headOfState: { title: "Transitional President", people: [{ name: "Abdourahamane Tiani", photo: "assets/leaders/ne-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ali Lamine Zeine", photo: "assets/leaders/ne.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Abdoul Razak Issoufou", photo: "assets/famous/ne-sportsperson.jpg" },
      { role: "famousPerson", name: "Bombino", photo: "assets/famous/ne-famous-person.jpg", wikipedia: "Bombino_(musician)" },
    ],
  },
  {
    code: "ng", name: "Nigeria", continent: "Africa", capital: "Abuja", population: 140431790, populationYear: 2006, populationSource: "census",
    language: "English", religion: "Islam", currency: "Nigerian naira", currencyCode: "NGN",
    hdi: 0.568, hdiYear: 2025, gdpPerCapita: 1224.25, gdpYear: 2025, flag: "assets/flags/ng.svg",
    neighbours: ["Benin", "Cameroon", "Chad", "Niger"], map: "assets/maps/ng.svg",
    peoples: {
      map: "assets/maps/ng-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/ng-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 53.5 }] }],
    },
    leader: { title: "President", people: [{ name: "Bola Tinubu", photo: "assets/leaders/ng.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Victor Osimhen", photo: "assets/famous/ng-sportsperson.jpg" },
      { role: "movieStar", name: "Genevieve Nnaji", photo: "assets/famous/ng-movie-star.jpg" },
      { role: "famousPerson", name: "Chinua Achebe", photo: "assets/famous/ng-famous-person.jpg" },
    ],
  },
  {
    code: "cg", name: "Republic of the Congo", continent: "Africa", capital: "Brazzaville", population: 6142180, populationYear: 2023, populationSource: "census",
    language: "French", religion: "Christianity", currency: "Central African CFA franc", currencyCode: "XAF",
    hdi: 0.655, hdiYear: 2025, gdpPerCapita: 2514.73, gdpYear: 2025, flag: "assets/flags/cg.svg",
    neighbours: ["Angola", "Cameroon", "Central African Republic", "Democratic Republic of the Congo", "Gabon"], map: "assets/maps/cg.svg",
    peoples: {
      map: "assets/maps/cg-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/cg-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 87.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Denis Sassou Nguesso", photo: "assets/leaders/cg-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Anatole Collinet Makosso", photo: "assets/leaders/cg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Serge Ibaka", photo: "assets/famous/cg-sportsperson.jpg" },
      { role: "famousPerson", name: "Alain Mabanckou", photo: "assets/famous/cg-famous-person.jpg" },
    ],
  },
  {
    code: "rw", name: "Rwanda", continent: "Africa", capital: "Kigali", population: 13246394, populationYear: 2022, populationSource: "census",
    language: "Kinyarwanda, English, French, Swahili", religion: "Christianity", currency: "Rwandan franc", currencyCode: "RWF",
    hdi: 0.593, hdiYear: 2025, gdpPerCapita: 1123.74, gdpYear: 2025, flag: "assets/flags/rw.svg",
    neighbours: ["Burundi", "Democratic Republic of the Congo", "Tanzania", "Uganda"], map: "assets/maps/rw.svg",
    peoples: {
      map: "assets/maps/rw-peoples.svg",
      key: [{ colours: [0], text: "Kinyarwanda, English, French and Swahili" }],
    },
    religions: {
      map: "assets/maps/rw-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 92.8 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Paul Kagame", photo: "assets/leaders/rw-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Justin Nsengiyumva", photo: "assets/leaders/rw.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Adrien Niyonshuti", photo: "assets/famous/rw-sportsperson.jpg" },
      { role: "movieStar", name: "Sonia Rolland", photo: "assets/famous/rw-movie-star.jpg" },
      { role: "famousPerson", name: "Paul Rusesabagina", photo: "assets/famous/rw-famous-person.jpg" },
    ],
  },
  {
    code: "st", name: "São Tomé and Príncipe", continent: "Africa", capital: "São Tomé", population: 209607, populationYear: 2024, populationSource: "census",
    language: "Portuguese", religion: "Christianity", currency: "São Tomé and Príncipe dobra", currencyCode: "STN",
    hdi: 0.642, hdiYear: 2025, gdpPerCapita: 4043.90, gdpYear: 2025, flag: "assets/flags/st.svg",
    neighbours: [], map: "assets/maps/st.svg",
    peoples: {
      map: "assets/maps/st-peoples.svg",
      key: [{ colours: [0], text: "Portuguese" }],
    },
    religions: {
      map: "assets/maps/st-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 81.1 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Carlos Vila Nova", photo: "assets/leaders/st-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Américo Ramos", photo: "assets/leaders/st.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Luís Leal", photo: "assets/famous/st-sportsperson.jpg", wikipedia: "Luís_Leal_(footballer,_born_1987)" },
      { role: "famousPerson", name: "Manuel Pinto da Costa", photo: "assets/famous/st-famous-person.jpg" },
    ],
  },
  {
    code: "sn", name: "Senegal", continent: "Africa", capital: "Dakar", population: 18126390, populationYear: 2023, populationSource: "census",
    language: "French", religion: "Islam", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.543, hdiYear: 2025, gdpPerCapita: 2244.16, gdpYear: 2025, flag: "assets/flags/sn.svg",
    neighbours: ["Gambia", "Guinea", "Guinea-Bissau", "Mali", "Mauritania"], map: "assets/maps/sn.svg",
    peoples: {
      map: "assets/maps/sn-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/sn-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 91 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Bassirou Diomaye Faye", photo: "assets/leaders/sn-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ahmadou Al Aminou Lo", photo: "assets/leaders/sn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Sadio Mané", photo: "assets/famous/sn-sportsperson.jpg" },
      { role: "famousPerson", name: "Léopold Sédar Senghor", photo: "assets/famous/sn-famous-person.jpg" },
    ],
  },
  {
    code: "sc", name: "Seychelles", continent: "Africa", capital: "Victoria", population: 119878, populationYear: 2022, populationSource: "census",
    language: "Seychellois Creole, English, French", religion: "Catholicism", currency: "Seychellois rupee", currencyCode: "SCR",
    hdi: 0.851, hdiYear: 2025, gdpPerCapita: 19449.38, gdpYear: 2025, flag: "assets/flags/sc.svg",
    neighbours: [], map: "assets/maps/sc.svg",
    peoples: {
      map: "assets/maps/sc-peoples.svg",
      key: [{ colours: [0], text: "Seychellois Creole, English and French" }],
    },
    religions: {
      map: "assets/maps/sc-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 61.3 }] }],
    },
    leader: { title: "President", people: [{ name: "Patrick Herminie", photo: "assets/leaders/sc.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Lissa Labiche", photo: "assets/famous/sc-sportsperson.jpg" },
      { role: "famousPerson", name: "James Michel", photo: "assets/famous/sc-famous-person.jpg" },
    ],
  },
  {
    code: "sl", name: "Sierra Leone", continent: "Africa", capital: "Freetown", population: 7548702, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Islam", currency: "Sierra Leonean leone", currencyCode: "SLE",
    hdi: 0.503, hdiYear: 2025, gdpPerCapita: 846.30, gdpYear: 2025, flag: "assets/flags/sl.svg",
    neighbours: ["Guinea", "Liberia"], map: "assets/maps/sl.svg",
    peoples: {
      map: "assets/maps/sl-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/sl-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 83.2 }] },
        { place: "Eastern and Western", religions: [{ name: "Islam", share: 69.3 }, { name: "Christianity", share: 29.5 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Julius Maada Bio", photo: "assets/leaders/sl.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kei Kamara", photo: "assets/famous/sl-sportsperson.jpg" },
      { role: "famousPerson", name: "Ishmael Beah", photo: "assets/famous/sl-famous-person.jpg" },
    ],
  },
  {
    code: "so", name: "Somalia", continent: "Africa", capital: "Mogadishu", population: 19654739, populationYear: 2025, populationSource: "estimate",
    language: "Somali, Arabic", religion: "Islam", currency: "Somali shilling", currencyCode: "SOS",
    hdi: 0.416, hdiYear: 2025, gdpPerCapita: 673.32, gdpYear: 2025, flag: "assets/flags/so.svg",
    neighbours: ["Djibouti", "Ethiopia", "Kenya"], map: "assets/maps/so.svg",
    peoples: {
      map: "assets/maps/so-peoples.svg",
      key: [{ colours: [0], text: "Somali and Arabic" }],
    },
    religions: {
      map: "assets/maps/so-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99.9 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Hassan Sheikh Mohamud", photo: "assets/leaders/so-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Hamza Abdi Barre", photo: "assets/leaders/so.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Abdi Bile", photo: "assets/famous/so-sportsperson.jpg" },
      { role: "movieStar", name: "Barkhad Abdi", photo: "assets/famous/so-movie-star.jpg" },
      { role: "famousPerson", name: "Waris Dirie", photo: "assets/famous/so-famous-person.jpg" },
    ],
  },
  {
    code: "za", name: "South Africa", continent: "Africa", capital: "Pretoria", population: 62027503, populationYear: 2022, populationSource: "census",
    language: "Zulu, Xhosa, Afrikaans, English", religion: "Christianity", currency: "South African rand", currencyCode: "ZAR",
    hdi: 0.727, hdiYear: 2025, gdpPerCapita: 6944.82, gdpYear: 2025, flag: "assets/flags/za.svg",
    neighbours: ["Botswana", "Eswatini", "Lesotho", "Mozambique", "Namibia", "Zimbabwe"], map: "assets/maps/za.svg",
    peoples: {
      map: "assets/maps/za-peoples.svg",
      key: [{ colours: [0], text: "12 official languages, such as Zulu, Xhosa, Afrikaans and English" }],
    },
    religions: {
      map: "assets/maps/za-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 85.3 }] }],
    },
    leader: { title: "President", people: [{ name: "Cyril Ramaphosa", photo: "assets/leaders/za.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Siya Kolisi", photo: "assets/famous/za-sportsperson.jpg" },
      { role: "movieStar", name: "Charlize Theron", photo: "assets/famous/za-movie-star.jpg" },
      { role: "famousPerson", name: "Nelson Mandela", photo: "assets/famous/za-famous-person.jpg" },
    ],
  },
  {
    code: "ss", name: "South Sudan", continent: "Africa", capital: "Juba", population: 8260490, populationYear: 2008, populationSource: "census",
    language: "English", religion: "Christianity", currency: "South Sudanese pound", currencyCode: "SSP",
    hdi: 0.41, hdiYear: 2025, gdpPerCapita: 1080.15, gdpYear: 2015, flag: "assets/flags/ss.svg",
    neighbours: ["Central African Republic", "Democratic Republic of the Congo", "Ethiopia", "Kenya", "Sudan", "Uganda"], map: "assets/maps/ss.svg",
    peoples: {
      map: "assets/maps/ss-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/ss-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 60.5 }] }],
    },
    leader: { title: "President", people: [{ name: "Salva Kiir", photo: "assets/leaders/ss.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Luol Deng", photo: "assets/famous/ss-sportsperson.jpg" },
      { role: "movieStar", name: "Ger Duany", photo: "assets/famous/ss-movie-star.jpg" },
      { role: "famousPerson", name: "Alek Wek", photo: "assets/famous/ss-famous-person.jpg" },
    ],
  },
  {
    code: "sd", name: "Sudan", continent: "Africa", capital: "Khartoum", population: 30894000, populationYear: 2008, populationSource: "census",
    language: "Arabic, English", religion: "Islam", currency: "Sudanese pound", currencyCode: "SDG",
    hdi: 0.489, hdiYear: 2025, gdpPerCapita: 1164.54, gdpYear: 2025, flag: "assets/flags/sd.svg",
    neighbours: ["Central African Republic", "Chad", "Egypt", "Eritrea", "Ethiopia", "Libya", "South Sudan"], map: "assets/maps/sd.svg",
    peoples: {
      map: "assets/maps/sd-peoples.svg",
      key: [{ colours: [0], text: "Arabic and English" }],
    },
    religions: {
      map: "assets/maps/sd-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 97 }] }],
    },
    headOfState: { title: "Chairman of the Sovereignty Council", people: [{ name: "Abdel Fattah al-Burhan", photo: "assets/leaders/sd-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Kamil Idris", photo: "assets/leaders/sd.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Abubaker Kaki", photo: "assets/famous/sd-sportsperson.jpg" },
      { role: "famousPerson", name: "Tayeb Salih", photo: "assets/famous/sd-famous-person.jpg" },
    ],
  },
  {
    code: "tz", name: "Tanzania", continent: "Africa", capital: "Dodoma", population: 61741120, populationYear: 2022, populationSource: "census",
    language: "Swahili, English", religion: "Christianity", currency: "Tanzanian shilling", currencyCode: "TZS",
    hdi: 0.57, hdiYear: 2025, gdpPerCapita: 1318.82, gdpYear: 2025, flag: "assets/flags/tz.svg",
    neighbours: ["Burundi", "Democratic Republic of the Congo", "Kenya", "Malawi", "Mozambique", "Rwanda", "Uganda", "Zambia"], map: "assets/maps/tz.svg",
    peoples: {
      map: "assets/maps/tz-peoples.svg",
      key: [{ colours: [0], text: "Swahili and English" }],
    },
    religions: {
      map: "assets/maps/tz-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 57 }] }],
    },
    leader: { title: "President", people: [{ name: "Samia Suluhu Hassan", photo: "assets/leaders/tz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Mbwana Samatta", photo: "assets/famous/tz-sportsperson.jpg" },
      { role: "famousPerson", name: "Julius Nyerere", photo: "assets/famous/tz-famous-person.jpg" },
    ],
  },
  {
    code: "tg", name: "Togo", continent: "Africa", capital: "Lomé", population: 8095498, populationYear: 2022, populationSource: "census",
    language: "French", religion: "Christianity", currency: "West African CFA franc", currencyCode: "XOF",
    hdi: 0.582, hdiYear: 2025, gdpPerCapita: 1383.90, gdpYear: 2025, flag: "assets/flags/tg.svg",
    neighbours: ["Benin", "Burkina Faso", "Ghana"], map: "assets/maps/tg.svg",
    peoples: {
      map: "assets/maps/tg-peoples.svg",
      key: [{ colours: [0], text: "French" }],
    },
    religions: {
      map: "assets/maps/tg-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 49.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Jean-Lucien Savi de Tové", photo: "assets/leaders/tg-head-of-state.jpg" }] },
    leader: { title: "President of the Council of Ministers", people: [{ name: "Faure Gnassingbé", photo: "assets/leaders/tg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Emmanuel Adebayor", photo: "assets/famous/tg-sportsperson.jpg" },
      { role: "famousPerson", name: "Sylvanus Olympio", photo: "assets/famous/tg-famous-person.jpg" },
    ],
  },
  {
    code: "tn", name: "Tunisia", continent: "Africa", capital: "Tunis", population: 11972169, populationYear: 2024, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Tunisian dinar", currencyCode: "TND",
    hdi: 0.746, hdiYear: 2025, gdpPerCapita: 4638.51, gdpYear: 2025, flag: "assets/flags/tn.svg",
    neighbours: ["Algeria", "Libya"], map: "assets/maps/tn.svg",
    peoples: {
      map: "assets/maps/tn-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/tn-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Kais Saied", photo: "assets/leaders/tn-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Sara Zaafarani", photo: "assets/leaders/tn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ons Jabeur", photo: "assets/famous/tn-sportsperson.jpg" },
      { role: "movieStar", name: "Hend Sabry", photo: "assets/famous/tn-movie-star.jpg" },
      { role: "famousPerson", name: "Habib Bourguiba", photo: "assets/famous/tn-famous-person.jpg" },
    ],
  },
  {
    code: "ug", name: "Uganda", continent: "Africa", capital: "Kampala", population: 45905417, populationYear: 2024, populationSource: "census",
    language: "English, Swahili", religion: "Christianity", currency: "Ugandan shilling", currencyCode: "UGX",
    hdi: 0.585, hdiYear: 2025, gdpPerCapita: 1206.30, gdpYear: 2025, flag: "assets/flags/ug.svg",
    neighbours: ["Democratic Republic of the Congo", "Kenya", "Rwanda", "South Sudan", "Tanzania"], map: "assets/maps/ug.svg",
    peoples: {
      map: "assets/maps/ug-peoples.svg",
      key: [{ colours: [0], text: "English and Swahili" }],
    },
    religions: {
      map: "assets/maps/ug-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 81.7 }] }],
    },
    leader: { title: "President", people: [{ name: "Yoweri Museveni", photo: "assets/leaders/ug.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Joshua Cheptegei", photo: "assets/famous/ug-sportsperson.jpg" },
      { role: "famousPerson", name: "Bobi Wine", photo: "assets/famous/ug-famous-person.jpg" },
    ],
  },
  {
    code: "zm", name: "Zambia", continent: "Africa", capital: "Lusaka", population: 19693423, populationYear: 2022, populationSource: "census",
    language: "English", religion: "Protestantism", currency: "Zambian kwacha", currencyCode: "ZMW",
    hdi: 0.6, hdiYear: 2025, gdpPerCapita: 1427.32, gdpYear: 2025, flag: "assets/flags/zm.svg",
    neighbours: ["Angola", "Botswana", "Democratic Republic of the Congo", "Malawi", "Mozambique", "Namibia", "Tanzania", "Zimbabwe"], map: "assets/maps/zm.svg",
    peoples: {
      map: "assets/maps/zm-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/zm-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 74.5 }] }],
    },
    leader: { title: "President", people: [{ name: "Hakainde Hichilema", photo: "assets/leaders/zm.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Barbra Banda", photo: "assets/famous/zm-sportsperson.jpg" },
      { role: "famousPerson", name: "Kenneth Kaunda", photo: "assets/famous/zm-famous-person.jpg" },
    ],
  },
  {
    code: "zw", name: "Zimbabwe", continent: "Africa", capital: "Harare", population: 15178957, populationYear: 2022, populationSource: "census",
    language: "Shona, Ndebele, English", religion: "Protestantism", currency: "Zimbabwe gold", currencyCode: "ZWG",
    hdi: 0.626, hdiYear: 2025, gdpPerCapita: 2876.78, gdpYear: 2025, flag: "assets/flags/zw.svg",
    neighbours: ["Botswana", "Mozambique", "South Africa", "Zambia"], map: "assets/maps/zw.svg",
    peoples: {
      map: "assets/maps/zw-peoples.svg",
      key: [{ colours: [0], text: "16 official languages, such as Shona, Ndebele and English" }],
    },
    religions: {
      map: "assets/maps/zw-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 69.2 }] }],
    },
    leader: { title: "President", people: [{ name: "Emmerson Mnangagwa", photo: "assets/leaders/zw.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kirsty Coventry", photo: "assets/famous/zw-sportsperson.jpg" },
      { role: "movieStar", name: "Danai Gurira", photo: "assets/famous/zw-movie-star.jpg" },
      { role: "famousPerson", name: "Tsitsi Dangarembga", photo: "assets/famous/zw-famous-person.jpg" },
    ],
  },
  {
    code: "af", name: "Afghanistan", continent: "Asia", capital: "Kabul", population: 43844111, populationYear: 2025, populationSource: "estimate",
    language: "Pashto, Dari", religion: "Islam", currency: "Afghan afghani", currencyCode: "AFN",
    hdi: 0.502, hdiYear: 2025, gdpPerCapita: 416.87, gdpYear: 2024, flag: "assets/flags/af.svg",
    neighbours: ["China", "Iran", "Pakistan", "Tajikistan", "Turkmenistan", "Uzbekistan"], map: "assets/maps/af.svg",
    peoples: {
      map: "assets/maps/af-peoples.svg",
      key: [{ colours: [0], text: "Pashto and Dari" }],
    },
    religions: {
      map: "assets/maps/af-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99.9 }] }],
    },
    headOfState: { title: "Supreme Leader", people: [{ name: "Hibatullah Akhundzada" }] },
    leader: { title: "Prime Minister", people: [{ name: "Hasan Akhund", photo: "assets/leaders/af.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Rashid Khan", photo: "assets/famous/af-sportsperson.jpg" },
      { role: "movieStar", name: "Leena Alam", photo: "assets/famous/af-movie-star.jpg" },
      { role: "famousPerson", name: "Khaled Hosseini", photo: "assets/famous/af-famous-person.jpg" },
    ],
  },
  {
    code: "am", name: "Armenia", continent: "Asia", capital: "Yerevan", population: 2932731, populationYear: 2022, populationSource: "census",
    language: "Armenian", religion: "Oriental Orthodoxy", currency: "Armenian dram", currencyCode: "AMD",
    hdi: 0.811, hdiYear: 2025, gdpPerCapita: 9495.41, gdpYear: 2025, flag: "assets/flags/am.svg",
    neighbours: ["Azerbaijan", "Georgia", "Iran", "Turkey"], map: "assets/maps/am.svg",
    peoples: {
      map: "assets/maps/am-peoples.svg",
      key: [{ colours: [0], text: "Armenian" }],
    },
    religions: {
      map: "assets/maps/am-religions.svg",
      key: [{ religions: [{ name: "Oriental Orthodoxy", share: 95.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Vahagn Khachaturyan", photo: "assets/leaders/am-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Nikol Pashinyan", photo: "assets/leaders/am.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Henrikh Mkhitaryan", photo: "assets/famous/am-sportsperson.jpg" },
      { role: "movieStar", name: "Frunzik Mkrtchyan", photo: "assets/famous/am-movie-star.jpg" },
      { role: "famousPerson", name: "Charles Aznavour", photo: "assets/famous/am-famous-person.jpg" },
    ],
  },
  {
    code: "az", name: "Azerbaijan", continent: "Asia", capital: "Baku", population: 10092753, populationYear: 2019, populationSource: "census",
    language: "Azerbaijani", religion: "Islam", currency: "Azerbaijani manat", currencyCode: "AZN",
    hdi: 0.798, hdiYear: 2025, gdpPerCapita: 7413.17, gdpYear: 2025, flag: "assets/flags/az.svg",
    neighbours: ["Armenia", "Georgia", "Iran", "Russia", "Turkey"], map: "assets/maps/az.svg",
    peoples: {
      map: "assets/maps/az-peoples.svg",
      key: [{ colours: [0], text: "Azerbaijani" }],
    },
    religions: {
      map: "assets/maps/az-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 97.3 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Ilham Aliyev", photo: "assets/leaders/az-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ali Asadov", photo: "assets/leaders/az.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Rafael Aghayev", photo: "assets/famous/az-sportsperson.jpg" },
      { role: "movieStar", name: "Rasim Balayev", photo: "assets/famous/az-movie-star.jpg" },
      { role: "famousPerson", name: "Lotfi A. Zadeh", photo: "assets/famous/az-famous-person.jpg" },
    ],
  },
  {
    code: "bh", name: "Bahrain", continent: "Asia", capital: "Manama", population: 1501635, populationYear: 2020, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Bahraini dinar", currencyCode: "BHD",
    hdi: 0.911, hdiYear: 2025, gdpPerCapita: 30541.35, gdpYear: 2025, flag: "assets/flags/bh.svg",
    neighbours: [], map: "assets/maps/bh.svg",
    peoples: {
      map: "assets/maps/bh-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/bh-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 74 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Hamad bin Isa Al Khalifa", photo: "assets/leaders/bh-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Salman bin Hamad Al Khalifa", photo: "assets/leaders/bh.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Winfred Yavi", photo: "assets/famous/bh-sportsperson.jpg" },
      { role: "famousPerson", name: "Nabeel Rajab", photo: "assets/famous/bh-famous-person.jpg" },
    ],
  },
  {
    code: "bd", name: "Bangladesh", continent: "Asia", capital: "Dhaka", population: 169828911, populationYear: 2022, populationSource: "census",
    language: "Bengali", religion: "Islam", currency: "Bangladeshi taka", currencyCode: "BDT",
    hdi: 0.681, hdiYear: 2025, gdpPerCapita: 2597.34, gdpYear: 2025, flag: "assets/flags/bd.svg",
    neighbours: ["India", "Myanmar"], map: "assets/maps/bd.svg",
    peoples: {
      map: "assets/maps/bd-peoples.svg",
      key: [{ colours: [0], text: "Bengali" }],
    },
    religions: {
      map: "assets/maps/bd-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 91 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Mirza Fakhrul Islam Alamgir", photo: "assets/leaders/bd-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Tarique Rahman", photo: "assets/leaders/bd.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Shakib Al Hasan", photo: "assets/famous/bd-sportsperson.jpg" },
      { role: "movieStar", name: "Shakib Khan", photo: "assets/famous/bd-movie-star.jpg" },
      { role: "famousPerson", name: "Muhammad Yunus", photo: "assets/famous/bd-famous-person.jpg" },
    ],
  },
  {
    code: "bt", name: "Bhutan", continent: "Asia", capital: "Thimphu", population: 727145, populationYear: 2017, populationSource: "census",
    language: "Dzongkha", religion: "Buddhism", currency: "Bhutanese ngultrum", currencyCode: "BTN",
    hdi: 0.71, hdiYear: 2025, gdpPerCapita: 4586.59, gdpYear: 2025, flag: "assets/flags/bt.svg",
    neighbours: ["China", "India"], map: "assets/maps/bt.svg",
    peoples: {
      map: "assets/maps/bt-peoples.svg",
      key: [{ colours: [0], text: "Dzongkha" }],
    },
    religions: {
      map: "assets/maps/bt-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 74.7 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Jigme Khesar Namgyel Wangchuck", photo: "assets/leaders/bt-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Tshering Tobgay", photo: "assets/leaders/bt.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Chencho Gyeltshen", photo: "assets/famous/bt-sportsperson.jpg" },
      { role: "famousPerson", name: "Khyentse Norbu", photo: "assets/famous/bt-famous-person.jpg" },
    ],
  },
  {
    code: "bn", name: "Brunei", continent: "Asia", capital: "Bandar Seri Begawan", population: 440715, populationYear: 2021, populationSource: "census",
    language: "Malay", religion: "Islam", currency: "Brunei dollar", currencyCode: "BND",
    hdi: 0.892, hdiYear: 2025, gdpPerCapita: 32159.79, gdpYear: 2025, flag: "assets/flags/bn.svg",
    neighbours: ["Malaysia"], map: "assets/maps/bn.svg",
    peoples: {
      map: "assets/maps/bn-peoples.svg",
      key: [{ colours: [0], text: "Malay" }],
    },
    religions: {
      map: "assets/maps/bn-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 82.1 }] }],
    },
    leader: { title: "Sultan", people: [{ name: "Hassanal Bolkiah", photo: "assets/leaders/bn.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Prince Abdul Mateen", wikipedia: "Prince_Abdul_Mateen_of_Brunei", photo: "assets/famous/bn-famous-person.jpg" },
    ],
  },
  {
    code: "kh", name: "Cambodia", continent: "Asia", capital: "Phnom Penh", population: 15552211, populationYear: 2019, populationSource: "census",
    language: "Khmer", religion: "Buddhism", currency: "Cambodian riel", currencyCode: "KHR",
    hdi: 0.629, hdiYear: 2025, gdpPerCapita: 2872.43, gdpYear: 2025, flag: "assets/flags/kh.svg",
    neighbours: ["Laos", "Thailand", "Vietnam"], map: "assets/maps/kh.svg",
    peoples: {
      map: "assets/maps/kh-peoples.svg",
      key: [{ colours: [0], text: "Khmer" }],
    },
    religions: {
      map: "assets/maps/kh-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 96.5 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Norodom Sihamoni", photo: "assets/leaders/kh-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Hun Manet", photo: "assets/leaders/kh.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Sorn Seavmey", photo: "assets/famous/kh-sportsperson.jpg" },
      { role: "movieStar", name: "Haing S. Ngor", photo: "assets/famous/kh-movie-star.jpg" },
      { role: "famousPerson", name: "Rithy Panh", photo: "assets/famous/kh-famous-person.jpg" },
    ],
  },
  {
    code: "cn", name: "China", continent: "Asia", capital: "Beijing", population: 1411778724, populationYear: 2020, populationSource: "census",
    language: "Mandarin Chinese", religion: "Buddhism", currency: "Renminbi", currencyCode: "CNY",
    hdi: 0.813, hdiYear: 2025, gdpPerCapita: 13861.97, gdpYear: 2025, flag: "assets/flags/cn.svg",
    neighbours: ["Afghanistan", "Bhutan", "India", "Kazakhstan", "Kyrgyzstan", "Laos", "Mongolia", "Myanmar", "Nepal", "North Korea", "Pakistan", "Russia", "Tajikistan", "Vietnam"], map: "assets/maps/cn.svg",
    peoples: {
      map: "assets/maps/cn-peoples.svg",
      key: [
        { colours: [0], text: "Mandarin Chinese" },
        { colours: [0, 1], text: "Mandarin Chinese and Uyghur" },
        { colours: [0, 2], text: "Mandarin Chinese and Tibetan" },
        { colours: [0, 3], text: "Mandarin Chinese and Mongolian" },
        { colours: [0, 4], text: "Mandarin Chinese and Zhuang" },
      ],
    },
    religions: {
      map: "assets/maps/cn-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 3.7 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Xi Jinping", photo: "assets/leaders/cn-head-of-state.jpg" }] },
    leader: { title: "Premier", people: [{ name: "Li Qiang", photo: "assets/leaders/cn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Yao Ming", photo: "assets/famous/cn-sportsperson.jpg" },
      { role: "movieStar", name: "Jackie Chan", photo: "assets/famous/cn-movie-star.jpg" },
      { role: "famousPerson", name: "Confucius", photo: "assets/famous/cn-famous-person.jpg" },
    ],
  },
  {
    code: "tl", name: "East Timor", continent: "Asia", capital: "Dili", population: 1341737, populationYear: 2022, populationSource: "census",
    language: "Tetum, Portuguese", religion: "Catholicism", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.664, hdiYear: 2025, gdpPerCapita: 1410.35, gdpYear: 2025, flag: "assets/flags/tl.svg",
    neighbours: ["Indonesia"], map: "assets/maps/tl.svg",
    peoples: {
      map: "assets/maps/tl-peoples.svg",
      key: [{ colours: [0], text: "Tetum and Portuguese" }],
    },
    religions: {
      map: "assets/maps/tl-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 97.6 }] }],
    },
    headOfState: { title: "President", people: [{ name: "José Ramos-Horta", photo: "assets/leaders/tl-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Xanana Gusmão", photo: "assets/leaders/tl.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Nicolau Lobato", photo: "assets/famous/tl-famous-person.jpg" },
    ],
  },
  {
    code: "ge", name: "Georgia", wikipedia: "Georgia_(country)", continent: "Asia", capital: "Tbilisi", population: 3929581, populationYear: 2024, populationSource: "census",
    language: "Georgian", religion: "Eastern Orthodoxy", currency: "Georgian lari", currencyCode: "GEL",
    hdi: 0.854, hdiYear: 2025, gdpPerCapita: 10045.48, gdpYear: 2025, flag: "assets/flags/ge.svg",
    neighbours: ["Armenia", "Azerbaijan", "Russia", "Turkey"], map: "assets/maps/ge.svg",
    peoples: {
      map: "assets/maps/ge-peoples.svg",
      key: [
        { colours: [0], text: "Georgian" },
        { colours: [0, 1], text: "Georgian and Abkhaz" },
      ],
    },
    religions: {
      map: "assets/maps/ge-religions.svg",
      key: [
        { religions: [{ name: "Eastern Orthodoxy", share: 94.9 }] },
        { place: "Adjara and Kvemo Kartli", religions: [{ name: "Eastern Orthodoxy", share: 53.8 }, { name: "Islam", share: 42.4 }] },
        { place: "Samtskhe-Javakheti", religions: [{ name: "Eastern Orthodoxy", share: 45.6 }, { name: "Oriental Orthodoxy", share: 40.3 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Mikheil Kavelashvili", photo: "assets/leaders/ge-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Irakli Kobakhidze", photo: "assets/leaders/ge.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Khvicha Kvaratskhelia", photo: "assets/famous/ge-sportsperson.jpg" },
      { role: "movieStar", name: "Merab Ninidze", photo: "assets/famous/ge-movie-star.jpg" },
      { role: "famousPerson", name: "Shota Rustaveli", photo: "assets/famous/ge-famous-person.jpg" },
    ],
  },
  {
    code: "in", name: "India", continent: "Asia", capital: "New Delhi", population: 1210854977, populationYear: 2011, populationSource: "census",
    language: "Hindi, English", religion: "Hinduism", currency: "Indian rupee", currencyCode: "INR",
    hdi: 0.7, hdiYear: 2025, gdpPerCapita: 2670.30, gdpYear: 2025, flag: "assets/flags/in.svg",
    neighbours: ["Bangladesh", "Bhutan", "China", "Myanmar", "Nepal", "Pakistan"], map: "assets/maps/in.svg",
    peoples: {
      map: "assets/maps/in-peoples.svg",
      key: [
        { colours: [0], text: "Hindi" },
        { colours: [1], text: "Bengali" },
        { colours: [2], text: "Telugu" },
        { colours: [3], text: "Marathi" },
        { colours: [4], text: "Tamil" },
        { colours: [5], text: "Kannada" },
        { colours: [6], text: "Gujarati" },
        { colours: [7], text: "Other languages, such as Malayalam, Odia, Punjabi, Assamese and English" },
      ],
    },
    religions: {
      map: "assets/maps/in-religions.svg",
      key: [
        { religions: [{ name: "Hinduism", share: 84.5 }] },
        { place: "Jammu and Kashmir, and Ladakh", religions: [{ name: "Islam", share: 68.3 }, { name: "Hinduism", share: 28.4 }] },
        { place: "Lakshadweep", religions: [{ name: "Islam", share: 96.6 }] },
        { place: "Punjab", religions: [{ name: "Sikhism", share: 57.7 }, { name: "Hinduism", share: 38.5 }] },
        { place: "Assam, Kerala and West Bengal", religions: [{ name: "Hinduism", share: 65.3 }, { name: "Islam", share: 28.4 }] },
        { place: "Andaman and Nicobar, Goa and Manipur", religions: [{ name: "Hinduism", share: 51.3 }, { name: "Christianity", share: 34.6 }] },
        { place: "Sikkim", religions: [{ name: "Hinduism", share: 57.8 }, { name: "Buddhism", share: 27.4 }] },
        { place: "Arunachal Pradesh", religions: [{ name: "Christianity", share: 30.3 }, { name: "Hinduism", share: 29 }] },
        { place: "Meghalaya, Mizoram and Nagaland", religions: [{ name: "Christianity", share: 81.2 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Droupadi Murmu", photo: "assets/leaders/in-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Narendra Modi", photo: "assets/leaders/in.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Sachin Tendulkar", photo: "assets/famous/in-sportsperson.jpg" },
      { role: "movieStar", name: "Shah Rukh Khan", photo: "assets/famous/in-movie-star.jpg" },
      { role: "famousPerson", name: "Mahatma Gandhi", photo: "assets/famous/in-famous-person.jpg" },
    ],
  },
  {
    code: "id", name: "Indonesia", continent: "Asia", capital: "Jakarta", population: 270203917, populationYear: 2020, populationSource: "census",
    language: "Indonesian", religion: "Islam", currency: "Indonesian rupiah", currencyCode: "IDR",
    hdi: 0.756, hdiYear: 2025, gdpPerCapita: 5059.63, gdpYear: 2025, flag: "assets/flags/id.svg",
    neighbours: ["East Timor", "Malaysia", "Papua New Guinea"], map: "assets/maps/id.svg",
    peoples: {
      map: "assets/maps/id-peoples.svg",
      key: [{ colours: [0], text: "Indonesian" }],
    },
    religions: {
      map: "assets/maps/id-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 95.1 }] },
        { place: "Bali", religions: [{ name: "Hinduism", share: 86.4 }] },
        { place: "East Nusa Tenggara and Papua", religions: [{ name: "Christianity", share: 89.4 }] },
        { place: "North Sulawesi and West Papua", religions: [{ name: "Christianity", share: 65.8 }, { name: "Islam", share: 33.6 }] },
        { place: "Maluku, North Maluku, North Sumatra and West Kalimantan", religions: [{ name: "Islam", share: 64.6 }, { name: "Christianity", share: 32.4 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Prabowo Subianto", photo: "assets/leaders/id.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Susi Susanti", photo: "assets/famous/id-sportsperson.jpg" },
      { role: "movieStar", name: "Iko Uwais", photo: "assets/famous/id-movie-star.jpg" },
      { role: "famousPerson", name: "Sukarno", photo: "assets/famous/id-famous-person.jpg" },
    ],
  },
  {
    code: "ir", name: "Iran", continent: "Asia", capital: "Tehran", population: 79926270, populationYear: 2016, populationSource: "census",
    language: "Persian", religion: "Islam", currency: "Iranian rial", currencyCode: "IRR",
    hdi: 0.804, hdiYear: 2025, gdpPerCapita: 4795.92, gdpYear: 2025, flag: "assets/flags/ir.svg",
    neighbours: ["Afghanistan", "Armenia", "Azerbaijan", "Iraq", "Pakistan", "Turkey", "Turkmenistan"], map: "assets/maps/ir.svg",
    peoples: {
      map: "assets/maps/ir-peoples.svg",
      key: [{ colours: [0], text: "Persian" }],
    },
    religions: {
      map: "assets/maps/ir-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99.4 }] }],
    },
    headOfState: { title: "Supreme Leader", people: [{ name: "Mojtaba Khamenei", photo: "assets/leaders/ir-head-of-state.jpg" }] },
    leader: { title: "President", people: [{ name: "Masoud Pezeshkian", photo: "assets/leaders/ir.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ali Daei", photo: "assets/famous/ir-sportsperson.jpg" },
      { role: "movieStar", name: "Golshifteh Farahani", photo: "assets/famous/ir-movie-star.jpg" },
      { role: "famousPerson", name: "Omar Khayyam", photo: "assets/famous/ir-famous-person.jpg" },
    ],
  },
  {
    code: "iq", name: "Iraq", continent: "Asia", capital: "Baghdad", population: 46118793, populationYear: 2024, populationSource: "census",
    language: "Arabic, Kurdish", religion: "Islam", currency: "Iraqi dinar", currencyCode: "IQD",
    hdi: 0.696, hdiYear: 2025, gdpPerCapita: 4874.98, gdpYear: 2025, flag: "assets/flags/iq.svg",
    neighbours: ["Iran", "Jordan", "Kuwait", "Saudi Arabia", "Syria", "Turkey"], map: "assets/maps/iq.svg",
    peoples: {
      map: "assets/maps/iq-peoples.svg",
      key: [
        { colours: [0], text: "Arabic" },
        { colours: [1, 0], text: "Kurdish and Arabic" },
      ],
    },
    religions: {
      map: "assets/maps/iq-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 97.4 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Nizar Amidi", photo: "assets/leaders/iq-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ali al-Zaidi", photo: "assets/leaders/iq.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Younis Mahmoud", photo: "assets/famous/iq-sportsperson.jpg" },
      { role: "famousPerson", name: "Zaha Hadid", photo: "assets/famous/iq-famous-person.jpg" },
    ],
  },
  {
    code: "il", name: "Israel", continent: "Asia", capital: "Jerusalem", population: 9601720, populationYear: 2022, populationSource: "census",
    language: "Hebrew", religion: "Judaism", currency: "Israeli new shekel", currencyCode: "ILS",
    hdi: 0.912, hdiYear: 2025, gdpPerCapita: 60911.49, gdpYear: 2025, flag: "assets/flags/il.svg",
    neighbours: ["Egypt", "Jordan", "Lebanon", "Palestine", "Syria"], map: "assets/maps/il.svg",
    peoples: {
      map: "assets/maps/il-peoples.svg",
      key: [{ colours: [0], text: "Hebrew" }],
    },
    religions: {
      map: "assets/maps/il-religions.svg",
      key: [
        { religions: [{ name: "Judaism", share: 73.2 }] },
        { place: "Haifa, Jerusalem and Northern District", religions: [{ name: "Judaism", share: 56.7 }, { name: "Islam", share: 32 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Isaac Herzog", photo: "assets/leaders/il-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Gadi Eisenkot", photo: "assets/leaders/il.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Deni Avdija", photo: "assets/famous/il-sportsperson.jpg" },
      { role: "movieStar", name: "Gal Gadot", photo: "assets/famous/il-movie-star.jpg" },
      { role: "famousPerson", name: "Yitzhak Rabin", photo: "assets/famous/il-famous-person.jpg" },
    ],
  },
  {
    code: "jp", name: "Japan", continent: "Asia", capital: "Tokyo", population: 123049524, populationYear: 2025, populationSource: "census",
    language: "Japanese", religion: "Buddhism", currency: "Japanese yen", currencyCode: "JPY",
    hdi: 0.93, hdiYear: 2025, gdpPerCapita: 35951.04, gdpYear: 2025, flag: "assets/flags/jp.svg",
    neighbours: [], map: "assets/maps/jp.svg",
    peoples: {
      map: "assets/maps/jp-peoples.svg",
      key: [{ colours: [0], text: "Japanese" }],
    },
    religions: {
      map: "assets/maps/jp-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 46 }] }],
    },
    headOfState: { title: "Emperor", people: [{ name: "Naruhito", photo: "assets/leaders/jp-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Sanae Takaichi", photo: "assets/leaders/jp.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Shohei Ohtani", photo: "assets/famous/jp-sportsperson.jpg" },
      { role: "movieStar", name: "Ken Watanabe", photo: "assets/famous/jp-movie-star.jpg" },
      { role: "famousPerson", name: "Hayao Miyazaki", photo: "assets/famous/jp-famous-person.jpg" },
    ],
  },
  {
    code: "jo", name: "Jordan", continent: "Asia", capital: "Amman", population: 9531712, populationYear: 2015, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Jordanian dinar", currencyCode: "JOD",
    hdi: 0.76, hdiYear: 2025, gdpPerCapita: 5347.78, gdpYear: 2025, flag: "assets/flags/jo.svg",
    neighbours: ["Iraq", "Israel", "Palestine", "Saudi Arabia", "Syria"], map: "assets/maps/jo.svg",
    peoples: {
      map: "assets/maps/jo-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/jo-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 97.1 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Abdullah II", photo: "assets/leaders/jo-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Jafar Hassan", photo: "assets/leaders/jo.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ahmad Abughaush", photo: "assets/famous/jo-sportsperson.jpg" },
      { role: "movieStar", name: "Saba Mubarak", photo: "assets/famous/jo-movie-star.jpg" },
      { role: "famousPerson", name: "Queen Rania", wikipedia: "Queen_Rania_of_Jordan", photo: "assets/famous/jo-famous-person.jpg" },
    ],
  },
  {
    code: "kz", name: "Kazakhstan", continent: "Asia", capital: "Astana", population: 19186015, populationYear: 2021, populationSource: "census",
    language: "Kazakh, Russian", religion: "Islam", currency: "Kazakhstani tenge", currencyCode: "KZT",
    hdi: 0.863, hdiYear: 2025, gdpPerCapita: 14696.48, gdpYear: 2025, flag: "assets/flags/kz.svg",
    neighbours: ["China", "Kyrgyzstan", "Russia", "Turkmenistan", "Uzbekistan"], map: "assets/maps/kz.svg",
    peoples: {
      map: "assets/maps/kz-peoples.svg",
      key: [{ colours: [0], text: "Kazakh and Russian" }],
    },
    religions: {
      map: "assets/maps/kz-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 76.9 }] },
        { place: "Akmola, East Kazakhstan, Karaganda and Pavlodar", religions: [{ name: "Islam", share: 55.4 }, { name: "Christianity", share: 34.6 }] },
        { place: "Kostanay and North Kazakhstan", religions: [{ name: "Christianity", share: 48.4 }, { name: "Islam", share: 37.6 }] },
      ],
    },
    headOfState: { title: "President", people: [{ name: "Kassym-Jomart Tokayev", photo: "assets/leaders/kz-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Oljas Bektenov", photo: "assets/leaders/kz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Gennady Golovkin", photo: "assets/famous/kz-sportsperson.jpg" },
      { role: "movieStar", name: "Samal Yeslyamova", photo: "assets/famous/kz-movie-star.jpg" },
      { role: "famousPerson", name: "Abai Qunanbaiuly", photo: "assets/famous/kz-famous-person.jpg" },
    ],
  },
  {
    code: "kw", name: "Kuwait", continent: "Asia", capital: "Kuwait City", population: 4385717, populationYear: 2021, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Kuwaiti dinar", currencyCode: "KWD",
    hdi: 0.857, hdiYear: 2025, gdpPerCapita: 32312.31, gdpYear: 2025, flag: "assets/flags/kw.svg",
    neighbours: ["Iraq", "Saudi Arabia"], map: "assets/maps/kw.svg",
    peoples: {
      map: "assets/maps/kw-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/kw-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 74.6 }] }],
    },
    headOfState: { title: "Emir", people: [{ name: "Mishal Al-Ahmad Al-Sabah", wikipedia: "Mishal_Al-Ahmad_Al-Jaber_Al-Sabah", photo: "assets/leaders/kw-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Ahmad Al-Abdullah Al-Sabah", photo: "assets/leaders/kw.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Fehaid Al-Deehani", photo: "assets/famous/kw-sportsperson.jpg" },
      { role: "movieStar", name: "Abdulhussain Abdulredha", photo: "assets/famous/kw-movie-star.jpg" },
      { role: "famousPerson", name: "Sabah Al-Ahmad Al-Sabah", wikipedia: "Sabah_Al-Ahmad_Al-Jaber_Al-Sabah", photo: "assets/famous/kw-famous-person.jpg" },
    ],
  },
  {
    code: "kg", name: "Kyrgyzstan", continent: "Asia", capital: "Bishkek", population: 6936156, populationYear: 2022, populationSource: "census",
    language: "Kyrgyz, Russian", religion: "Islam", currency: "Kyrgyz som", currencyCode: "KGS",
    hdi: 0.745, hdiYear: 2025, gdpPerCapita: 3080.97, gdpYear: 2025, flag: "assets/flags/kg.svg",
    neighbours: ["China", "Kazakhstan", "Tajikistan", "Uzbekistan"], map: "assets/maps/kg.svg",
    peoples: {
      map: "assets/maps/kg-peoples.svg",
      key: [{ colours: [0], text: "Kyrgyz and Russian" }],
    },
    religions: {
      map: "assets/maps/kg-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 91.7 }] }],
    },
    leader: { title: "President", people: [{ name: "Sadyr Japarov", photo: "assets/leaders/kg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Valentina Shevchenko", photo: "assets/famous/kg-sportsperson.jpg" },
      { role: "movieStar", name: "Suimenkul Chokmorov", photo: "assets/famous/kg-movie-star.jpg" },
      { role: "famousPerson", name: "Chinghiz Aitmatov", photo: "assets/famous/kg-famous-person.jpg" },
    ],
  },
  {
    code: "la", name: "Laos", continent: "Asia", capital: "Vientiane", population: 6744701, populationYear: 2025, populationSource: "census",
    language: "Lao", religion: "Buddhism", currency: "Lao kip", currencyCode: "LAK",
    hdi: 0.616, hdiYear: 2025, gdpPerCapita: 2324.76, gdpYear: 2025, flag: "assets/flags/la.svg",
    neighbours: ["Cambodia", "China", "Myanmar", "Thailand", "Vietnam"], map: "assets/maps/la.svg",
    peoples: {
      map: "assets/maps/la-peoples.svg",
      key: [{ colours: [0], text: "Lao" }],
    },
    religions: {
      map: "assets/maps/la-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 63.7 }, { name: "Traditional religions", share: 33.6 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Thongloun Sisoulith", photo: "assets/leaders/la-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Saleumxay Kommasith", photo: "assets/leaders/la.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Billy Ketkeophomphone", photo: "assets/famous/la-sportsperson.jpg" },
      { role: "famousPerson", name: "Souphanouvong", photo: "assets/famous/la-famous-person.jpg" },
    ],
  },
  {
    code: "lb", name: "Lebanon", continent: "Asia", capital: "Beirut", population: 5849421, populationYear: 2025, populationSource: "estimate",
    language: "Arabic", religion: "Islam", currency: "Lebanese pound", currencyCode: "LBP",
    hdi: 0.739, hdiYear: 2025, gdpPerCapita: 6304.62, gdpYear: 2025, flag: "assets/flags/lb.svg",
    neighbours: ["Israel", "Syria"], map: "assets/maps/lb.svg",
    peoples: {
      map: "assets/maps/lb-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/lb-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 53.3 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Joseph Aoun", photo: "assets/leaders/lb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Nawaf Salam", photo: "assets/leaders/lb.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Rony Seikaly", photo: "assets/famous/lb-sportsperson.jpg" },
      { role: "movieStar", name: "Nadine Labaki", photo: "assets/famous/lb-movie-star.jpg" },
      { role: "famousPerson", name: "Kahlil Gibran", photo: "assets/famous/lb-famous-person.jpg" },
    ],
  },
  {
    code: "my", name: "Malaysia", continent: "Asia", capital: "Kuala Lumpur", population: 32447385, populationYear: 2020, populationSource: "census",
    language: "Malay", religion: "Islam", currency: "Malaysian ringgit", currencyCode: "MYR",
    hdi: 0.819, hdiYear: 2025, gdpPerCapita: 13139.50, gdpYear: 2025, flag: "assets/flags/my.svg",
    neighbours: ["Brunei", "Indonesia", "Thailand"], map: "assets/maps/my.svg",
    peoples: {
      map: "assets/maps/my-peoples.svg",
      key: [
        { colours: [0], text: "Malay" },
        { colours: [0, 1], text: "Malay and English" },
      ],
    },
    religions: {
      map: "assets/maps/my-religions.svg",
      key: [
        { religions: [{ name: "Islam", share: 81.9 }] },
        { religions: [{ name: "Islam", share: 57.6 }, { name: "Buddhism", share: 26.8 }] },
        { place: "Sabah", religions: [{ name: "Islam", share: 69.7 }, { name: "Christianity", share: 24.7 }] },
        { place: "Sarawak", religions: [{ name: "Christianity", share: 50.5 }, { name: "Islam", share: 34.4 }] },
      ],
    },
    headOfState: { title: "King", people: [{ name: "Ibrahim Iskandar", wikipedia: "Ibrahim_Iskandar_of_Johor", photo: "assets/leaders/my-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Anwar Ibrahim", photo: "assets/leaders/my.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Lee Chong Wei", photo: "assets/famous/my-sportsperson.jpg" },
      { role: "movieStar", name: "Michelle Yeoh", photo: "assets/famous/my-movie-star.jpg" },
      { role: "famousPerson", name: "Mahathir Mohamad", photo: "assets/famous/my-famous-person.jpg" },
    ],
  },
  {
    code: "mv", name: "Maldives", continent: "Asia", capital: "Malé", population: 515132, populationYear: 2022, populationSource: "census",
    language: "Dhivehi", religion: "Islam", currency: "Maldivian rufiyaa", currencyCode: "MVR",
    hdi: 0.78, hdiYear: 2025, gdpPerCapita: 14617.00, gdpYear: 2025, flag: "assets/flags/mv.svg",
    neighbours: [], map: "assets/maps/mv.svg",
    peoples: {
      map: "assets/maps/mv-peoples.svg",
      key: [{ colours: [0], text: "Dhivehi" }],
    },
    religions: {
      map: "assets/maps/mv-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 98.7 }] }],
    },
    leader: { title: "President", people: [{ name: "Mohamed Muizzu", photo: "assets/leaders/mv.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ali Ashfaq", photo: "assets/famous/mv-sportsperson.jpg" },
      { role: "famousPerson", name: "Mohamed Nasheed", photo: "assets/famous/mv-famous-person.jpg" },
    ],
  },
  {
    code: "mn", name: "Mongolia", continent: "Asia", capital: "Ulaanbaatar", population: 3296866, populationYear: 2020, populationSource: "census",
    language: "Mongolian", religion: "Buddhism", currency: "Mongolian tögrög", currencyCode: "MNT",
    hdi: 0.771, hdiYear: 2025, gdpPerCapita: 7100.55, gdpYear: 2025, flag: "assets/flags/mn.svg",
    neighbours: ["China", "Russia"], map: "assets/maps/mn.svg",
    peoples: {
      map: "assets/maps/mn-peoples.svg",
      key: [{ colours: [0], text: "Mongolian" }],
    },
    religions: {
      map: "assets/maps/mn-religions.svg",
      key: [
        { religions: [{ name: "Buddhism", share: 51.7 }] },
        { place: "Bayan-Ölgii", religions: [{ name: "Islam", share: 88.7 }] },
      ],
    },
    headOfState: { title: "Acting President", people: [{ name: "Sandagiin Byambatsogt", photo: "assets/leaders/mn-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Nyam-Osoryn Uchral", photo: "assets/leaders/mn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Hakuhō Shō", photo: "assets/famous/mn-sportsperson.jpg" },
      { role: "famousPerson", name: "Genghis Khan", photo: "assets/famous/mn-famous-person.jpg" },
    ],
  },
  {
    code: "mm", name: "Myanmar", continent: "Asia", capital: "Naypyidaw", population: 51316756, populationYear: 2024, populationSource: "census",
    language: "Burmese", religion: "Buddhism", currency: "Burmese kyat", currencyCode: "MMK",
    hdi: 0.614, hdiYear: 2025, gdpPerCapita: 1540.58, gdpYear: 2025, flag: "assets/flags/mm.svg",
    neighbours: ["Bangladesh", "China", "India", "Laos", "Thailand"], map: "assets/maps/mm.svg",
    peoples: {
      map: "assets/maps/mm-peoples.svg",
      key: [{ colours: [0], text: "Burmese" }],
    },
    religions: {
      map: "assets/maps/mm-religions.svg",
      key: [
        { religions: [{ name: "Buddhism", share: 91.7 }] },
        { place: "Kachin and Kayah", religions: [{ name: "Buddhism", share: 60.4 }, { name: "Christianity", share: 34.8 }] },
        { place: "Chin", religions: [{ name: "Christianity", share: 85.4 }] },
        { place: "Rakhine", religions: [{ name: "Buddhism", share: 63.3 }, { name: "Islam", share: 35.1 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Min Aung Hlaing", photo: "assets/leaders/mm.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Aung La Nsang", photo: "assets/famous/mm-sportsperson.jpg" },
      { role: "famousPerson", name: "Aung San Suu Kyi", photo: "assets/famous/mm-famous-person.jpg" },
    ],
  },
  {
    code: "np", name: "Nepal", continent: "Asia", capital: "Kathmandu", population: 29164578, populationYear: 2021, populationSource: "census",
    language: "Nepali", religion: "Hinduism", currency: "Nepalese rupee", currencyCode: "NPR",
    hdi: 0.633, hdiYear: 2025, gdpPerCapita: 1535.88, gdpYear: 2025, flag: "assets/flags/np.svg",
    neighbours: ["China", "India"], map: "assets/maps/np.svg",
    peoples: {
      map: "assets/maps/np-peoples.svg",
      key: [{ colours: [0], text: "Nepali" }],
    },
    religions: {
      map: "assets/maps/np-religions.svg",
      key: [{ religions: [{ name: "Hinduism", share: 81.2 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Ram Chandra Paudel", photo: "assets/leaders/np-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Balen Shah", photo: "assets/leaders/np.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Paras Khadka", photo: "assets/famous/np-sportsperson.jpg" },
      { role: "movieStar", name: "Rajesh Hamal", photo: "assets/famous/np-movie-star.jpg" },
      { role: "famousPerson", name: "Buddha", wikipedia: "The_Buddha", photo: "assets/famous/np-famous-person.jpg" },
    ],
  },
  {
    code: "kp", name: "North Korea", continent: "Asia", capital: "Pyongyang", population: 24052231, populationYear: 2008, populationSource: "census",
    language: "Korean", religion: "Chondoism", currency: "North Korean won", currencyCode: "KPW",
    hdi: null, hdiYear: null, gdpPerCapita: null, gdpYear: null, flag: "assets/flags/kp.svg",
    neighbours: ["China", "Russia", "South Korea"], map: "assets/maps/kp.svg",
    peoples: {
      map: "assets/maps/kp-peoples.svg",
      key: [{ colours: [0], text: "Korean" }],
    },
    religions: {
      map: "assets/maps/kp-religions.svg",
      key: [{ religions: [{ name: "Chondoism", share: 13 }] }],
    },
    headOfState: { title: "President of the State Affairs", people: [{ name: "Kim Jong Un", photo: "assets/leaders/kp-head-of-state.jpg" }] },
    leader: { title: "Premier", people: [{ name: "Pak Thae-song", photo: "assets/leaders/kp.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Rim Jong-sim", photo: "assets/famous/kp-sportsperson.jpg" },
      { role: "famousPerson", name: "Kim Il Sung", photo: "assets/famous/kp-famous-person.jpg" },
    ],
  },
  {
    code: "om", name: "Oman", continent: "Asia", capital: "Muscat", population: 4471148, populationYear: 2020, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Omani rial", currencyCode: "OMR",
    hdi: 0.858, hdiYear: 2025, gdpPerCapita: 19969.64, gdpYear: 2025, flag: "assets/flags/om.svg",
    neighbours: ["Saudi Arabia", "United Arab Emirates", "Yemen"], map: "assets/maps/om.svg",
    peoples: {
      map: "assets/maps/om-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/om-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 95 }] }],
    },
    leader: { title: "Sultan", people: [{ name: "Haitham bin Tariq", photo: "assets/leaders/om.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ali Al-Habsi", photo: "assets/famous/om-sportsperson.jpg" },
      { role: "famousPerson", name: "Qaboos bin Said", photo: "assets/famous/om-famous-person.jpg" },
    ],
  },
  {
    code: "pk", name: "Pakistan", continent: "Asia", capital: "Islamabad", population: 241499431, populationYear: 2023, populationSource: "census",
    language: "Urdu, English", religion: "Islam", currency: "Pakistani rupee", currencyCode: "PKR",
    hdi: 0.56, hdiYear: 2025, gdpPerCapita: 1601.09, gdpYear: 2025, flag: "assets/flags/pk.svg",
    neighbours: ["Afghanistan", "China", "India", "Iran"], map: "assets/maps/pk.svg",
    peoples: {
      map: "assets/maps/pk-peoples.svg",
      key: [
        { colours: [0], text: "Urdu and English" },
        { colours: [0, 1], text: "Urdu, English and Sindhi" },
      ],
    },
    religions: {
      map: "assets/maps/pk-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 96.4 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Asif Ali Zardari", photo: "assets/leaders/pk-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Shehbaz Sharif", photo: "assets/leaders/pk.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Wasim Akram", photo: "assets/famous/pk-sportsperson.jpg" },
      { role: "movieStar", name: "Fawad Khan", photo: "assets/famous/pk-movie-star.jpg" },
      { role: "famousPerson", name: "Malala Yousafzai", photo: "assets/famous/pk-famous-person.jpg" },
    ],
  },
  {
    code: "ps", name: "Palestine", continent: "Asia", capital: "East Jerusalem", population: 4781248, populationYear: 2017, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Israeli new shekel", currencyCode: "ILS",
    hdi: 0.688, hdiYear: 2025, gdpPerCapita: 3171.11, gdpYear: 2025, flag: "assets/flags/ps.svg",
    neighbours: ["Egypt", "Israel", "Jordan"], map: "assets/maps/ps.svg",
    peoples: {
      map: "assets/maps/ps-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/ps-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 98.9 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Mahmoud Abbas", photo: "assets/leaders/ps-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mohammad Mustafa", wikipedia: "Mohammad_Mustafa_(politician)", photo: "assets/leaders/ps.jpg" }] },
    famous: [
      { role: "movieStar", name: "Hiam Abbass", photo: "assets/famous/ps-movie-star.jpg" },
      { role: "famousPerson", name: "Mahmoud Darwish", photo: "assets/famous/ps-famous-person.jpg" },
    ],
  },
  {
    code: "ph", name: "Philippines", continent: "Asia", capital: "Manila", population: 112729484, populationYear: 2024, populationSource: "census",
    language: "Filipino, English", religion: "Catholicism", currency: "Philippine peso", currencyCode: "PHP",
    hdi: 0.723, hdiYear: 2025, gdpPerCapita: 4170.72, gdpYear: 2025, flag: "assets/flags/ph.svg",
    neighbours: [], map: "assets/maps/ph.svg",
    peoples: {
      map: "assets/maps/ph-peoples.svg",
      key: [{ colours: [0], text: "Filipino and English" }],
    },
    religions: {
      map: "assets/maps/ph-religions.svg",
      key: [
        { religions: [{ name: "Catholicism", share: 78.8 }] },
        { place: "Bangsamoro", religions: [{ name: "Islam", share: 90.9 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Bongbong Marcos", photo: "assets/leaders/ph.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Manny Pacquiao", photo: "assets/famous/ph-sportsperson.jpg" },
      { role: "movieStar", name: "Dolly de Leon", photo: "assets/famous/ph-movie-star.jpg" },
      { role: "famousPerson", name: "José Rizal", photo: "assets/famous/ph-famous-person.jpg" },
    ],
  },
  {
    code: "qa", name: "Qatar", continent: "Asia", capital: "Doha", population: 2846118, populationYear: 2020, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Qatari riyal", currencyCode: "QAR",
    hdi: 0.898, hdiYear: 2025, gdpPerCapita: 75018.97, gdpYear: 2025, flag: "assets/flags/qa.svg",
    neighbours: ["Saudi Arabia"], map: "assets/maps/qa.svg",
    peoples: {
      map: "assets/maps/qa-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/qa-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 65.2 }] }],
    },
    headOfState: { title: "Emir", people: [{ name: "Tamim bin Hamad Al Thani", photo: "assets/leaders/qa-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mohammed bin Abdulrahman Al Thani", wikipedia: "Mohammed_bin_Abdulrahman_bin_Jassim_Al_Thani", photo: "assets/leaders/qa.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Mutaz Barshim", wikipedia: "Mutaz_Barsham", photo: "assets/famous/qa-sportsperson.jpg" },
      { role: "famousPerson", name: "Moza bint Nasser", photo: "assets/famous/qa-famous-person.jpg" },
    ],
  },
  {
    code: "sa", name: "Saudi Arabia", continent: "Asia", capital: "Riyadh", population: 32175224, populationYear: 2022, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Saudi riyal", currencyCode: "SAR",
    hdi: 0.922, hdiYear: 2025, gdpPerCapita: 34445.02, gdpYear: 2025, flag: "assets/flags/sa.svg",
    neighbours: ["Iraq", "Jordan", "Kuwait", "Oman", "Qatar", "United Arab Emirates", "Yemen"], map: "assets/maps/sa.svg",
    peoples: {
      map: "assets/maps/sa-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/sa-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 92.7 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Salman", wikipedia: "Salman_of_Saudi_Arabia", photo: "assets/leaders/sa-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mohammed bin Salman", photo: "assets/leaders/sa.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Salem Al-Dawsari", photo: "assets/famous/sa-sportsperson.jpg" },
      { role: "movieStar", name: "Ahd Kamel", photo: "assets/famous/sa-movie-star.jpg" },
      { role: "famousPerson", name: "King Faisal", wikipedia: "Faisal_of_Saudi_Arabia", photo: "assets/famous/sa-famous-person.jpg" },
    ],
  },
  {
    code: "sg", name: "Singapore", continent: "Asia", capital: "Singapore", population: 5685807, populationYear: 2020, populationSource: "census",
    language: "English, Malay, Mandarin Chinese, Tamil", religion: "Buddhism", currency: "Singapore dollar", currencyCode: "SGD",
    hdi: 0.949, hdiYear: 2025, gdpPerCapita: 98813.98, gdpYear: 2025, flag: "assets/flags/sg.svg",
    neighbours: [], map: "assets/maps/sg.svg",
    peoples: {
      map: "assets/maps/sg-peoples.svg",
      key: [{ colours: [0], text: "English, Malay, Mandarin Chinese and Tamil" }],
    },
    religions: {
      map: "assets/maps/sg-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 31.1 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Tharman Shanmugaratnam", photo: "assets/leaders/sg-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Lawrence Wong", photo: "assets/leaders/sg.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Joseph Schooling", photo: "assets/famous/sg-sportsperson.jpg" },
      { role: "movieStar", name: "Fann Wong", photo: "assets/famous/sg-movie-star.jpg" },
      { role: "famousPerson", name: "Lee Kuan Yew", photo: "assets/famous/sg-famous-person.jpg" },
    ],
  },
  {
    code: "kr", name: "South Korea", continent: "Asia", capital: "Seoul", population: 51817499, populationYear: 2025, populationSource: "census",
    language: "Korean", religion: "Christianity", currency: "South Korean won", currencyCode: "KRW",
    hdi: 0.948, hdiYear: 2025, gdpPerCapita: 36408.31, gdpYear: 2025, flag: "assets/flags/kr.svg",
    neighbours: ["North Korea"], map: "assets/maps/kr.svg",
    peoples: {
      map: "assets/maps/kr-peoples.svg",
      key: [{ colours: [0], text: "Korean" }],
    },
    religions: {
      map: "assets/maps/kr-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 23.8 }] }],
    },
    leader: { title: "President", people: [{ name: "Lee Jae Myung", photo: "assets/leaders/kr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Son Heung-min", photo: "assets/famous/kr-sportsperson.jpg" },
      { role: "movieStar", name: "Lee Jung-jae", photo: "assets/famous/kr-movie-star.jpg" },
      { role: "famousPerson", name: "Ban Ki-moon", photo: "assets/famous/kr-famous-person.jpg" },
    ],
  },
  {
    code: "lk", name: "Sri Lanka", continent: "Asia", capital: "Sri Jayawardenepura Kotte", population: 21781800, populationYear: 2024, populationSource: "census",
    language: "Sinhala, Tamil", religion: "Buddhism", currency: "Sri Lankan rupee", currencyCode: "LKR",
    hdi: 0.779, hdiYear: 2025, gdpPerCapita: 5002.08, gdpYear: 2025, flag: "assets/flags/lk.svg",
    neighbours: [], map: "assets/maps/lk.svg",
    peoples: {
      map: "assets/maps/lk-peoples.svg",
      key: [{ colours: [0], text: "Sinhala and Tamil" }],
    },
    religions: {
      map: "assets/maps/lk-religions.svg",
      key: [
        { religions: [{ name: "Buddhism", share: 83.3 }] },
        { place: "Gampaha and Puttalam", religions: [{ name: "Buddhism", share: 64.7 }, { name: "Christianity", share: 22.7 }] },
        { place: "Nuwara Eliya", religions: [{ name: "Hinduism", share: 52 }, { name: "Buddhism", share: 38.4 }] },
        { place: "Jaffna, Kilinochchi, Mullaitivu and Vavuniya", religions: [{ name: "Hinduism", share: 78.3 }] },
        { place: "Batticaloa", religions: [{ name: "Hinduism", share: 62.9 }, { name: "Islam", share: 27.1 }] },
        { place: "Ampara", religions: [{ name: "Islam", share: 45.7 }, { name: "Buddhism", share: 37.1 }] },
        { place: "Trincomalee", religions: [{ name: "Islam", share: 46.5 }, { name: "Hinduism", share: 24.4 }] },
        { place: "Mannar", religions: [{ name: "Christianity", share: 51.1 }, { name: "Islam", share: 27.4 }] },
      ],
    },
    leader: { title: "President", people: [{ name: "Anura Kumara Dissanayake", photo: "assets/leaders/lk.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Kumar Sangakkara", photo: "assets/famous/lk-sportsperson.jpg" },
      { role: "movieStar", name: "Jacqueline Fernandez", photo: "assets/famous/lk-movie-star.jpg" },
      { role: "famousPerson", name: "Sirimavo Bandaranaike", photo: "assets/famous/lk-famous-person.jpg" },
    ],
  },
  {
    code: "sy", name: "Syria", continent: "Asia", capital: "Damascus", population: 17920844, populationYear: 2004, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Syrian pound", currencyCode: "SYP",
    hdi: 0.563, hdiYear: 2025, gdpPerCapita: 1056.78, gdpYear: 2022, flag: "assets/flags/sy.svg",
    neighbours: ["Iraq", "Israel", "Jordan", "Lebanon", "Turkey"], map: "assets/maps/sy.svg",
    peoples: {
      map: "assets/maps/sy-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/sy-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 95.6 }] }],
    },
    leader: { title: "President", people: [{ name: "Ahmed al-Sharaa", photo: "assets/leaders/sy.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Omar Al Somah", photo: "assets/famous/sy-sportsperson.jpg" },
      { role: "movieStar", name: "Ghassan Massoud", photo: "assets/famous/sy-movie-star.jpg" },
      { role: "famousPerson", name: "Nizar Qabbani", photo: "assets/famous/sy-famous-person.jpg" },
    ],
  },
  {
    code: "tj", name: "Tajikistan", continent: "Asia", capital: "Dushanbe", population: 9657005, populationYear: 2020, populationSource: "census",
    language: "Tajik", religion: "Islam", currency: "Tajikistani somoni", currencyCode: "TJS",
    hdi: 0.735, hdiYear: 2025, gdpPerCapita: 1637.25, gdpYear: 2025, flag: "assets/flags/tj.svg",
    neighbours: ["Afghanistan", "China", "Kyrgyzstan", "Uzbekistan"], map: "assets/maps/tj.svg",
    peoples: {
      map: "assets/maps/tj-peoples.svg",
      key: [{ colours: [0], text: "Tajik" }],
    },
    religions: {
      map: "assets/maps/tj-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 98.9 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Emomali Rahmon", photo: "assets/leaders/tj-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Qohir Rasulzoda", photo: "assets/leaders/tj.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Dilshod Nazarov", photo: "assets/famous/tj-sportsperson.jpg" },
      { role: "famousPerson", name: "Rudaki", photo: "assets/famous/tj-famous-person.jpg" },
    ],
  },
  {
    code: "th", name: "Thailand", continent: "Asia", capital: "Bangkok", population: 65981659, populationYear: 2010, populationSource: "census",
    language: "Thai", religion: "Buddhism", currency: "Thai baht", currencyCode: "THB",
    hdi: 0.796, hdiYear: 2025, gdpPerCapita: 8055.73, gdpYear: 2025, flag: "assets/flags/th.svg",
    neighbours: ["Cambodia", "Laos", "Malaysia", "Myanmar"], map: "assets/maps/th.svg",
    peoples: {
      map: "assets/maps/th-peoples.svg",
      key: [{ colours: [0], text: "Thai" }],
    },
    religions: {
      map: "assets/maps/th-religions.svg",
      key: [
        { religions: [{ name: "Buddhism", share: 97 }] },
        { place: "Krabi, Phang Nga and Songkhla", religions: [{ name: "Buddhism", share: 73.2 }, { name: "Islam", share: 26.5 }] },
        { place: "Satun and Yala", religions: [{ name: "Islam", share: 72.9 }, { name: "Buddhism", share: 26.9 }] },
        { place: "Narathiwat and Pattani", religions: [{ name: "Islam", share: 85.2 }] },
      ],
    },
    headOfState: { title: "King", people: [{ name: "Vajiralongkorn", photo: "assets/leaders/th-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Anutin Charnvirakul", photo: "assets/leaders/th.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Ratchanok Intanon", photo: "assets/famous/th-sportsperson.jpg" },
      { role: "movieStar", name: "Tony Jaa", photo: "assets/famous/th-movie-star.jpg" },
      { role: "famousPerson", name: "Bhumibol Adulyadej", photo: "assets/famous/th-famous-person.jpg" },
    ],
  },
  {
    code: "tr", name: "Turkey", continent: "Asia", capital: "Ankara", population: 84680273, populationYear: 2021, populationSource: "census",
    language: "Turkish", religion: "Islam", currency: "Turkish lira", currencyCode: "TRY",
    hdi: 0.864, hdiYear: 2025, gdpPerCapita: 18664.26, gdpYear: 2025, flag: "assets/flags/tr.svg",
    neighbours: ["Armenia", "Azerbaijan", "Bulgaria", "Georgia", "Greece", "Iran", "Iraq", "Syria"], map: "assets/maps/tr.svg",
    peoples: {
      map: "assets/maps/tr-peoples.svg",
      key: [{ colours: [0], text: "Turkish" }],
    },
    religions: {
      map: "assets/maps/tr-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 95 }] }],
    },
    leader: { title: "President", people: [{ name: "Recep Tayyip Erdoğan", photo: "assets/leaders/tr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Arda Güler", photo: "assets/famous/tr-sportsperson.jpg" },
      { role: "movieStar", name: "Haluk Bilginer", photo: "assets/famous/tr-movie-star.jpg" },
      { role: "famousPerson", name: "Mustafa Kemal Atatürk", photo: "assets/famous/tr-famous-person.jpg" },
    ],
  },
  {
    code: "tm", name: "Turkmenistan", continent: "Asia", capital: "Ashgabat", population: 7057841, populationYear: 2022, populationSource: "census",
    language: "Turkmen", religion: "Islam", currency: "Turkmenistan manat", currencyCode: "TMT",
    hdi: 0.761, hdiYear: 2025, gdpPerCapita: 6540.18, gdpYear: 2025, flag: "assets/flags/tm.svg",
    neighbours: ["Afghanistan", "Iran", "Kazakhstan", "Uzbekistan"], map: "assets/maps/tm.svg",
    peoples: {
      map: "assets/maps/tm-peoples.svg",
      key: [{ colours: [0], text: "Turkmen" }],
    },
    religions: {
      map: "assets/maps/tm-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 94.3 }] }],
    },
    leader: { title: "President", people: [{ name: "Serdar Berdimuhamedow", photo: "assets/leaders/tm.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Magtymguly Pyragy", photo: "assets/famous/tm-famous-person.jpg" },
    ],
  },
  {
    code: "ae", name: "United Arab Emirates", continent: "Asia", capital: "Abu Dhabi", population: 4106427, populationYear: 2005, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "United Arab Emirates dirham", currencyCode: "AED",
    hdi: 0.95, hdiYear: 2025, gdpPerCapita: 53364.93, gdpYear: 2025, flag: "assets/flags/ae.svg",
    neighbours: ["Oman", "Saudi Arabia"], map: "assets/maps/ae.svg",
    peoples: {
      map: "assets/maps/ae-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/ae-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 74.5 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Mohamed bin Zayed Al Nahyan", photo: "assets/leaders/ae-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Mohammed bin Rashid Al Maktoum", photo: "assets/leaders/ae.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Omar Abdulrahman", photo: "assets/famous/ae-sportsperson.jpg" },
      { role: "famousPerson", name: "Zayed bin Sultan Al Nahyan", photo: "assets/famous/ae-famous-person.jpg" },
    ],
  },
  {
    code: "uz", name: "Uzbekistan", continent: "Asia", capital: "Tashkent", population: 39047321, populationYear: 2026, populationSource: "census",
    language: "Uzbek", religion: "Islam", currency: "Uzbekistani sum", currencyCode: "UZS",
    hdi: 0.766, hdiYear: 2025, gdpPerCapita: 4562.91, gdpYear: 2025, flag: "assets/flags/uz.svg",
    neighbours: ["Afghanistan", "Kazakhstan", "Kyrgyzstan", "Tajikistan", "Turkmenistan"], map: "assets/maps/uz.svg",
    peoples: {
      map: "assets/maps/uz-peoples.svg",
      key: [
        { colours: [0], text: "Uzbek" },
        { colours: [0, 1], text: "Uzbek and Karakalpak" },
      ],
    },
    religions: {
      map: "assets/maps/uz-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 96.3 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Shavkat Mirziyoyev", photo: "assets/leaders/uz-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Abdulla Aripov", photo: "assets/leaders/uz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Abdukodir Khusanov", photo: "assets/famous/uz-sportsperson.jpg" },
      { role: "famousPerson", name: "Avicenna", photo: "assets/famous/uz-famous-person.jpg" },
    ],
  },
  {
    code: "vn", name: "Vietnam", continent: "Asia", capital: "Hanoi", population: 96208984, populationYear: 2019, populationSource: "census",
    language: "Vietnamese", religion: "Buddhism", currency: "Vietnamese dong", currencyCode: "VND",
    hdi: 0.769, hdiYear: 2025, gdpPerCapita: 5065.99, gdpYear: 2025, flag: "assets/flags/vn.svg",
    neighbours: ["Cambodia", "China", "Laos"], map: "assets/maps/vn.svg",
    peoples: {
      map: "assets/maps/vn-peoples.svg",
      key: [{ colours: [0], text: "Vietnamese" }],
    },
    religions: {
      map: "assets/maps/vn-religions.svg",
      key: [{ religions: [{ name: "Buddhism", share: 13.3 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Tô Lâm", photo: "assets/leaders/vn-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Lê Minh Hưng", photo: "assets/leaders/vn.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Hoàng Xuân Vinh", photo: "assets/famous/vn-sportsperson.jpg" },
      { role: "movieStar", name: "Veronica Ngo", wikipedia: "Ngô_Thanh_Vân", photo: "assets/famous/vn-movie-star.jpg" },
      { role: "famousPerson", name: "Ho Chi Minh", photo: "assets/famous/vn-famous-person.jpg" },
    ],
  },
  {
    code: "ye", name: "Yemen", continent: "Asia", capital: "Sanaa", population: 19685161, populationYear: 2004, populationSource: "census",
    language: "Arabic", religion: "Islam", currency: "Yemeni rial", currencyCode: "YER",
    hdi: 0.487, hdiYear: 2025, gdpPerCapita: 633.89, gdpYear: 2018, flag: "assets/flags/ye.svg",
    neighbours: ["Oman", "Saudi Arabia"], map: "assets/maps/ye.svg",
    peoples: {
      map: "assets/maps/ye-peoples.svg",
      key: [{ colours: [0], text: "Arabic" }],
    },
    religions: {
      map: "assets/maps/ye-religions.svg",
      key: [{ religions: [{ name: "Islam", share: 99 }] }],
    },
    headOfState: { title: "President of the Presidential Leadership Council", people: [{ name: "Rashad al-Alimi", photo: "assets/leaders/ye-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Shaya al-Zindani", photo: "assets/leaders/ye.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Tawakkol Karman", photo: "assets/famous/ye-famous-person.jpg" },
    ],
  },
  {
    code: "au", name: "Australia", continent: "Oceania", capital: "Canberra", population: 25422788, populationYear: 2021, populationSource: "census",
    language: "English", religion: "Christianity", currency: "Australian dollar", currencyCode: "AUD",
    hdi: 0.961, hdiYear: 2025, gdpPerCapita: 65368.76, gdpYear: 2025, flag: "assets/flags/au.svg",
    neighbours: [], map: "assets/maps/au.svg",
    peoples: {
      map: "assets/maps/au-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/au-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 43.9 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Anthony Albanese", photo: "assets/leaders/au.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Cathy Freeman", photo: "assets/famous/au-sportsperson.jpg" },
      { role: "movieStar", name: "Hugh Jackman", photo: "assets/famous/au-movie-star.jpg" },
      { role: "famousPerson", name: "Steve Irwin", photo: "assets/famous/au-famous-person.jpg" },
    ],
    territories: [
      { name: "Christmas Island", flag: "assets/flags/cx.svg" },
      { name: "Cocos (Keeling) Islands", flag: "assets/flags/cc.svg" },
      { name: "Norfolk Island", flag: "assets/flags/nf.svg" },
    ],
  },
  {
    code: "fj", name: "Fiji", continent: "Oceania", capital: "Suva", population: 884887, populationYear: 2017, populationSource: "census",
    language: "English, Fijian, Hindi", religion: "Christianity", currency: "Fijian dollar", currencyCode: "FJD",
    hdi: 0.764, hdiYear: 2025, gdpPerCapita: 6617.40, gdpYear: 2025, flag: "assets/flags/fj.svg",
    neighbours: [], map: "assets/maps/fj.svg",
    peoples: {
      map: "assets/maps/fj-peoples.svg",
      key: [{ colours: [0], text: "English, Fijian and Hindi" }],
    },
    religions: {
      map: "assets/maps/fj-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 69.2 }, { name: "Hinduism", share: 24 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Naiqama Lalabalavu", photo: "assets/leaders/fj-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Sitiveni Rabuka", photo: "assets/leaders/fj.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Waisale Serevi", photo: "assets/famous/fj-sportsperson.jpg" },
      { role: "famousPerson", name: "Lala Sukuna", photo: "assets/famous/fj-famous-person.jpg" },
    ],
  },
  {
    code: "ki", name: "Kiribati", continent: "Oceania", capital: "Tarawa", population: 119438, populationYear: 2024, populationSource: "census",
    language: "English, Gilbertese", religion: "Catholicism", currency: "Australian dollar", currencyCode: "AUD",
    hdi: 0.672, hdiYear: 2025, gdpPerCapita: 2804.43, gdpYear: 2025, flag: "assets/flags/ki.svg",
    neighbours: [], map: "assets/maps/ki.svg",
    peoples: {
      map: "assets/maps/ki-peoples.svg",
      key: [{ colours: [0], text: "English and Gilbertese" }],
    },
    religions: {
      map: "assets/maps/ki-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 58.9 }, { name: "Protestantism", share: 21.2 }] }],
    },
    leader: { title: "President", people: [{ name: "Taneti Maamau", photo: "assets/leaders/ki.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Anote Tong", photo: "assets/famous/ki-famous-person.jpg" },
    ],
  },
  {
    code: "mh", name: "Marshall Islands", continent: "Oceania", capital: "Majuro", population: 42418, populationYear: 2021, populationSource: "census",
    language: "Marshallese, English", religion: "Protestantism", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.72, hdiYear: 2025, gdpPerCapita: 8355.67, gdpYear: 2025, flag: "assets/flags/mh.svg",
    neighbours: [], map: "assets/maps/mh.svg",
    peoples: {
      map: "assets/maps/mh-peoples.svg",
      key: [{ colours: [0], text: "Marshallese and English" }],
    },
    religions: {
      map: "assets/maps/mh-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 79.9 }] }],
    },
    leader: { title: "President", people: [{ name: "Hilda Heine", photo: "assets/leaders/mh.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Kathy Jetn̄il-Kijiner", photo: "assets/famous/mh-famous-person.jpg" },
    ],
  },
  {
    code: "fm", name: "Micronesia", wikipedia: "Federated_States_of_Micronesia", continent: "Oceania", capital: "Palikir", population: 75817, populationYear: 2023, populationSource: "census",
    language: "English", religion: "Catholicism", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.619, hdiYear: 2025, gdpPerCapita: 4525.92, gdpYear: 2025, flag: "assets/flags/fm.svg",
    neighbours: [], map: "assets/maps/fm.svg",
    peoples: {
      map: "assets/maps/fm-peoples.svg",
      key: [
        { colours: [0], text: "Chuukese and English" },
        { colours: [1], text: "Kosraean and English" },
        { colours: [2], text: "Pohnpeian and English" },
        { colours: [3], text: "Yapese and English" },
      ],
    },
    religions: {
      map: "assets/maps/fm-religions.svg",
      key: [{ religions: [{ name: "Catholicism", share: 52.6 }] }],
    },
    leader: { title: "President", people: [{ name: "Wesley Simina", photo: "assets/leaders/fm.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Tosiwo Nakayama", photo: "assets/famous/fm-famous-person.jpg" },
    ],
  },
  {
    code: "nr", name: "Nauru", continent: "Oceania", capital: "Yaren", population: 11680, populationYear: 2021, populationSource: "census",
    language: "Nauruan, English", religion: "Protestantism", currency: "Australian dollar", currencyCode: "AUD",
    hdi: 0.693, hdiYear: 2025, gdpPerCapita: 14639.50, gdpYear: 2025, flag: "assets/flags/nr.svg",
    neighbours: [], map: "assets/maps/nr.svg",
    peoples: {
      map: "assets/maps/nr-peoples.svg",
      key: [{ colours: [0], text: "Nauruan and English" }],
    },
    religions: {
      map: "assets/maps/nr-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 55.5 }] }],
    },
    leader: { title: "President", people: [{ name: "David Adeang", photo: "assets/leaders/nr.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Marcus Stephen", photo: "assets/famous/nr-sportsperson.jpg" },
      { role: "famousPerson", name: "Hammer DeRoburt", photo: "assets/famous/nr-famous-person.jpg" },
    ],
  },
  {
    code: "nz", name: "New Zealand", continent: "Oceania", capital: "Wellington", population: 4993923, populationYear: 2023, populationSource: "census",
    language: "English, Māori, New Zealand Sign Language", religion: "Christianity", currency: "New Zealand dollar", currencyCode: "NZD",
    hdi: 0.941, hdiYear: 2025, gdpPerCapita: 49591.04, gdpYear: 2025, flag: "assets/flags/nz.svg",
    neighbours: [], map: "assets/maps/nz.svg",
    peoples: {
      map: "assets/maps/nz-peoples.svg",
      key: [{ colours: [0], text: "English, Māori and New Zealand Sign Language" }],
    },
    religions: {
      map: "assets/maps/nz-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 32.3 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Caretaker Prime Minister", people: [{ name: "Christopher Luxon", photo: "assets/leaders/nz.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Jonah Lomu", photo: "assets/famous/nz-sportsperson.jpg" },
      { role: "movieStar", name: "Russell Crowe", photo: "assets/famous/nz-movie-star.jpg" },
      { role: "famousPerson", name: "Edmund Hillary", photo: "assets/famous/nz-famous-person.jpg" },
    ],
    territories: [
      { name: "Tokelau", flag: "assets/flags/tk.svg" },
    ],
  },
  {
    code: "pw", name: "Palau", continent: "Oceania", capital: "Ngerulmud", population: 16766, populationYear: 2021, populationSource: "census",
    language: "Palauan, English", religion: "Christianity", currency: "United States dollar", currencyCode: "USD",
    hdi: 0.818, hdiYear: 2025, gdpPerCapita: 19910.38, gdpYear: 2025, flag: "assets/flags/pw.svg",
    neighbours: [], map: "assets/maps/pw.svg",
    peoples: {
      map: "assets/maps/pw-peoples.svg",
      key: [{ colours: [0], text: "Palauan and English" }],
    },
    religions: {
      map: "assets/maps/pw-religions.svg",
      key: [{ religions: [{ name: "Christianity", share: 78.7 }] }],
    },
    leader: { title: "President", people: [{ name: "Surangel Whipps Jr.", photo: "assets/leaders/pw.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Haruo Remeliik", photo: "assets/famous/pw-famous-person.jpg" },
    ],
  },
  {
    code: "pg", name: "Papua New Guinea", continent: "Oceania", capital: "Port Moresby", population: 10185363, populationYear: 2024, populationSource: "census",
    language: "English, Tok Pisin, Hiri Motu", religion: "Protestantism", currency: "Papua New Guinean kina", currencyCode: "PGK",
    hdi: 0.59, hdiYear: 2025, gdpPerCapita: 3075.92, gdpYear: 2025, flag: "assets/flags/pg.svg",
    neighbours: ["Indonesia"], map: "assets/maps/pg.svg",
    peoples: {
      map: "assets/maps/pg-peoples.svg",
      key: [{ colours: [0], text: "English, Tok Pisin and Hiri Motu" }],
    },
    religions: {
      map: "assets/maps/pg-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 64.3 }, { name: "Catholicism", share: 26 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "James Marape", photo: "assets/leaders/pg.jpg" }] },
    famous: [
      { role: "famousPerson", name: "Michael Somare", photo: "assets/famous/pg-famous-person.jpg" },
    ],
  },
  {
    code: "ws", name: "Samoa", continent: "Oceania", capital: "Apia", population: 205557, populationYear: 2021, populationSource: "census",
    language: "Samoan, English", religion: "Protestantism", currency: "Samoan tālā", currencyCode: "WST",
    hdi: 0.73, hdiYear: 2025, gdpPerCapita: 5872.78, gdpYear: 2025, flag: "assets/flags/ws.svg",
    neighbours: [], map: "assets/maps/ws.svg",
    peoples: {
      map: "assets/maps/ws-peoples.svg",
      key: [{ colours: [0], text: "Samoan and English" }],
    },
    religions: {
      map: "assets/maps/ws-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 54.9 }] }],
    },
    headOfState: { title: "O le Ao o le Malo", people: [{ name: "Tuimalealiʻifano Vaʻaletoʻa Sualauvi II", photo: "assets/leaders/ws-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Laʻauli Leuatea Schmidt", photo: "assets/leaders/ws.jpg" }] },
    famous: [
      { role: "sportsperson", name: "David Tua", photo: "assets/famous/ws-sportsperson.jpg" },
      { role: "famousPerson", name: "Albert Wendt", photo: "assets/famous/ws-famous-person.jpg" },
    ],
  },
  {
    code: "sb", name: "Solomon Islands", continent: "Oceania", capital: "Honiara", population: 720956, populationYear: 2019, populationSource: "census",
    language: "English", religion: "Protestantism", currency: "Solomon Islands dollar", currencyCode: "SBD",
    hdi: 0.598, hdiYear: 2025, gdpPerCapita: 2086.19, gdpYear: 2025, flag: "assets/flags/sb.svg",
    neighbours: [], map: "assets/maps/sb.svg",
    peoples: {
      map: "assets/maps/sb-peoples.svg",
      key: [{ colours: [0], text: "English" }],
    },
    religions: {
      map: "assets/maps/sb-religions.svg",
      key: [
        { religions: [{ name: "Protestantism", share: 79.5 }] },
        { place: "Choiseul, Guadalcanal, Makira-Ulawa and Malaita", religions: [{ name: "Protestantism", share: 63.4 }, { name: "Catholicism", share: 28.1 }] },
      ],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Matthew Wale", photo: "assets/leaders/sb.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Benjamin Totori", photo: "assets/famous/sb-sportsperson.jpg" },
      { role: "famousPerson", name: "Jacob C. Vouza", photo: "assets/famous/sb-famous-person.jpg" },
    ],
  },
  {
    code: "to", name: "Tonga", continent: "Oceania", capital: "Nukuʻalofa", population: 100179, populationYear: 2021, populationSource: "census",
    language: "Tongan, English", religion: "Protestantism", currency: "Tongan paʻanga", currencyCode: "TOP",
    hdi: 0.775, hdiYear: 2025, gdpPerCapita: 6593.00, gdpYear: 2025, flag: "assets/flags/to.svg",
    neighbours: [], map: "assets/maps/to.svg",
    peoples: {
      map: "assets/maps/to-peoples.svg",
      key: [{ colours: [0], text: "Tongan and English" }],
    },
    religions: {
      map: "assets/maps/to-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 52.3 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Tupou VI", photo: "assets/leaders/to-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Fatafehi Fakafānua", photo: "assets/leaders/to.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Pita Taufatofua", photo: "assets/famous/to-sportsperson.jpg" },
      { role: "famousPerson", name: "Sālote Tupou III", photo: "assets/famous/to-famous-person.jpg" },
    ],
  },
  {
    code: "tv", name: "Tuvalu", continent: "Oceania", capital: "Funafuti", population: 10643, populationYear: 2022, populationSource: "census",
    language: "Tuvaluan, English", religion: "Protestantism", currency: "Australian dollar", currencyCode: "AUD",
    hdi: 0.695, hdiYear: 2025, gdpPerCapita: 7399.08, gdpYear: 2025, flag: "assets/flags/tv.svg",
    neighbours: [], map: "assets/maps/tv.svg",
    peoples: {
      map: "assets/maps/tv-peoples.svg",
      key: [{ colours: [0], text: "Tuvaluan and English" }],
    },
    religions: {
      map: "assets/maps/tv-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 86 }] }],
    },
    headOfState: { title: "King", people: [{ name: "Charles III", photo: "assets/leaders/gb-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Feleti Teo", photo: "assets/leaders/tv.jpg" }] },
    famous: [
      { role: "sportsperson", name: "Etimoni Timuani", photo: "assets/famous/tv-sportsperson.jpg" },
      { role: "famousPerson", name: "Enele Sopoaga", photo: "assets/famous/tv-famous-person.jpg" },
    ],
  },
  {
    code: "vu", name: "Vanuatu", continent: "Oceania", capital: "Port Vila", population: 300019, populationYear: 2020, populationSource: "census",
    language: "Bislama, English, French", religion: "Protestantism", currency: "Vanuatu vatu", currencyCode: "VUV",
    hdi: 0.617, hdiYear: 2025, gdpPerCapita: 4008.73, gdpYear: 2025, flag: "assets/flags/vu.svg",
    neighbours: [], map: "assets/maps/vu.svg",
    peoples: {
      map: "assets/maps/vu-peoples.svg",
      key: [{ colours: [0], text: "Bislama, English and French" }],
    },
    religions: {
      map: "assets/maps/vu-religions.svg",
      key: [{ religions: [{ name: "Protestantism", share: 75.1 }] }],
    },
    headOfState: { title: "President", people: [{ name: "Nikenike Vurobaravu", photo: "assets/leaders/vu-head-of-state.jpg" }] },
    leader: { title: "Prime Minister", people: [{ name: "Jotham Napat", photo: "assets/leaders/vu.jpg" }] },
    famous: [
      { role: "movieStar", name: "Mungau Dain", photo: "assets/famous/vu-movie-star.jpg" },
      { role: "famousPerson", name: "Ralph Regenvanu", photo: "assets/famous/vu-famous-person.jpg" },
    ],
  },
];
