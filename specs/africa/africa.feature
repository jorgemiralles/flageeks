Feature: Learn the countries of Africa
  As a person who wants to learn the flags of the world
  I want to find every African country in Learn
  So that I can learn the flags and key facts of the whole continent, from Algeria to Zimbabwe

  Scenario: The African countries follow the American ones in alphabetical order
    Given I am learning "Venezuela"
    When I press the next arrow until I see "Argentina"
    Then I see these names, in order:
      | Algeria                          |
      | Angola                           |
      | Benin                            |
      | Botswana                         |
      | Burkina Faso                     |
      | Burundi                          |
      | Cameroon                         |
      | Cape Verde                       |
      | Central African Republic         |
      | Chad                             |
      | Comoros                          |
      | Democratic Republic of the Congo |
      | Djibouti                         |
      | Egypt                            |
      | Equatorial Guinea                |
      | Eritrea                          |
      | Eswatini                         |
      | Ethiopia                         |
      | Gabon                            |
      | Gambia                           |
      | Guinea                           |
      | Guinea-Bissau                    |
      | Ivory Coast                      |
      | Kenya                            |
      | Lesotho                          |
      | Liberia                          |
      | Libya                            |
      | Madagascar                       |
      | Malawi                           |
      | Mali                             |
      | Mauritania                       |
      | Mauritius                        |
      | Morocco                          |
      | Mozambique                       |
      | Namibia                          |
      | Niger                            |
      | Nigeria                          |
      | Republic of the Congo            |
      | Rwanda                           |
      | São Tomé and Príncipe            |
      | Senegal                          |
      | Seychelles                       |
      | Sierra Leone                     |
      | Somalia                          |
      | South Africa                     |
      | South Sudan                      |
      | Sudan                            |
      | Tanzania                         |
      | Togo                             |
      | Tunisia                          |
      | Uganda                           |
      | Zambia                           |
      | Zimbabwe                         |
    And I have seen 134 different countries in the whole app, with "Ghana" only once

  Scenario: Every African country shows its continent
    Given I am learning "Venezuela"
    When I press the next arrow until I have seen every country from "Algeria" to "Zimbabwe"
    Then I see the continent "Africa" in each one

  Scenario Outline: Each African country shows its flag, capital and population
    Given I am on the home page
    When I am learning "<name>"
    Then I see the flag of "<name>"
    And I see the capital "<capital>"
    And I see the population "<population>" with "<source>" below it

    Examples:
      | name                             | capital          | population  | source        |
      | Algeria                          | Algiers          | 34,080,030  | 2008 census   |
      | Angola                           | Luanda           | 36,604,681  | 2024 census   |
      | Benin                            | Porto-Novo       | 10,008,749  | 2013 census   |
      | Botswana                         | Gaborone         | 2,359,609   | 2022 census   |
      | Burkina Faso                     | Ouagadougou      | 20,505,155  | 2019 census   |
      | Burundi                          | Gitega           | 12,332,788  | 2024 census   |
      | Cameroon                         | Yaoundé          | 17,463,836  | 2005 census   |
      | Cape Verde                       | Praia            | 491,233     | 2021 census   |
      | Central African Republic         | Bangui           | 3,895,139   | 2003 census   |
      | Chad                             | N'Djamena        | 11,039,873  | 2009 census   |
      | Comoros                          | Moroni           | 758,316     | 2017 census   |
      | Democratic Republic of the Congo | Kinshasa         | 112,832,473 | 2025 estimate |
      | Djibouti                         | Djibouti         | 1,066,809   | 2024 census   |
      | Egypt                            | Cairo            | 94,798,827  | 2017 census   |
      | Equatorial Guinea                | Ciudad de la Paz | 1,225,377   | 2015 census   |
      | Eritrea                          | Asmara           | 3,607,003   | 2025 estimate |
      | Eswatini                         | Mbabane          | 1,093,238   | 2017 census   |
      | Ethiopia                         | Addis Ababa      | 73,750,932  | 2007 census   |
      | Gabon                            | Libreville       | 1,811,079   | 2013 census   |
      | Gambia                           | Banjul           | 2,422,712   | 2024 census   |
      | Guinea                           | Conakry          | 17,521,167  | 2025 census   |
      | Guinea-Bissau                    | Bissau           | 1,520,830   | 2009 census   |
      | Ivory Coast                      | Yamoussoukro     | 29,389,150  | 2021 census   |
      | Kenya                            | Nairobi          | 47,564,296  | 2019 census   |
      | Lesotho                          | Maseru           | 2,007,201   | 2016 census   |
      | Liberia                          | Monrovia         | 5,250,187   | 2022 census   |
      | Libya                            | Tripoli          | 5,657,692   | 2006 census   |
      | Madagascar                       | Antananarivo     | 25,674,196  | 2018 census   |
      | Malawi                           | Lilongwe         | 17,563,749  | 2018 census   |
      | Mali                             | Bamako           | 22,395,489  | 2022 census   |
      | Mauritania                       | Nouakchott       | 4,927,532   | 2023 census   |
      | Mauritius                        | Port Louis       | 1,235,260   | 2022 census   |
      | Morocco                          | Rabat            | 36,157,337  | 2024 census   |
      | Mozambique                       | Maputo           | 26,899,105  | 2017 census   |
      | Namibia                          | Windhoek         | 3,022,401   | 2023 census   |
      | Niger                            | Niamey           | 17,138,707  | 2012 census   |
      | Nigeria                          | Abuja            | 140,431,790 | 2006 census   |
      | Republic of the Congo            | Brazzaville      | 6,142,180   | 2023 census   |
      | Rwanda                           | Kigali           | 13,246,394  | 2022 census   |
      | São Tomé and Príncipe            | São Tomé         | 209,607     | 2024 census   |
      | Senegal                          | Dakar            | 18,126,390  | 2023 census   |
      | Seychelles                       | Victoria         | 119,878     | 2022 census   |
      | Sierra Leone                     | Freetown         | 7,548,702   | 2021 census   |
      | Somalia                          | Mogadishu        | 19,654,739  | 2025 estimate |
      | South Africa                     | Pretoria         | 62,027,503  | 2022 census   |
      | South Sudan                      | Juba             | 8,260,490   | 2008 census   |
      | Sudan                            | Khartoum         | 30,894,000  | 2008 census   |
      | Tanzania                         | Dodoma           | 61,741,120  | 2022 census   |
      | Togo                             | Lomé             | 8,095,498   | 2022 census   |
      | Tunisia                          | Tunis            | 11,972,169  | 2024 census   |
      | Uganda                           | Kampala          | 45,905,417  | 2024 census   |
      | Zambia                           | Lusaka           | 19,693,423  | 2022 census   |
      | Zimbabwe                         | Harare           | 15,178,957  | 2022 census   |

  Scenario Outline: Each African country shows its languages, main religion and currency
    Given I am on the home page
    When I am learning "<name>"
    Then I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"

    Examples:
      | name                             | language                               | religion      | currency                          |
      | Algeria                          | Arabic, Tamazight                      | Islam         | Algerian dinar (DZD)              |
      | Angola                           | Portuguese                             | Christianity  | Angolan kwanza (AOA)              |
      | Benin                            | French                                 | Christianity  | West African CFA franc (XOF)      |
      | Botswana                         | English                                | Christianity  | Botswana pula (BWP)               |
      | Burkina Faso                     | Mooré, Dyula, Fula, Bissa              | Islam         | West African CFA franc (XOF)      |
      | Burundi                          | Kirundi, French, English               | Catholicism   | Burundian franc (BIF)             |
      | Cameroon                         | French, English                        | Christianity  | Central African CFA franc (XAF)   |
      | Cape Verde                       | Portuguese                             | Catholicism   | Cape Verdean escudo (CVE)         |
      | Central African Republic         | French, Sango                          | Christianity  | Central African CFA franc (XAF)   |
      | Chad                             | French, Arabic                         | Islam         | Central African CFA franc (XAF)   |
      | Comoros                          | Comorian, French, Arabic               | Islam         | Comorian franc (KMF)              |
      | Democratic Republic of the Congo | French                                 | Christianity  | Congolese franc (CDF)             |
      | Djibouti                         | French, Arabic                         | Islam         | Djiboutian franc (DJF)            |
      | Egypt                            | Arabic                                 | Islam         | Egyptian pound (EGP)              |
      | Equatorial Guinea                | Spanish, French, Portuguese            | Christianity  | Central African CFA franc (XAF)   |
      | Eritrea                          | Tigrinya, Arabic, English              | Christianity  | Eritrean nakfa (ERN)              |
      | Eswatini                         | Swazi, English                         | Protestantism | Swazi lilangeni (SZL)             |
      | Ethiopia                         | Amharic, Oromo, Somali, Tigrinya, Afar | Christianity  | Ethiopian birr (ETB)              |
      | Gabon                            | French                                 | Christianity  | Central African CFA franc (XAF)   |
      | Gambia                           | English                                | Islam         | Gambian dalasi (GMD)              |
      | Guinea                           | French                                 | Islam         | Guinean franc (GNF)               |
      | Guinea-Bissau                    | Portuguese                             | Islam         | West African CFA franc (XOF)      |
      | Ivory Coast                      | French                                 | Islam         | West African CFA franc (XOF)      |
      | Kenya                            | Swahili, English                       | Christianity  | Kenyan shilling (KES)             |
      | Lesotho                          | Sesotho, English                       | Christianity  | Lesotho loti (LSL)                |
      | Liberia                          | English                                | Protestantism | Liberian dollar (LRD)             |
      | Libya                            | Arabic                                 | Islam         | Libyan dinar (LYD)                |
      | Madagascar                       | Malagasy, French                       | Christianity  | Malagasy ariary (MGA)             |
      | Malawi                           | English                                | Christianity  | Malawian kwacha (MWK)             |
      | Mali                             | Bambara                                | Islam         | West African CFA franc (XOF)      |
      | Mauritania                       | Arabic                                 | Islam         | Mauritanian ouguiya (MRU)         |
      | Mauritius                        | English, French                        | Hinduism      | Mauritian rupee (MUR)             |
      | Morocco                          | Arabic, Tamazight                      | Islam         | Moroccan dirham (MAD)             |
      | Mozambique                       | Portuguese                             | Christianity  | Mozambican metical (MZN)          |
      | Namibia                          | English                                | Christianity  | Namibian dollar (NAD)             |
      | Niger                            | Hausa                                  | Islam         | West African CFA franc (XOF)      |
      | Nigeria                          | English                                | Islam         | Nigerian naira (NGN)              |
      | Republic of the Congo            | French                                 | Christianity  | Central African CFA franc (XAF)   |
      | Rwanda                           | Kinyarwanda, English, French, Swahili  | Christianity  | Rwandan franc (RWF)               |
      | São Tomé and Príncipe            | Portuguese                             | Christianity  | São Tomé and Príncipe dobra (STN) |
      | Senegal                          | French                                 | Islam         | West African CFA franc (XOF)      |
      | Seychelles                       | Seychellois Creole, English, French    | Catholicism   | Seychellois rupee (SCR)           |
      | Sierra Leone                     | English                                | Islam         | Sierra Leonean leone (SLE)        |
      | Somalia                          | Somali, Arabic                         | Islam         | Somali shilling (SOS)             |
      | South Africa                     | Zulu, Xhosa, Afrikaans, English        | Christianity  | South African rand (ZAR)          |
      | South Sudan                      | English                                | Christianity  | South Sudanese pound (SSP)        |
      | Sudan                            | Arabic, English                        | Islam         | Sudanese pound (SDG)              |
      | Tanzania                         | Swahili, English                       | Christianity  | Tanzanian shilling (TZS)          |
      | Togo                             | French                                 | Christianity  | West African CFA franc (XOF)      |
      | Tunisia                          | Arabic                                 | Islam         | Tunisian dinar (TND)              |
      | Uganda                           | English, Swahili                       | Christianity  | Ugandan shilling (UGX)            |
      | Zambia                           | English                                | Protestantism | Zambian kwacha (ZMW)              |
      | Zimbabwe                         | Shona, Ndebele, English                | Protestantism | Zimbabwe gold (ZWG)               |

  Scenario Outline: Each African country shows its HDI and GDP per capita with their years
    Given I am on the home page
    When I am learning "<name>"
    Then I see the HDI "<hdi>" with the year "2025"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name                             | hdi   | gdp     | gdp year |
      | Algeria                          | 0.775 | $6,051  | 2025     |
      | Angola                           | 0.624 | $3,106  | 2025     |
      | Benin                            | 0.516 | $1,964  | 2025     |
      | Botswana                         | 0.733 | $7,777  | 2025     |
      | Burkina Faso                     | 0.464 | $1,148  | 2025     |
      | Burundi                          | 0.443 | $254    | 2025     |
      | Cameroon                         | 0.595 | $1,983  | 2025     |
      | Cape Verde                       | 0.703 | $5,796  | 2025     |
      | Central African Republic         | 0.432 | $874    | 2025     |
      | Chad                             | 0.435 | $1,022  | 2025     |
      | Comoros                          | 0.621 | $2,034  | 2025     |
      | Democratic Republic of the Congo | 0.534 | $823    | 2025     |
      | Djibouti                         | 0.521 | $3,791  | 2025     |
      | Egypt                            | 0.741 | $3,086  | 2025     |
      | Equatorial Guinea                | 0.668 | $6,615  | 2025     |
      | Eritrea                          | 0.510 | $689    | 2011     |
      | Eswatini                         | 0.686 | $4,300  | 2025     |
      | Ethiopia                         | 0.533 | $933    | 2025     |
      | Gabon                            | 0.746 | $9,160  | 2025     |
      | Gambia                           | 0.543 | $993    | 2025     |
      | Guinea                           | 0.513 | $2,811  | 2025     |
      | Guinea-Bissau                    | 0.526 | $1,123  | 2025     |
      | Ivory Coast                      | 0.590 | $3,050  | 2025     |
      | Kenya                            | 0.635 | $2,363  | 2025     |
      | Lesotho                          | 0.560 | $1,066  | 2025     |
      | Liberia                          | 0.522 | $910    | 2025     |
      | Libya                            | 0.722 | $5,974  | 2025     |
      | Madagascar                       | 0.480 | $595    | 2025     |
      | Malawi                           | 0.516 | $636    | 2025     |
      | Mali                             | 0.427 | $1,196  | 2025     |
      | Mauritania                       | 0.578 | $2,325  | 2025     |
      | Mauritius                        | 0.822 | $14,164 | 2025     |
      | Morocco                          | 0.722 | $4,713  | 2025     |
      | Mozambique                       | 0.503 | $661    | 2025     |
      | Namibia                          | 0.738 | $4,876  | 2025     |
      | Niger                            | 0.466 | $760    | 2025     |
      | Nigeria                          | 0.568 | $1,224  | 2025     |
      | Republic of the Congo            | 0.655 | $2,515  | 2025     |
      | Rwanda                           | 0.593 | $1,124  | 2025     |
      | São Tomé and Príncipe            | 0.642 | $4,044  | 2025     |
      | Senegal                          | 0.543 | $2,244  | 2025     |
      | Seychelles                       | 0.851 | $19,449 | 2025     |
      | Sierra Leone                     | 0.503 | $846    | 2025     |
      | Somalia                          | 0.416 | $673    | 2025     |
      | South Africa                     | 0.727 | $6,945  | 2025     |
      | South Sudan                      | 0.410 | $1,080  | 2015     |
      | Sudan                            | 0.489 | $1,165  | 2025     |
      | Tanzania                         | 0.570 | $1,319  | 2025     |
      | Togo                             | 0.582 | $1,384  | 2025     |
      | Tunisia                          | 0.746 | $4,639  | 2025     |
      | Uganda                           | 0.585 | $1,206  | 2025     |
      | Zambia                           | 0.600 | $1,427  | 2025     |
      | Zimbabwe                         | 0.626 | $2,877  | 2025     |

  Scenario Outline: The back of each African card shows the country and its neighbours on a map
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the map of "<name>" with the names of these neighbours: "<neighbours>"

    Examples:
      | name                             | neighbours                                                                                                      |
      | Algeria                          | Libya, Mali, Mauritania, Morocco, Niger, Tunisia, Western Sahara                                                |
      | Angola                           | Democratic Republic of the Congo, Namibia, Republic of the Congo, Zambia                                        |
      | Benin                            | Burkina Faso, Niger, Nigeria, Togo                                                                              |
      | Botswana                         | Namibia, South Africa, Zambia, Zimbabwe                                                                         |
      | Burkina Faso                     | Benin, Ghana, Ivory Coast, Mali, Niger, Togo                                                                    |
      | Burundi                          | Democratic Republic of the Congo, Rwanda, Tanzania                                                              |
      | Cameroon                         | Central African Republic, Chad, Equatorial Guinea, Gabon, Nigeria, Republic of the Congo                        |
      | Cape Verde                       | none                                                                                                            |
      | Central African Republic         | Cameroon, Chad, Democratic Republic of the Congo, Republic of the Congo, South Sudan, Sudan                     |
      | Chad                             | Cameroon, Central African Republic, Libya, Niger, Nigeria, Sudan                                                |
      | Comoros                          | none                                                                                                            |
      | Democratic Republic of the Congo | Angola, Burundi, Central African Republic, Republic of the Congo, Rwanda, South Sudan, Tanzania, Uganda, Zambia |
      | Djibouti                         | Eritrea, Ethiopia, Somalia                                                                                      |
      | Egypt                            | Israel, Libya, Palestine, Sudan                                                                                 |
      | Equatorial Guinea                | Cameroon, Gabon                                                                                                 |
      | Eritrea                          | Djibouti, Ethiopia, Sudan                                                                                       |
      | Eswatini                         | Mozambique, South Africa                                                                                        |
      | Ethiopia                         | Djibouti, Eritrea, Kenya, Somalia, South Sudan, Sudan                                                           |
      | Gabon                            | Cameroon, Equatorial Guinea, Republic of the Congo                                                              |
      | Gambia                           | Senegal                                                                                                         |
      | Guinea                           | Guinea-Bissau, Ivory Coast, Liberia, Mali, Senegal, Sierra Leone                                                |
      | Guinea-Bissau                    | Guinea, Senegal                                                                                                 |
      | Ivory Coast                      | Burkina Faso, Ghana, Guinea, Liberia, Mali                                                                      |
      | Kenya                            | Ethiopia, Somalia, South Sudan, Tanzania, Uganda                                                                |
      | Lesotho                          | South Africa                                                                                                    |
      | Liberia                          | Guinea, Ivory Coast, Sierra Leone                                                                               |
      | Libya                            | Algeria, Chad, Egypt, Niger, Sudan, Tunisia                                                                     |
      | Madagascar                       | none                                                                                                            |
      | Malawi                           | Mozambique, Tanzania, Zambia                                                                                    |
      | Mali                             | Algeria, Burkina Faso, Guinea, Ivory Coast, Mauritania, Niger, Senegal                                          |
      | Mauritania                       | Algeria, Mali, Senegal, Western Sahara                                                                          |
      | Mauritius                        | none                                                                                                            |
      | Morocco                          | Algeria, Spain, Western Sahara                                                                                  |
      | Mozambique                       | Eswatini, Malawi, South Africa, Tanzania, Zambia, Zimbabwe                                                      |
      | Namibia                          | Angola, Botswana, South Africa, Zambia                                                                          |
      | Niger                            | Algeria, Benin, Burkina Faso, Chad, Libya, Mali, Nigeria                                                        |
      | Nigeria                          | Benin, Cameroon, Chad, Niger                                                                                    |
      | Republic of the Congo            | Angola, Cameroon, Central African Republic, Democratic Republic of the Congo, Gabon                             |
      | Rwanda                           | Burundi, Democratic Republic of the Congo, Tanzania, Uganda                                                     |
      | São Tomé and Príncipe            | none                                                                                                            |
      | Senegal                          | Gambia, Guinea, Guinea-Bissau, Mali, Mauritania                                                                 |
      | Seychelles                       | none                                                                                                            |
      | Sierra Leone                     | Guinea, Liberia                                                                                                 |
      | Somalia                          | Djibouti, Ethiopia, Kenya                                                                                       |
      | South Africa                     | Botswana, Eswatini, Lesotho, Mozambique, Namibia, Zimbabwe                                                      |
      | South Sudan                      | Central African Republic, Democratic Republic of the Congo, Ethiopia, Kenya, Sudan, Uganda                      |
      | Sudan                            | Central African Republic, Chad, Egypt, Eritrea, Ethiopia, Libya, South Sudan                                    |
      | Tanzania                         | Burundi, Democratic Republic of the Congo, Kenya, Malawi, Mozambique, Rwanda, Uganda, Zambia                    |
      | Togo                             | Benin, Burkina Faso, Ghana                                                                                      |
      | Tunisia                          | Algeria, Libya                                                                                                  |
      | Uganda                           | Democratic Republic of the Congo, Kenya, Rwanda, South Sudan, Tanzania                                          |
      | Zambia                           | Angola, Botswana, Democratic Republic of the Congo, Malawi, Mozambique, Namibia, Tanzania, Zimbabwe             |
      | Zimbabwe                         | Botswana, Mozambique, South Africa, Zambia                                                                      |

  Scenario: The islands of a country are on its map together
    Given I am on the home page
    When I am learning "Cape Verde"
    And I tap the card
    Then I see the ten islands on the map, with the name between them

  Scenario: Western Sahara is a neighbour with its own name
    Given I am on the home page
    When I am learning "Morocco"
    And I tap the card
    Then I see "Western Sahara" on the map, in the colour of the neighbours
    And I see the line between it and "Morocco"

  Scenario: Every neighbour of a country with many has its name
    Given I am on the home page
    When I am learning "Democratic Republic of the Congo"
    And I tap the card
    Then I see the names of its nine neighbours on the map
    And no name covers another one

  Scenario Outline: The back of each African card shows who governs the country
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the head of state "<head of state>"
    And I see the head of government "<head of government>"

    Examples:
      | name                             | head of state                                              | head of government                                     |
      | Algeria                          | President Abdelmadjid Tebboune                             | Prime Minister Sifi Ghrieb                             |
      | Angola                           | none apart                                                 | President João Lourenço                                |
      | Benin                            | none apart                                                 | President Romuald Wadagni                              |
      | Botswana                         | none apart                                                 | President Duma Boko                                    |
      | Burkina Faso                     | Interim President Ibrahim Traoré                           | Interim Prime Minister Jean Emmanuel Ouédraogo         |
      | Burundi                          | President Évariste Ndayishimiye                            | Prime Minister Nestor Ntahontuye                       |
      | Cameroon                         | President Paul Biya                                        | Prime Minister Joseph Ngute                            |
      | Cape Verde                       | President José Maria Neves                                 | Prime Minister Francisco Carvalho                      |
      | Central African Republic         | President Faustin-Archange Touadéra                        | Prime Minister Félix Moloua                            |
      | Chad                             | President Mahamat Déby                                     | Prime Minister Allamaye Halina                         |
      | Comoros                          | none apart                                                 | President Azali Assoumani                              |
      | Democratic Republic of the Congo | President Félix Tshisekedi                                 | Prime Minister Judith Suminwa                          |
      | Djibouti                         | none apart                                                 | President Ismaïl Omar Guelleh                          |
      | Egypt                            | President Abdel Fattah el-Sisi                             | Prime Minister Mostafa Madbouly                        |
      | Equatorial Guinea                | President Teodoro Obiang                                   | Prime Minister Manuel Osa Nsue Nsua                    |
      | Eritrea                          | none apart                                                 | President Isaias Afwerki                               |
      | Eswatini                         | King Mswati III                                            | Prime Minister Russell Dlamini                         |
      | Ethiopia                         | President Taye Atske Selassie                              | Prime Minister Abiy Ahmed                              |
      | Gabon                            | none apart                                                 | President Brice Oligui Nguema                          |
      | Gambia                           | none apart                                                 | President Adama Barrow                                 |
      | Guinea                           | President Mamady Doumbouya                                 | Prime Minister Bah Oury                                |
      | Guinea-Bissau                    | Transitional President Horta Inta-A Na Man                 | Prime Minister Ilídio Vieira Té                        |
      | Ivory Coast                      | President Alassane Ouattara                                | Prime Minister Robert Beugré Mambé                     |
      | Kenya                            | none apart                                                 | President William Ruto                                 |
      | Lesotho                          | King Letsie III                                            | Prime Minister Sam Matekane                            |
      | Liberia                          | none apart                                                 | President Joseph Boakai                                |
      | Libya                            | Chairman of the Presidential Council Mohamed al-Menfi      | Prime Minister Abdul Hamid Dbeibeh                     |
      | Madagascar                       | President Michael Randrianirina                            | Prime Minister Mamitiana Rajaonarison                  |
      | Malawi                           | none apart                                                 | President Peter Mutharika                              |
      | Mali                             | none apart                                                 | President Assimi Goïta                                 |
      | Mauritania                       | President Mohamed Ould Ghazouani                           | Prime Minister Mokhtar Ould Djay                       |
      | Mauritius                        | President Dharam Gokhool                                   | Prime Minister Navin Ramgoolam                         |
      | Morocco                          | King Mohammed VI                                           | Prime Minister Fatima Ezzahra El Mansouri              |
      | Mozambique                       | none apart                                                 | President Daniel Chapo                                 |
      | Namibia                          | none apart                                                 | President Netumbo Nandi-Ndaitwah                       |
      | Niger                            | Transitional President Abdourahamane Tiani                 | Prime Minister Ali Lamine Zeine                        |
      | Nigeria                          | none apart                                                 | President Bola Tinubu                                  |
      | Republic of the Congo            | President Denis Sassou Nguesso                             | Prime Minister Anatole Collinet Makosso                |
      | Rwanda                           | President Paul Kagame                                      | Prime Minister Justin Nsengiyumva                      |
      | São Tomé and Príncipe            | President Carlos Vila Nova                                 | Prime Minister Américo Ramos                           |
      | Senegal                          | President Bassirou Diomaye Faye                            | Prime Minister Ahmadou Al Aminou Lo                    |
      | Seychelles                       | none apart                                                 | President Patrick Herminie                             |
      | Sierra Leone                     | none apart                                                 | President Julius Maada Bio                             |
      | Somalia                          | President Hassan Sheikh Mohamud                            | Prime Minister Hamza Abdi Barre                        |
      | South Africa                     | none apart                                                 | President Cyril Ramaphosa                              |
      | South Sudan                      | none apart                                                 | President Salva Kiir                                   |
      | Sudan                            | Chairman of the Sovereignty Council Abdel Fattah al-Burhan | Prime Minister Kamil Idris                             |
      | Tanzania                         | none apart                                                 | President Samia Suluhu Hassan                          |
      | Togo                             | President Jean-Lucien Savi de Tové                         | President of the Council of Ministers Faure Gnassingbé |
      | Tunisia                          | President Kais Saied                                       | Prime Minister Sara Zaafarani                          |
      | Uganda                           | none apart                                                 | President Yoweri Museveni                              |
      | Zambia                           | none apart                                                 | President Hakainde Hichilema                           |
      | Zimbabwe                         | none apart                                                 | President Emmerson Mnangagwa                           |

  Scenario Outline: The back of each African card shows its famous people
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the sportsperson "<sportsperson>", the movie star "<movie star>" and the famous person "<famous person>"
    And I see no label for a role with nobody

    Examples:
      | name                             | sportsperson              | movie star        | famous person                |
      | Algeria                          | Riyad Mahrez              | Sofia Boutella    | Assia Djebar                 |
      | Angola                           | Akwá                      | nobody            | Agostinho Neto               |
      | Benin                            | Stéphane Sessègnon        | Djimon Hounsou    | Angélique Kidjo              |
      | Botswana                         | Letsile Tebogo            | nobody            | Seretse Khama                |
      | Burkina Faso                     | Hugues Fabrice Zango      | nobody            | Thomas Sankara               |
      | Burundi                          | Francine Niyonsaba        | nobody            | Khadja Nin                   |
      | Cameroon                         | Samuel Eto'o              | nobody            | Manu Dibango                 |
      | Cape Verde                       | Edy Tavares               | nobody            | Cesária Évora                |
      | Central African Republic         | Geoffrey Kondogbia        | nobody            | Barthélemy Boganda           |
      | Chad                             | Marius Mouandilmadji      | nobody            | Mahamat-Saleh Haroun         |
      | Comoros                          | El Fardou Ben Nabouhane   | nobody            | Ahmed Abdallah Mohamed Sambi |
      | Democratic Republic of the Congo | Dikembe Mutombo           | nobody            | Patrice Lumumba              |
      | Djibouti                         | Ayanleh Souleiman         | nobody            | Hassan Gouled Aptidon        |
      | Egypt                            | Mohamed Salah             | Omar Sharif       | Cleopatra                    |
      | Equatorial Guinea                | Emilio Nsue               | nobody            | Donato Ndongo-Bidyogo        |
      | Eritrea                          | Biniam Girmay             | nobody            | Abraham Afewerki             |
      | Eswatini                         | nobody                    | Richard E. Grant  | Sobhuza II                   |
      | Ethiopia                         | Haile Gebrselassie        | nobody            | Haile Selassie               |
      | Gabon                            | Pierre-Emerick Aubameyang | nobody            | Omar Bongo                   |
      | Gambia                           | Musa Barrow               | nobody            | Dawda Jawara                 |
      | Guinea                           | Naby Keïta                | nobody            | Ahmed Sékou Touré            |
      | Guinea-Bissau                    | Mama Baldé                | nobody            | Amílcar Cabral               |
      | Ivory Coast                      | Didier Drogba             | Isaach de Bankolé | Alpha Blondy                 |
      | Kenya                            | Eliud Kipchoge            | Lupita Nyong'o    | Wangari Maathai              |
      | Lesotho                          | Tebello Ramakongoana      | nobody            | Moshoeshoe I                 |
      | Liberia                          | George Weah               | nobody            | Ellen Johnson Sirleaf        |
      | Libya                            | Moatasem Al-Musrati       | nobody            | Omar al-Mukhtar              |
      | Madagascar                       | Carolus Andriamatsinoro   | nobody            | Ranavalona III               |
      | Malawi                           | Tabitha Chawinga          | nobody            | William Kamkwamba            |
      | Mali                             | Seydou Keita              | nobody            | Mansa Musa                   |
      | Mauritania                       | Aboubakar Kamara          | nobody            | Abderrahmane Sissako         |
      | Mauritius                        | Stéphan Buckland          | nobody            | Seewoosagur Ramgoolam        |
      | Morocco                          | Achraf Hakimi             | Gad Elmaleh       | Ibn Battuta                  |
      | Mozambique                       | Maria Mutola              | nobody            | Samora Machel                |
      | Namibia                          | Frankie Fredericks        | nobody            | Sam Nujoma                   |
      | Niger                            | Abdoul Razak Issoufou     | nobody            | Bombino                      |
      | Nigeria                          | Victor Osimhen            | Genevieve Nnaji   | Chinua Achebe                |
      | Republic of the Congo            | Serge Ibaka               | nobody            | Alain Mabanckou              |
      | Rwanda                           | Adrien Niyonshuti         | Sonia Rolland     | Paul Rusesabagina            |
      | São Tomé and Príncipe            | Luís Leal                 | nobody            | Manuel Pinto da Costa        |
      | Senegal                          | Sadio Mané                | nobody            | Léopold Sédar Senghor        |
      | Seychelles                       | Lissa Labiche             | nobody            | James Michel                 |
      | Sierra Leone                     | Kei Kamara                | nobody            | Ishmael Beah                 |
      | Somalia                          | Abdi Bile                 | Barkhad Abdi      | Waris Dirie                  |
      | South Africa                     | Siya Kolisi               | Charlize Theron   | Nelson Mandela               |
      | South Sudan                      | Luol Deng                 | Ger Duany         | Alek Wek                     |
      | Sudan                            | Abubaker Kaki             | nobody            | Tayeb Salih                  |
      | Tanzania                         | Mbwana Samatta            | nobody            | Julius Nyerere               |
      | Togo                             | Emmanuel Adebayor         | nobody            | Sylvanus Olympio             |
      | Tunisia                          | Ons Jabeur                | Hend Sabry        | Habib Bourguiba              |
      | Uganda                           | Joshua Cheptegei          | nobody            | Bobi Wine                    |
      | Zambia                           | Barbra Banda              | nobody            | Kenneth Kaunda               |
      | Zimbabwe                         | Kirsty Coventry           | Danai Gurira      | Tsitsi Dangarembga           |

  Scenario Outline: Each African country shows its official languages by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of peoples by language says these lines: "<key>"

    Examples:
      | name                             | key                                                                                 |
      | Algeria                          | Arabic and Tamazight                                                                |
      | Angola                           | Portuguese                                                                          |
      | Benin                            | French                                                                              |
      | Botswana                         | English                                                                             |
      | Burkina Faso                     | All the national languages, such as Mooré, Dyula, Fula and Bissa                    |
      | Burundi                          | Kirundi, French and English                                                         |
      | Cameroon                         | French and English                                                                  |
      | Cape Verde                       | Portuguese                                                                          |
      | Central African Republic         | French and Sango                                                                    |
      | Chad                             | French and Arabic                                                                   |
      | Comoros                          | Comorian, French and Arabic                                                         |
      | Democratic Republic of the Congo | French                                                                              |
      | Djibouti                         | French and Arabic                                                                   |
      | Egypt                            | Arabic                                                                              |
      | Equatorial Guinea                | Spanish, French and Portuguese                                                      |
      | Eritrea                          | Tigrinya, Arabic and English, the working languages                                 |
      | Eswatini                         | Swazi and English                                                                   |
      | Ethiopia                         | Amharic; Oromo; Somali; Tigrinya; Afar; Oromo and Harari; Amharic, Oromo and Somali |
      | Gabon                            | French                                                                              |
      | Gambia                           | English                                                                             |
      | Guinea                           | French and the national languages                                                   |
      | Guinea-Bissau                    | Portuguese                                                                          |
      | Ivory Coast                      | French                                                                              |
      | Kenya                            | Swahili and English                                                                 |
      | Lesotho                          | Sesotho, English, Xhosa and Phuthi                                                  |
      | Liberia                          | English                                                                             |
      | Libya                            | Arabic                                                                              |
      | Madagascar                       | Malagasy and French                                                                 |
      | Malawi                           | English                                                                             |
      | Mali                             | 13 national languages, such as Bambara                                              |
      | Mauritania                       | Arabic                                                                              |
      | Mauritius                        | English and French                                                                  |
      | Morocco                          | Arabic and Tamazight                                                                |
      | Mozambique                       | Portuguese                                                                          |
      | Namibia                          | English                                                                             |
      | Niger                            | Hausa                                                                               |
      | Nigeria                          | English                                                                             |
      | Republic of the Congo            | French                                                                              |
      | Rwanda                           | Kinyarwanda, English, French and Swahili                                            |
      | São Tomé and Príncipe            | Portuguese                                                                          |
      | Senegal                          | French                                                                              |
      | Seychelles                       | Seychellois Creole, English and French                                              |
      | Sierra Leone                     | English                                                                             |
      | Somalia                          | Somali and Arabic                                                                   |
      | South Africa                     | 12 official languages, such as Zulu, Xhosa, Afrikaans and English                   |
      | South Sudan                      | English                                                                             |
      | Sudan                            | Arabic and English                                                                  |
      | Tanzania                         | Swahili and English                                                                 |
      | Togo                             | French                                                                              |
      | Tunisia                          | Arabic                                                                              |
      | Uganda                           | English and Swahili                                                                 |
      | Zambia                           | English                                                                             |
      | Zimbabwe                         | 16 official languages, such as Shona, Ndebele and English                           |

  Scenario Outline: Each African country shows its religions by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of the main religion says these lines: "<key>"

    Examples:
      | name                             | key                                                                                                                                                                                                                                        |
      | Algeria                          | Islam 98.2%                                                                                                                                                                                                                                |
      | Angola                           | Catholicism 52.9%, Protestantism 31.8%; Protestantism 40.3%, Catholicism 34.8%; Cunene: Catholicism 72%; Lunda Norte: Protestantism 45%                                                                                                    |
      | Benin                            | Christianity 65.3%; Atlantique and Zou: Christianity 52.3%, Traditional religions 34.2%; Atakora, Kouffo and Mono: Traditional religions 52.8%, Christianity 26.7%; Alibori, Borgou and Donga: Islam 71.2%                                 |
      | Botswana                         | Christianity 86.5%                                                                                                                                                                                                                         |
      | Burkina Faso                     | Islam 79.1%; Islam 61.7%, Christianity 33%; Est: Christianity 43.3%, Islam 34.6%; Sud-Ouest: Traditional religions 48.1%, Christianity 30.1%                                                                                               |
      | Burundi                          | Catholicism 63.7%                                                                                                                                                                                                                          |
      | Cameroon                         | Christianity 69.2%                                                                                                                                                                                                                         |
      | Cape Verde                       | Catholicism 72.5%                                                                                                                                                                                                                          |
      | Central African Republic         | Christianity 73.2%                                                                                                                                                                                                                         |
      | Chad                             | Islam 58.4%                                                                                                                                                                                                                                |
      | Comoros                          | Islam 99.6%                                                                                                                                                                                                                                |
      | Democratic Republic of the Congo | Christianity 95.9%                                                                                                                                                                                                                         |
      | Djibouti                         | Islam 94%                                                                                                                                                                                                                                  |
      | Egypt                            | Islam 90%                                                                                                                                                                                                                                  |
      | Equatorial Guinea                | Christianity 88.7%                                                                                                                                                                                                                         |
      | Eritrea                          | Christianity 61.4%                                                                                                                                                                                                                         |
      | Eswatini                         | Protestantism 84.2%                                                                                                                                                                                                                        |
      | Ethiopia                         | Christianity 82.4%; Oromia and Benishangul-Gumuz: Christianity 48.2%, Islam 47.4%; Dire Dawa and Harari: Islam 70.2%, Christianity 29.5%; Afar and Somali: Islam 97.6%                                                                     |
      | Gabon                            | Christianity 80.2%                                                                                                                                                                                                                         |
      | Gambia                           | Islam 95.7%                                                                                                                                                                                                                                |
      | Guinea                           | Islam 96.5%; Nzérékoré: Islam 46.7%, Christianity 28.1%                                                                                                                                                                                    |
      | Guinea-Bissau                    | Islam 77.2%; Oio and Tombali: Islam 42.4%, Traditional religions 21.8%; Biombo and Cacheu: Traditional religions 36%, Christianity 30.5%; Bissau: Christianity 40.2%, Islam 34.2%; Bolama: Christianity 30.7%, Traditional religions 24.6% |
      | Ivory Coast                      | Islam 42.5%                                                                                                                                                                                                                                |
      | Kenya                            | Christianity 93.9%; Coast: Christianity 56.8%, Islam 36.9%; North Eastern: Islam 98.7%                                                                                                                                                     |
      | Lesotho                          | Christianity 92.1%                                                                                                                                                                                                                         |
      | Liberia                          | Protestantism 76.3%                                                                                                                                                                                                                        |
      | Libya                            | Islam 96.6%                                                                                                                                                                                                                                |
      | Madagascar                       | Christianity 85%                                                                                                                                                                                                                           |
      | Malawi                           | Christianity 82.8%; Southern Region: Christianity 70.3%, Islam 24.2%                                                                                                                                                                       |
      | Mali                             | Islam 96.4%                                                                                                                                                                                                                                |
      | Mauritania                       | Islam 100%                                                                                                                                                                                                                                 |
      | Mauritius                        | Hinduism 47.9%                                                                                                                                                                                                                             |
      | Morocco                          | Islam 99.7%                                                                                                                                                                                                                                |
      | Mozambique                       | Christianity 72.9%; Cabo Delgado and Niassa: Islam 55.3%, Christianity 38.1%; Nampula: Christianity 46.8%, Islam 39.7%                                                                                                                     |
      | Namibia                          | Christianity 87.9%                                                                                                                                                                                                                         |
      | Niger                            | Islam 99.3%                                                                                                                                                                                                                                |
      | Nigeria                          | Islam 53.5%                                                                                                                                                                                                                                |
      | Republic of the Congo            | Christianity 87.2%                                                                                                                                                                                                                         |
      | Rwanda                           | Christianity 92.8%                                                                                                                                                                                                                         |
      | São Tomé and Príncipe            | Christianity 81.1%                                                                                                                                                                                                                         |
      | Senegal                          | Islam 91%                                                                                                                                                                                                                                  |
      | Seychelles                       | Catholicism 61.3%                                                                                                                                                                                                                          |
      | Sierra Leone                     | Islam 83.2%; Eastern and Western: Islam 69.3%, Christianity 29.5%                                                                                                                                                                          |
      | Somalia                          | Islam 99.9%                                                                                                                                                                                                                                |
      | South Africa                     | Christianity 85.3%                                                                                                                                                                                                                         |
      | South Sudan                      | Christianity 60.5%                                                                                                                                                                                                                         |
      | Sudan                            | Islam 97%                                                                                                                                                                                                                                  |
      | Tanzania                         | Christianity 57%                                                                                                                                                                                                                           |
      | Togo                             | Christianity 49.2%                                                                                                                                                                                                                         |
      | Tunisia                          | Islam 99%                                                                                                                                                                                                                                  |
      | Uganda                           | Christianity 81.7%                                                                                                                                                                                                                         |
      | Zambia                           | Protestantism 74.5%                                                                                                                                                                                                                        |
      | Zimbabwe                         | Protestantism 69.2%                                                                                                                                                                                                                        |

  Scenario: Traditional religions have their own colour
    Given I am on the home page
    When I am learning "Benin"
    And I tap the card
    Then Atakora, Kouffo and Mono are striped in the colours of "Traditional religions" and "Christianity", with the stripes of traditional religions wider
    And I can tell both colours apart in the light and the dark theme

  Scenario: The African countries are in Spanish
    Given I have chosen "Español"
    When I am learning "Sudáfrica"
    Then I see the continent "África"
    And I see the capital "Pretoria"
    And I see the currency "Rand sudafricano (ZAR)"
    When I tap the card
    Then I see the names "Botsuana", "Esuatini", "Lesoto" and "Zimbabue" on the map

  Scenario: The search and the quiz include the African countries
    Given I am learning "Argentina"
    When I press the "Search" button
    And I type "nair"
    Then the only country I see is "Kenya"
    And the quiz can ask about the flag of "Kenya" too

  Scenario: Long names fit on a small phone
    Given the window is 320 pixels wide
    When I am learning "Democratic Republic of the Congo"
    Then I see the whole name
    And nothing scrolls sideways
