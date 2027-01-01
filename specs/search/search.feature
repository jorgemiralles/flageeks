Feature: Search for a country
  As a person who wants to learn the flags of the world
  I want to search for a country by its name or its capital, and to see only the cards of the continents that I choose
  So that I can go straight to a card, or learn some continents at a time

  Background:
    Given there are 195 available countries
    And the app is in English

  Scenario: Searching for a country opens its card
    Given I am learning "Argentina"
    When I press the "Search" button
    And I type "ma"
    Then I see "20 countries"
    And I see these countries, each with its flag, in this order:
      | name             | capital            |
      | Madagascar       | Antananarivo       |
      | Malawi           | Lilongwe           |
      | Malaysia         | Kuala Lumpur       |
      | Maldives         | Malé               |
      | Mali             | Bamako             |
      | Malta            | Valletta           |
      | Marshall Islands | Majuro             |
      | Mauritania       | Nouakchott         |
      | Mauritius        | Port Louis         |
      | North Macedonia  | Skopje             |
      | San Marino       | City of San Marino |
      | Bahrain          | Manama             |
      | Ivory Coast      | Yamoussoukro       |
      | Lesotho          | Maseru             |
      | Morocco          | Rabat              |
      | Mozambique       | Maputo             |
      | Nicaragua        | Managua            |
      | Oman             | Muscat             |
      | Philippines      | Manila             |
      | Spain            | Madrid             |
    When I choose "Spain"
    Then the search closes
    And I see the front of the "Spain" card
    When I move to the next country
    Then I see the name "Ghana"

  Scenario: The search starts with every country in alphabetical order
    Given I am learning "Argentina"
    When I press the "Search" button
    Then I see an empty search box, ready to type in
    And I see "195 countries"
    And the first countries are "Afghanistan", "Albania" and "Algeria"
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
    When I type "atlantis"
    Then I see "No countries found"
    And I see no countries
    When I press Enter
    Then the search is still open
    When I delete the text
    Then I see "195 countries"

  Scenario: Enter opens the first country found
    Given the search is open
    When I type "ma" and press Enter
    Then I see the front of the "Madagascar" card

  Scenario: Enter does nothing before I type
    Given the search is open
    When I press Enter
    Then the search is still open

  Scenario Outline: Seeing only the countries of a continent
    Given the search is open
    Then I see the continents "All", "Africa", "Asia", "Europe", "North America", "Oceania" and "South America", in this order
    And "All" is chosen
    When I choose the continent "<continent>"
    Then I see "<count>"
    And the first country is "<first>"
    And the last country is "<last>"

    Examples:
      | continent     | count         | first               | last          |
      | Africa        | 54 countries  | Algeria             | Zimbabwe      |
      | Asia          | 47 countries  | Afghanistan         | Yemen         |
      | Europe        | 45 countries  | Albania             | Vatican City  |
      | North America | 23 countries  | Antigua and Barbuda | United States |
      | Oceania       | 14 countries  | Australia           | Vanuatu       |
      | South America | 12 countries  | Argentina           | Venezuela     |
      | All           | 195 countries | Afghanistan         | Zimbabwe      |

  Scenario: The continent and the text work together
    Given the search is open
    When I type "ma"
    And I choose the continent "Europe"
    Then I see "4 countries"
    And I see only "Malta", "North Macedonia", "San Marino" and "Spain", in this order
    When I also choose the continent "Oceania"
    Then I see "5 countries"
    And I see only "Malta", "Marshall Islands", "North Macedonia", "San Marino" and "Spain", in this order
    When I choose the continent "All", and then "South America"
    Then I see "No countries found"
    And the search box still says "ma"
    When I choose the continent "All"
    Then I see "20 countries"

  Scenario: Enter opens the first country found in the continent
    Given the search is open
    When I choose the continent "Europe"
    And I type "ma" and press Enter
    Then I see the front of the "Malta" card

  Scenario: The cards are only those of the chosen continent
    Given I am learning "Argentina"
    When I press the "Search" button
    And I choose the continent "Europe"
    And I choose "Spain"
    Then I see the front of the "Spain" card
    And I see the filter "Europe" above the card
    When I move to the next country
    Then I see the name "Albania"
    When I move to the previous country 2 times
    Then I see the name "Vatican City"

  Scenario: Closing the search without choosing a country also filters the cards
    Given I am looking at the back of the "Argentina" card
    When I press the "Search" button
    And I choose the continent "Africa"
    And I press the "Close" button
    Then I see the front of the "Ghana" card
    And I see the filter "Africa" above the card

  Scenario: The country stays when it is in the chosen continent
    Given I am looking at the back of the "Spain" card
    When I press the "Search" button
    And I choose the continent "Europe"
    And I press the "Close" button
    Then I see the back of the "Spain" card
    And I see the filter "Europe" above the card

  Scenario: The text doesn't filter the cards
    Given I am learning "Argentina"
    When I press the "Search" button
    And I type "ma"
    And I press the "Close" button
    Then I see the name "Argentina"
    And I see no filter above the card
    When I move to the next country
    Then I see the name "Spain"

  Scenario: Removing the filter
    Given I am learning "Spain", with the cards of "Europe"
    When I press the filter "Europe" above the card
    Then I see the name "Spain"
    And I see no filter above the card
    When I move to the next country
    Then I see the name "Ghana"

  Scenario: Choosing all the continents again
    Given I am learning "Spain", with the cards of "Europe"
    When I press the "Search" button
    And I choose the continent "All"
    And I press the "Close" button
    Then I see the name "Spain"
    And I see no filter above the card

  Scenario: The filter stays until I open the app again
    Given I am learning "Spain", with the cards of "Europe"
    When I go to the home page
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the name "Spain"
    And I see the filter "Europe" above the card
    When I open the app again
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the name "Argentina"
    And I see no filter above the card

  Scenario: Choosing a continent with the keyboard
    Given the search is open
    When I move from the empty search box to the continents with the Tab key
    And I move to "Africa" with the Tab key and press the Space key
    Then the continent "Africa" is chosen
    And I see "54 countries"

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

  Scenario: A new search starts with an empty box and the same continent
    Given I searched for "ma" in "Europe" and closed the search
    When I press the "Search" button
    Then the search box is empty
    And the continent "Europe" is chosen
    And I see "45 countries"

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
    Then I see "195 países"
    And the first countries are "Afganistán", "Albania" and "Alemania"
    And I see the continents "Todos", "África", "América del Norte", "América del Sur", "Asia", "Europa" and "Oceanía", in this order
    When I type "Japan"
    Then I see "1 país"
    And the only country I see is "Japón", with the capital "Tokio"
    When I type "atlantis"
    Then I see "No se ha encontrado ningún país"
    When I delete the text
    And I choose the continent "América del Norte" and close the search
    Then I see the filter "América del Norte" above the card

  Scenario: The search is only on the Learn screen
    Given I am on the home page
    Then I do not see a "Search" button

  Scenario: The search fits on a small phone
    Given the window is 320 pixels wide
    When I open the search
    Then it fills the window
    And I see all the continents without scrolling
    And nothing scrolls sideways
    When I choose the continent "North America" and close the search
    Then I see the filter "North America" in the same row as the "Home" and "Search" buttons

  Scenario: Scrolling the list on a phone hides the keyboard
    Given the search is open on a phone, with the on-screen keyboard
    When I scroll the list with my finger
    Then the keyboard is hidden, and I can reach the last country

  Scenario: The search works with a screen reader
    Given I open the search with a screen reader
    Then the box is announced as "Country or capital"
    And each country is announced with its name and its capital
    And the continents are announced as a group called "Continent", and each one says whether it is chosen
    When I type "ma"
    Then "20 countries" is announced
    When I choose the continent "Europe" and close the search
    Then the filter is announced as the button "Europe: show all the countries"

  Scenario: The search works without a connection
    Given I have opened the app before
    And I have no connection
    When I search for "ma"
    Then I see "20 countries", each with its flag
