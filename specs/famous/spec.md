# Technical Specification: Famous people

**User story:** [`famous.feature`](./famous.feature)

**Builds on:** [`specs/leader/spec.md`](../leader/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here.

## 1. Overview

The back of each card shows, below its leader, up to three famous people from the country: a sportsperson, a movie star and a famous person, each with a label, a small photo and a name. A role with nobody in the data is not shown, and Vatican City shows none.

### Out of scope

Descriptions of what each person did, more than one person per category, and updating the people automatically.

## 2. Data model (`js/countries.js`)

A new optional field, in every country but Vatican City:

```js
famous: [
  { role: "sportsperson", name: "Lionel Messi", photo: "assets/famous/ar-sportsperson.jpg" },
  { role: "movieStar", name: "Ricardo Darín", photo: "assets/famous/ar-movie-star.jpg" },
  { role: "famousPerson", name: "Pope Francis", photo: "assets/famous/ar-famous-person.jpg" },
],
```

| Field | Type | Notes |
|---|---|---|
| `famous` | array, optional | In the order shown, with only the roles the country has. Left out when the country has none. |
| `famous[].role` | string | `"sportsperson"`, `"movieStar"` or `"famousPerson"`: the key of its label in `js/texts.js`. |
| `famous[].name` | string | The English name. |
| `famous[].wikipedia` | string, optional | See section 7. |
| `famous[].photo` | string | `assets/famous/<code>-<role in kebab case>.jpg`. |

### Spanish (`js/spanish.js`)

A new `famousName` map gives the Spanish names that differ, taken from the title of the person's Spanish Wikipedia article:

| English | Spanish |
|---|---|
| Pope Francis | Papa Francisco |
| Abedi Pele | Abédi Pelé |
| Zeno of Citium | Zenón de Citio |
| Napoleon | Napoleón Bonaparte |
| Aristotle | Aristóteles |
| Dan Balan | Dan Bălan |
| Mother Teresa | Teresa de Calcuta |
| Maria Sharapova | María Sharápova |
| Taras Shevchenko | Tarás Shevchenko |
| Prince Abdul Mateen | Príncipe Abdul Mateen |
| Confucius | Confucio |
| Omar Khayyam | Omar Jayam |
| Yitzhak Rabin | Isaac Rabin |
| Queen Rania | Reina Rania |
| Gennady Golovkin | Guennadi Golovkin |
| Chinghiz Aitmatov | Chinguiz Aitmátov |
| Kahlil Gibran | Yibrán Jalil Yibrán |
| Genghis Khan | Gengis Kan |
| Buddha | Buda |
| King Faisal | Rey Fáisal |
| Rudaki | Rudakí |
| Avicenna | Avicena |

Every other name is the same in both languages.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `sportsperson` | Sportsperson | Deportista |
| `movieStar` | Movie star | Estrella de cine |
| `famousPerson` | Famous person | Personaje famoso |

The photo's `alt` uses the existing `photoOf(name)`, with the name in the language shown.

### Choosing the people

Each person was born in the country or is a citizen of it, and is widely known outside it. Nobody appears in two countries: Nikola Tesla is in Croatia, where he was born, and Mother Teresa in North Macedonia, born in Skopje. Albania has Skanderbeg instead. People from before photography have a painting or a bust as their photo. A role is left out when no one fits, or when no one who fits has a free photo on Wikimedia Commons; the small countries have the most gaps.

### Values

Argentina:

| Role | Name | Spanish name | Known for |
|---|---|---|---|
| Sportsperson | Lionel Messi | Lionel Messi | Footballer, captain of the 2022 World Cup winners, eight Ballon d'Or awards. |
| Movie star | Ricardo Darín | Ricardo Darín | Actor in *The Secret in Their Eyes* (Oscar 2010) and *Argentina, 1985*. |
| Famous person | Pope Francis | Papa Francisco | Jorge Mario Bergoglio, born in Buenos Aires, Pope from 2013 to his death in 2025, the first from the Americas. |

The other countries, in the order of `COUNTRIES` (— means the role is left out):

| Country | Sportsperson | Movie star | Famous person |
|---|---|---|---|
| Spain | Rafael Nadal | Penélope Cruz | Pablo Picasso |
| Ghana | Abedi Pele | Majid Michel | Kofi Annan |
| Albania | Lorik Cana | — | Skanderbeg |
| Andorra | Joan Verdú | — | — |
| Austria | Marcel Hirscher | Christoph Waltz | Wolfgang Amadeus Mozart |
| Belarus | Aryna Sabalenka | — | Marc Chagall |
| Belgium | Eddy Merckx | Jean-Claude Van Damme | Hergé |
| Bosnia and Herzegovina | Edin Džeko | — | Ivo Andrić |
| Bulgaria | Hristo Stoichkov | Nina Dobrev | Vasil Levski |
| Croatia | Luka Modrić | Goran Višnjić | Nikola Tesla |
| Cyprus | Marcos Baghdatis | — | Zeno of Citium |
| Czechia | Jaromír Jágr | — | Václav Havel |
| Denmark | Caroline Wozniacki | Mads Mikkelsen | Hans Christian Andersen |
| Estonia | Ott Tänak | — | Arvo Pärt |
| Finland | Kimi Räikkönen | — | Jean Sibelius |
| France | Kylian Mbappé | Marion Cotillard | Napoleon |
| Germany | Michael Schumacher | Diane Kruger | Albert Einstein |
| Greece | Giannis Antetokounmpo | Melina Mercouri | Aristotle |
| Hungary | Ferenc Puskás | Zsa Zsa Gabor | Ernő Rubik |
| Iceland | Hafþór Júlíus Björnsson | — | Björk |
| Ireland | Conor McGregor | Cillian Murphy | James Joyce |
| Italy | Valentino Rossi | Sophia Loren | Leonardo da Vinci |
| Latvia | Kristaps Porziņģis | — | Mark Rothko |
| Liechtenstein | Tina Weirather | — | — |
| Lithuania | Arvydas Sabonis | Donatas Banionis | — |
| Luxembourg | Andy Schleck | Vicky Krieps | Gabriel Lippmann |
| Malta | Tony Drago | — | Edward de Bono |
| Moldova | — | — | Dan Balan |
| Monaco | Charles Leclerc | — | — |
| Montenegro | Predrag Mijatović | — | — |
| Netherlands | Max Verstappen | Rutger Hauer | Vincent van Gogh |
| North Macedonia | Goran Pandev | — | Mother Teresa |
| Norway | Erling Haaland | Liv Ullmann | Edvard Munch |
| Poland | Robert Lewandowski | Pola Negri | Marie Curie |
| Portugal | Cristiano Ronaldo | Joaquim de Almeida | Vasco da Gama |
| Romania | Nadia Comăneci | Sebastian Stan | Constantin Brâncuși |
| Russia | Maria Sharapova | — | Yuri Gagarin |
| San Marino | Massimo Bonini | — | — |
| Serbia | Novak Djokovic | — | Marina Abramović |
| Slovakia | Peter Sagan | — | Milan Rastislav Štefánik |
| Slovenia | Luka Dončić | — | Slavoj Žižek |
| Sweden | Zlatan Ibrahimović | Ingrid Bergman | Alfred Nobel |
| Switzerland | Roger Federer | Ursula Andress | Henry Dunant |
| Ukraine | Andriy Shevchenko | Mila Kunis | Taras Shevchenko |
| United Kingdom | David Beckham | Daniel Craig | William Shakespeare |
| Vatican City | — | — | — |
| Antigua and Barbuda | Viv Richards | — | Jamaica Kincaid |
| Bahamas | Shaunae Miller-Uibo | Sidney Poitier | Lynden Pindling |
| Barbados | Garfield Sobers | — | Rihanna |
| Belize | — | Arlen Escarpeta | Andy Palacio |
| Bolivia | Marco Etcheverry | — | Jaime Escalante |
| Brazil | Pelé | Wagner Moura | Paulo Coelho |
| Canada | Wayne Gretzky | Ryan Reynolds | Celine Dion |
| Chile | Alexis Sánchez | Pedro Pascal | Pablo Neruda |
| Colombia | James Rodríguez | Sofía Vergara | Gabriel García Márquez |
| Costa Rica | Keylor Navas | Harry Shum Jr. | Franklin Chang-Díaz |
| Cuba | Javier Sotomayor | Ana de Armas | José Martí |
| Dominica | Thea LaFond | — | Jean Rhys |
| Dominican Republic | David Ortiz | María Montez | Juan Luis Guerra |
| Ecuador | Moisés Caicedo | Roberto Manrique | Oswaldo Guayasamín |
| El Salvador | Marcelo Arévalo | — | Óscar Romero |
| Grenada | Kirani James | — | Maurice Bishop |
| Guatemala | Kevin Cordón | Oscar Isaac | Rigoberta Menchú |
| Guyana | Clive Lloyd | Letitia Wright | Eddy Grant |
| Haiti | Duckens Nazon | Garcelle Beauvais | Toussaint Louverture |
| Honduras | Wilson Palacios | — | Francisco Morazán |
| Jamaica | Usain Bolt | Grace Jones | Bob Marley |
| Mexico | Canelo Álvarez | Salma Hayek | Frida Kahlo |
| Nicaragua | Alexis Argüello | Barbara Carrera | Rubén Darío |
| Panama | Mariano Rivera | — | Rubén Blades |
| Paraguay | José Luis Chilavert | Arnaldo André | Augusto Roa Bastos |
| Peru | Paolo Guerrero | Magaly Solier | Mario Vargas Llosa |
| Saint Kitts and Nevis | Kim Collins | — | Joan Armatrading |
| Saint Lucia | Julien Alfred | Joseph Marcell | Derek Walcott |
| Saint Vincent and the Grenadines | Adonal Foyle | — | Ralph Gonsalves |
| Suriname | Clarence Seedorf | — | Anton de Kom |
| Trinidad and Tobago | Brian Lara | Winston Duke | V. S. Naipaul |
| United States | Serena Williams | Tom Hanks | Abraham Lincoln |
| Uruguay | Luis Suárez | Natalia Oreiro | Eduardo Galeano |
| Venezuela | Miguel Cabrera | Édgar Ramírez | Simón Bolívar |
| Algeria | Riyad Mahrez | Sofia Boutella | Assia Djebar |
| Angola | Akwá | — | Agostinho Neto |
| Benin | Stéphane Sessègnon | Djimon Hounsou | Angélique Kidjo |
| Botswana | Letsile Tebogo | — | Seretse Khama |
| Burkina Faso | Hugues Fabrice Zango | — | Thomas Sankara |
| Burundi | Francine Niyonsaba | — | Khadja Nin |
| Cameroon | Samuel Eto'o | — | Manu Dibango |
| Cape Verde | Edy Tavares | — | Cesária Évora |
| Central African Republic | Geoffrey Kondogbia | — | Barthélemy Boganda |
| Chad | Marius Mouandilmadji | — | Mahamat-Saleh Haroun |
| Comoros | El Fardou Ben Nabouhane | — | Ahmed Abdallah Mohamed Sambi |
| Democratic Republic of the Congo | Dikembe Mutombo | — | Patrice Lumumba |
| Djibouti | Ayanleh Souleiman | — | Hassan Gouled Aptidon |
| Egypt | Mohamed Salah | Omar Sharif | Cleopatra |
| Equatorial Guinea | Emilio Nsue | — | Donato Ndongo-Bidyogo |
| Eritrea | Biniam Girmay | — | Abraham Afewerki |
| Eswatini | — | Richard E. Grant | Sobhuza II |
| Ethiopia | Haile Gebrselassie | — | Haile Selassie |
| Gabon | Pierre-Emerick Aubameyang | — | Omar Bongo |
| Gambia | Musa Barrow | — | Dawda Jawara |
| Guinea | Naby Keïta | — | Ahmed Sékou Touré |
| Guinea-Bissau | Mama Baldé | — | Amílcar Cabral |
| Ivory Coast | Didier Drogba | Isaach de Bankolé | Alpha Blondy |
| Kenya | Eliud Kipchoge | Lupita Nyong'o | Wangari Maathai |
| Lesotho | Tebello Ramakongoana | — | Moshoeshoe I |
| Liberia | George Weah | — | Ellen Johnson Sirleaf |
| Libya | Moatasem Al-Musrati | — | Omar al-Mukhtar |
| Madagascar | Carolus Andriamatsinoro | — | Ranavalona III |
| Malawi | Tabitha Chawinga | — | William Kamkwamba |
| Mali | Seydou Keita | — | Mansa Musa |
| Mauritania | Aboubakar Kamara | — | Abderrahmane Sissako |
| Mauritius | Stéphan Buckland | — | Seewoosagur Ramgoolam |
| Morocco | Achraf Hakimi | Gad Elmaleh | Ibn Battuta |
| Mozambique | Maria Mutola | — | Samora Machel |
| Namibia | Frankie Fredericks | — | Sam Nujoma |
| Niger | Abdoul Razak Issoufou | — | Bombino |
| Nigeria | Victor Osimhen | Genevieve Nnaji | Chinua Achebe |
| Republic of the Congo | Serge Ibaka | — | Alain Mabanckou |
| Rwanda | Adrien Niyonshuti | Sonia Rolland | Paul Rusesabagina |
| São Tomé and Príncipe | Luís Leal | — | Manuel Pinto da Costa |
| Senegal | Sadio Mané | — | Léopold Sédar Senghor |
| Seychelles | Lissa Labiche | — | James Michel |
| Sierra Leone | Kei Kamara | — | Ishmael Beah |
| Somalia | Abdi Bile | Barkhad Abdi | Waris Dirie |
| South Africa | Siya Kolisi | Charlize Theron | Nelson Mandela |
| South Sudan | Luol Deng | Ger Duany | Alek Wek |
| Sudan | Abubaker Kaki | — | Tayeb Salih |
| Tanzania | Mbwana Samatta | — | Julius Nyerere |
| Togo | Emmanuel Adebayor | — | Sylvanus Olympio |
| Tunisia | Ons Jabeur | Hend Sabry | Habib Bourguiba |
| Uganda | Joshua Cheptegei | — | Bobi Wine |
| Zambia | Barbra Banda | — | Kenneth Kaunda |
| Zimbabwe | Kirsty Coventry | Danai Gurira | Tsitsi Dangarembga |
| Afghanistan | Rashid Khan | Leena Alam | Khaled Hosseini |
| Armenia | Henrikh Mkhitaryan | Frunzik Mkrtchyan | Charles Aznavour |
| Azerbaijan | Rafael Aghayev | Rasim Balayev | Lotfi A. Zadeh |
| Bahrain | Winfred Yavi | — | Nabeel Rajab |
| Bangladesh | Shakib Al Hasan | Shakib Khan | Muhammad Yunus |
| Bhutan | Chencho Gyeltshen | — | Khyentse Norbu |
| Brunei | — | — | Prince Abdul Mateen |
| Cambodia | Sorn Seavmey | Haing S. Ngor | Rithy Panh |
| China | Yao Ming | Jackie Chan | Confucius |
| East Timor | — | — | Nicolau Lobato |
| Georgia | Khvicha Kvaratskhelia | Merab Ninidze | Shota Rustaveli |
| India | Sachin Tendulkar | Shah Rukh Khan | Mahatma Gandhi |
| Indonesia | Susi Susanti | Iko Uwais | Sukarno |
| Iran | Ali Daei | Golshifteh Farahani | Omar Khayyam |
| Iraq | Younis Mahmoud | — | Zaha Hadid |
| Israel | Deni Avdija | Gal Gadot | Yitzhak Rabin |
| Japan | Shohei Ohtani | Ken Watanabe | Hayao Miyazaki |
| Jordan | Ahmad Abughaush | Saba Mubarak | Queen Rania |
| Kazakhstan | Gennady Golovkin | Samal Yeslyamova | Abai Qunanbaiuly |
| Kuwait | Fehaid Al-Deehani | Abdulhussain Abdulredha | Sabah Al-Ahmad Al-Sabah |
| Kyrgyzstan | Valentina Shevchenko | Suimenkul Chokmorov | Chinghiz Aitmatov |
| Laos | Billy Ketkeophomphone | — | Souphanouvong |
| Lebanon | Rony Seikaly | Nadine Labaki | Kahlil Gibran |
| Malaysia | Lee Chong Wei | Michelle Yeoh | Mahathir Mohamad |
| Maldives | Ali Ashfaq | — | Mohamed Nasheed |
| Mongolia | Hakuhō Shō | — | Genghis Khan |
| Myanmar | Aung La Nsang | — | Aung San Suu Kyi |
| Nepal | Paras Khadka | Rajesh Hamal | Buddha |
| North Korea | Rim Jong-sim | — | Kim Il Sung |
| Oman | Ali Al-Habsi | — | Qaboos bin Said |
| Pakistan | Wasim Akram | Fawad Khan | Malala Yousafzai |
| Palestine | — | Hiam Abbass | Mahmoud Darwish |
| Philippines | Manny Pacquiao | Dolly de Leon | José Rizal |
| Qatar | Mutaz Barshim | — | Moza bint Nasser |
| Saudi Arabia | Salem Al-Dawsari | Ahd Kamel | King Faisal |
| Singapore | Joseph Schooling | Fann Wong | Lee Kuan Yew |
| South Korea | Son Heung-min | Lee Jung-jae | Ban Ki-moon |
| Sri Lanka | Kumar Sangakkara | Jacqueline Fernandez | Sirimavo Bandaranaike |
| Syria | Omar Al Somah | Ghassan Massoud | Nizar Qabbani |
| Tajikistan | Dilshod Nazarov | — | Rudaki |
| Thailand | Ratchanok Intanon | Tony Jaa | Bhumibol Adulyadej |
| Turkey | Arda Güler | Haluk Bilginer | Mustafa Kemal Atatürk |
| Turkmenistan | — | — | Magtymguly Pyragy |
| United Arab Emirates | Omar Abdulrahman | — | Zayed bin Sultan Al Nahyan |
| Uzbekistan | Abdukodir Khusanov | — | Avicenna |
| Vietnam | Hoàng Xuân Vinh | Veronica Ngo | Ho Chi Minh |
| Yemen | — | — | Tawakkol Karman |
| Australia | Cathy Freeman | Hugh Jackman | Steve Irwin |
| Fiji | Waisale Serevi | — | Lala Sukuna |
| Kiribati | — | — | Anote Tong |
| Marshall Islands | — | — | Kathy Jetn̄il-Kijiner |
| Micronesia | — | — | Tosiwo Nakayama |
| Nauru | Marcus Stephen | — | Hammer DeRoburt |
| New Zealand | Jonah Lomu | Russell Crowe | Edmund Hillary |
| Palau | — | — | Haruo Remeliik |
| Papua New Guinea | — | — | Michael Somare |
| Samoa | David Tua | — | Albert Wendt |
| Solomon Islands | Benjamin Totori | — | Jacob C. Vouza |
| Tonga | Pita Taufatofua | — | Sālote Tupou III |
| Tuvalu | Etimoni Timuani | — | Enele Sopoaga |
| Vanuatu | — | Mungau Dain | Ralph Regenvanu |

### Sources

| Data | Source |
|---|---|
| People | Their English and Spanish Wikipedia articles, and their place of birth, citizenship and image (`P19`, `P27`, `P18`) in Wikidata, checked on 21 December 2026. |
| Photos | The image (`P18`) of each person in Wikidata, from Wikimedia Commons, with a free licence, as in the leader spec. |

## 3. Photos

- `assets/famous/<code>-<role>.jpg`: a square crop of the head and shoulders, 192 × 192 px, under 30 KB, as the leaders' photos.
- `assets/famous/license.txt`: for each photo, the person, author, source, licence and changes, with the same licences allowed as `assets/leaders/license.txt`.

## 4. HTML structure (`index.html`)

In a `<dl>` of their own in `#card-back`, after `#government`, three pairs, hidden until filled:

```html
<dt id="sportsperson-label" class="famous-label" data-text="sportsperson" hidden>Sportsperson</dt>
<dd id="sportsperson" class="president" hidden>
  <img id="sportsperson-photo" alt="">
  <span id="sportsperson-name"></span>
</dd>
<!-- the same for movie-star and famous-person -->
```

The ids are `sportsperson`, `movie-star` and `famous-person`, each with `-label`, `-photo` and `-name`.

## 5. Behaviour

### `js/app.js`

`renderFamous(country)`, called from `renderMap()`, goes through the three roles; it needs no change for the other countries. For each, it finds the person in `country.famous`. If there is one, it shows the label and the `<dd>`, sets the name (translated with `SPANISH.famousName` in Spanish) and the photo's `src` and `alt`. If not, it hides both.

### `js/pwa.js`

`saveImages()` also saves the photo of every person in `famous`.

### Scenario mapping

| Scenario in `famous.feature` | Satisfied by |
|---|---|
| The back of the Argentina card shows three famous people | `famous` in `COUNTRIES`, `renderFamous()` |
| Every other country shows its famous people too | `famous` in `COUNTRIES`, `renderFamous()` |
| A country shows only the famous people it has | `renderFamous()` hides each role with nobody |
| A country without famous people shows none | Vatican City has no `famous`; `renderFamous()` hides the labels and `<dd>`s |
| Famous people are in Spanish | `texts.js` labels, `SPANISH.famousName`, `photoOf()` |
| Names that are different in Spanish are translated | `SPANISH.famousName` |
| The photos are shown without a connection | `saveImages()` |
| Famous people fit on a small phone | `.president` styling, reused as in section 6 |
| The names of the famous people link to Wikipedia | section 7 |
| Without a Spanish article, a famous person's link goes to the English one | `SPANISH.noSpanishArticle`, section 7 |

### Tests

Only three scenarios have tests, in `tests/famous.spec.js`: the Argentina card, every other country, and famous people in Spanish. In `tests/pwa.spec.js`, `PHOTO_COUNT` counts the photos of the leaders and the famous people. The photos add about 1 MB to what the app saves for offline use.

## 6. Styling (`css/styles.css`)

No new rules: each person reuses `.president` (photo and name on one row, full width) and each label takes the whole width, like the leader's title. Cards with famous people grow taller. Long names such as Giannis Antetokounmpo and Hafþór Júlíus Björnsson must wrap or fit at 320 px.

## 7. Wikipedia links

The names of the famous people are links to their Wikipedia articles, in the same way as the leaders': see section 7 of [`specs/leader/spec.md`](../leader/spec.md) for the data (`wikipedia`, `SPANISH.wikipedia`), the address, the HTML, the `newTab` text and the styling. What changes here:

- `famous[]` entries get the optional `wikipedia` field. Only Joan Verdú needs it, with `Joan_Verdú_(alpine_skier)`, because `Joan_Verdú` is a disambiguation page. Henry Dunant is stored under the name of his English article.
- `SPANISH.wikipedia` gets the Spanish titles that differ from the English: `Francisco_(papa)`, `Abédi_Pelé`, `Zenón_de_Citio`, `Napoleón_Bonaparte`, `Aristóteles`, `Dan_Bălan`, `Teresa_de_Calcuta`, `María_Sharápova` and `Tarás_Shevchenko`.
- `SPANISH.noSpanishArticle` gets the people with no Spanish article: Joan Verdú, Jaromír Jágr, Donatas Banionis, Viv Richards, Arlen Escarpeta, Clive Lloyd, Marius Mouandilmadji, Abraham Afewerki, Tebello Ramakongoana, Stéphan Buckland, Bombino, Lissa Labiche and Ger Duany.
- The name `<span>` of each famous person (`#sportsperson-name`, `#movie-star-name`, `#famous-person-name`) gets the link inside it.
- `renderFamous()` sets the link, like `renderLeader()`.
- There are no automated tests for these scenarios, as for the leaders' links.

