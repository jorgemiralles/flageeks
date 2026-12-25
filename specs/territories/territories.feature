Feature: See the territories of a country
  As a person who wants to learn the flags of the world
  I want to see which territories belong to a country, and find them on the maps
  So that I know what places such as French Guiana are, although they aren't countries

  Scenario: The back of the France card ends with its territories
    Given I am learning "France"
    When I tap the card
    Then I see the section "Territories" at the end of the card
    And I see "French Polynesia", "Martinique" and "New Caledonia", each with its own flag
    And below "With the flag of France" I see "French Guiana", "Guadeloupe", "Mayotte", "Réunion", "Saint Barthélemy", "Saint Martin", "Saint Pierre and Miquelon" and "Wallis and Futuna"

  Scenario Outline: Every other country with territories shows them too
    Given I am learning "<name>"
    When I tap the card
    Then I see these territories with their own flag: "<own flag>"
    And I see these territories with the flag of the country: "<same flag>"

    Examples:
      | name           | own flag                                                                                                                                                                                                       | same flag                                    |
      | Denmark        | Faroe Islands, Greenland                                                                                                                                                                                       |                                              |
      | Netherlands    | Aruba, Curaçao, Sint Maarten                                                                                                                                                                                   | Caribbean Netherlands                        |
      | United Kingdom | Anguilla, Bermuda, British Virgin Islands, Cayman Islands, Falkland Islands, Gibraltar, Guernsey, Isle of Man, Jersey, Montserrat, Pitcairn Islands, Turks and Caicos Islands | Saint Helena, Ascension and Tristan da Cunha |
      | United States  | American Samoa, Guam, Northern Mariana Islands, Puerto Rico, United States Virgin Islands                                                                                                                      |                                              |
      | Australia      | Christmas Island, Cocos (Keeling) Islands, Norfolk Island                                                                                                                                                      |                                              |
      | New Zealand    | Tokelau                                                                                                                                                                                                        |                                              |

  Scenario: A country without territories has no section
    Given I am learning "Argentina"
    When I tap the card
    Then I do not see the section "Territories"

  Scenario: A country whose territories all have a flag shows only one list
    Given I am learning "Denmark"
    When I tap the card
    Then I do not see "With the flag of Denmark"

  Scenario Outline: The maps name the territories that share a land border with the country
    Given the app is in <language>
    When I look at the map of "<name>"
    Then I see the name "<territory>" on the map
    And the territory has the colour of other land, not that of the neighbours
    And a screen reader describes the map as "<description>"

    Examples:
      | language | name     | territory                  | description                                                                                                                                                       |
      | English  | Brazil   | French Guiana (France)     | Map of Brazil and the surrounding area: Argentina, Bolivia, Colombia, Guyana, Paraguay, Peru, Suriname, Uruguay, Venezuela, French Guiana (France)                |
      | Spanish  | Brasil   | Guayana Francesa (Francia) | Mapa de Brasil y sus alrededores: Argentina, Bolivia, Colombia, Guyana, Paraguay, Perú, Surinam, Uruguay, Venezuela, Guayana Francesa (Francia)                   |
      | English  | Suriname | French Guiana (France)     | Map of Suriname and the surrounding area: Brazil, Guyana, French Guiana (France)                                                                                  |
      | English  | Spain    | Gibraltar (United Kingdom) | Map of Spain and the surrounding area: Andorra, France, Morocco, Portugal, Gibraltar (United Kingdom)                                                             |
      | English  | Canada   | Greenland (Denmark)        | Map of Canada and the surrounding area: United States, Greenland (Denmark)                                                                                        |

  Scenario Outline: The names of the territories link to Wikipedia
    Given the app is in <language>
    And I am looking at the back of the "<name>" card
    Then the name "<territory>" is a link to "<article>", which opens in a new tab

    Examples:
      | language | name          | territory        | article                                                       |
      | English  | France        | French Guiana    | https://en.wikipedia.org/wiki/French_Guiana                   |
      | English  | France        | Saint Martin     | https://en.wikipedia.org/wiki/Collectivity_of_Saint_Martin    |
      | Spanish  | Francia       | Guayana Francesa | https://es.wikipedia.org/wiki/Guayana_Francesa                |
      | Spanish  | Francia       | Guadalupe        | https://es.wikipedia.org/wiki/Guadalupe_(Francia)             |

  Scenario: Pressing a territory doesn't turn the card
    Given I am looking at the back of the "France" card
    When I press the name "French Guiana"
    Then its article opens in a new tab
    And I still see the back of the "France" card

  Scenario: Territories are in Spanish, in the order of their Spanish names
    Given the app is in Spanish
    And I am learning "Francia"
    When I tap the card
    Then I see the section "Territorios" with "Martinica", "Nueva Caledonia" and "Polinesia Francesa", in this order
    And below "Con la bandera de Francia" I see "Guadalupe", "Guayana Francesa", "Mayotte", "Reunión", "San Bartolomé", "San Martín", "San Pedro y Miquelón" and "Wallis y Futuna"

  Scenario: Territories aren't countries in the rest of the app
    Given I am on the home page
    Then Learn, the search and the quiz have the same 195 countries as before
    And searching for "French Guiana" finds no country

  Scenario: The flags of the territories are shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I look at the back of the "France" card
    Then I see the flags of "French Polynesia", "Martinique" and "New Caledonia"

  Scenario: Territories fit on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the back of the "United Kingdom" card
    Then I see each flag and name inside the card
    And the page doesn't scroll sideways
