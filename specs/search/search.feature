Feature: Search for a country
  As a person who wants to learn the flags of the world
  I want to search for a country by its name or its capital
  So that I can go straight to its card instead of passing all the others

  Background:
    Given there are 134 available countries
    And the app is in English

  Scenario: Searching for a country opens its card
    Given I am learning "Argentina"
    When I press the "Search" button
    And I type "ma"
    Then I see "14 countries"
    And I see these countries, each with its flag, in this order:
      | name            | capital            |
      | Madagascar      | Antananarivo       |
      | Malawi          | Lilongwe           |
      | Mali            | Bamako             |
      | Malta           | Valletta           |
      | Mauritania      | Nouakchott         |
      | Mauritius       | Port Louis         |
      | North Macedonia | Skopje             |
      | San Marino      | City of San Marino |
      | Ivory Coast     | Yamoussoukro       |
      | Lesotho         | Maseru             |
      | Morocco         | Rabat              |
      | Mozambique      | Maputo             |
      | Nicaragua       | Managua            |
      | Spain           | Madrid             |
    When I choose "Spain"
    Then the search closes
    And I see the front of the "Spain" card
    When I move to the next country
    Then I see the name "Ghana"

  Scenario: The search starts with every country in alphabetical order
    Given I am learning "Argentina"
    When I press the "Search" button
    Then I see an empty search box, ready to type in
    And I see "134 countries"
    And the first countries are "Albania", "Algeria" and "Andorra"
    And the last country is "Zimbabwe"

  Scenario Outline: Names and capitals are found in both languages, with or without accents
    Given the search is open
    When I type "<text>"
    Then the only country I see is "<name>"

    Examples:
      | text      | name           |
      | MADRID    | Spain          |
      | belgica   | Belgium        |
      | reykjavik | Iceland        |
      | londres   | United Kingdom |
      | kingdom   | United Kingdom |

  Scenario: Only the start of a word counts
    Given the search is open
    When I type "ro"
    Then I see only "Romania", "Dominica", whose capital is "Roseau", and "Italy", whose capital is "Rome", in this order

  Scenario: Nothing is found
    Given the search is open
    When I type "japan"
    Then I see "No countries found"
    And I see no countries
    When I press Enter
    Then the search is still open
    When I delete the text
    Then I see "134 countries"

  Scenario: Enter opens the first country found
    Given the search is open
    When I type "ma" and press Enter
    Then I see the front of the "Madagascar" card

  Scenario: Enter does nothing before I type
    Given the search is open
    When I press Enter
    Then the search is still open

  Scenario Outline: Closing the search keeps the country
    Given I am looking at the back of the "Spain" card
    When I press the "Search" button
    And I <close>
    Then I see the back of the "Spain" card

    Examples:
      | close                                  |
      | press the "Close" button               |
      | press the Escape key                   |
      | click outside the search on a computer |

  Scenario: A new search starts empty
    Given I searched for "ma" and closed the search
    When I press the "Search" button
    Then the search box is empty
    And I see "134 countries"

  Scenario: The arrow keys don't change the country while I search
    Given I am learning "Argentina"
    When I press the "Search" button
    And I type "ma"
    And I press the left arrow key
    And I press the "Close" button
    Then I see the name "Argentina"

  Scenario: A country chosen from the back of another card shows its front
    Given I am looking at the back of the "Spain" card, scrolled down
    When I search for "Malta" and choose it
    Then I see the front of the "Malta" card, from its top

  Scenario: The search is in Spanish
    Given the app is in Spanish
    And I am learning "Argentina"
    When I press the "Buscar" button
    Then I see "134 países"
    And the first countries are "Albania", "Alemania" and "Andorra"
    When I type "Spain"
    Then I see "1 país"
    And the only country I see is "España", with the capital "Madrid"
    When I type "japan"
    Then I see "No se ha encontrado ningún país"

  Scenario: The search is only on the Learn screen
    Given I am on the home page
    Then I do not see a "Search" button

  Scenario: The search fits on a small phone
    Given the window is 320 pixels wide
    When I open the search
    Then it fills the window
    And nothing scrolls sideways

  Scenario: Scrolling the list on a phone hides the keyboard
    Given the search is open on a phone, with the on-screen keyboard
    When I scroll the list with my finger
    Then the keyboard is hidden, and I can reach the last country

  Scenario: The search works with a screen reader
    Given I open the search with a screen reader
    Then the box is announced as "Country or capital"
    And each country is announced with its name and its capital
    When I type "ma"
    Then "14 countries" is announced

  Scenario: The search works without a connection
    Given I have opened the app before
    And I have no connection
    When I search for "ma"
    Then I see "14 countries", each with its flag
