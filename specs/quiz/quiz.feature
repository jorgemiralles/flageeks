Feature: Guess the country of a flag
  As a person who wants to learn the flags of the world
  I want a quiz that shows me a random flag and four possible countries
  So that I can check which flags I already know

  Scenario: The home page offers the quiz
    Given I am on the home page
    Then I see a "Quiz" button below the "Learn" button

  Scenario: The quiz shows a flag and four countries
    Given I am on the home page
    When I press the "Quiz" button
    Then I see the question "Which country has this flag?"
    And I see the flag of one of the 47 countries
    And I see 4 buttons with the names of 4 different countries
    And one of them is the country of the flag
    And I do not see the "Next flag" button

  Scenario: Choosing the right country
    Given the quiz shows the flag of "Spain"
    And the options are "Ghana", "Spain", "Italy" and "Norway"
    When I press "Spain"
    Then "Spain" is marked as right, with a tick and not only with a colour
    And I see the text "Correct! This is the flag of Spain."
    And I see the "Next flag" button

  Scenario: Choosing a wrong country shows the right one
    Given the quiz shows the flag of "Spain"
    And the options are "Ghana", "Spain", "Italy" and "Norway"
    When I press "Italy"
    Then "Italy" is marked as wrong, with a cross and not only with a colour
    And "Spain" is marked as right
    And I see the text "Not this one. This is the flag of Spain."
    And I see the "Next flag" button

  Scenario: Each flag can be answered only once
    Given the quiz shows the flag of "Spain"
    And I have pressed "Italy"
    When I press "Spain"
    Then "Italy" is still marked as wrong
    And I still see the text "Not this one. This is the flag of Spain."

  Scenario: A right answer has a cheerful sound
    Given the quiz shows the flag of "Spain"
    When I press "Spain"
    Then I hear three short wooden notes at once, each one higher than the one before

  Scenario: A wrong answer has a different sound
    Given the quiz shows the flag of "Spain"
    When I press "Italy"
    Then I hear two short wooden notes at once, the second lower than the first
    And they are lower than the last note of a right answer

  Scenario: Only the answers have a sound
    Given I am on the home page
    When I press the "Quiz" button
    Then I hear nothing
    When I press a country
    Then I hear its sound once
    When I press the "Next flag" button
    Then I hear nothing

  Scenario: Turning the sounds off is remembered
    Given I have never changed the sound
    When I open the menu
    Then I see a "Sound" picker with the options "On" and "Off"
    And it shows "On"
    When I choose "Off"
    And I open the home page again
    Then the "Sound" picker in the menu shows "Off"
    When I press the "Home" button
    And I press the "Quiz" button
    And I press a country
    Then I hear nothing
    And I see whether it was right or wrong

  Scenario: Turning the sounds on again
    Given I have turned the sound off
    When I choose "On" in the "Sound" picker in the menu
    And I go to the quiz and press a country
    Then I hear the sound of a right or a wrong answer

  Scenario: The sounds can be turned off when choices cannot be saved
    Given my browser does not allow the app to save data
    When I choose "Off" in the "Sound" picker in the menu
    And I go to the quiz and press a country
    Then I hear nothing

  Scenario: The sounds work without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    And I press the "Quiz" button
    And I press a country
    Then I hear the sound of a right or a wrong answer

  Scenario: The quiz works when it cannot play sounds
    Given my browser does not allow the app to play sounds
    And the quiz shows the flag of "Spain"
    When I press "Italy"
    Then I hear nothing
    And I see the text "Not this one. This is the flag of Spain."
    And I see the "Next flag" button

  Scenario: Going on to another flag
    Given the quiz shows the flag of "Spain"
    And I have pressed "Spain"
    When I press the "Next flag" button
    Then I see the flag of a country other than "Spain"
    And I see 4 countries, and none of them is marked
    And I do not see the "Next flag" button

  Scenario: Flags and options are random
    Given I am on the home page
    When I press the "Quiz" button
    And I answer 20 flags
    Then the flags don't follow the order of Learn
    And the right country isn't always in the same place

  Scenario: Going home and coming back starts with a new flag
    Given the quiz shows the flag of "Spain"
    And I have pressed "Italy"
    When I press the "Home" button
    Then I see the "Learn" button and the "Quiz" button
    And I do not see the quiz
    When I press the "Quiz" button
    Then I see the flag of a country other than "Spain"
    And none of the 4 countries is marked

  Scenario: The quiz doesn't change my country in Learn
    Given I am learning "Spain"
    When I press the "Home" button
    And I press the "Quiz" button
    And I answer a flag
    And I press the "Home" button
    And I press the "Learn" button
    Then I see the name "Spain"

  Scenario: The quiz is in Spanish
    Given the app is in Spanish
    When I am on the home page
    Then I see a "Test" button below the "Aprender" button
    When I press the "Test" button
    Then I see the question "¿De qué país es esta bandera?"
    And I see the names of 4 countries in Spanish
    When I press the country of the flag, "España"
    Then I see the text "¡Correcto! Es la bandera de España."
    And I see the "Siguiente bandera" button

  Scenario: Choosing a wrong country in Spanish
    Given the app is in Spanish
    And the quiz shows the flag of "España"
    When I press "Italia"
    Then I see the text "No es esa. Es la bandera de España."

  Scenario: The quiz works with the keyboard
    Given I am on the home page
    When I move to the "Quiz" button with the Tab key and press Enter
    And I move to a country with the Tab key and press Enter
    Then the focus is on the "Next flag" button
    When I press Enter
    Then I see another flag
    When I press the Tab key
    Then the focus is on the first country
    When I go back to the "Home" button and press Enter
    Then the focus is on the "Quiz" button

  Scenario: Screen readers don't give the answer away
    Given the quiz shows the flag of "Spain"
    Then a screen reader describes the flag as "Flag to guess"
    When I press "Italy"
    Then a screen reader says "Not this one. This is the flag of Spain."

  Scenario: The quiz works without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    And I press the "Quiz" button
    Then I see a flag and 4 countries

  Scenario: The quiz fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When one of the options is "Bosnia y Herzegovina"
    Then I see the whole name on its button
    And the page doesn't scroll sideways

  Scenario: The quiz stays in its place when I answer
    Given the quiz shows a flag
    When I press a country
    Then the flag and the 4 countries stay where they were
