Feature: Learn the countries of America
  As a person who wants to learn the flags of the world
  I want to find every American country in Learn
  So that I can learn the flags and key facts of the whole continent, from Canada to Chile

  Scenario: The American countries follow the European ones in alphabetical order
    Given I am learning "Vatican City"
    When I press the next arrow until I see "Argentina"
    Then I see these names, in order:
      | Antigua and Barbuda              |
      | Bahamas                          |
      | Barbados                         |
      | Belize                           |
      | Bolivia                          |
      | Brazil                           |
      | Canada                           |
      | Chile                            |
      | Colombia                         |
      | Costa Rica                       |
      | Cuba                             |
      | Dominica                         |
      | Dominican Republic               |
      | Ecuador                          |
      | El Salvador                      |
      | Grenada                          |
      | Guatemala                        |
      | Guyana                           |
      | Haiti                            |
      | Honduras                         |
      | Jamaica                          |
      | Mexico                           |
      | Nicaragua                        |
      | Panama                           |
      | Paraguay                         |
      | Peru                             |
      | Saint Kitts and Nevis            |
      | Saint Lucia                      |
      | Saint Vincent and the Grenadines |
      | Suriname                         |
      | Trinidad and Tobago              |
      | United States                    |
      | Uruguay                          |
      | Venezuela                        |
    And I have seen 81 different countries in the whole app, with "Argentina" only once

  Scenario: Every American country shows its part of the continent
    Given I am learning "Vatican City"
    When I press the next arrow until I have seen every country from "Antigua and Barbuda" to "Venezuela"
    Then I see the continent "South America" in "Bolivia", "Brazil", "Chile", "Colombia", "Ecuador", "Guyana", "Paraguay", "Peru", "Suriname", "Uruguay" and "Venezuela"
    And I see the continent "North America" in the others, including those of Central America and the Caribbean

  Scenario Outline: Each American country shows its flag, capital and population
    Given I am on the home page
    When I am learning "<name>"
    Then I see the flag of "<name>"
    And I see the capital "<capital>"
    And I see the population "<population>" with "<source>" below it

    Examples:
      | name                             | capital          | population  | source        |
      | Antigua and Barbuda              | St. John's       | 85,567      | 2011 census   |
      | Bahamas                          | Nassau           | 398,165     | 2022 census   |
      | Barbados                         | Bridgetown       | 269,090     | 2021 census   |
      | Belize                           | Belmopan         | 397,483     | 2022 census   |
      | Bolivia                          | Sucre            | 11,365,333  | 2024 census   |
      | Brazil                           | Brasília         | 203,080,756 | 2022 census   |
      | Canada                           | Ottawa           | 36,991,981  | 2021 census   |
      | Chile                            | Santiago         | 18,480,432  | 2024 census   |
      | Colombia                         | Bogotá           | 48,258,494  | 2018 census   |
      | Costa Rica                       | San José         | 5,044,197   | 2022 estimate |
      | Cuba                             | Havana           | 11,167,325  | 2012 census   |
      | Dominica                         | Roseau           | 71,293      | 2011 census   |
      | Dominican Republic               | Santo Domingo    | 10,773,983  | 2022 census   |
      | Ecuador                          | Quito            | 16,938,986  | 2022 census   |
      | El Salvador                      | San Salvador     | 6,029,976   | 2024 census   |
      | Grenada                          | St. George's     | 109,021     | 2021 census   |
      | Guatemala                        | Guatemala City   | 14,901,286  | 2018 census   |
      | Guyana                           | Georgetown       | 878,674     | 2022 census   |
      | Haiti                            | Port-au-Prince   | 8,373,750   | 2003 census   |
      | Honduras                         | Tegucigalpa      | 8,303,771   | 2013 census   |
      | Jamaica                          | Kingston         | 2,774,538   | 2022 census   |
      | Mexico                           | Mexico City      | 126,014,024 | 2020 census   |
      | Nicaragua                        | Managua          | 5,142,098   | 2005 census   |
      | Panama                           | Panama City      | 4,064,780   | 2023 census   |
      | Paraguay                         | Asunción         | 6,109,903   | 2022 census   |
      | Peru                             | Lima             | 34,157,732  | 2025 census   |
      | Saint Kitts and Nevis            | Basseterre       | 51,320      | 2022 census   |
      | Saint Lucia                      | Castries         | 172,948     | 2022 census   |
      | Saint Vincent and the Grenadines | Kingstown        | 109,296     | 2023 census   |
      | Suriname                         | Paramaribo       | 541,638     | 2012 census   |
      | Trinidad and Tobago              | Port of Spain    | 1,328,019   | 2011 census   |
      | United States                    | Washington, D.C. | 331,449,281 | 2020 census   |
      | Uruguay                          | Montevideo       | 3,499,451   | 2023 census   |
      | Venezuela                        | Caracas          | 27,227,930  | 2011 census   |

  Scenario Outline: Each American country shows its languages, main religion and currency
    Given I am on the home page
    When I am learning "<name>"
    Then I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"

    Examples:
      | name                             | language                          | religion      | currency                         |
      | Antigua and Barbuda              | English, Spanish                  | Protestantism | Eastern Caribbean dollar (XCD)   |
      | Bahamas                          | English                           | Protestantism | Bahamian dollar (BSD)            |
      | Barbados                         | English                           | Christianity  | Barbadian dollar (BBD)           |
      | Belize                           | English                           | Christianity  | Belize dollar (BZD)              |
      | Bolivia                          | Spanish, Quechua, Aymara, Guaraní | Catholicism   | Bolivian boliviano (BOB)         |
      | Brazil                           | Portuguese                        | Catholicism   | Brazilian real (BRL)             |
      | Canada                           | English, French                   | Christianity  | Canadian dollar (CAD)            |
      | Chile                            | Spanish                           | Catholicism   | Chilean peso (CLP)               |
      | Colombia                         | Spanish                           | Catholicism   | Colombian peso (COP)             |
      | Costa Rica                       | Spanish                           | Christianity  | Costa Rican colón (CRC)          |
      | Cuba                             | Spanish                           | Christianity  | Cuban peso (CUP)                 |
      | Dominica                         | English                           | Christianity  | Eastern Caribbean dollar (XCD)   |
      | Dominican Republic               | Spanish                           | Christianity  | Dominican peso (DOP)             |
      | Ecuador                          | Spanish                           | Catholicism   | United States dollar (USD)       |
      | El Salvador                      | Spanish                           | Christianity  | United States dollar (USD)       |
      | Grenada                          | English                           | Christianity  | Eastern Caribbean dollar (XCD)   |
      | Guatemala                        | Spanish                           | Christianity  | Guatemalan quetzal (GTQ)         |
      | Guyana                           | English                           | Christianity  | Guyanese dollar (GYD)            |
      | Haiti                            | French, Haitian Creole            | Christianity  | Haitian gourde (HTG)             |
      | Honduras                         | Spanish                           | Protestantism | Honduran lempira (HNL)           |
      | Jamaica                          | English                           | Protestantism | Jamaican dollar (JMD)            |
      | Mexico                           | Spanish                           | Catholicism   | Mexican peso (MXN)               |
      | Nicaragua                        | Spanish                           | Christianity  | Nicaraguan córdoba (NIO)         |
      | Panama                           | Spanish                           | Catholicism   | Panamanian balboa (PAB)          |
      | Paraguay                         | Spanish, Guaraní                  | Catholicism   | Paraguayan guaraní (PYG)         |
      | Peru                             | Spanish, Quechua, Aymara          | Catholicism   | Peruvian sol (PEN)               |
      | Saint Kitts and Nevis            | English                           | Protestantism | Eastern Caribbean dollar (XCD)   |
      | Saint Lucia                      | English                           | Catholicism   | Eastern Caribbean dollar (XCD)   |
      | Saint Vincent and the Grenadines | English                           | Christianity  | Eastern Caribbean dollar (XCD)   |
      | Suriname                         | Dutch                             | Christianity  | Surinamese dollar (SRD)          |
      | Trinidad and Tobago              | English                           | Christianity  | Trinidad and Tobago dollar (TTD) |
      | United States                    | English                           | Christianity  | United States dollar (USD)       |
      | Uruguay                          | Spanish                           | Christianity  | Uruguayan peso (UYU)             |
      | Venezuela                        | Spanish                           | Catholicism   | Venezuelan bolívar (VES)         |

  Scenario Outline: Each American country shows its HDI and GDP per capita with their years
    Given I am on the home page
    When I am learning "<name>"
    Then I see the HDI "<hdi>" with the year "2025"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name                             | hdi   | gdp     | gdp year |
      | Antigua and Barbuda              | 0.857 | $23,877 | 2025     |
      | Bahamas                          | 0.848 | $42,723 | 2025     |
      | Barbados                         | 0.794 | $28,365 | 2025     |
      | Belize                           | 0.721 | $7,884  | 2025     |
      | Bolivia                          | 0.742 | $5,148  | 2025     |
      | Brazil                           | 0.798 | $10,713 | 2025     |
      | Canada                           | 0.938 | $55,728 | 2025     |
      | Chile                            | 0.897 | $17,995 | 2025     |
      | Colombia                         | 0.798 | $8,556  | 2025     |
      | Costa Rica                       | 0.838 | $19,970 | 2025     |
      | Cuba                             | 0.761 | $9,605  | 2020     |
      | Dominica                         | 0.769 | $11,207 | 2025     |
      | Dominican Republic               | 0.789 | $11,059 | 2025     |
      | Ecuador                          | 0.784 | $7,125  | 2025     |
      | El Salvador                      | 0.681 | $5,767  | 2025     |
      | Grenada                          | 0.813 | $12,449 | 2025     |
      | Guatemala                        | 0.666 | $6,598  | 2025     |
      | Guyana                           | 0.778 | $32,016 | 2025     |
      | Haiti                            | 0.554 | $2,694  | 2025     |
      | Honduras                         | 0.632 | $3,598  | 2025     |
      | Jamaica                          | 0.730 | $8,003  | 2025     |
      | Mexico                           | 0.802 | $13,907 | 2025     |
      | Nicaragua                        | 0.691 | $3,173  | 2025     |
      | Panama                           | 0.842 | $19,841 | 2025     |
      | Paraguay                         | 0.767 | $7,027  | 2025     |
      | Peru                             | 0.802 | $9,684  | 2025     |
      | Saint Kitts and Nevis            | 0.844 | $25,010 | 2025     |
      | Saint Lucia                      | 0.753 | $14,746 | 2025     |
      | Saint Vincent and the Grenadines | 0.807 | $11,964 | 2025     |
      | Suriname                         | 0.734 | $7,416  | 2025     |
      | Trinidad and Tobago              | 0.816 | $18,955 | 2025     |
      | United States                    | 0.940 | $90,027 | 2025     |
      | Uruguay                          | 0.859 | $25,216 | 2025     |
      | Venezuela                        | 0.719 | $3,495  | 2025     |

  Scenario Outline: The back of each American card shows the country and its neighbours on a map
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the map of "<name>" with the names of these neighbours: "<neighbours>"

    Examples:
      | name                             | neighbours                                                                         |
      | Antigua and Barbuda              | none                                                                               |
      | Bahamas                          | none                                                                               |
      | Barbados                         | none                                                                               |
      | Belize                           | Guatemala, Mexico                                                                  |
      | Bolivia                          | Argentina, Brazil, Chile, Paraguay, Peru                                           |
      | Brazil                           | Argentina, Bolivia, Colombia, Guyana, Paraguay, Peru, Suriname, Uruguay, Venezuela |
      | Canada                           | United States                                                                      |
      | Chile                            | Argentina, Bolivia, Peru                                                           |
      | Colombia                         | Brazil, Ecuador, Panama, Peru, Venezuela                                           |
      | Costa Rica                       | Nicaragua, Panama                                                                  |
      | Cuba                             | none                                                                               |
      | Dominica                         | none                                                                               |
      | Dominican Republic               | Haiti                                                                              |
      | Ecuador                          | Colombia, Peru                                                                     |
      | El Salvador                      | Guatemala, Honduras                                                                |
      | Grenada                          | none                                                                               |
      | Guatemala                        | Belize, El Salvador, Honduras, Mexico                                              |
      | Guyana                           | Brazil, Suriname, Venezuela                                                        |
      | Haiti                            | Dominican Republic                                                                 |
      | Honduras                         | El Salvador, Guatemala, Nicaragua                                                  |
      | Jamaica                          | none                                                                               |
      | Mexico                           | Belize, Guatemala, United States                                                   |
      | Nicaragua                        | Costa Rica, Honduras                                                               |
      | Panama                           | Colombia, Costa Rica                                                               |
      | Paraguay                         | Argentina, Bolivia, Brazil                                                         |
      | Peru                             | Bolivia, Brazil, Chile, Colombia, Ecuador                                          |
      | Saint Kitts and Nevis            | none                                                                               |
      | Saint Lucia                      | none                                                                               |
      | Saint Vincent and the Grenadines | none                                                                               |
      | Suriname                         | Brazil, Guyana                                                                     |
      | Trinidad and Tobago              | none                                                                               |
      | United States                    | Canada, Mexico                                                                     |
      | Uruguay                          | Argentina, Brazil                                                                  |
      | Venezuela                        | Brazil, Colombia, Guyana                                                           |

  Scenario: The names of small islands don't cover them
    Given I am on the home page
    When I am learning "Saint Lucia"
    And I tap the card
    Then I see the whole island on the map, with its name beside it
    And I see the nearest islands around it, without names

  Scenario: Alaska and Hawaii are on the map of the United States
    Given I am on the home page
    When I am learning "United States"
    And I tap the card
    Then I see Alaska and Hawaii on the map, in the colour of the country

  Scenario Outline: The back of each American card shows who governs the country
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the head of state "<head of state>"
    And I see the head of government "<head of government>"

    Examples:
      | name                             | head of state                | head of government                              |
      | Antigua and Barbuda              | King Charles III             | Prime Minister Gaston Browne                    |
      | Bahamas                          | King Charles III             | Prime Minister Philip Davis                     |
      | Barbados                         | President Jeffrey Bostic     | Prime Minister Mia Mottley                      |
      | Belize                           | King Charles III             | Prime Minister Johnny Briceño                   |
      | Bolivia                          | none apart                   | President Rodrigo Paz                           |
      | Brazil                           | none apart                   | President Luiz Inácio Lula da Silva             |
      | Canada                           | King Charles III             | Prime Minister Mark Carney                      |
      | Chile                            | none apart                   | President José Antonio Kast                     |
      | Colombia                         | none apart                   | President Abelardo de la Espriella              |
      | Costa Rica                       | none apart                   | President Laura Fernández                       |
      | Cuba                             | President Miguel Díaz-Canel  | Prime Minister Manuel Marrero                   |
      | Dominica                         | President Sylvanie Burton    | Prime Minister Roosevelt Skerrit                |
      | Dominican Republic               | none apart                   | President Luis Abinader                         |
      | Ecuador                          | none apart                   | President Daniel Noboa                          |
      | El Salvador                      | none apart                   | President Nayib Bukele                          |
      | Grenada                          | King Charles III             | Prime Minister Dickon Mitchell                  |
      | Guatemala                        | none apart                   | President Bernardo Arévalo                      |
      | Guyana                           | none apart                   | President Irfaan Ali                            |
      | Haiti                            | none apart                   | Acting Prime Minister Alix Didier Fils-Aimé     |
      | Honduras                         | none apart                   | President Nasry Asfura                          |
      | Jamaica                          | King Charles III             | Prime Minister Andrew Holness                   |
      | Mexico                           | none apart                   | President Claudia Sheinbaum                     |
      | Nicaragua                        | none apart                   | Co-Presidents Daniel Ortega and Rosario Murillo |
      | Panama                           | none apart                   | President José Raúl Mulino                      |
      | Paraguay                         | none apart                   | President Pedro Alliana                         |
      | Peru                             | none apart                   | President Keiko Fujimori                        |
      | Saint Kitts and Nevis            | King Charles III             | Prime Minister Terrance Drew                    |
      | Saint Lucia                      | King Charles III             | Prime Minister Philip J. Pierre                 |
      | Saint Vincent and the Grenadines | King Charles III             | Prime Minister Godwin Friday                    |
      | Suriname                         | none apart                   | President Jennifer Geerlings-Simons             |
      | Trinidad and Tobago              | President Christine Kangaloo | Prime Minister Kamla Persad-Bissessar           |
      | United States                    | none apart                   | President Donald Trump                          |
      | Uruguay                          | none apart                   | President Yamandú Orsi                          |
      | Venezuela                        | none apart                   | Acting President Delcy Rodríguez                |

  Scenario Outline: The back of each American card shows its famous people
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the sportsperson "<sportsperson>", the movie star "<movie star>" and the famous person "<famous person>"
    And I see no label for a role with nobody

    Examples:
      | name                             | sportsperson        | movie star        | famous person          |
      | Antigua and Barbuda              | Viv Richards        | nobody            | Jamaica Kincaid        |
      | Bahamas                          | Shaunae Miller-Uibo | Sidney Poitier    | Lynden Pindling        |
      | Barbados                         | Garfield Sobers     | nobody            | Rihanna                |
      | Belize                           | nobody              | Arlen Escarpeta   | Andy Palacio           |
      | Bolivia                          | Marco Etcheverry    | nobody            | Jaime Escalante        |
      | Brazil                           | Pelé                | Wagner Moura      | Paulo Coelho           |
      | Canada                           | Wayne Gretzky       | Ryan Reynolds     | Celine Dion            |
      | Chile                            | Alexis Sánchez      | Pedro Pascal      | Pablo Neruda           |
      | Colombia                         | James Rodríguez     | Sofía Vergara     | Gabriel García Márquez |
      | Costa Rica                       | Keylor Navas        | Harry Shum Jr.    | Franklin Chang-Díaz    |
      | Cuba                             | Javier Sotomayor    | Ana de Armas      | José Martí             |
      | Dominica                         | Thea LaFond         | nobody            | Jean Rhys              |
      | Dominican Republic               | David Ortiz         | María Montez      | Juan Luis Guerra       |
      | Ecuador                          | Moisés Caicedo      | Roberto Manrique  | Oswaldo Guayasamín     |
      | El Salvador                      | Marcelo Arévalo     | nobody            | Óscar Romero           |
      | Grenada                          | Kirani James        | nobody            | Maurice Bishop         |
      | Guatemala                        | Kevin Cordón        | Oscar Isaac       | Rigoberta Menchú       |
      | Guyana                           | Clive Lloyd         | Letitia Wright    | Eddy Grant             |
      | Haiti                            | Duckens Nazon       | Garcelle Beauvais | Toussaint Louverture   |
      | Honduras                         | Wilson Palacios     | nobody            | Francisco Morazán      |
      | Jamaica                          | Usain Bolt          | Grace Jones       | Bob Marley             |
      | Mexico                           | Canelo Álvarez      | Salma Hayek       | Frida Kahlo            |
      | Nicaragua                        | Alexis Argüello     | Barbara Carrera   | Rubén Darío            |
      | Panama                           | Mariano Rivera      | nobody            | Rubén Blades           |
      | Paraguay                         | José Luis Chilavert | Arnaldo André     | Augusto Roa Bastos     |
      | Peru                             | Paolo Guerrero      | Magaly Solier     | Mario Vargas Llosa     |
      | Saint Kitts and Nevis            | Kim Collins         | nobody            | Joan Armatrading       |
      | Saint Lucia                      | Julien Alfred       | Joseph Marcell    | Derek Walcott          |
      | Saint Vincent and the Grenadines | Adonal Foyle        | nobody            | Ralph Gonsalves        |
      | Suriname                         | Clarence Seedorf    | nobody            | Anton de Kom           |
      | Trinidad and Tobago              | Brian Lara          | Winston Duke      | V. S. Naipaul          |
      | United States                    | Serena Williams     | Tom Hanks         | Abraham Lincoln        |
      | Uruguay                          | Luis Suárez         | Natalia Oreiro    | Eduardo Galeano        |
      | Venezuela                        | Miguel Cabrera      | Édgar Ramírez     | Simón Bolívar          |

  Scenario Outline: Each American country shows its official languages by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of peoples by language says these lines: "<key>"

    Examples:
      | name                             | key                                                                                            |
      | Antigua and Barbuda              | English and Spanish                                                                            |
      | Bahamas                          | English                                                                                        |
      | Barbados                         | English                                                                                        |
      | Belize                           | English                                                                                        |
      | Bolivia                          | Spanish and 36 Indigenous languages                                                            |
      | Brazil                           | Portuguese; Portuguese and Indigenous languages                                                |
      | Canada                           | English and French; English, French and nine Indigenous languages; English, French and Inuktut |
      | Chile                            | Spanish; Spanish, and Mapudungun in some towns                                                 |
      | Colombia                         | Spanish, and Indigenous languages, English and Creole in their territories                     |
      | Costa Rica                       | Spanish                                                                                        |
      | Cuba                             | Spanish                                                                                        |
      | Dominica                         | English                                                                                        |
      | Dominican Republic               | Spanish                                                                                        |
      | Ecuador                          | Spanish, and Indigenous languages in their territories                                         |
      | El Salvador                      | Spanish                                                                                        |
      | Grenada                          | English                                                                                        |
      | Guatemala                        | Spanish                                                                                        |
      | Guyana                           | English                                                                                        |
      | Haiti                            | French and Haitian Creole                                                                      |
      | Honduras                         | Spanish                                                                                        |
      | Jamaica                          | English                                                                                        |
      | Mexico                           | Spanish and 68 Indigenous languages                                                            |
      | Nicaragua                        | Spanish; Spanish, and Miskito, Mayangna, Rama, Garifuna and Creole in their communities        |
      | Panama                           | Spanish                                                                                        |
      | Paraguay                         | Spanish and Guaraní                                                                            |
      | Peru                             | Spanish, and Quechua, Aymara and other Indigenous languages where they are most spoken         |
      | Saint Kitts and Nevis            | English                                                                                        |
      | Saint Lucia                      | English                                                                                        |
      | Saint Vincent and the Grenadines | English                                                                                        |
      | Suriname                         | Dutch                                                                                          |
      | Trinidad and Tobago              | English                                                                                        |
      | United States                    | English; English and Hawaiian; English and Alaska Native languages; English and Sioux          |
      | Uruguay                          | Spanish                                                                                        |
      | Venezuela                        | Spanish, and Indigenous languages in their territories                                         |

  Scenario Outline: Each American country shows its religions by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of the main religion says these lines: "<key>"

    Examples:
      | name                             | key                                                                                                                                                          |
      | Antigua and Barbuda              | Protestantism 71.3%                                                                                                                                          |
      | Bahamas                          | Protestantism 75.1%                                                                                                                                          |
      | Barbados                         | Christianity 75.6%                                                                                                                                           |
      | Belize                           | Christianity 61.9%                                                                                                                                           |
      | Bolivia                          | Catholicism 81.4%                                                                                                                                            |
      | Brazil                           | Catholicism 56.5%, Protestantism 27%; Acre and Rondônia: Protestantism 42.2%, Catholicism 40.2%; Piauí and Sergipe: Catholicism 73.5%                        |
      | Canada                           | Christianity 53.3%                                                                                                                                           |
      | Chile                            | Catholicism 56.1%; Biobío, La Araucanía, Los Ríos and Ñuble: Catholicism 45.4%, Protestantism 29.6%                                                          |
      | Colombia                         | Catholicism 63.6%                                                                                                                                            |
      | Costa Rica                       | Christianity 72.6%                                                                                                                                           |
      | Cuba                             | Christianity 58.9%                                                                                                                                           |
      | Dominica                         | Christianity 94.4%                                                                                                                                           |
      | Dominican Republic               | Christianity 72.9%                                                                                                                                           |
      | Ecuador                          | Catholicism 68.2%                                                                                                                                            |
      | El Salvador                      | Christianity 81.5%                                                                                                                                           |
      | Grenada                          | Christianity 96.6%                                                                                                                                           |
      | Guatemala                        | Christianity 88.1%                                                                                                                                           |
      | Guyana                           | Christianity 90.8%; Christianity 58.7%, Hinduism 29.4%                                                                                                       |
      | Haiti                            | Christianity 87%                                                                                                                                             |
      | Honduras                         | Protestantism 55%                                                                                                                                            |
      | Jamaica                          | Protestantism 64.8%                                                                                                                                          |
      | Mexico                           | Catholicism 79.9%; Campeche, Chiapas, Quintana Roo and Tabasco: Catholicism 56.8%, Protestantism 28.6%                                                       |
      | Nicaragua                        | Christianity 84.8%                                                                                                                                           |
      | Panama                           | Catholicism 63.2%                                                                                                                                            |
      | Paraguay                         | Catholicism 87.4%                                                                                                                                            |
      | Peru                             | Catholicism 77.6%; Catholicism 66.2%, Protestantism 24.1%                                                                                                    |
      | Saint Kitts and Nevis            | Protestantism 81.3%                                                                                                                                          |
      | Saint Lucia                      | Catholicism 50.3%                                                                                                                                            |
      | Saint Vincent and the Grenadines | Christianity 82.4%                                                                                                                                           |
      | Suriname                         | Christianity 48.1%; Saramacca and Wanica: Hinduism 40.6%, Christianity 28.7%; Nickerie: Hinduism 43.2%, Islam 22.5%; Commewijne: Islam 40.4%, Hinduism 24.5% |
      | Trinidad and Tobago              | Christianity 63.9%; Christianity 45.4%, Hinduism 28.1%; Penal-Debe: Hinduism 43%, Christianity 34.6%                                                         |
      | United States                    | Christianity 65%                                                                                                                                             |
      | Uruguay                          | Christianity 48%                                                                                                                                             |
      | Venezuela                        | Catholicism 72%                                                                                                                                              |

  Scenario: Hinduism has its own colour
    Given I am on the home page
    When I am learning "Trinidad and Tobago"
    And I tap the card
    Then Penal-Debe is striped in the colours of "Hinduism" and "Christianity", with the stripes of Hinduism wider
    And I can tell both colours apart in the light and the dark theme

  Scenario: The American countries are in Spanish
    Given I have chosen "Español"
    When I am learning "Estados Unidos"
    Then I see the continent "América del Norte"
    And I see the capital "Washington D. C."
    And I see the currency "Dólar estadounidense (USD)"
    When I tap the card
    Then I see the names "Canadá" and "México" on the map

  Scenario: The search and the quiz include the American countries
    Given I am learning "Argentina"
    When I press the "Search" button
    And I type "hava"
    Then the only country I see is "Cuba"
    And the quiz can ask about the flag of "Cuba" too

  Scenario: Long names fit on a small phone
    Given the window is 320 pixels wide
    When I am learning "Saint Vincent and the Grenadines"
    Then I see the whole name
    And nothing scrolls sideways
