Feature: See how well I know each flag
  As a person who wants to learn the flags of the world
  I want the app to remember how well I answer each flag in the quiz, and to change it myself
  So that I can see which flags I know and which ones I still have to learn

  Scenario: The home page has a button to my flags
    When I open the home page
    Then I see the "Your flags" button below the "Quiz" button
    And I do not see how many flags I know

  Scenario: I start with all the flags new
    Given I have never answered a flag
    When I press the "Your flags" button
    Then I see "0 Known", "0 Learning" and "195 New"

  Scenario: A right answer raises the level of the flag
    Given I have never answered the flag of "Spain"
    When I answer it right in the quiz
    Then the flag of "Spain" has level 1 of 3
    And it is one of the flags that I am learning

  Scenario: I know a flag at level 3
    Given the flag of "Spain" has level 2 of 3
    When I answer it right in the quiz
    Then the flag of "Spain" has level 3 of 3
    And it is one of the flags that I know
    And the next tests don't use it

  Scenario Outline: The level goes down without a right answer
    Given the flag of "Spain" has level 2 of 3
    When the quiz asks for "Spain" and <event>
    Then the flag of "Spain" has level 1 of 3
    And it is one of the flags that I am learning

    Examples:
      | event             |
      | I answer wrong    |
      | the time runs out |

  Scenario: A new flag that I answer wrong is one that I am learning
    Given I have never answered the flag of "Spain"
    When I answer it wrong in the quiz
    Then the flag of "Spain" has level 0 of 3
    And it is one of the flags that I am learning
    When I answer it wrong again
    Then it still has level 0 of 3

  Scenario: Only the country of the question changes
    Given the quiz shows the flag of "Spain"
    When I press "Italy"
    Then the level of "Spain" goes down
    And the level of "Italy" stays the same

  Scenario: Both types of test change the same level
    Given the flag of "Spain" is new
    When I answer "Spain" right in "Name the country"
    And I answer "Spain" right in "Find the flag"
    Then the flag of "Spain" has level 2 of 3

  Scenario: Your flags sums up my flags
    Given I know 12 flags and I am learning 8
    When I press the "Your flags" button
    Then above the list I see "12 Known", "8 Learning" and "175 New"
    And I see a bar with a part for each group, as long as its number of flags

  Scenario: Your flags is up to date after a test
    Given I have never answered a flag
    When I answer 1 flag in the quiz
    And I press the "Home" button
    And I press the "Your flags" button
    Then I see "0 Known", "1 Learning" and "194 New"

  Scenario: Seeing all my flags
    Given I know "Spain", and I am learning "France" at level 2 and "Italy" at level 0
    When I press the "Your flags" button
    Then I see the title "Your flags"
    And I see the text "Answer a flag right in the quiz to raise its level. At level 3, you know it, and the quiz asks for it only if you choose so. Press a flag to choose its level yourself."
    And I see the groups "Learning · 2", "Known · 1" and "New · 192", in that order
    And "Italy" is before "France", because its level is lower
    And each flag has its name, and the flags that aren't new have their level as 3 dots
    When I press the "Home" button
    Then I see the home page
    And the focus is on the "Your flags" button

  Scenario: Groups without flags are not shown
    Given I have never answered a flag
    When I press the "Your flags" button
    Then I see the group "New · 195"
    And I do not see the groups "Learning" and "Known"

  Scenario: Collapsing and expanding a group
    Given I know "Spain", and I am learning "France" and "Italy"
    When I press the "Your flags" button
    Then all the groups are expanded, with an arrow that points down
    When I press the title "Learning · 2"
    Then I do not see the flags of "France" and "Italy"
    And I still see the title "Learning · 2", with an arrow that points to the right
    And I still see the flag of "Spain" in the group "Known · 1"
    When I press the title "Learning · 2" again
    Then I see the flags of "France" and "Italy"

  Scenario: The titles stay in their place
    Given I am on the screen "Your flags", at the top
    When I collapse all the groups
    Then the title of the first group is where it was
    And the titles of the other groups are right below it

  Scenario: The app keeps my groups until I open it again
    Given I have collapsed the group "New"
    When I press the "Home" button
    And I press the "Your flags" button
    Then the group "New" is still collapsed
    When I choose "Map" and then "List"
    Then the group "New" is still collapsed
    When I open the app again
    And I press the "Your flags" button
    Then all the groups are expanded

  Scenario: A flag that moves to a collapsed group
    Given I have collapsed the group "Known · 1"
    When I choose "Level 3: I know it" for "Italy", in the group "Learning"
    Then the group "Known · 2" is still collapsed
    And the focus is on its title
    And the screen doesn't jump

  Scenario: Collapsing a group works with the keyboard and with a screen reader
    Given I am on the screen "Your flags"
    When I move to the title "Learning · 2" with the Tab key
    Then a screen reader says that it is a heading and a button, and that it is expanded
    When I press Enter
    Then the focus is still on the title
    And a screen reader says that it is collapsed
    When I press the Tab key
    Then the focus is on the title of the next group

  Scenario: Choosing the level of a flag myself
    Given the flag of "Spain" is new
    When I press the "Your flags" button
    And I press the flag of "Spain"
    Then I see a window with the flag and the name of "Spain"
    And I see the text "How well do you know this flag?"
    And I see the options "New", "Level 0", "Level 1", "Level 2" and "Level 3: I know it"
    And "New" is marked as the current one, with a tick and not only with a colour
    When I press "Level 3: I know it"
    Then the window closes
    And "Spain" is in the group "Known · 1" with 3 full dots
    And the group "New" has 194 flags
    And above the list I see "1 Known", "0 Learning" and "194 New"

  Scenario: Making a flag new again
    Given the flag of "Spain" has level 2 of 3
    When I press the flag of "Spain" on the screen "Your flags"
    And I press "New"
    Then "Spain" is in the group "New", without dots

  Scenario: The quiz goes on from the level I choose
    Given I have chosen level 2 for "Spain"
    When I answer the flag of "Spain" right in the quiz
    Then the flag of "Spain" has level 3 of 3

  Scenario Outline: Closing the window without choosing
    Given the flag of "Spain" has level 2 of 3
    And I have pressed the flag of "Spain" on the screen "Your flags"
    When I <action>
    Then the window closes
    And the flag of "Spain" still has level 2 of 3

    Examples:
      | action                     |
      | press the "Close" button   |
      | press the Escape key       |
      | press outside the window   |

  Scenario: Changing several flags keeps my place
    Given I have scrolled down the screen "Your flags"
    When I choose another level for a flag
    Then the flag moves to its new group
    And the screen doesn't jump to the top

  Scenario: Choosing a level works with the keyboard
    Given I am on the screen "Your flags"
    When I move to the flag of "Spain" with the Tab key and press Enter
    Then the focus is on the current level
    When I move to another level with the Tab key and press Enter
    Then the window closes
    And the focus is on the flag of "Spain"

  Scenario: My levels are remembered
    Given the flag of "Spain" has level 2 of 3
    When I close the app and open it again
    Then the flag of "Spain" has level 2 of 3

  Scenario: The levels work when they cannot be saved
    Given my browser does not allow the app to save data
    When I answer 1 flag in the quiz
    And I press the "Home" button
    And I press the "Your flags" button
    Then I see "1 Learning"

  Scenario: My flags are in Spanish
    Given the app is in Spanish
    And I know 12 flags and I am learning 8
    When I open the home page
    Then I see the "Tus banderas" button
    When I press it
    Then I see "12 Aprendidas", "8 En progreso" and "175 Nuevas"
    And I see the names of the countries in Spanish
    And I see the text "Acierta una bandera en el test para subir su nivel. En el nivel 3, ya te la sabes y solo sale en el test si tú lo eliges. Pulsa una bandera para elegir tú su nivel."

  Scenario: Screen readers say the level of each flag
    Given the flag of "Spain" has level 2 of 3
    When I press the "Your flags" button
    Then a screen reader says "Your flags"
    And it describes the dots of "Spain" as "Level 2 of 3"

  Scenario: Learn shows my level of each flag
    Given the flag of "Spain" has level 2 of 3, and the flag of "Argentina" is new
    When I press the "Learn" button
    And I press the "Start" button
    Then I see a button with "New flag" below the name "Argentina"
    When I go to "Spain"
    Then the button says "Level 2" and shows 3 dots, 2 of them full
    And I do not see the button on the back of the card

  Scenario: Choosing the level in Learn
    Given I am learning "Spain", with level 2 of 3
    When I press the button "Level 2"
    Then I see the same window as on the screen "Your flags", with "Level 2" marked
    And the card doesn't turn over
    When I press "Level 3: I know it"
    Then the window closes, and I still see the front of the card of "Spain"
    And the button says "Level 3: I know it"
    And the focus is on that button
    When I go to the home page and press the "Your flags" button
    Then I see "1 Known"

  Scenario: The arrow keys don't change the country while I choose a level
    Given I am learning "Spain", and the window to choose its level is open
    When I press the right arrow key
    Then I still see the window of "Spain"
    When I close it
    Then I see the name "Spain"

  Scenario: Swiping from the level button changes the card
    Given I am learning "Argentina" on a phone
    When I swipe left with my finger on the button "New flag"
    Then I see the name "Spain"
    And the window to choose a level doesn't open

  Scenario: Choosing a level in Spanish
    Given the app is in Spanish
    When I press the flag of "España" on the screen "Tus banderas"
    Then I see the text "¿Te sabes esta bandera?"
    And I see the options "Nueva", "Nivel 0", "Nivel 1", "Nivel 2" and "Nivel 3: me la sé"
    When I go to Learn, to a country with a new flag
    Then the button says "Bandera nueva"

  Scenario: My flags work without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    And I press the "Your flags" button
    Then I see the flags and their levels

  Scenario: My flags fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I open the home page
    Then I see the "Aprender", "Jugar" and "Tus banderas" buttons and the version without scrolling
    When I press the "Tus banderas" button
    Then I see the whole bar and the 3 numbers
    And I see whole names, such as "Bosnia y Herzegovina"
    And neither page scrolls sideways
    When I press a flag
    Then I see the whole window, with its 5 options
