Feature: Learn the countries of Oceania
  As a person who wants to learn the flags of the world
  I want to find every Oceanian country in Learn
  So that I can learn the flags and key facts of the whole continent, from Australia to Vanuatu

  Scenario: The Oceanian countries follow the Asian ones in alphabetical order
    Given I am learning "Yemen"
    When I press the next arrow until I see "Argentina"
    Then I see these names, in order:
      | Australia            |
      | Fiji                 |
      | Kiribati             |
      | Marshall Islands     |
      | Micronesia           |
      | Nauru                |
      | New Zealand          |
      | Palau                |
      | Papua New Guinea     |
      | Samoa                |
      | Solomon Islands      |
      | Tonga                |
      | Tuvalu               |
      | Vanuatu              |
    And I have seen 195 different countries in the whole app

  Scenario: Every Oceanian country shows its continent
    Given I am learning "Yemen"
    When I press the next arrow until I have seen every country from "Australia" to "Vanuatu"
    Then I see the continent "Oceania" in each one

  Scenario Outline: Each Oceanian country shows its flag, capital and population
    Given I am on the home page
    When I am learning "<name>"
    Then I see the flag of "<name>"
    And I see the capital "<capital>"
    And I see the population "<population>" with "<source>" below it

    Examples:
      | name             | capital      | population | source      |
      | Australia        | Canberra     | 25,422,788 | 2021 census |
      | Fiji             | Suva         | 884,887    | 2017 census |
      | Kiribati         | Tarawa       | 119,438    | 2024 census |
      | Marshall Islands | Majuro       | 42,418     | 2021 census |
      | Micronesia       | Palikir      | 75,817     | 2023 census |
      | Nauru            | Yaren        | 11,680     | 2021 census |
      | New Zealand      | Wellington   | 4,993,923  | 2023 census |
      | Palau            | Ngerulmud    | 16,766     | 2021 census |
      | Papua New Guinea | Port Moresby | 10,185,363 | 2024 census |
      | Samoa            | Apia         | 205,557    | 2021 census |
      | Solomon Islands  | Honiara      | 720,956    | 2019 census |
      | Tonga            | Nukuʻalofa   | 100,179    | 2021 census |
      | Tuvalu           | Funafuti     | 10,643     | 2022 census |
      | Vanuatu          | Port Vila    | 300,019    | 2020 census |

  Scenario Outline: Each Oceanian country shows its languages, main religion and currency
    Given I am on the home page
    When I am learning "<name>"
    Then I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"

    Examples:
      | name             | language                                  | religion      | currency                     |
      | Australia        | English                                   | Christianity  | Australian dollar (AUD)      |
      | Fiji             | English, Fijian, Hindi                    | Christianity  | Fijian dollar (FJD)          |
      | Kiribati         | English, Gilbertese                       | Catholicism   | Australian dollar (AUD)      |
      | Marshall Islands | Marshallese, English                      | Protestantism | United States dollar (USD)   |
      | Micronesia       | English                                   | Catholicism   | United States dollar (USD)   |
      | Nauru            | Nauruan, English                          | Protestantism | Australian dollar (AUD)      |
      | New Zealand      | English, Māori, New Zealand Sign Language | Christianity  | New Zealand dollar (NZD)     |
      | Palau            | Palauan, English                          | Christianity  | United States dollar (USD)   |
      | Papua New Guinea | English, Tok Pisin, Hiri Motu             | Protestantism | Papua New Guinean kina (PGK) |
      | Samoa            | Samoan, English                           | Protestantism | Samoan tālā (WST)            |
      | Solomon Islands  | English                                   | Protestantism | Solomon Islands dollar (SBD) |
      | Tonga            | Tongan, English                           | Protestantism | Tongan paʻanga (TOP)         |
      | Tuvalu           | Tuvaluan, English                         | Protestantism | Australian dollar (AUD)      |
      | Vanuatu          | Bislama, English, French                  | Protestantism | Vanuatu vatu (VUV)           |

  Scenario Outline: Each Oceanian country shows its HDI and GDP per capita with their years
    Given I am on the home page
    When I am learning "<name>"
    Then I see the HDI "<hdi>" with the year "<hdi year>"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name             | hdi   | hdi year | gdp     | gdp year |
      | Australia        | 0.961 | 2025     | $65,369 | 2025     |
      | Fiji             | 0.764 | 2025     | $6,617  | 2025     |
      | Kiribati         | 0.672 | 2025     | $2,804  | 2025     |
      | Marshall Islands | 0.720 | 2025     | $8,356  | 2025     |
      | Micronesia       | 0.619 | 2025     | $4,526  | 2025     |
      | Nauru            | 0.693 | 2025     | $14,640 | 2025     |
      | New Zealand      | 0.941 | 2025     | $49,591 | 2025     |
      | Palau            | 0.818 | 2025     | $19,910 | 2025     |
      | Papua New Guinea | 0.590 | 2025     | $3,076  | 2025     |
      | Samoa            | 0.730 | 2025     | $5,873  | 2025     |
      | Solomon Islands  | 0.598 | 2025     | $2,086  | 2025     |
      | Tonga            | 0.775 | 2025     | $6,593  | 2025     |
      | Tuvalu           | 0.695 | 2025     | $7,399  | 2025     |
      | Vanuatu          | 0.617 | 2025     | $4,009  | 2025     |

  Scenario Outline: The back of each Oceanian card shows the country and its neighbours on a map
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the map of "<name>" with the names of these neighbours: "<neighbours>"

    Examples:
      | name             | neighbours |
      | Papua New Guinea | Indonesia  |

  Scenario: A country without land borders is alone on its map
    Given I am on the home page
    When I am learning "Fiji"
    And I tap the card
    Then I see its islands on the map, without the names of other countries
    And the same happens in "Australia", "Kiribati", "Marshall Islands", "Micronesia", "Nauru", "New Zealand", "Palau", "Samoa", "Solomon Islands", "Tonga", "Tuvalu" and "Vanuatu"

  Scenario: The islands across the 180th meridian are on the map together
    Given I am on the home page
    When I am learning "Fiji"
    And I tap the card
    Then I see the islands on both sides of the meridian in their place, without a gap or a line

  Scenario Outline: The back of each Oceanian card shows who governs the country
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the head of state "<head of state>"
    And I see the head of government "<head of government>"

    Examples:
      | name             | head of state                                             | head of government                         |
      | Australia        | King Charles III                                          | Prime Minister Anthony Albanese            |
      | Fiji             | President Naiqama Lalabalavu                              | Prime Minister Sitiveni Rabuka             |
      | Kiribati         | none apart                                                | President Taneti Maamau                    |
      | Marshall Islands | none apart                                                | President Hilda Heine                      |
      | Micronesia       | none apart                                                | President Wesley Simina                    |
      | Nauru            | none apart                                                | President David Adeang                     |
      | New Zealand      | King Charles III                                          | Caretaker Prime Minister Christopher Luxon |
      | Palau            | none apart                                                | President Surangel Whipps Jr.              |
      | Papua New Guinea | King Charles III                                          | Prime Minister James Marape                |
      | Samoa            | O le Ao o le Malo Tuimalealiʻifano Vaʻaletoʻa Sualauvi II | Prime Minister Laʻauli Leuatea Schmidt     |
      | Solomon Islands  | King Charles III                                          | Prime Minister Matthew Wale                |
      | Tonga            | King Tupou VI                                             | Prime Minister Fatafehi Fakafānua          |
      | Tuvalu           | King Charles III                                          | Prime Minister Feleti Teo                  |
      | Vanuatu          | President Nikenike Vurobaravu                             | Prime Minister Jotham Napat                |

  Scenario Outline: The back of each Oceanian card shows its famous people
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the sportsperson "<sportsperson>", the movie star "<movie star>" and the famous person "<famous person>"
    And I see no label for a role with nobody

    Examples:
      | name             | sportsperson    | movie star    | famous person         |
      | Australia        | Cathy Freeman   | Hugh Jackman  | Steve Irwin           |
      | Fiji             | Waisale Serevi  | nobody        | Lala Sukuna           |
      | Kiribati         | nobody          | nobody        | Anote Tong            |
      | Marshall Islands | nobody          | nobody        | Kathy Jetn̄il-Kijiner |
      | Micronesia       | nobody          | nobody        | Tosiwo Nakayama       |
      | Nauru            | Marcus Stephen  | nobody        | Hammer DeRoburt       |
      | New Zealand      | Jonah Lomu      | Russell Crowe | Edmund Hillary        |
      | Palau            | nobody          | nobody        | Haruo Remeliik        |
      | Papua New Guinea | nobody          | nobody        | Michael Somare        |
      | Samoa            | David Tua       | nobody        | Albert Wendt          |
      | Solomon Islands  | Benjamin Totori | nobody        | Jacob C. Vouza        |
      | Tonga            | Pita Taufatofua | nobody        | Sālote Tupou III      |
      | Tuvalu           | Etimoni Timuani | nobody        | Enele Sopoaga         |
      | Vanuatu          | nobody          | Mungau Dain   | Ralph Regenvanu       |

  Scenario Outline: Each Oceanian country shows its official languages by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of peoples by language says these lines: "<key>"

    Examples:
      | name             | key                                                                                   |
      | Australia        | English                                                                               |
      | Fiji             | English, Fijian and Hindi                                                             |
      | Kiribati         | English and Gilbertese                                                                |
      | Marshall Islands | Marshallese and English                                                               |
      | Micronesia       | Chuukese and English; Kosraean and English; Pohnpeian and English; Yapese and English |
      | Nauru            | Nauruan and English                                                                   |
      | New Zealand      | English, Māori and New Zealand Sign Language                                          |
      | Palau            | Palauan and English                                                                   |
      | Papua New Guinea | English, Tok Pisin and Hiri Motu                                                      |
      | Samoa            | Samoan and English                                                                    |
      | Solomon Islands  | English                                                                               |
      | Tonga            | Tongan and English                                                                    |
      | Tuvalu           | Tuvaluan and English                                                                  |
      | Vanuatu          | Bislama, English and French                                                           |

  Scenario Outline: Each Oceanian country shows its religions by region
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then the key of the map of the main religion says these lines: "<key>"

    Examples:
      | name             | key                                                                                                          |
      | Australia        | Christianity 43.9%                                                                                           |
      | Fiji             | Christianity 69.2%, Hinduism 24%                                                                             |
      | Kiribati         | Catholicism 58.9%, Protestantism 21.2%                                                                       |
      | Marshall Islands | Protestantism 79.9%                                                                                          |
      | Micronesia       | Catholicism 52.6%                                                                                            |
      | Nauru            | Protestantism 55.5%                                                                                          |
      | New Zealand      | Christianity 32.3%                                                                                           |
      | Palau            | Christianity 78.7%                                                                                           |
      | Papua New Guinea | Protestantism 64.3%, Catholicism 26%                                                                         |
      | Samoa            | Protestantism 54.9%                                                                                          |
      | Solomon Islands  | Protestantism 79.5%; Choiseul, Guadalcanal, Makira-Ulawa and Malaita: Protestantism 63.4%, Catholicism 28.1% |
      | Tonga            | Protestantism 52.3%                                                                                          |
      | Tuvalu           | Protestantism 86%                                                                                            |
      | Vanuatu          | Protestantism 75.1%                                                                                          |

  Scenario: The Oceanian countries are in Spanish
    Given I have chosen "Español"
    When I am learning "Nueva Zelanda"
    Then I see the continent "Oceanía"
    And I see the language "Inglés, maorí, lengua de señas neozelandesa"
    And I see the currency "Dólar neozelandés (NZD)"
    When I tap the card
    Then I see the head of state "Carlos III"

  Scenario: The search, the filter and the quiz include the Oceanian countries
    Given I am learning "Argentina"
    When I press the "Search" button
    Then I see the continent "Oceania"
    When I type "suv"
    Then the only country I see is "Fiji"
    And the quiz can ask about the flag of "Fiji" too

  Scenario: Long names fit on a small phone
    Given the window is 320 pixels wide
    When I am learning "Papua New Guinea"
    Then I see the whole name
    And nothing scrolls sideways
