Feature: See the main religion of each country on a map
  As a person who wants to learn the flags of the world
  I want to see the main religion of each country, and of its parts where it changes
  So that I can compare how many people follow it in each place

  Background:
    Given I am on the home page

  Scenario Outline: The back of every card shows a map of the main religion
    When I am learning "<name>"
    And I tap the card
    Then below the map of peoples I see a map titled "Main religion"
    And the whole country has the colour of "<religion>"
    And I see "<name>" on the map, and "<religion> <share>" below it
    And I see no text below the map

    Examples:
      | name      | religion          | share |
      | Ireland   | Catholicism       | 69.1% |
      | Moldova   | Eastern Orthodoxy | 94.3% |
      | Denmark   | Lutheranism       | 69.8% |
      | Germany   | Christianity      | 46.3% |

  Scenario Outline: A country is split where its main religion changes
    When I am learning "<name>"
    And I tap the card
    Then each part has the colour of its main religion
    And I see these names on the map: "<parts>"

    Examples:
      | name                   | parts                                                                                                                 |
      | Albania                | Lezhë, Catholicism 74.4%; Rest of Albania, Islam 52.1%                                                                |
      | Bosnia and Herzegovina | Federation of B&H, Islam 71.3%; Republika Srpska, Eastern Orthodoxy 81.4%; Brčko District, Islam 42.9%                |
      | Bulgaria               | Kardzhali, Razgrad and Smolyan, Islam 53.1%; Rest of Bulgaria, Eastern Orthodoxy 65%                                  |
      | Ghana                  | Northern, Savannah and North East, Islam 65.1%; Rest of Ghana, Christianity 77.9%                                     |
      | Montenegro             | Gusinje, Plav, Rožaje and Ulcinj, Islam 86.4%; Rest of Montenegro, Eastern Orthodoxy 77.3%                            |
      | North Macedonia        | 21 municipalities, Islam 78.3%; Rest of North Macedonia, Christianity 79.6%                                           |
      | Romania                | Covasna and Harghita, Catholicism 49.2%; Rest of Romania, Eastern Orthodoxy 75.2%                                     |
      | Serbia                 | North Bačka, Catholicism 46.8%; Kosovo, Islam 93.5%; Rest of Serbia, Eastern Orthodoxy 82.3%                          |

  Scenario: The United Kingdom keeps its four nations
    When I am learning "United Kingdom"
    And I tap the card
    Then I see a map titled "Main religion"
    And I see these names on the map, each on its nation:
      | Nation           | Main religion | Share |
      | England          | Christianity  | 46.3% |
      | Northern Ireland | Christianity  | 79.7% |
      | Scotland         | Christianity  | 38.8% |
      | Wales            | Christianity  | 43.6% |
    And I see no text below the map

  Scenario: A country without a published figure shows only its religion
    When I am learning "Vatican City"
    And I tap the card
    Then I see "Vatican City" on the map, and "Catholicism" below it, without a percentage

  Scenario: A screen reader describes the map
    When I am learning "Bosnia and Herzegovina"
    And I tap the card
    Then a screen reader describes the map as "Map of the main religion of Bosnia and Herzegovina: Federation of B&H, Islam, 71.3%; Republika Srpska, Eastern Orthodoxy, 81.4%; Brčko District, Islam, 42.9%"

  Scenario: The map of religions is in Spanish
    Given I have chosen "Español"
    When I am learning "Rumanía"
    And I tap the card
    Then I see the title "Religión principal"
    And I see "Covasna y Harghita" on the map, and "Catolicismo 49,2 %" below it
    And I see "Resto de Rumanía" on the map, and "Cristianismo ortodoxo 75,2 %" below it

  Scenario: The map of religions follows the theme
    Given I am looking at the map of religions of "Bosnia and Herzegovina" with the light theme
    When I change to the dark theme
    Then the map of religions has dark colours
    And every name on it can still be read

  Scenario: The map of religions fits on a small phone
    Given I am looking at the map of religions of "Montenegro" on a phone 320 pixels wide
    Then I see the whole map inside the card
    And I can read every name on the map
    And the page doesn't scroll sideways

  Scenario: The map of religions is shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the Bosnia and Herzegovina card
    Then I see the map of religions
