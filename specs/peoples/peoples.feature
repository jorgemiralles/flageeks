Feature: See the peoples of Spain on two maps
  As a person who wants to learn the flags of the world
  I want to see where the peoples of Spain live
  So that I can understand that Spain is made of peoples with their own languages and regions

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

  Scenario: The back of the Spain card shows the regional peoples
    When I am learning "Spain"
    And I tap the card
    Then below the map of peoples by language I see a map titled "Regional peoples"
    And I see these names on the map, each on its region:
      | Andalusians     |
      | Aragonese       |
      | Asturians       |
      | Balearics       |
      | Basques         |
      | Canary Islanders |
      | Cantabrians     |
      | Castilians      |
      | Catalans        |
      | Extremadurans   |
      | Galicians       |
      | Leonese         |
      | Murcians        |
      | Navarrese       |
      | Riojans         |
      | Valencians      |
    And two regions next to each other never have the same colour

  Scenario: A screen reader describes both maps
    When I am learning "Spain"
    And I tap the card
    Then a screen reader describes the first map as "Map of the peoples of Spain by language: Basques in the Basque Country and the north of Navarre; Catalans, Valencians and Balearics in Catalonia, the Valencian Community and the Balearic Islands; Galicians in Galicia; Spanish speakers in the rest of Spain"
    And it describes the second map as "Map of the regional peoples of Spain: Andalusians, Aragonese, Asturians, Balearics, Basques, Canary Islanders, Cantabrians, Castilians, Catalans, Extremadurans, Galicians, Leonese, Murcians, Navarrese, Riojans and Valencians"

  Scenario: Other countries don't show the maps of peoples
    When I am learning "Argentina"
    And I tap the card
    Then I do not see "Peoples by language" or "Regional peoples"
    When I move to the next country
    And I tap the card
    Then I see "Peoples by language" and "Regional peoples"
    When I move to the next country
    And I tap the card
    Then I do not see "Peoples by language" or "Regional peoples"

  Scenario: The maps of peoples are in Spanish
    Given I have chosen "Español"
    When I am learning "España"
    And I tap the card
    Then I see the titles "Pueblos por lengua" and "Pueblos de cada región"
    And the key of the first map says "Vascos", "Catalanes, valencianos y baleares", "Gallegos", "Castellanohablantes" and "Vascos en el norte de Navarra"
    And the second map has names such as "Andaluces", "Canarios" and "Leoneses"

  Scenario: The maps of peoples follow the theme
    Given I am looking at the maps of peoples of "Spain" with the light theme
    When I change to the dark theme
    Then the maps of peoples have dark colours
    And every name and the key can still be read

  Scenario: The maps of peoples fit on a small phone
    Given I am looking at the maps of peoples of "Spain" on a phone 320 pixels wide
    Then I see both whole maps inside the card
    And I can read every name on the map of regional peoples
    And the page doesn't scroll sideways

  Scenario: The maps of peoples are shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the Spain card
    Then I see both maps of peoples
