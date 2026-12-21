Feature: See the main religion of each nation of the United Kingdom on a map
  As a person who wants to learn the flags of the world
  I want to see the main religion of each nation of the United Kingdom
  So that I can compare how many people follow it in each nation

  Background:
    Given I am on the home page

  Scenario: The back of the United Kingdom card shows the main religion of each nation
    When I am learning "United Kingdom"
    And I tap the card
    Then below the famous people I see a map titled "Main religion by nation"
    And each nation is coloured by its main religion
    And I see these names on the map, each on its nation:
      | Nation           | Main religion | Share |
      | England          | Christianity  | 46.3% |
      | Northern Ireland | Christianity  | 79.7% |
      | Scotland         | Christianity  | 38.8% |
      | Wales            | Christianity  | 43.6% |
    And Ireland is drawn as other land, without a name
    And below the map I read "Share of the population of each nation, from the censuses of 2021, and of 2022 in Scotland."

  Scenario: A screen reader describes the map
    When I am learning "United Kingdom"
    And I tap the card
    Then a screen reader describes the map as "Map of the main religion of each nation of the United Kingdom: England, Christianity, 46.3%; Northern Ireland, Christianity, 79.7%; Scotland, Christianity, 38.8%; Wales, Christianity, 43.6%"

  Scenario: Other countries don't show the map of religions
    When I am learning "Ukraine"
    And I tap the card
    Then I do not see "Main religion by nation"
    When I move to the next country
    And I tap the card
    Then I see "Main religion by nation"
    When I move to the next country
    And I tap the card
    Then I do not see "Main religion by nation"

  Scenario: The map of religions is in Spanish
    Given I have chosen "Español"
    When I am learning "Reino Unido"
    And I tap the card
    Then I see the title "Religión principal por nación"
    And the map has the names "Inglaterra", "Irlanda del Norte", "Escocia" and "Gales"
    And each one has "Cristianismo" and its share, such as "46,3 %" for "Inglaterra"
    And below the map I read "Porcentaje de la población de cada nación, según los censos de 2021, y de 2022 en Escocia."

  Scenario: The map of religions follows the theme
    Given I am looking at the map of religions of "United Kingdom" with the light theme
    When I change to the dark theme
    Then the map of religions has dark colours
    And every name on it can still be read

  Scenario: The map of religions fits on a small phone
    Given I am looking at the map of religions of "United Kingdom" on a phone 320 pixels wide
    Then I see the whole map inside the card
    And I can read every name on the map
    And the page doesn't scroll sideways

  Scenario: The map of religions is shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the United Kingdom card
    Then I see the map of religions
