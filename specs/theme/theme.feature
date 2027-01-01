Feature: System, light and dark theme
  As a person who wants to learn the flags of the world
  I want to choose between the system, light and dark themes
  So that the app is comfortable to look at in any light

  Scenario: The theme picker offers three themes
    Given I am on the home page
    When I open the menu
    Then I see a "Theme" picker with the options "System", "Light" and "Dark"

  Scenario Outline: The system theme follows the device
    Given my device uses the <device> theme
    And I have never chosen a theme
    When I open the home page
    Then the "Theme" picker in the menu shows "System"
    And I see the <device> theme
    When my device changes to the <other> theme
    Then I see the <other> theme

    Examples:
      | device | other |
      | light  | dark  |
      | dark   | light |

  Scenario Outline: A chosen theme wins over the device theme and is remembered
    Given my device uses the <device> theme
    And I have never chosen a theme
    And I am on the menu screen
    When I choose the "<choice>" theme
    Then I see the <shown> theme
    When I open the home page again
    Then the "Theme" picker in the menu shows "<choice>"
    And I see the <shown> theme

    Examples:
      | device | choice | shown |
      | light  | Dark   | dark  |
      | dark   | Light  | light |

  Scenario: Going back to the system theme
    Given my device uses the light theme
    And I have chosen the "Dark" theme
    When I choose the "System" theme
    Then I see the light theme
    When I open the home page again
    Then the "Theme" picker in the menu shows "System"
    And I see the light theme

  Scenario: The theme can only be changed in the menu, and my choice stays while learning
    Given my device uses the light theme
    And I am on the home page
    Then I do not see the "Theme" picker
    When I open the menu
    And I choose the "Dark" theme
    And I press the "Home" button
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the name "Argentina"
    And I do not see the "Theme" picker
    And I see the dark theme
    When I press the next arrow
    Then I see the name "Spain"
    And I do not see the "Theme" picker

  Scenario: The theme can be changed when choices cannot be saved
    Given my device uses the light theme
    And my browser does not allow the app to save data
    And I am on the menu screen
    When I choose the "Dark" theme
    Then I see the dark theme
