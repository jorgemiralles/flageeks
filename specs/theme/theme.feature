Feature: System, light and dark theme
  As a person who wants to learn the flags of the world
  I want to choose between the system, light and dark themes
  So that the app is comfortable to look at in any light

  Scenario: The theme picker offers three themes
    Given I am on the home page
    Then I see a "Theme" picker with the options "System", "Light" and "Dark"

  Scenario Outline: The first visit uses the system theme
    Given my device uses the <device> theme
    And I have never chosen a theme
    When I open the home page
    Then the "Theme" picker shows "System"
    And I see the <device> theme

    Examples:
      | device |
      | light  |
      | dark   |

  Scenario Outline: A chosen theme wins over the device theme
    Given my device uses the <device> theme
    And I am on the home page
    When I choose the "<choice>" theme
    Then I see the <shown> theme

    Examples:
      | device | choice | shown |
      | light  | Dark   | dark  |
      | dark   | Light  | light |

  Scenario: The system theme follows the device when it changes
    Given my device uses the light theme
    And I am on the home page with the "System" theme
    When my device changes to the dark theme
    Then I see the dark theme

  Scenario: Going back to the system theme
    Given my device uses the light theme
    And I have chosen the "Dark" theme
    When I choose the "System" theme
    Then I see the light theme
    When I open the home page again
    Then the "Theme" picker shows "System"
    And I see the light theme

  Scenario: My choice is remembered on the next visit
    Given my device uses the light theme
    And I have chosen the "Dark" theme
    When I open the home page again
    Then the "Theme" picker shows "Dark"
    And I see the dark theme

  Scenario: The theme picker is only on the home page
    Given I am on the home page
    When I press the "Learn" button
    Then I see the name "Argentina"
    And I do not see the "Theme" picker
    When I press the next arrow
    Then I see the name "Spain"
    And I do not see the "Theme" picker

  Scenario: My choice stays while learning
    Given my device uses the light theme
    And I am on the home page
    When I choose the "Dark" theme
    And I press the "Learn" button
    Then I see the name "Argentina"
    And I see the dark theme

  Scenario: The theme can be changed when choices cannot be saved
    Given my device uses the light theme
    And my browser does not allow the app to save data
    And I am on the home page
    When I choose the "Dark" theme
    Then I see the dark theme
