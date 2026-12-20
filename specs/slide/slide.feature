Feature: Slide between countries
  As a person who wants to learn the flags of the world
  I want the country cards to slide left and right, and to swipe them with my finger
  So that moving between countries feels natural and I can see which way I am going

  Background:
    Given there are many available countries
    And the first two are "Argentina" and "Spain"
    And the last one is "Vatican City"

  Scenario Outline: The cards slide in the direction I move
    Given I am learning "<current>"
    When I press the <control>
    Then the "<current>" card slides out to the <out>
    And the "<new>" card slides in from the <in>

    Examples:
      | current   | control         | out   | in    | new       |
      | Argentina | next arrow      | left  | right | Spain     |
      | Spain     | previous arrow  | right | left  | Argentina |
      | Argentina | right arrow key | left  | right | Spain     |
      | Spain     | left arrow key  | right | left  | Argentina |

  Scenario: Swiping left shows the next country
    Given I am learning "Argentina" on a touch screen
    When I swipe the card to the left
    Then the "Argentina" card slides out to the left
    And the "Spain" card slides in from the right

  Scenario: Swiping right shows the previous country
    Given I am learning "Spain" on a touch screen
    When I swipe the card to the right
    Then the "Spain" card slides out to the right
    And the "Argentina" card slides in from the left

  Scenario: Swiping wraps around at both ends
    Given I am learning "Argentina" on a touch screen
    When I swipe the card to the right
    Then I see the name "Vatican City"
    When I swipe the card to the left
    Then I see the name "Argentina"

  Scenario: The card follows my finger
    Given I am learning "Argentina" on a touch screen
    When I drag the card 30 pixels to the left without lifting my finger
    Then the card is 30 pixels to the left of its place
    And I see the name "Argentina"

  Scenario: A short swipe doesn't change the country
    Given I am learning "Argentina" on a touch screen
    When I drag the card 30 pixels to the left and lift my finger
    Then the card goes back to its place
    And I see the name "Argentina"

  Scenario: Scrolling up or down doesn't change the country
    Given I am learning "Argentina" on a touch screen
    When I move my finger 200 pixels up and 60 pixels to the left on the card
    Then the card stays in its place
    And I see the name "Argentina"

  Scenario: Moving again doesn't wait for the slide to end
    Given I am learning "Vatican City"
    When I press the next arrow twice quickly
    Then I see the name "Spain"
    And I see only one card when the slide ends

  Scenario: Opening Learn doesn't slide the card
    Given I am on the home page
    When I press the "Learn" button
    Then the "Argentina" card appears in its place without sliding

  Scenario: The cards don't slide when my device asks for less motion
    Given my device is set to reduce motion
    And I am learning "Argentina"
    When I press the next arrow
    Then the "Spain" card appears in its place without sliding

  Scenario Outline: The arrows are hidden only on phones
    Given I am on a <device>
    When I am learning "Argentina"
    Then I <arrows> the previous and next arrows

    Examples:
      | device                         | arrows    |
      | phone held upright             | don't see |
      | phone held sideways            | don't see |
      | tablet                         | see       |
      | desktop computer               | see       |
      | desktop computer, small window | see       |

  Scenario: Screen readers can still use the arrows on a phone
    Given I am learning "Argentina" on a phone with a screen reader
    When I activate the "Next country" button
    Then I see the name "Spain"

  Scenario: The arrows appear on a phone when I reach them with a keyboard
    Given I am learning "Argentina" on a phone with a keyboard connected
    When I move the focus to the "Next country" button
    Then I see the next arrow
