Feature: Learn countries
  As a person who wants to learn the flags of the world
  I want to browse the countries that I don't know yet, one at a time
  So that I can see each country's flag, name and key facts, and the year of the facts that change over time

  Background:
    Given the first available countries are, in order:
      | name      | capital      | population | census year |
      | Argentina | Buenos Aires | 45,892,285 | 2022        |
      | Spain     | Madrid       | 47,400,798 | 2021        |
      | Ghana     | Accra        | 30,832,019 | 2021        |
    And the last available country is "Zimbabwe"
    And their continents are:
      | name      | continent     |
      | Argentina | South America |
      | Spain     | Europe        |
      | Ghana     | Africa        |
    And their languages, religions and currencies are:
      | name      | language | main religion | currency             |
      | Argentina | Spanish  | Catholicism   | Argentine peso (ARS) |
      | Spain     | Spanish  | Catholicism   | Euro (EUR)           |
      | Ghana     | English  | Christianity  | Ghanaian cedi (GHS)  |
    And their development figures are:
      | name      | HDI   | HDI year | GDP per capita | GDP year |
      | Argentina | 0.861 | 2025     | $14,944        | 2025     |
      | Spain     | 0.926 | 2025     | $38,690        | 2025     |
      | Ghana     | 0.640 | 2025     | $3,257         | 2025     |

  Scenario: The home page offers a way to start learning
    Given I am on the home page
    Then I see a "Learn" button

  Scenario: Opening Learn shows the first country
    Given I am on the home page
    When I press the "Learn" button
    Then I see the flag of "Argentina"
    And I see the name "Argentina"
    And I see the capital "Buenos Aires"
    And I see the continent "South America"
    And I see the population "45,892,285"
    And I see the population source "2022 census"
    And I see the language "Spanish"
    And I see the main religion "Catholicism"
    And I see the currency "Argentine peso (ARS)"
    And I see the HDI "0.861" with the year "2025"
    And I see the GDP per capita "$14,944" with the year "2025"

  Scenario Outline: Each country shows its facts
    Given I am on the home page
    When I press the "Learn" button
    And I press the next arrow until I see the name "<name>"
    Then I see the capital "<capital>"
    And I see the continent "<continent>"
    And I see the population "<population>"
    And I see the population source "<source>"
    And I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"
    And I see the HDI "<hdi>" with the year "<hdi year>"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name  | continent | capital | population | source      | language | religion     | currency            | hdi   | hdi year | gdp     | gdp year |
      | Spain | Europe    | Madrid  | 47,400,798 | 2021 census | Spanish  | Catholicism  | Euro (EUR)          | 0.926 | 2025     | $38,690 | 2025     |
      | Ghana | Africa    | Accra   | 30,832,019 | 2021 census | English  | Christianity | Ghanaian cedi (GHS) | 0.640 | 2025     | $3,257  | 2025     |

  Scenario: The arrows wrap around at both ends
    Given I am learning "Argentina"
    When I press the previous arrow
    Then I see the name "Zimbabwe"
    When I press the next arrow
    Then I see the name "Argentina"

  Scenario: The flag of another country is never shown
    Given I am learning "Argentina" on a slow connection
    When I press the next arrow
    And the flag of "Spain" hasn't loaded yet
    Then I see the name "Spain"
    And I see an empty frame instead of the flag of "Argentina"
    When the flag of "Spain" has loaded
    Then I see the flag of "Spain"

  Scenario: The next flag is ready before I move
    Given I am learning "Argentina"
    And the app has had time to load the flags of "Spain" and "Zimbabwe"
    When I press the next arrow
    Then I see the flag of "Spain" at once

  Scenario: Keyboard arrows move between countries
    Given I am learning "Argentina"
    When I press the right arrow key
    Then I see the name "Spain"
    When I press the left arrow key
    Then I see the name "Argentina"

  Scenario: The Home and Search buttons are icons with a name
    Given I am learning "Argentina"
    Then I see a house and a magnifying glass above the card, without text
    And a screen reader calls them "Home" and "Search"
    When I use the app in Spanish
    Then a screen reader calls them "Inicio" and "Buscar"

  Scenario: Going home and coming back to the same country
    Given I am learning "Spain"
    When I press the "Home" button
    Then I see the "Learn" button
    And I do not see the name "Spain"
    When I press the "Learn" button
    Then I see the name "Spain"

  Scenario: Learn leaves out the countries that I know
    Given I know the flag of "Spain", because it has level 3 of 3
    When I press the "Learn" button
    Then I see the name "Argentina"
    When I press the next arrow
    Then I see the name "Ghana"
    When I press the previous arrow
    Then I see the name "Argentina"

  Scenario: Learn opens at the first country that I don't know
    Given I know the flags of "Argentina" and "Spain"
    When I press the "Learn" button
    Then I see the name "Ghana"

  Scenario: A country that I get to know stays until I move
    Given I am learning "Spain"
    When I choose "Level 3: I know it" for "Spain"
    Then I still see the card of "Spain"
    When I press the next arrow
    Then I see the name "Ghana"
    When I press the previous arrow
    Then I see the name "Argentina"

  Scenario: Coming back to Learn after getting to know the country in the quiz
    Given I am learning "Spain", with level 2 of 3
    When I go to the home page and answer the flag of "Spain" right in the quiz
    And I open Learn again
    Then I see the name "Ghana"

  Scenario: A country that I no longer know comes back to Learn
    Given I know the flag of "Spain"
    When I choose "Level 2" for "Spain" on the screen "Your flags"
    And I press the "Learn" button
    And I press the next arrow
    Then I see the name "Spain"

  Scenario: Seeing a country that I know with the search
    Given I know the flag of "Spain"
    When I search for "Spain" in Learn and choose it
    Then I see the card of "Spain", with the button "Level 3: I know it"
    When I press the next arrow
    Then I see the name "Ghana"

  Scenario: The countries of a continent that I know are left out too
    Given I know the flag of "Ghana"
    And I am learning "Argentina"
    When I choose the continent "Africa" in the search and close it
    Then I see the first country of "Africa" that I don't know
    And the arrows only go through the countries of "Africa" that I don't know

  Scenario: Only one country left
    Given I know all the flags except that of "Spain"
    When I press the "Learn" button
    Then I see the name "Spain"
    When I press the next arrow
    Then I still see the name "Spain"

  Scenario Outline: I know all the countries
    Given the app is in <language>
    And I know all the flags
    When I press the "<learn>" button
    Then I see the text "<text>"
    And I do not see a card or the arrows
    And I see the "<search>" button

    Examples:
      | language | learn    | search | text                                                                                        |
      | English  | Learn    | Search | You know all the flags! To practise one again, lower its level in Your flags.               |
      | Spanish  | Aprender | Buscar | ¡Ya te sabes todas las banderas! Para volver a practicar una, baja su nivel en Tus banderas. |

  Scenario: I know all the countries of a continent
    Given I know all the flags of "South America"
    And I am learning "Spain"
    When I choose the continent "South America" in the search and close it
    Then I see the text "You know all the flags of South America! To practise one again, lower its level in Your flags."
    When I press the filter "South America" above the text
    Then I see the card of a country that I don't know
