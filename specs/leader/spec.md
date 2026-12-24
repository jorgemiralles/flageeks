# Technical Specification: Leaders

**User story:** [`leader.feature`](./leader.feature)

**Builds on:** [`specs/start/spec.md`](../start/spec.md), [`specs/map/spec.md`](../map/spec.md), [`specs/pwa/spec.md`](../pwa/spec.md) and [`specs/language/spec.md`](../language/spec.md). Only the changes are described here. It replaces the first version, which showed only the president of Argentina.

## 1. Overview

The back of every card shows, below the map, a **Government** section with the people who govern the country: their title, a small photo and their name.

- **Head of government:** in every country. Where two people share the office, both are shown.
- **Head of state:** a president, or somebody with the same office, in 89 countries and a monarch in 40, above the head of government. Andorra has two, its co-princes, and the Vatican's is the Pope. In countries such as Argentina, Ghana and Cyprus the president leads the government too, so there is only one person, and San Marino and Switzerland show the people who hold both offices.

### Out of scope

Regents, the representatives of the co-princes of Andorra, deputies, parties, dates in office, and updating the leaders automatically. Links for the names of the famous people are in [`specs/famous/spec.md`](../famous/spec.md), which reuses what is described in section 7.

## 2. Data model (`js/countries.js`)

A new field in every country, replacing `president`:

```js
leader: { title: "Prime Minister", people: [{ name: "Pedro Sánchez", photo: "assets/leaders/es.jpg" }] },
```

Countries whose head of state isn't their `leader` have a second field, before it, with the same shape:

```js
headOfState: { title: "President", people: [{ name: "Emmanuel Macron", photo: "assets/leaders/fr-head-of-state.jpg" }] },
```

| Field | Type | Notes |
|---|---|---|
| `headOfState` | object, optional | Left out where the `leader` is the head of state too. |
| `headOfState.title` | string | The title in English, as on Wikipedia's list. |
| `headOfState.people` | array | One person, or two for Andorra. |
| `headOfState.people[].photo` | string | `assets/leaders/<code>-head-of-state.jpg`. Left out when there is no free photo, as for Hibatullah Akhundzada in Afghanistan. Andorra's Emmanuel Macron uses the file of France. |
| `leader.title` | string | The title in English, as on Wikipedia's list. |
| `leader.people` | array | One person, or two for San Marino. |
| `people[].name` | string | The same in both languages, except for monarchs. |
| `people[].photo` | string, optional | `assets/leaders/<code>.jpg`. Left out when there is no free photo: an empty square takes its place. |

Leaders change after elections and, in San Marino, every 1 April and 1 October. Edit the data and the photo by hand. Someone who is offline keeps the old photo until it has been shown once with a connection.

### Spanish (`js/spanish.js`)

`SPANISH.title` gives the usual Spanish for each English title, in its masculine form. `SPANISH.titleOf` gives, by name, the title of each leader who differs from it: women, because Spanish titles change for them, and countries where the prime minister is called "Presidente del Gobierno". Both maps are used for heads of state too, with the titles below. `SPANISH.leaderName` is a new map with the Spanish names of the monarchs, by English name. The title is written like the other labels, with only its first letter in capitals.

### Interface texts (`js/texts.js`)

`president` is removed, because each title comes from the data. `government` is the heading of the section: `Government`, `Gobierno`. `photoOf(name)` stays: `Photo of {name}`, `Foto de {name}`.

### Values

#### Heads of state: presidents

As on 22 December 2026. The English title is "President" and the Spanish one "Presidente", or "Presidenta" for women, unless the table says otherwise.

| Country | Name | Spanish title |
|---|---|---|
| Albania | Bajram Begaj | Presidente |
| Austria | Alexander Van der Bellen | Presidente |
| Belarus | Alexander Lukashenko | Presidente |
| Bosnia and Herzegovina (Chairwoman of the Presidency) | Željka Cvijanović | Presidenta de la Presidencia |
| Bulgaria | Iliana Iotova | Presidenta |
| Croatia | Zoran Milanović | Presidente |
| Czechia | Petr Pavel | Presidente |
| Estonia | Ülle Madise | Presidenta |
| Finland | Alexander Stubb | Presidente |
| France | Emmanuel Macron | Presidente |
| Germany | Frank-Walter Steinmeier | Presidente |
| Greece | Konstantinos Tasoulas | Presidente |
| Hungary | András Baka | Presidente |
| Iceland | Halla Tómasdóttir | Presidenta |
| Ireland | Catherine Connolly | Presidenta |
| Italy | Sergio Mattarella | Presidente |
| Latvia | Edgars Rinkēvičs | Presidente |
| Lithuania | Gitanas Nausėda | Presidente |
| Malta | Myriam Spiteri Debono | Presidenta |
| Moldova | Maia Sandu | Presidenta |
| Montenegro | Jakov Milatović | Presidente |
| North Macedonia | Gordana Siljanovska-Davkova | Presidenta |
| Poland | Karol Nawrocki | Presidente |
| Portugal | António José Seguro | Presidente |
| Romania | Nicușor Dan | Presidente |
| Russia | Vladimir Putin | Presidente |
| Serbia (Acting President) | Aleksandar Čupić | Presidente interino |
| Slovakia | Peter Pellegrini | Presidente |
| Slovenia | Nataša Pirc Musar | Presidenta |
| Ukraine | Volodymyr Zelenskyy | Presidente |
| Barbados | Jeffrey Bostic | Presidente |
| Cuba | Miguel Díaz-Canel | Presidente |
| Dominica | Sylvanie Burton | Presidenta |
| Trinidad and Tobago | Christine Kangaloo | Presidenta |
| Algeria | Abdelmadjid Tebboune | Presidente |
| Burkina Faso | Ibrahim Traoré | Presidente interino |
| Burundi | Évariste Ndayishimiye | Presidente |
| Cameroon | Paul Biya | Presidente |
| Cape Verde | José Maria Neves | Presidente |
| Central African Republic | Faustin-Archange Touadéra | Presidente |
| Chad | Mahamat Déby | Presidente |
| Democratic Republic of the Congo | Félix Tshisekedi | Presidente |
| Egypt | Abdel Fattah el-Sisi | Presidente |
| Equatorial Guinea | Teodoro Obiang | Presidente |
| Ethiopia | Taye Atske Selassie | Presidente |
| Guinea | Mamady Doumbouya | Presidente |
| Guinea-Bissau | Horta Inta-A Na Man | Presidente de transición |
| Ivory Coast | Alassane Ouattara | Presidente |
| Libya | Mohamed al-Menfi | Presidente del Consejo Presidencial |
| Madagascar | Michael Randrianirina | Presidente |
| Mauritania | Mohamed Ould Ghazouani | Presidente |
| Mauritius | Dharam Gokhool | Presidente |
| Niger | Abdourahamane Tiani | Presidente de transición |
| Republic of the Congo | Denis Sassou Nguesso | Presidente |
| Rwanda | Paul Kagame | Presidente |
| São Tomé and Príncipe | Carlos Vila Nova | Presidente |
| Senegal | Bassirou Diomaye Faye | Presidente |
| Somalia | Hassan Sheikh Mohamud | Presidente |
| Sudan | Abdel Fattah al-Burhan | Presidente del Consejo Soberano |
| Togo | Jean-Lucien Savi de Tové | Presidente |
| Tunisia | Kais Saied | Presidente |
| Afghanistan | Hibatullah Akhundzada | Líder supremo |
| Armenia | Vahagn Khachaturyan | Presidente |
| Azerbaijan | Ilham Aliyev | Presidente |
| Bangladesh | Mirza Fakhrul Islam Alamgir | Presidente |
| China | Xi Jinping | Presidente |
| East Timor | José Ramos-Horta | Presidente |
| Georgia | Mikheil Kavelashvili | Presidente |
| India | Droupadi Murmu | Presidenta |
| Iran | Mojtaba Khamenei | Líder supremo |
| Iraq | Nizar Amidi | Presidente |
| Israel | Isaac Herzog | Presidente |
| Kazakhstan | Kassym-Jomart Tokayev | Presidente |
| Laos | Thongloun Sisoulith | Presidente |
| Lebanon | Joseph Aoun | Presidente |
| Mongolia | Sandagiin Byambatsogt | Presidente interino |
| Nepal | Ram Chandra Paudel | Presidente |
| North Korea | Kim Jong Un | Presidente de Asuntos de Estado |
| Pakistan | Asif Ali Zardari | Presidente |
| Palestine | Mahmoud Abbas | Presidente |
| Singapore | Tharman Shanmugaratnam | Presidente |
| Tajikistan | Emomali Rahmon | Presidente |
| United Arab Emirates | Mohamed bin Zayed Al Nahyan | Presidente |
| Uzbekistan | Shavkat Mirziyoyev | Presidente |
| Vietnam | Tô Lâm | Presidente |
| Yemen | Rashad al-Alimi | Presidente del Consejo de Liderazgo Presidencial |
| Fiji | Naiqama Lalabalavu | Presidente |
| Samoa | Tuimalealiʻifano Vaʻaletoʻa Sualauvi II | O le Ao o le Malo |
| Vanuatu | Nikenike Vurobaravu | Presidente |

#### Heads of state: monarchs

As on 22 December 2026.

| Country | Title | Spanish title | Name | Spanish name |
|---|---|---|---|---|
| Andorra | Co-Princes | Copríncipes | Josep-Lluís Serrano Pentinat and Emmanuel Macron | the same |
| Belgium | King | Rey | Philippe | Felipe |
| Denmark | King | Rey | Frederik X | Federico X |
| Liechtenstein | Prince | Príncipe | Hans-Adam II | Juan Adán II |
| Luxembourg | Grand Duke | Gran duque | Guillaume V | Guillermo V |
| Monaco | Sovereign Prince | Príncipe soberano | Albert II | Alberto II |
| Netherlands | King | Rey | Willem-Alexander | Guillermo Alejandro |
| Norway | King | Rey | Haakon VIII | the same |
| Spain | King | Rey | Felipe VI | the same |
| Sweden | King | Rey | Carl XVI Gustaf | Carlos XVI Gustavo |
| United Kingdom | King | Rey | Charles III | Carlos III |
| Vatican City | Pope | Papa | Leo XIV | León XIV |
| Antigua and Barbuda | King | Rey | Charles III | Carlos III |
| Bahamas | King | Rey | Charles III | Carlos III |
| Belize | King | Rey | Charles III | Carlos III |
| Canada | King | Rey | Charles III | Carlos III |
| Grenada | King | Rey | Charles III | Carlos III |
| Jamaica | King | Rey | Charles III | Carlos III |
| Saint Kitts and Nevis | King | Rey | Charles III | Carlos III |
| Saint Lucia | King | Rey | Charles III | Carlos III |
| Saint Vincent and the Grenadines | King | Rey | Charles III | Carlos III |
| Eswatini | King | Rey | Mswati III | the same |
| Lesotho | King | Rey | Letsie III | the same |
| Morocco | King | Rey | Mohammed VI | Mohamed VI |
| Bahrain | King | Rey | Hamad bin Isa Al Khalifa | the same |
| Bhutan | King | Rey | Jigme Khesar Namgyel Wangchuck | the same |
| Cambodia | King | Rey | Norodom Sihamoni | the same |
| Japan | Emperor | Emperador | Naruhito | the same |
| Jordan | King | Rey | Abdullah II | Abdalá II |
| Kuwait | Emir | Emir | Mishal Al-Ahmad Al-Sabah | the same |
| Malaysia | King | Rey | Ibrahim Iskandar | the same |
| Qatar | Emir | Emir | Tamim bin Hamad Al Thani | the same |
| Saudi Arabia | King | Rey | Salman | Salmán |
| Thailand | King | Rey | Vajiralongkorn | the same |
| Australia | King | Rey | Charles III | Carlos III |
| New Zealand | King | Rey | Charles III | Carlos III |
| Papua New Guinea | King | Rey | Charles III | Carlos III |
| Solomon Islands | King | Rey | Charles III | Carlos III |
| Tonga | King | Rey | Tupou VI | the same |
| Tuvalu | King | Rey | Charles III | Carlos III |

#### Heads of government

As on 20 December 2026.

| Country | Title | Spanish title | Name |
|---|---|---|---|
| Argentina | President | Presidente | Javier Milei |
| Spain | Prime Minister | Presidente del Gobierno | Pedro Sánchez |
| Ghana | President | Presidente | John Mahama |
| Albania | Prime Minister | Primer ministro | Edi Rama |
| Andorra | Prime Minister | Presidente del Gobierno | Xavier Espot Zamora |
| Austria | Chancellor | Canciller | Christian Stocker |
| Belarus | Prime Minister | Primer ministro | Alexander Turchin |
| Belgium | Prime Minister | Primer ministro | Bart De Wever |
| Bosnia and Herzegovina | Chairwoman of the Council of Ministers | Presidenta del Consejo de Ministros | Borjana Krišto |
| Bulgaria | Prime Minister | Primer ministro | Rumen Radev |
| Croatia | Prime Minister | Primer ministro | Andrej Plenković |
| Cyprus | President | Presidente | Nikos Christodoulides |
| Czechia | Prime Minister | Primer ministro | Andrej Babiš |
| Denmark | Prime Minister | Primera ministra | Mette Frederiksen |
| Estonia | Prime Minister | Primer ministro | Kristen Michal |
| Finland | Prime Minister | Primer ministro | Petteri Orpo |
| France | Prime Minister | Primer ministro | Sébastien Lecornu |
| Germany | Chancellor | Canciller | Friedrich Merz |
| Greece | Prime Minister | Primer ministro | Kyriakos Mitsotakis |
| Hungary | Prime Minister | Primer ministro | Péter Magyar |
| Iceland | Prime Minister | Primera ministra | Kristrún Frostadóttir |
| Ireland | Taoiseach | Taoiseach | Micheál Martin |
| Italy | Prime Minister | Presidenta del Consejo de Ministros | Giorgia Meloni |
| Latvia | Prime Minister | Primer ministro | Andris Kulbergs |
| Liechtenstein | Prime Minister | Primera ministra | Brigitte Haas |
| Lithuania | Prime Minister | Primer ministro | Mindaugas Sinkevičius |
| Luxembourg | Prime Minister | Primer ministro | Luc Frieden |
| Malta | Prime Minister | Primer ministro | Robert Abela |
| Moldova | Prime Minister | Primer ministro | Vasile Tofan |
| Monaco | Minister of State | Ministro de Estado | Christophe Mirmand |
| Montenegro | Prime Minister | Primer ministro | Milojko Spajić |
| Netherlands | Prime Minister | Primer ministro | Rob Jetten |
| North Macedonia | Prime Minister | Primer ministro | Hristijan Mickoski |
| Norway | Prime Minister | Primer ministro | Jonas Gahr Støre |
| Poland | Prime Minister | Primer ministro | Donald Tusk |
| Portugal | Prime Minister | Primer ministro | Luís Montenegro |
| Romania | Prime Minister | Primer ministro | Luca Niculescu |
| Russia | Prime Minister | Presidente del Gobierno | Mikhail Mishustin |
| San Marino | Captains Regent | Capitanes regentes | Gerardo Giovagnoli and William Casali |
| Serbia | Prime Minister | Primer ministro | Đuro Macut |
| Slovakia | Prime Minister | Primer ministro | Robert Fico |
| Slovenia | Prime Minister | Presidente del Gobierno | Janez Janša |
| Sweden | Prime Minister | Primer ministro | Ulf Kristersson |
| Switzerland | President of the Confederation | Presidente de la Confederación | Ignazio Cassis |
| Ukraine | Prime Minister | Primer ministro | Serhii Koretskyi |
| United Kingdom | Prime Minister | Primer ministro | Andy Burnham |
| Vatican City | President of the Governorate | Presidenta de la Gobernación | Raffaella Petrini |
| Antigua and Barbuda | Prime Minister | Primer ministro | Gaston Browne |
| Bahamas | Prime Minister | Primer ministro | Philip Davis |
| Barbados | Prime Minister | Primera ministra | Mia Mottley |
| Belize | Prime Minister | Primer ministro | Johnny Briceño |
| Bolivia | President | Presidente | Rodrigo Paz |
| Brazil | President | Presidente | Luiz Inácio Lula da Silva |
| Canada | Prime Minister | Primer ministro | Mark Carney |
| Chile | President | Presidente | José Antonio Kast |
| Colombia | President | Presidente | Abelardo de la Espriella |
| Costa Rica | President | Presidenta | Laura Fernández |
| Cuba | Prime Minister | Primer ministro | Manuel Marrero |
| Dominica | Prime Minister | Primer ministro | Roosevelt Skerrit |
| Dominican Republic | President | Presidente | Luis Abinader |
| Ecuador | President | Presidente | Daniel Noboa |
| El Salvador | President | Presidente | Nayib Bukele |
| Grenada | Prime Minister | Primer ministro | Dickon Mitchell |
| Guatemala | President | Presidente | Bernardo Arévalo |
| Guyana | President | Presidente | Irfaan Ali |
| Haiti | Acting Prime Minister | Primer ministro interino | Alix Didier Fils-Aimé |
| Honduras | President | Presidente | Nasry Asfura |
| Jamaica | Prime Minister | Primer ministro | Andrew Holness |
| Mexico | President | Presidenta | Claudia Sheinbaum |
| Nicaragua | Co-Presidents | Copresidentes | Daniel Ortega and Rosario Murillo |
| Panama | President | Presidente | José Raúl Mulino |
| Paraguay | President | Presidente | Pedro Alliana |
| Peru | President | Presidenta | Keiko Fujimori |
| Saint Kitts and Nevis | Prime Minister | Primer ministro | Terrance Drew |
| Saint Lucia | Prime Minister | Primer ministro | Philip J. Pierre |
| Saint Vincent and the Grenadines | Prime Minister | Primer ministro | Godwin Friday |
| Suriname | President | Presidenta | Jennifer Geerlings-Simons |
| Trinidad and Tobago | Prime Minister | Primera ministra | Kamla Persad-Bissessar |
| United States | President | Presidente | Donald Trump |
| Uruguay | President | Presidente | Yamandú Orsi |
| Venezuela | Acting President | Presidenta interina | Delcy Rodríguez |
| Algeria | Prime Minister | Primer ministro | Sifi Ghrieb |
| Angola | President | Presidente | João Lourenço |
| Benin | President | Presidente | Romuald Wadagni |
| Botswana | President | Presidente | Duma Boko |
| Burkina Faso | Interim Prime Minister | Primer ministro interino | Jean Emmanuel Ouédraogo |
| Burundi | Prime Minister | Primer ministro | Nestor Ntahontuye |
| Cameroon | Prime Minister | Primer ministro | Joseph Ngute |
| Cape Verde | Prime Minister | Primer ministro | Francisco Carvalho |
| Central African Republic | Prime Minister | Primer ministro | Félix Moloua |
| Chad | Prime Minister | Primer ministro | Allamaye Halina |
| Comoros | President | Presidente | Azali Assoumani |
| Democratic Republic of the Congo | Prime Minister | Primera ministra | Judith Suminwa |
| Djibouti | President | Presidente | Ismaïl Omar Guelleh |
| Egypt | Prime Minister | Primer ministro | Mostafa Madbouly |
| Equatorial Guinea | Prime Minister | Primer ministro | Manuel Osa Nsue Nsua |
| Eritrea | President | Presidente | Isaias Afwerki |
| Eswatini | Prime Minister | Primer ministro | Russell Dlamini |
| Ethiopia | Prime Minister | Primer ministro | Abiy Ahmed |
| Gabon | President | Presidente | Brice Oligui Nguema |
| Gambia | President | Presidente | Adama Barrow |
| Guinea | Prime Minister | Primer ministro | Bah Oury |
| Guinea-Bissau | Prime Minister | Primer ministro | Ilídio Vieira Té |
| Ivory Coast | Prime Minister | Primer ministro | Robert Beugré Mambé |
| Kenya | President | Presidente | William Ruto |
| Lesotho | Prime Minister | Primer ministro | Sam Matekane |
| Liberia | President | Presidente | Joseph Boakai |
| Libya | Prime Minister | Primer ministro | Abdul Hamid Dbeibeh |
| Madagascar | Prime Minister | Primer ministro | Mamitiana Rajaonarison |
| Malawi | President | Presidente | Peter Mutharika |
| Mali | President | Presidente | Assimi Goïta |
| Mauritania | Prime Minister | Primer ministro | Mokhtar Ould Djay |
| Mauritius | Prime Minister | Primer ministro | Navin Ramgoolam |
| Morocco | Prime Minister | Primera ministra | Fatima Ezzahra El Mansouri |
| Mozambique | President | Presidente | Daniel Chapo |
| Namibia | President | Presidenta | Netumbo Nandi-Ndaitwah |
| Niger | Prime Minister | Primer ministro | Ali Lamine Zeine |
| Nigeria | President | Presidente | Bola Tinubu |
| Republic of the Congo | Prime Minister | Primer ministro | Anatole Collinet Makosso |
| Rwanda | Prime Minister | Primer ministro | Justin Nsengiyumva |
| São Tomé and Príncipe | Prime Minister | Primer ministro | Américo Ramos |
| Senegal | Prime Minister | Primer ministro | Ahmadou Al Aminou Lo |
| Seychelles | President | Presidente | Patrick Herminie |
| Sierra Leone | President | Presidente | Julius Maada Bio |
| Somalia | Prime Minister | Primer ministro | Hamza Abdi Barre |
| South Africa | President | Presidente | Cyril Ramaphosa |
| South Sudan | President | Presidente | Salva Kiir |
| Sudan | Prime Minister | Primer ministro | Kamil Idris |
| Tanzania | President | Presidenta | Samia Suluhu Hassan |
| Togo | President of the Council of Ministers | Presidente del Consejo de Ministros | Faure Gnassingbé |
| Tunisia | Prime Minister | Primera ministra | Sara Zaafarani |
| Uganda | President | Presidente | Yoweri Museveni |
| Zambia | President | Presidente | Hakainde Hichilema |
| Zimbabwe | President | Presidente | Emmerson Mnangagwa |
| Afghanistan | Prime Minister | Primer ministro | Hasan Akhund |
| Armenia | Prime Minister | Primer ministro | Nikol Pashinyan |
| Azerbaijan | Prime Minister | Primer ministro | Ali Asadov |
| Bahrain | Prime Minister | Primer ministro | Salman bin Hamad Al Khalifa |
| Bangladesh | Prime Minister | Primer ministro | Tarique Rahman |
| Bhutan | Prime Minister | Primer ministro | Tshering Tobgay |
| Brunei | Sultan | Sultán | Hassanal Bolkiah |
| Cambodia | Prime Minister | Primer ministro | Hun Manet |
| China | Premier | Primer ministro | Li Qiang |
| East Timor | Prime Minister | Primer ministro | Xanana Gusmão |
| Georgia | Prime Minister | Primer ministro | Irakli Kobakhidze |
| India | Prime Minister | Primer ministro | Narendra Modi |
| Indonesia | President | Presidente | Prabowo Subianto |
| Iran | President | Presidente | Masoud Pezeshkian |
| Iraq | Prime Minister | Primer ministro | Ali al-Zaidi |
| Israel | Prime Minister | Primer ministro | Gadi Eisenkot |
| Japan | Prime Minister | Primera ministra | Sanae Takaichi |
| Jordan | Prime Minister | Primer ministro | Jafar Hassan |
| Kazakhstan | Prime Minister | Primer ministro | Oljas Bektenov |
| Kuwait | Prime Minister | Primer ministro | Ahmad Al-Abdullah Al-Sabah |
| Kyrgyzstan | President | Presidente | Sadyr Japarov |
| Laos | Prime Minister | Primer ministro | Saleumxay Kommasith |
| Lebanon | Prime Minister | Primer ministro | Nawaf Salam |
| Malaysia | Prime Minister | Primer ministro | Anwar Ibrahim |
| Maldives | President | Presidente | Mohamed Muizzu |
| Mongolia | Prime Minister | Primer ministro | Nyam-Osoryn Uchral |
| Myanmar | President | Presidente | Min Aung Hlaing |
| Nepal | Prime Minister | Primer ministro | Balen Shah |
| North Korea | Premier | Primer ministro | Pak Thae-song |
| Oman | Sultan | Sultán | Haitham bin Tariq |
| Pakistan | Prime Minister | Primer ministro | Shehbaz Sharif |
| Palestine | Prime Minister | Primer ministro | Mohammad Mustafa |
| Philippines | President | Presidente | Bongbong Marcos |
| Qatar | Prime Minister | Primer ministro | Mohammed bin Abdulrahman Al Thani |
| Saudi Arabia | Prime Minister | Primer ministro | Mohammed bin Salman |
| Singapore | Prime Minister | Primer ministro | Lawrence Wong |
| South Korea | President | Presidente | Lee Jae Myung |
| Sri Lanka | President | Presidente | Anura Kumara Dissanayake |
| Syria | President | Presidente | Ahmed al-Sharaa |
| Tajikistan | Prime Minister | Primer ministro | Qohir Rasulzoda |
| Thailand | Prime Minister | Primer ministro | Anutin Charnvirakul |
| Turkey | President | Presidente | Recep Tayyip Erdoğan |
| Turkmenistan | President | Presidente | Serdar Berdimuhamedow |
| United Arab Emirates | Prime Minister | Primer ministro | Mohammed bin Rashid Al Maktoum |
| Uzbekistan | Prime Minister | Primer ministro | Abdulla Aripov |
| Vietnam | Prime Minister | Primer ministro | Lê Minh Hưng |
| Yemen | Prime Minister | Primer ministro | Shaya al-Zindani |
| Australia | Prime Minister | Primer ministro | Anthony Albanese |
| Fiji | Prime Minister | Primer ministro | Sitiveni Rabuka |
| Kiribati | President | Presidente | Taneti Maamau |
| Marshall Islands | President | Presidenta | Hilda Heine |
| Micronesia | President | Presidente | Wesley Simina |
| Nauru | President | Presidente | David Adeang |
| New Zealand | Caretaker Prime Minister | Primer ministro en funciones | Christopher Luxon |
| Palau | President | Presidente | Surangel Whipps Jr. |
| Papua New Guinea | Prime Minister | Primer ministro | James Marape |
| Samoa | Prime Minister | Primer ministro | Laʻauli Leuatea Schmidt |
| Solomon Islands | Prime Minister | Primer ministro | Matthew Wale |
| Tonga | Prime Minister | Primer ministro | Fatafehi Fakafānua |
| Tuvalu | Prime Minister | Primer ministro | Feleti Teo |
| Vanuatu | Prime Minister | Primer ministro | Jotham Napat |

### Choices in the data

| Country | Choice |
|---|---|
| Liechtenstein | Hans-Adam II is the head of state. His son Alois has been regent since 2004 and isn't shown. |
| Bosnia and Herzegovina | The Presidency has three members, who take turns to chair it every eight months. Only the current chairwoman is shown. |
| Serbia | The president of the National Assembly is acting president since 19 November 2026, and is shown with that title. |
| Spain, Belgium | Caretaker prime ministers, shown like the others. |
| San Marino | The government, the Congress of State, is collective. Its two Captains Regent preside over it and are shown, in office until 1 April 2027. There are no free photos of them. |
| Switzerland | The Federal Council is collective. It is both head of state and government, so its president is shown once: Ignazio Cassis takes office on 1 January 2027, so for the last days of 2026 the app is ahead of reality. |
| Vatican City | The President of the Governorate runs the state. The Pope, its sovereign, is shown above, as the head of state. |
| Belarus | "Turchin", as on Wikipedia's list. |
| American countries | Their leaders are those of 23 December 2026. |
| Haiti | The presidency is vacant. The acting prime minister is shown. |
| Venezuela | Delcy Rodríguez is shown as acting president, and leads the government. |
| African countries | Their leaders are those of 23 December 2026. Both people are shown where the country has a president and a prime minister, even if the president leads the government. |
| Burkina Faso, Guinea-Bissau, Libya, Niger, Sudan | The English titles of the heads of state are "Interim President", "Transitional President", "Chairman of the Presidential Council", "Transitional President", "Chairman of the Sovereignty Council", in this order, because they came to power without an election or share the office. |
| Togo | Since 2025, the President of the Council of Ministers governs, and the president has no power. |
| Libya | The government in Tripoli is shown, which the United Nations recognises. Another one governs the east. |
| Somalia | Hassan Sheikh Mohamud is shown, although the opposition says that his term ended on 15 May 2026. |
| Asian and Oceanian countries | Their leaders are those of 24 December 2026. |
| Afghanistan, Iran, Mongolia, North Korea, Yemen, Samoa | The English titles of the heads of state are "Supreme Leader", "Supreme Leader", "Acting President", "President of the State Affairs", "President of the Presidential Leadership Council", "O le Ao o le Malo", in this order. |
| Afghanistan | The Taliban are shown, because they govern the country, although few states recognise them. There is no free photo of Hibatullah Akhundzada, so an empty space keeps the names aligned. |
| Australia, New Zealand, Papua New Guinea, Solomon Islands, Tuvalu | Charles III is their king, with the photo of the United Kingdom. |
| Palestine | The president and the prime minister of the Palestinian Authority. |
| Yemen | The government that the United Nations recognises. The Houthis govern the capital, Sanaa. |

### Sources

| Data | Source |
|---|---|
| Leaders and titles | [List of current heads of state and government](https://en.wikipedia.org/wiki/List_of_current_heads_of_state_and_government), compared with the head of government (`P6`) of each country in [Wikidata](https://www.wikidata.org/). Where they differ, Wikipedia's list is used: Wikidata was out of date for Ghana. |
| Heads of state | The same list, compared with the head of state (`P35`) of each country in Wikidata. The Spanish names of the monarchs are their Spanish labels in Wikidata, without the country. |
| Serbia, Bosnia and Herzegovina | [Aleksandar Čupić](https://en.wikipedia.org/wiki/Aleksandar_Čupić), [Presidency of Bosnia and Herzegovina](https://en.wikipedia.org/wiki/Presidency_of_Bosnia_and_Herzegovina) |
| Switzerland | [Swiss Federal Department of Foreign Affairs: Presidency 2027](https://www.eda.admin.ch/en/presidency-2027) |
| Spanish titles | The Spanish labels of each office in Wikidata, in the feminine for women. |
| Photos | The image (`P18`) of each person in Wikidata, from Wikimedia Commons, with a free licence. |

## 3. Photos

- `assets/leaders/<code>.jpg`: a square crop of the head and shoulders, 192 × 192 px, under 30 KB. `assets/presidents/ar.jpg` moves here.
- `assets/leaders/<code>-head-of-state.jpg`: the same, for the presidents and the monarchs, except Emmanuel Macron in Andorra, whose photo is France's, and Charles III in nine American countries and five of Oceania, whose photo is the United Kingdom's.
- `assets/leaders/license.txt`: for each photo, the person, author, source, licence and changes. Only free licences are used: public domain, CC0, CC BY, CC BY-SA, the UK Open Government Licence, and the attribution-only terms of the EU institutions and governments.
- Photos are chosen from Wikidata (`P18`), or the photo in the person's Wikipedia article. San Marino's Captains Regent have none on Wikimedia Commons.

## 4. HTML structure (`index.html`)

The ids of the first version stay: `#president-label`, `#country-president` and `#second-leader` are still the head of government, in spite of their names. The head of state gets new ids, `head-of-state…`, and `second-head-of-state…` for Andorra. The section has its own `<dl>`, and the famous people keep theirs, below it:

```html
<section id="government" class="government">
  <h3 id="government-title" data-text="government">Government</h3>
  <dl>
    <dt id="head-of-state-label" hidden></dt>
    <dd id="head-of-state" class="president" hidden>
      <img id="head-of-state-photo" alt="">
      <span id="head-of-state-photo-space" class="photo-space" hidden></span>
      <span id="head-of-state-name"></span>
    </dd>
    <dd id="second-head-of-state" class="president" hidden>
      <img id="second-head-of-state-photo" alt="">
      <span id="second-head-of-state-name"></span>
    </dd>
    <dt id="president-label" hidden></dt>
    <dd id="country-president" class="president" hidden>
      <img id="president-photo" alt="">
      <span id="president-photo-space" class="photo-space" hidden></span>
      <span id="president-name"></span>
    </dd>
    <dd id="second-leader" class="president" hidden>
      <img id="second-leader-photo" alt="">
      <span id="second-leader-photo-space" class="photo-space" hidden></span>
      <span id="second-leader-name"></span>
    </dd>
  </dl>
</section>
<dl><!-- The famous people, in specs/famous/spec.md. --></dl>
```

## 5. Behaviour

### `js/app.js`

`renderPresident()` becomes `renderLeader(country)`. It sets `#president-label` to the title, translated as in section 2, and fills one `<dd>` per person: the name, and the photo's `src` and `alt` (`photoOf(name)`). A person without a photo gets the empty square instead. `#second-leader` is hidden when there is one person.

`renderHeadOfState(country)` does the same for `headOfState` in the `head-of-state…` elements, and hides them, with no photo loaded, when the country has none. Both functions share the code that fills the people and the one that gives the title in the language shown. Names go through `SPANISH.leaderName` in Spanish, for the text, the link's `aria-label` and the photo's `alt`.

### `js/pwa.js`

`saveImages()` saves the photo of every person in `leader.people` who has one, and in `headOfState.people`.

### Scenario mapping

| Scenario in `leader.feature` | Satisfied by |
|---|---|
| A country with a president and a prime minister shows both | `#government`, `headOfState` and `leader` in `COUNTRIES`, `renderHeadOfState()`, `renderLeader()` |
| A monarchy shows its monarch and its prime minister | the same |
| Andorra shows its two co-princes | `#second-head-of-state` |
| A country whose president runs the government shows one person | no `headOfState` in `COUNTRIES`, so `#head-of-state` is hidden |
| An acting president is shown as such | `headOfState.title` of Serbia |
| A shared presidency shows the person who chairs it | `headOfState` of Bosnia and Herzegovina |
| A country led by two people shows both | `#second-leader`, and `.photo-space` for people without a photo |
| Titles are in Spanish, for women too | `SPANISH.title`, `SPANISH.titleOf` and `photoOf()` |
| The Government section is in Spanish | the `government` text, `SPANISH.title`, `SPANISH.titleOf` |
| Monarchs have their Spanish names | `SPANISH.leaderName` |
| The photos are shown without a connection | `saveImages()` |
| Long titles fit on a small phone | the title and the people take the whole width, as in section 6 |

### Tests

Two scenarios have tests, in `tests/leader.spec.js`: a country with a president and a prime minister shows both, and titles are in Spanish, for women too. The first replaces the test of who leads the government. In `tests/pwa.spec.js`, `PHOTO_COUNT` becomes 198: 42 photos more, one for each head of state except the second time that Emmanuel Macron appears.

## 6. Styling (`css/styles.css`)

`.government` has a heading in the text colour and in bold, so it stands out from the titles below it, and a line under the section, in `--border`, that separates it from the famous people.

`.president` is used for everyone in the section. The title and each person take the whole width of the card, the title above, so long titles and names fit on a 320 px phone. `.photo-space` comes back: an empty 64 × 64 px square with rounded corners, a 1px border and the background colour of the page.

## 7. Wikipedia links

The name of every person on the back of a card, leaders and famous people, is a link to their Wikipedia article.

### Data model

`people[]` gets an optional field, and the famous people in `js/countries.js` get the same one:

| Field | Type | Notes |
|---|---|---|
| `wikipedia` | string, optional | The title of the English article, as in its address (`Javier_Milei`). Left out when it is the `name` with its spaces replaced by `_`. |

`SPANISH.wikipedia` is a new map, by English name, with the title of the Spanish article where it differs from the translated name (`"Pope Francis": "Francisco_(papa)"`). Without an entry, the Spanish article has the same title as the English one. Some redirect to the right article, as `Kyriakos_Mitsotakis` does. `SPANISH.noSpanishArticle` lists the people with no Spanish article, San Marino's two Captains Regent: in Spanish their links go to the English article.

Every title was checked against the live English and Spanish Wikipedia (the `w/api.php` query, with redirects and disambiguation pages) on 20 December 2026: it exists, is the person and is not a disambiguation page. This is the only source of the titles. The Spanish article of Alexander Turchin is `Aleksandr_Turchin`.

The titles for the heads of state come from the links to each Wikipedia in their Wikidata item, on 22 December 2026. All of them have a Spanish article. Six presidents have a different title there: `Aleksandr_Lukashenko`, `Iliana_Yotova`, `Konstantínos_Tasoúlas`, `Gordana_Silianovska-Davkova`, `Vladímir_Putin` and `Volodímir_Zelenski`.

The monarchs need the title of the article in both languages, in `wikipedia` and `SPANISH.wikipedia`, except where the English one is their name:

| Name | English article | Spanish article |
|---|---|---|
| Philippe | `Philippe_of_Belgium` | `Felipe_de_Bélgica` |
| Frederik X | `Frederik_X` | `Federico_X_de_Dinamarca` |
| Hans-Adam II | `Hans-Adam_II_of_Liechtenstein` | `Juan_Adán_II_de_Liechtenstein` |
| Guillaume V | `Guillaume_V_of_Luxembourg` | `Guillermo_V_de_Luxemburgo` |
| Albert II | `Albert_II_of_Monaco` | `Alberto_II_de_Mónaco` |
| Willem-Alexander | `Willem-Alexander_of_the_Netherlands` | `Guillermo_Alejandro_de_los_Países_Bajos` |
| Haakon VIII | `Haakon_VIII` | `Haakon_VIII_de_Noruega` |
| Felipe VI | `Felipe_VI` | `Felipe_VI_de_España` |
| Carl XVI Gustaf | `Carl_XVI_Gustaf` | `Carlos_XVI_Gustavo_de_Suecia` |
| Charles III | `Charles_III` | `Carlos_III_del_Reino_Unido` |
| Leo XIV | `Pope_Leo_XIV` | `León_XIV` |

### Address

`https://<site>.wikipedia.org/wiki/<title>`, with `<site>` the language shown, `en` or `es`, or `en` for the people with no Spanish article. The title is encoded with `encodeURI`, so accents work. `js/wikipedia.js` is a new module exporting `wikipediaUrl(person, language)`, and it is added to `APP_FILES` in `sw.js` and to `APP_FILE_COUNT` in `tests/pwa.spec.js`.

### HTML structure (`index.html`)

No change: the name `<span>`s keep their ids, so the contract of ids stays. `setNameLink()` in `js/app.js` empties each one and writes the link inside it, and leaves it empty when there is no person:

```html
<span id="president-name"><a href="…" target="_blank" rel="noopener" aria-label="…">Javier Milei</a></span>
```

The same for `#second-leader-name`, `#head-of-state-name` and `#second-head-of-state-name`. The link has the name as its text, and an `aria-label` with the name followed by the `newTab` text, so screen readers say that it opens in a new tab.

### Interface texts (`js/texts.js`)

| Key | English | Spanish |
|---|---|---|
| `newTab` | (opens in a new tab) | (se abre en una pestaña nueva) |

### Behaviour

- `renderLeader()` and `renderHeadOfState()` call `setNameLink()`, which sets the link's `href` with `wikipediaUrl()`, its text to the name and its `aria-label`. `turnCard()` ignores clicks on links, so opening one doesn't turn the card. The language picker already re-renders the card, so the links change language with it.
- Links need a connection: the articles are not saved for offline use, and a link opened offline shows the browser's own offline page. The app itself keeps working.
- The links open in a new tab with `rel="noopener"`, so the installed app is never replaced by Wikipedia.

### Scenario mapping

| Scenario in `leader.feature` | Satisfied by |
|---|---|
| Each leader's name links to their Wikipedia article | `wikipedia` in `COUNTRIES`, `wikipediaUrl()`, `renderLeader()` |
| Both Captains Regent link to their articles | the same, for `#second-leader-name` |
| In Spanish, the links go to the Spanish Wikipedia | `SPANISH.wikipedia`, `wikipediaUrl()` |
| Without a Spanish article, the link goes to the English one | `SPANISH.noSpanishArticle`, `wikipediaUrl()` |
| A link tells screen reader users that it opens in a new tab | the `newTab` text |

### Tests

This feature has no automated tests: its scenarios are checked by hand.

### Styling

Links use the accent colour with an underline, `:focus-visible` outline as the buttons, and the tap target is at least 44 px high, as `AGENTS.md` says.

