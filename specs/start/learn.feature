Feature: Learn countries
  As a person who wants to learn the flags of the world
  I want to browse countries one at a time
  So that I can see each country's flag, name and key facts, and the year of the facts that change over time

  Background:
    Given the first available countries are, in order:
      | name      | capital      | population | census year |
      | Argentina | Buenos Aires | 45,892,285 | 2022        |
      | Spain     | Madrid       | 47,400,798 | 2021        |
      | Ghana     | Accra        | 30,832,019 | 2021        |
    And the last available country is "Vatican City"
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
    And I see the population "45,892,285"
    And I see the population source "2022 census"
    And I see the language "Spanish"
    And I see the main religion "Catholicism"
    And I see the currency "Argentine peso (ARS)"
    And I see the HDI "0.861" with the year "2025"
    And I see the GDP per capita "$14,944" with the year "2025"

  Scenario: Moving to the next country
    Given I am learning "Argentina"
    When I press the next arrow
    Then I see the name "Spain"
    And I see the capital "Madrid"
    And I see the population source "2021 census"

  Scenario Outline: Each country shows its language, main religion and currency
    Given I am on the home page
    When I am learning "<name>"
    Then I see the language "<language>"
    And I see the main religion "<religion>"
    And I see the currency "<currency>"

    Examples:
      | name      | language | religion     | currency             |
      | Argentina | Spanish  | Catholicism  | Argentine peso (ARS) |
      | Spain     | Spanish  | Catholicism  | Euro (EUR)           |
      | Ghana     | English  | Christianity | Ghanaian cedi (GHS)  |

  Scenario Outline: Each country shows its HDI and GDP per capita with their years
    Given I am on the home page
    When I am learning "<name>"
    Then I see the HDI "<hdi>" with the year "<hdi year>"
    And I see the GDP per capita "<gdp>" with the year "<gdp year>"

    Examples:
      | name      | hdi   | hdi year | gdp     | gdp year |
      | Argentina | 0.861 | 2025     | $14,944 | 2025     |
      | Spain     | 0.926 | 2025     | $38,690 | 2025     |
      | Ghana     | 0.640 | 2025     | $3,257  | 2025     |

  Scenario: Moving to the previous country
    Given I am learning "Spain"
    When I press the previous arrow
    Then I see the name "Argentina"

  Scenario: Next arrow wraps around after the last country
    Given I am learning "Vatican City"
    When I press the next arrow
    Then I see the name "Argentina"

  Scenario: Previous arrow wraps around before the first country
    Given I am learning "Argentina"
    When I press the previous arrow
    Then I see the name "Vatican City"

  Scenario: Keyboard arrows move between countries
    Given I am learning "Argentina"
    When I press the right arrow key
    Then I see the name "Spain"
    When I press the left arrow key
    Then I see the name "Argentina"

  Scenario: Going back to the home page
    Given I am learning "Spain"
    When I press the "Home" button
    Then I see the "Learn" button
    And I do not see the name "Spain"

  Scenario: Learning continues where I left it
    Given I am learning "Spain"
    When I press the "Home" button
    And I press the "Learn" button
    Then I see the name "Spain"
