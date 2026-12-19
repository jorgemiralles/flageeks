Feature: Learn countries
  As a person who wants to learn the flags of the world
  I want to browse countries one at a time
  So that I can see each country's flag, name, capital and population, and the year of that population

  Background:
    Given the available countries are, in order:
      | name      | capital      | population | census year |
      | Argentina | Buenos Aires | 45,892,285 | 2022        |
      | Spain     | Madrid       | 47,400,798 | 2021        |
      | Ghana     | Accra        | 30,832,019 | 2021        |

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

  Scenario: Moving to the next country
    Given I am learning "Argentina"
    When I press the next arrow
    Then I see the name "Spain"
    And I see the capital "Madrid"
    And I see the population source "2021 census"

  Scenario: Moving to the previous country
    Given I am learning "Spain"
    When I press the previous arrow
    Then I see the name "Argentina"

  Scenario: Next arrow wraps around after the last country
    Given I am learning "Ghana"
    When I press the next arrow
    Then I see the name "Argentina"

  Scenario: Previous arrow wraps around before the first country
    Given I am learning "Argentina"
    When I press the previous arrow
    Then I see the name "Ghana"

  Scenario: Keyboard arrows move between countries
    Given I am learning "Argentina"
    When I press the right arrow key
    Then I see the name "Spain"
    When I press the left arrow key
    Then I see the name "Argentina"
