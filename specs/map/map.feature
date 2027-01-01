Feature: See each country on a map
  As a person who wants to learn the flags of the world
  I want to see each country on a map with the countries around it
  So that I can connect its flag with its place in the world and its neighbours

  Scenario Outline: The back of each card shows the map with the names of the neighbours
    Given I am on the home page
    When I am learning "<name>"
    And I tap the card
    Then I see the map of "<name>"
    And I see the names of "<name>" and its neighbours "<neighbours>" on the map
    And I do not see a list of the neighbours below the map
    And a screen reader describes the map as "Map of <name> and the surrounding area: <described>"

    Examples:
      | name      | neighbours                                | described                                                      |
      | Argentina | Bolivia, Brazil, Chile, Paraguay, Uruguay | Bolivia, Brazil, Chile, Paraguay, Uruguay                      |
      | Spain     | Andorra, France, Morocco, Portugal        | Andorra, France, Morocco, Portugal, Gibraltar (United Kingdom) |
      | Ghana     | Burkina Faso, Ivory Coast, Togo           | Burkina Faso, Ivory Coast, Togo                                |

  Scenario: The card turns over to the map and back to the flag
    Given I am learning "Spain"
    Then I see the flag of "Spain" and not its map
    And I do not see a button on the card
    When I tap the card
    Then the card turns over
    And I see the map of "Spain" and not its flag
    And I do not see a button on the card
    When I tap the card again
    Then the card turns back
    And I see the flag of "Spain" and not its map

  Scenario: Each side of the card is as tall as its contents
    Given I am learning "Spain"
    Then the front of the card ends just below the GDP per capita
    And the page ends just below the card
    When I tap the card
    Then the card grows to show the whole back
    When I tap the card again
    Then the front of the card ends just below the GDP per capita

  Scenario Outline: Tapping or clicking any part of the card turns it over
    Given I am learning "Argentina"
    When I <action> the <part> on the front
    Then I see the map of "Argentina"
    When I <action> the <back part> on the back
    Then I see the flag of "Argentina"

    Examples:
      | action | part                      | back part                 |
      | tap    | flag                      | map                       |
      | tap    | capital                   | photo of the president    |
      | click  | name                      | name                      |
      | click  | empty space at the bottom | empty space at the bottom |

  Scenario Outline: A hint below the card says how to turn it over
    Given the app is in <language>
    When I am learning "Argentina" on a device with <pointer>
    Then I see the hint "<hint>" below the card

    Examples:
      | language | pointer       | hint                                        |
      | English  | a touchscreen | Tap the card to turn it over                |
      | English  | a mouse       | Click the card to turn it over              |
      | Spanish  | a touchscreen | Toca la tarjeta para darle la vuelta        |
      | Spanish  | a mouse       | Haz clic en la tarjeta para darle la vuelta |

  Scenario: Swiping changes the country without turning the card
    Given I am learning "Argentina" on a touch screen
    When I swipe the card to the left
    Then I see the flag of "Spain" and not its map

  Scenario: A short swipe doesn't turn the card
    Given I am learning "Argentina" on a touch screen
    When I drag the card 30 pixels to the left and lift my finger
    Then the card goes back to its place
    And I see the flag of "Argentina" and not its map

  Scenario: The next country shows the same side of the card
    Given I am looking at the map of "Spain"
    When I move to the next country
    Then I see the map of "Ghana" and not its flag
    When I tap the card
    And I move to the previous country
    Then I see the flag of "Spain" and not its map

  Scenario: Learn always opens with a flag
    Given I am looking at the map of "Spain"
    When I go back to the home page
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the flag of "Spain" and not its map

  Scenario: The card doesn't turn when my device asks for less motion
    Given my device is set to reduce motion
    And I am learning "Spain"
    When I tap the card
    Then I see the map of "Spain" at once, without the card turning

  Scenario: The card turns over with the keyboard
    Given I am learning "Spain"
    When I press Tab until the focus reaches the card
    Then I see a "Back" button at the bottom of the card
    When I press Enter
    Then I see the map of "Spain"
    And I see a "Front" button at the bottom of the card
    When I press Enter again
    Then I see the flag of "Spain"
    When I press Tab
    Then I do not see a button on the card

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
