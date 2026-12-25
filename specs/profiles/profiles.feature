Feature: Profiles for several people on the same device
  As a person who shares a phone, a tablet or a computer
  I want a profile with my own flags and points
  So that the answers of other people don't change my progress

  Scenario: My progress is the first profile
    Given I used the app before it had profiles, and I know 12 flags and have 340 points
    When I open the home page
    Then I see a button with "Profile 1" in the top left corner of the window
    And I see "12 Known"
    And the quiz shows "Total points: 340"

  Scenario: Adding a profile
    Given I use "Profile 1", with 12 known flags and 340 points
    When I press "Profile 1" on the home page
    Then I see a window with the title "Profiles"
    And I see "Profile 1" with "Known: 12 · Points: 340", marked with a tick and not only with a colour
    When I press "Add a profile"
    And I write "Ana" and press "Save"
    Then the window closes, and the button on the home page says "Ana"
    And I see "0 Known", "0 Learning" and "195 New"
    And the quiz shows "Total points: 0"

  Scenario: Changing to another profile
    Given I use "Ana", and "Profile 1" has 12 known flags and 340 points
    When I press "Ana" on the home page
    And I press "Profile 1"
    Then the window closes, and the button on the home page says "Profile 1"
    And I see "12 Known"
    And the quiz shows "Total points: 340"

  Scenario: Each profile has its own progress
    Given "Ana" and "Luis" are new profiles
    When I answer 1 flag right in the quiz as "Ana"
    And I change to "Luis"
    Then I see "0 Learning", and the quiz shows "Total points: 0"
    When I change to "Ana"
    Then I see "1 Learning", and the quiz shows "Total points: 10"

  Scenario: Learn and the quiz start again for each profile
    Given I have filtered the cards by "Africa" in Learn as "Ana"
    When I change to "Luis" and press the "Learn" button
    Then I see the first flag that "Luis" doesn't know, without a filter

  Scenario: The settings are the same for all the profiles
    Given I use "Ana" with the "Dark" theme
    When I change to "Luis"
    Then I still see the dark theme

  Scenario: The app remembers the profile
    Given I have changed to "Ana"
    When I close the app and open it again
    Then the button on the home page says "Ana"

  Scenario: Changing the name of a profile
    Given I use "Profile 1", with 12 known flags
    When I press "Profile 1" on the home page
    And I press "Rename Profile 1"
    And I write "Luis" and press "Save"
    Then the button on the home page says "Luis"
    And I see "12 Known"

  Scenario Outline: The name isn't right
    Given there is a profile called "Ana"
    When I add a profile with the name "<name>"
    Then I see the text "<error>"
    And no profile is added

    Examples:
      | name  | error                                      |
      |       | Write a name.                              |
      | ana   | There is already a profile with this name. |

  Scenario: Names are short
    When I write a name for a profile
    Then I can write up to 20 characters

  Scenario: Deleting a profile
    Given I use "Ana", with 3 known flags and 90 points, and there is another profile, "Luis"
    When I press "Ana" on the home page
    And I press "Delete Ana"
    Then I see "Known: 3 · Points: 90"
    And I see the text "The flags and the points of Ana will be deleted from this device. You can't undo it."
    When I press "Delete"
    Then the window closes, and the button on the home page says "Luis"
    And "Ana" is no longer in the window "Profiles"

  Scenario: The only profile can't be deleted
    Given there is only one profile
    When I open the window "Profiles"
    Then I do not see a button to delete it

  Scenario Outline: Changing my mind
    Given I use "Ana", and I have pressed "Delete Ana"
    When I <action>
    Then the window closes, and I still use "Ana" with the same flags and points

    Examples:
      | action                   |
      | press the "Close" button |
      | press the Escape key     |
      | press outside the window |

  Scenario: The link has the progress of the profile in use
    Given I use "Ana", and there is another profile, "Luis"
    When I save my progress in a link and change to "Luis"
    And I open the link
    Then I see the text "The progress of Luis will be replaced."
    When I press "Restore"
    Then "Luis" has the flags and the points of the link
    And "Ana" doesn't change

  Scenario: The app is open twice
    Given the app is open in two tabs, both with "Ana", and there is another profile, "Luis"
    When I change to "Luis" in one of them
    Then the other one goes on with "Ana"
    When I change back to "Ana" in the first tab, and delete it
    Then the other one goes to the home page of "Luis"

  Scenario: The profiles work without a connection
    Given the app has finished saving its files
    When I lose the connection and open the app
    Then I can add a profile and change to another one

  Scenario: The profiles work when nothing can be saved
    Given my browser does not allow the app to save data
    When I add the profile "Ana" and answer 1 flag right
    And I change to "Profile 1" and back to "Ana"
    Then I see "1 Learning" until I close the app

  Scenario: The profiles are in Spanish
    Given the app is in Spanish, and the first profile has no name yet
    When I open the home page
    Then the button in the corner says "Perfil 1"
    When I press it
    Then I see the title "Perfiles", and "Añadir un perfil" and "Cambiar el nombre de Perfil 1"

  Scenario: The profiles work with the keyboard and with a screen reader
    Given I am on the home page
    When I move to the button of the profile with the Tab key
    Then a screen reader says "Profile: Ana"
    When I press Enter
    Then the focus is on the profile in use
    When I press the Escape key
    Then the focus is on the button of the profile

  Scenario: The profiles fit on a small phone
    Given the app is on a phone 320 pixels wide, and my profile has a name of 20 characters
    When I open the home page
    Then the button of the profile doesn't touch the menu button
    And it doesn't cover the title "Flageeks", even on a phone 568 pixels high
    And neither the page nor the window scrolls sideways
