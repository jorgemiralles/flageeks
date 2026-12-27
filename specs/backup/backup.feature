Feature: Keep my progress in a link
  As a person who wants to learn the flags of the world
  I want a link with my levels and my points inside
  So that I can get them back after deleting the app, or take them to another device

  Scenario: The menu offers to save and to restore my progress
    Given I am on the home page
    When I open the menu
    Then I see the section "Your progress" below "Settings"
    And I see the text "Keep a link with your flags and points, in case you delete the app or change devices."
    And I see the buttons "Save my progress" and "Restore my progress"

  Scenario: Saving my progress
    Given I know "Spain", I am learning "France" at level 2 and "Italy" at level 0, and I have 340 points
    When I press "Save my progress" in the menu
    Then I see a window with the title "Save my progress" and a link
    And I see the text "Keep this link in a safe place, such as your notes. It has the progress of Profile 1 until today: save a new one from time to time."
    When I press "Copy"
    Then the link is copied, and the button says "Copied"

  Scenario: Sharing the link
    Given my device can share links
    When I press "Save my progress" in the menu
    Then I also see a "Share" button
    When I press it
    Then I see the share window of my device, with the link

  Scenario: There is nothing to save
    Given I have never answered a flag
    When I press "Save my progress" in the menu
    Then I see the text "You don't have any progress to save yet."
    And I do not see a link

  Scenario: Opening the link restores my progress
    Given I have a link with 1 known flag, 2 that I am learning and 340 points
    And this device has no levels and no points
    When I open the link
    Then I see a window with the title "Restore my progress"
    And I see what the link has, "Known 1", "Learning 2" and "Total points 340", beside what this device has now
    And I see the text "The progress of Profile 1 will be replaced."
    When I press "Restore"
    Then I see the home page, with the focus on the "Your flags" button
    And the screen "Your flags" shows "1 Known" and "2 Learning"
    And the quiz shows "Total points: 340"
    And the address no longer has the code

  Scenario: Pasting the link in the menu
    Given I have copied a link with my progress
    When I press "Restore my progress" in the menu
    Then I see the text "Paste the link that you saved."
    When I paste the link and press "Continue"
    Then I see what the link has, beside what this device has now
    When I press "Restore"
    Then I see the home page with the levels of the link

  Scenario Outline: Changing my mind
    Given this device has 5 known flags
    And I have opened a link with 1 known flag
    When I <action>
    Then I still have 5 known flags

    Examples:
      | action                   |
      | press the "Close" button |
      | press the Escape key     |
      | press outside the window |

  Scenario Outline: The link isn't right
    When I <action>
    Then I see the text "This link doesn't have your progress. Copy it whole, and try again."
    And my progress doesn't change

    Examples:
      | action                                                    |
      | paste "https://example.com" and press "Continue"          |
      | paste half of my link and press "Continue"                |
      | open half of my link                                      |
      | press "Continue" without pasting anything                 |

  Scenario: The link works in another version of the app
    Given I have a link with a level for a flag that this version doesn't have
    When I restore it
    Then the levels of the other flags are restored

  Scenario: Opening the link while I use the app
    Given the app is open in a test
    When I open the link in the same window
    Then the test ends, and I see the home page with the window "Restore my progress"

  Scenario: The backup works without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the link
    And I press "Restore"
    Then I see the home page with the levels of the link

  Scenario: The backup works when nothing can be saved
    Given my browser does not allow the app to save data
    When I open the link and press "Restore"
    Then I see the levels of the link until I close the app

  Scenario: The backup is in Spanish
    Given the app is in Spanish
    When I open the menu
    Then I see the section "Tu progreso" with the buttons "Guardar mi progreso" and "Recuperar mi progreso"
    When I open a link with my progress
    Then I see "Aprendidas", "En progreso" and "Puntos totales", and the columns "Enlace" and "Aquí"

  Scenario: The backup works with the keyboard and with a screen reader
    Given I am on the menu
    When I move to "Restore my progress" with the Tab key and press Enter
    Then the focus is on the box to paste the link
    When I press Enter without pasting anything
    Then a screen reader says "This link doesn't have your progress. Copy it whole, and try again."
    When I press the Escape key
    Then the focus is on "Restore my progress"

  Scenario: The backup fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I open the menu
    Then I can reach the settings and the section "Tu progreso"
    And neither the menu nor the windows scroll sideways
