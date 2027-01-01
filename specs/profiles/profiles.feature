Feature: Profiles for several people on the same device
  As a person who shares a phone, a tablet or a computer
  I want a profile with my own flags and points
  So that the answers of other people don't change my progress

  Scenario: My progress is the first profile
    Given I used the app before it had profiles, and I know 12 flags and have 340 points
    When I open the home page
    Then I see a button with "Profile 1" in the top left corner of the window
    And the screen "Your flags" shows "12 Known"
    And the quiz shows "Total points: 340"

  Scenario: Adding a profile
    Given I use "Profile 1", with 12 known flags and 340 points
    When I press "Profile 1" on the home page
    Then I see a window with the title "Profiles"
    And I see "Profile 1" with "Known: 12 · Points: 340", marked with a tick and not only with a colour
    When I press "Add a profile"
    And I write "Ana" and press "Save"
    Then the window closes, and the button on the home page says "Ana"
    And the screen "Your flags" shows "0 Known", "0 Learning" and "195 New"
    And the quiz shows "Total points: 0"

  Scenario: Changing to another profile
    Given I use "Ana", and "Profile 1" has 12 known flags and 340 points
    When I press "Ana" on the home page
    And I press "Profile 1"
    Then the window closes, and the button on the home page says "Profile 1"
    And the screen "Your flags" shows "12 Known"
    And the quiz shows "Total points: 340"

  Scenario: Each profile has its own progress
    Given "Ana" and "Luis" are new profiles
    When I answer 1 flag right in the quiz as "Ana"
    And I change to "Luis"
    Then the screen "Your flags" shows "0 Learning", and the quiz shows "Total points: 0"
    When I change to "Ana"
    Then the screen "Your flags" shows "1 Learning", and the quiz shows "Total points: 10"

  Scenario: Learn and the quiz start again for each profile
    Given I have filtered the cards by "Africa" in Learn as "Ana"
    When I change to "Luis" and press the "Learn" button
    And I press the "Start" button
    Then I see the first flag that "Luis" doesn't know, without a filter

  Scenario: The settings are the same for all the profiles
    Given I use "Ana" with the "Dark" theme
    When I change to "Luis"
    Then I still see the dark theme

  Scenario: The app remembers the profile
    Given I have changed to "Ana"
    When I close the app and open it again
    Then the button on the home page says "Ana"

  Scenario: Choosing an avatar for a new profile
    Given I am on the home page
    When I press the button of the profile, and then "Add a profile"
    Then I see 25 avatars: the icon of a person, which is chosen, 11 animals, 6 different wizards, a witch, a dragon, a unicorn, a potion, a cauldron, a crystal ball and a spell book
    When I choose the fox, write "Ana" and press "Save"
    Then the button on the home page shows the fox and "Ana"
    When I press the button of the profile
    Then I see the fox beside "Ana" in the window "Profiles"

  Scenario: Changing the avatar of a profile
    Given I use "Ana", with the fox, 3 known flags and 90 points
    When I press "Ana" on the home page
    And I press "Edit Ana"
    Then I see the name "Ana", and the fox is chosen, marked with a thick border and a tick
    When I choose the owl and press "Save"
    Then the button on the home page shows the owl and "Ana"
    And "Ana" still has 3 known flags and 90 points

  Scenario: A profile without an avatar
    Given I have the profile "Luis" from before the app had avatars
    When I use "Luis"
    Then the button on the home page shows the icon of a person and "Luis"
    And "Luis" has the same flags and points as before

  Scenario: Going back to the icon of a person
    Given I use "Ana", with the fox
    When I press "Edit Ana", choose the icon of a person and press "Save"
    Then the button on the home page shows the icon of a person and "Ana"

  Scenario: Two profiles can have the same avatar
    Given there is a profile, "Ana", with the fox
    When I add the profile "Luis" with the fox
    Then the window "Profiles" shows the fox beside "Ana" and beside "Luis"

  Scenario Outline: Each wizard is different
    Given I use "Ana"
    When I press "Edit Ana", choose the <wizard> and press "Save"
    Then the button on the home page shows a wizard with <look>

    Examples:
      | wizard                    | look                                             |
      | wizard                    | a teal hat with dots and a red beard             |
      | wizard with a red hat     | a red hat with a moon and a black beard          |
      | wizard with a purple hat  | a purple hat with stripes and a blond beard      |
      | wizard with an orange hat | an orange hat with a patch and a white beard     |
      | wizard with a green hat   | a green hat with a feather and a brown beard     |
      | wizard with a pink hat    | a pink hat with dots and a blue beard with a tie |

  Scenario: The app remembers the avatar
    Given I use "Ana", with the fox
    When I close the app and open it again
    Then the button on the home page shows the fox and "Ana"

  Scenario: An avatar isn't changed until I save it
    Given I use "Ana", with the fox
    When I press "Edit Ana" and choose the owl
    And I press the "Close" button
    Then the button on the home page still shows the fox

  Scenario: Changing the name of a profile
    Given I use "Profile 1", with 12 known flags
    When I press "Profile 1" on the home page
    And I press "Edit Profile 1"
    And I write "Luis" and press "Save"
    Then the button on the home page says "Luis"
    And the screen "Your flags" shows "12 Known"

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
    Then "Luis" has the flags and the points of the link, and keeps its name and its avatar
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
    Then I can add a profile with an avatar and change to another one
    And I see the avatars of all the profiles

  Scenario: The profiles work when nothing can be saved
    Given my browser does not allow the app to save data
    When I add the profile "Ana" and answer 1 flag right
    And I change to "Profile 1" and back to "Ana"
    Then the screen "Your flags" shows "1 Learning" until I close the app

  Scenario: The profiles are in Spanish
    Given the app is in Spanish, and the first profile has no name yet
    When I open the home page
    Then the button in the corner says "Perfil 1"
    When I press it
    Then I see the title "Perfiles", and "Añadir un perfil" and "Editar Perfil 1"
    When I press "Editar Perfil 1"
    Then I see "Avatar" and "Nombre", and a screen reader calls the fox "Zorro"

  Scenario: The profiles work with the keyboard and with a screen reader
    Given I am on the home page
    When I move to the button of the profile with the Tab key
    Then a screen reader says "Profile: Ana"
    When I press Enter
    Then the focus is on the profile in use
    When I press the Escape key
    Then the focus is on the button of the profile

  Scenario: The avatars work with the keyboard and with a screen reader
    Given I use "Ana", with the fox
    When I press "Edit Ana"
    Then the focus is on the fox, and a screen reader says "Avatar" and "Fox"
    When I press the right arrow key
    Then the cat is chosen
    When I press Enter
    Then the window closes, and the button on the home page shows the cat

  Scenario: The avatars follow the theme
    Given I use the "Dark" theme
    When I press "Add a profile"
    Then I can tell every avatar from the background, and see which one is chosen

  Scenario: The profiles fit on a small phone
    Given the app is on a phone 320 pixels wide, and my profile has a name of 20 characters
    When I open the home page
    Then the button of the profile doesn't touch the menu button
    And it doesn't cover the title "Flageeks", even on a phone 568 pixels high
    And neither the page nor the window scrolls sideways
    And each avatar that I can choose is at least 44 pixels wide and high
