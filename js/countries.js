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
    code: "ie", name: "Ireland", continent: "Europe", capital: "Dublin", population: 5149139, populationYear: 2022, populationSource: "census",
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
];
