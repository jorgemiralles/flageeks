Feature: Settings menu
  As a person who wants to learn the flags of the world
  I want the settings behind a cog icon
  So that the home page stays simple and I can still change them when I need to

  Scenario Outline: The cog is easy to reach
    Given I am on the home page on a <device>
    Then I see a cog button <place>

    Examples:
      | device   | place                                 |
      | computer | to the right of the "Learn" button    |
      | phone    | in the top right corner of the window |

  Scenario: The settings open from the cog
    Given I am on the home page in English
    Then I see a cog button
    And I do not see the "Language" picker or the "Theme" picker
    When I press the cog button
    Then I see a menu with a "Language" picker and a "Theme" picker

  Scenario: The menu stays open while I change settings
    Given I am on the home page in English
    And I have opened the settings
    When I choose the language "Español"
    Then I still see the menu, with an "Idioma" picker and a "Tema" picker
    When I choose the "Oscuro" theme
    Then I still see the menu
    And I see the dark theme

  Scenario Outline: Closing the menu
    Given I am on the home page
    And I have opened the settings
    When I <action>
    Then I do not see the menu
    And I am still on the home page

    Examples:
      | action                      |
      | press the cog button again  |
      | press outside the menu      |
      | press the Escape key        |

  Scenario: The settings work with the keyboard
    Given I am on the home page
    When I move to the cog button with the Tab key and press Enter
    Then I see the menu
    When I press the Tab key
    Then the focus is on the language picker
    When I press the Escape key
    Then I do not see the menu
    And the focus is on the cog button

  Scenario: The settings are only on the home page
    Given I am on the home page
    And I have opened the settings
    When I press the "Learn" button
    Then I see the name "Argentina"
    And I do not see the cog button or the menu
    When I press the "Home" button
    Then I see the cog button
    And I do not see the menu

  Scenario Outline: Screen readers know the cog button
    Given the app is in <language>
    When I am on the home page
    Then a screen reader finds a button called "<name>", and says whether its menu is open

    Examples:
      | language | name     |
      | English  | Settings |
      | Spanish  | Ajustes  |

  Scenario: The menu fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I open the settings
    Then I see the whole menu
    And the page doesn't scroll sideways
