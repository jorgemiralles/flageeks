Feature: See the peoples of each country on a map of languages
  As a person who wants to learn the flags of the world
  I want to see where each official language of a country is spoken
  So that I can understand that many countries are made of peoples with their own languages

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

  Scenario Outline: Every country shows its map of languages
    When I am learning "<name>"
    And I tap the card
    Then below the famous people I see a map titled "Peoples by language"
    And its key says "<key>"

    Examples:
      | name        | key                                                                     |
      | Switzerland | German; French; Italian; German and French; German, Romansh and Italian |
      | Belgium     | Dutch; French; Dutch and French; French and German                      |
      | Portugal    | Portuguese                                                              |
      | Ghana       | English                                                                 |
      | Malta       | Maltese and English                                                     |

  Scenario: A region where a language is official only in some towns is striped
    When I am learning "Finland"
    And I tap the card
    Then Åland has the colour of "Swedish"
    And Uusimaa, Southwest Finland and Ostrobothnia are striped in the colours of "Finnish" and "Swedish"
    And Lapland is striped in the colours of "Finnish" and "Sámi"

  Scenario: Russia shows its largest republics and groups the others
    When I am learning "Russia"
    And I tap the card
    Then the key says "Russian; Tatar; Bashkir; Chechen; Chuvash; Yakut; Languages of Dagestan; Languages of the other republics"
    And Crimea is not part of the map of Russia

  Scenario: A screen reader describes the map
    When I am learning "Switzerland"
    And I tap the card
    Then a screen reader describes the map as "Map of the official languages of Switzerland: German; French; Italian; German and French; German, Romansh and Italian"

  Scenario: The map of peoples is in Spanish
    Given I have chosen "Español"
    When I am learning "Suiza"
    And I tap the card
    Then I see the title "Pueblos por lengua"
    And the key says "Alemán; Francés; Italiano; Alemán y francés; Alemán, romanche e italiano"

  Scenario: The map of peoples follows the theme
    Given I am looking at the map of peoples of "Spain" with the light theme
    When I change to the dark theme
    Then the map of peoples has dark colours
    And the key can still be read

  Scenario: The map of peoples fits on a small phone
    Given I am looking at the map of peoples of "Russia" on a phone 320 pixels wide
    Then I see the whole map and its key inside the card
    And the page doesn't scroll sideways

  Scenario: The map of peoples is shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the Switzerland card
    Then I see the map of peoples
