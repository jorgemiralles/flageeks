Feature: See the peoples of Spain on a map
  As a person who wants to learn the flags of the world
  I want to see where the peoples of Spain live
  So that I can understand that Spain is made of peoples with their own languages

  Background:
    Given I am on the home page

  Scenario: The back of the Spain card shows the peoples by language
    When I am learning "Spain"
    And I tap the card
    Then below the famous people I see a map titled "Peoples by language"
    And it colours these areas, with a key below the map:
      | People                              | Language | Area                                                   |
      | Basques                             | Basque   | Basque Country                                         |
      | Catalans, Valencians and Balearics  | Catalan  | Catalonia, Valencian Community and Balearic Islands    |
      | Galicians                           | Galician | Galicia                                                |
      | Spanish speakers                    | Spanish  | the rest of Spain                                      |
    And Navarre is striped in the colours of "Basques" and "Spanish speakers", with the key "Basques in the north of Navarre"
    And the Canary Islands are shown in a box in the bottom left corner

  Scenario: A screen reader describes the map
    When I am learning "Spain"
    And I tap the card
    Then a screen reader describes the map as "Map of the peoples of Spain by language: Basques in the Basque Country and the north of Navarre; Catalans, Valencians and Balearics in Catalonia, the Valencian Community and the Balearic Islands; Galicians in Galicia; Spanish speakers in the rest of Spain"

  Scenario: Other countries don't show the map of peoples
    When I am learning "Argentina"
    And I tap the card
    Then I do not see "Peoples by language"
    When I move to the next country
    And I tap the card
    Then I see "Peoples by language"
    When I move to the next country
    And I tap the card
    Then I do not see "Peoples by language"

  Scenario: The map of peoples is in Spanish
    Given I have chosen "Español"
    When I am learning "España"
    And I tap the card
    Then I see the title "Pueblos por lengua"
    And the key says "Vascos", "Catalanes, valencianos y baleares", "Gallegos", "Castellanohablantes" and "Vascos en el norte de Navarra"

  Scenario: The map of peoples follows the theme
    Given I am looking at the map of peoples of "Spain" with the light theme
    When I change to the dark theme
    Then the map of peoples has dark colours
    And the key can still be read

  Scenario: The map of peoples fits on a small phone
    Given I am looking at the map of peoples of "Spain" on a phone 320 pixels wide
    Then I see the whole map and its key inside the card
    And the page doesn't scroll sideways

  Scenario: The map of peoples is shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the Spain card
    Then I see the map of peoples
