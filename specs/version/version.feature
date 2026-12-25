Feature: Version of the app
  As a person who uses Flageeks
  I want to see the version of the app and the date it was updated
  So that I know whether I have the latest one

  Scenario Outline: The home page shows the version and its date
    Given the app is in <language>
    When I open the home page
    Then I see "<text>" at the bottom of the window

    Examples:
      | language | text                                                 |
      | English  | Version 0.26.0 · Updated December 25, 2026              |
      | Spanish  | Versión 0.26.0 · Actualizada el 25 de diciembre de 2026 |

  Scenario: The version changes language at once
    Given I am on the home page in English
    When I choose the language "Español" in the menu
    And I go back to the home page
    Then I see "Versión 0.26.0 · Actualizada el 25 de diciembre de 2026" at the bottom of the window

  Scenario Outline: The date is the same everywhere
    Given the app is in English
    And my device is in the time zone of <place>
    When I open the home page
    Then I see "Version 0.26.0 · Updated December 25, 2026"

    Examples:
      | place       |
      | Los Angeles |
      | Auckland    |

  Scenario: The version is only on the home page
    Given I am on the home page
    When I press the "Learn" button
    Then I do not see the version
    When I press the "Home" button
    Then I see the version
    When I open the menu
    Then I do not see the version

  Scenario: The version is shown without a connection
    Given I have opened the app once with a connection
    And I have no connection
    When I open the app again
    Then I see "Version 0.26.0 · Updated December 25, 2026"

  Scenario: The version is visible on a phone without scrolling
    Given I am on a phone, in the browser with its address bar or in the installed app
    When I open the home page
    Then I see the whole text of the version at the bottom of the window
    And the page doesn't scroll

  Scenario: The version fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I open the home page
    Then I see the whole text of the version, below the "Aprender" button
    And the page doesn't scroll sideways
