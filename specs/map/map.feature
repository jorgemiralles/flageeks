Feature: See each country on a map
  As a person who wants to learn the flags of the world
  I want to see each country on a map with the countries around it
  So that I can connect its flag with its place in the world and its neighbours

  Scenario Outline: The back of each card shows the map with the names of the neighbours
    Given I am on the home page
    When I am learning "<name>"
    And I press the "See map" button
    Then I see the map of "<name>"
    And I see the names of "<name>" and its neighbours "<neighbours>" on the map
    And I do not see a list of the neighbours below the map
    And a screen reader describes the map as "Map of <name> and the surrounding area: <neighbours>"

    Examples:
      | name      | neighbours                                |
      | Argentina | Bolivia, Brazil, Chile, Paraguay, Uruguay |
      | Spain     | Andorra, France, Morocco, Portugal        |
      | Ghana     | Burkina Faso, Ivory Coast, Togo           |

  Scenario: The card turns over to the map and back to the flag
    Given I am learning "Spain"
    Then I see the flag of "Spain" and not its map
    When I press the "See map" button
    Then the card turns over
    And I see the map of "Spain" and not its flag
    When I press the "See flag" button
    Then the card turns back
    And I see the flag of "Spain" and not its map

  Scenario: The next country starts with its flag
    Given I am looking at the map of "Spain"
    When I move to the next country
    Then I see the flag of "Ghana" and not its map

  Scenario: The card doesn't turn when my device asks for less motion
    Given my device is set to reduce motion
    And I am learning "Spain"
    When I press the "See map" button
    Then I see the map of "Spain" at once, without the card turning

  Scenario: The card turns over with the keyboard
    Given I am learning "Spain"
    When I move the focus to the "See map" button and press Enter
    Then I see the map of "Spain"
    When I press Enter again
    Then I see the flag of "Spain"

  Scenario: The country stands out from its neighbours
    Given I am on the home page
    When I look at the map of "Spain"
    Then "Spain" has the strongest colour on the map
    And "Andorra", "France", "Morocco" and "Portugal" share a second colour
    And other land, such as "Algeria", has a third colour
    And the sea has a fourth colour

  Scenario: A country without land borders shows the nearest land
    Given I am on the home page
    When I look at the map of "Malta"
    Then I see the map of "Malta" with the nearest land around it
    And a screen reader describes the map as "Map of Malta and the surrounding area"

  Scenario: A tiny country is circled on its map
    Given I am on the home page
    When I look at the map of "Vatican City"
    Then I see a circle around "Vatican City" on the map
    And I see the name "Italy" on the map

  Scenario: The map follows the theme
    Given I am looking at the map of "Argentina" with the light theme
    When I change to the dark theme
    And I look at the map of "Argentina" again
    Then the map of "Argentina" has dark colours

  Scenario: The map fits on a small phone
    Given I am looking at the map of "Russia" on a phone 320 pixels wide
    Then I see the whole map inside the card
    And the names on the map are larger in proportion to it, so I can read them
    And the page doesn't scroll sideways
