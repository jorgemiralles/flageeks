Feature: Menu screen
  As a person who wants to learn the flags of the world
  I want a menu screen that holds the settings
  So that the home page stays simple and I can still change them when I need to

  Scenario Outline: The menu button is in the corner
    Given I am on the home page on a <device>
    Then I see a button with three horizontal lines in the top right corner of the window
    And I do not see the "Language", "Theme", "Sound" and "Timer" pickers

    Examples:
      | device   |
      | computer |
      | phone    |

  Scenario: The menu screen shows the settings
    Given I am on the home page in English
    When I press the menu button
    Then I see a screen with the title "Menu"
    And I see the "Settings" section with a "Language" picker, a "Theme" picker, a "Sound" picker and a "Timer" picker
    And I do not see the "Learn" button

  Scenario: The settings change the menu screen at once
    Given I am on the menu screen in English
    When I choose the language "Español"
    Then I see the title "Menú"
    And I see the "Ajustes" section with an "Idioma" picker, a "Tema" picker, a "Sonido" picker and a "Cronómetro" picker
    When I choose the "Oscuro" theme
    Then I see the dark theme
    And I am still on the menu screen

  Scenario: Going back to the home page
    Given I am on the menu screen
    When I press the "Home" button
    Then I see the "Learn" button and the menu button
    And I do not see the menu screen

  Scenario: The menu screen works with the keyboard
    Given I am on the home page
    When I move to the menu button with the Tab key and press Enter
    Then I see the menu screen
    And the focus is on the "Home" button
    When I press the Tab key
    Then the focus is on the language picker
    When I go back to the "Home" button and press Enter
    Then I see the home page
    And the focus is on the menu button

  Scenario: The menu opens only from the home page
    Given I am on the home page
    When I press the "Learn" button
    Then I do not see the menu button
    When I press the "Start" button
    Then I see the name "Argentina"
    And I do not see the menu button

  Scenario Outline: Screen readers know the menu button
    Given the app is in <language>
    When I am on the home page
    Then a screen reader finds a button called "<name>"

    Examples:
      | language | name |
      | English  | Menu |
      | Spanish  | Menú |

  Scenario: The menu screen fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I open the menu screen
    Then I see the four pickers whole
    And the page doesn't scroll sideways
