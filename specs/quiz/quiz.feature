Feature: Guess the country of a flag, or the flag of a country
  As a person who wants to learn the flags of the world
  I want a quiz that shows me a random flag and four possible countries, or a random country and four possible flags
  So that I can find out which flags I know, and practise the ones that I don't know yet

  Scenario: The home page offers the quiz
    Given I am on the home page
    Then I see a "Quiz" button below the "Learn" button

  Scenario: The quiz asks which type of test I want
    Given I am on the home page
    When I press the "Quiz" button
    Then I see the title "Quiz"
    And I see the buttons "Name the country", "Find the flag" and "Find the capital", one below the other
    And each one says "4 levels of difficulty"
    And I do not see a question yet

  Scenario: Going home without choosing a type of test
    Given I have pressed the "Quiz" button
    When I press the "Home" button
    Then I see the "Learn" button and the "Quiz" button
    And I do not see the "Name the country" button

  Scenario: The quiz shows a flag and four countries
    Given I have pressed the "Quiz" button
    When I press the "Name the country" button and choose "Medium"
    Then I see the question "Which country has this flag?"
    And I see the flag of one of the 195 countries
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
    And I press the "Name the country" button and choose "Medium"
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
    And I press the "Name the country" button and choose "Medium"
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
    And I press the "Name the country" button and choose "Medium"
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
    And I press the "Name the country" button and choose "Medium"
    And I answer the 10 flags of the test
    Then the flags don't follow the order of Learn
    And the right country isn't always in the same place

  Scenario: A test has 10 questions
    Given there are 10 or more flags that I don't know yet
    When I press the "Quiz" button
    Then I see the text "10 questions."
    When I press the "Name the country" button and choose "Medium"
    Then I see "1/10" above the question
    When I answer the flag and press the "Next flag" button
    Then I see "2/10"
    When I answer flags until I see "10/10"
    And I press a country
    Then I see the "See result" button instead of the "Next flag" button

  Scenario: The result of a test
    Given I have answered right 7 of the 10 flags of a test
    When I press the "See result" button
    Then I see the title "7 of 10 right"
    And I see the "Play again" button and the "Home" button
    And I do not see the flag or the countries

  Scenario: Playing again
    Given I see the result of a "Name the country" test
    When I press the "Play again" button
    Then I see "1/10" and a new flag

  Scenario: No country is asked twice in a test
    When I answer the 10 flags of a test
    Then they are the flags of 10 different countries

  Scenario Outline: The quiz leaves out the flags that I know
    Given I know the flag of "Spain", because it has level 3 of 3
    When I answer all the questions of a "<type>" test
    Then no question is about "Spain"
    And "Spain" is never one of the 4 options

    Examples:
      | type              |
      | Name the country |
      | Find the flag    |

  Scenario: A flag that I get to know leaves the next tests
    Given the flag of "Spain" has level 2 of 3
    When I answer it right in the quiz
    And I start another test
    Then no question is about "Spain"

  Scenario: A flag that I no longer know comes back to the quiz
    Given I know the flag of "Spain"
    When I choose "Level 2" for "Spain" on the screen "Your flags"
    Then the quiz can ask about "Spain" again

  Scenario: The test is shorter when I have few flags left
    Given I know all the flags except those of "Spain", "Italy", "Ghana" and "Norway"
    When I press the "Quiz" button
    Then I see the text "Flags: 4. Capitals: 10."
    When I press the "Name the country" button and choose "Medium"
    Then I see "1/4" above the question
    When I answer the 4 flags, 3 of them right, and press the "See result" button
    Then they were the flags of "Spain", "Italy", "Ghana" and "Norway"
    And I see the title "3 of 4 right"

  Scenario: Flags that I know complete the options when there are no others
    Given I know all the flags except those of "Spain" and "Italy"
    When I start a "Medium" test of "Name the country"
    Then I see 4 different countries
    And "Spain" and "Italy" are two of them

  Scenario: Only one flag left
    Given I know all the flags except that of "Spain"
    When I press the "Quiz" button
    Then I see the text "Flags: 1. Capitals: 10."

  Scenario: I know all the flags
    Given I know all the flags
    When I press the "Quiz" button
    Then I see the text "You know all the flags! To practise one again, lower its level in Your flags."
    And I do not see the "Name the country" button or the "Find the flag" button
    When I press the "Your flags" button below the text
    Then I see the screen "Your flags"

  Scenario: Playing again after learning the last flag
    Given I know all the flags except that of "Spain", which has level 2 of 3
    When I answer it right in a test and press the "See result" button
    And I press the "Play again" button
    Then I see the text "You know all the flags! To practise one again, lower its level in Your flags."

  Scenario: The flags left are in Spanish
    Given the app is in Spanish
    And I know all the flags except that of "España"
    When I press the "Jugar" button
    Then I see the text "Banderas: 1. Capitales: 10."
    When I know all the flags and press the "Jugar" button
    Then I see the text "¡Ya te sabes todas las banderas! Para volver a practicar una, baja su nivel en Tus banderas."

  Scenario: The quiz lets me choose a continent
    Given I have never chosen a continent
    When I press the "Quiz" button
    Then I see the continents "All", "Africa", "Asia", "Europe", "North America", "Oceania" and "South America", in this order
    And "All" is chosen

  Scenario Outline: The quiz asks only for flags of the chosen continent
    Given I have pressed the "Quiz" button
    When I choose the continent "South America"
    And I answer all the questions of a "<type>" test
    Then all the questions are about countries of "South America"
    And all the options are countries of "South America"

    Examples:
      | type              |
      | Name the country |
      | Find the flag    |

  Scenario: Playing again keeps the continent
    Given I see the result of a test with the continent "South America"
    When I press the "Play again" button
    Then the question and the options are about countries of "South America"

  Scenario: The quiz and Learn have their own continents
    Given I chose the continent "South America" in the search of Learn
    When I press the "Quiz" button on the home page
    Then the continent "All" is chosen
    When I choose the continent "Europe"
    And I go to Learn
    And I press the "Start" button
    Then I see the filter "South America" above the card

  Scenario: The continent of the quiz stays until I open the app again
    Given I chose the continent "Europe" in the quiz
    When I go to the home page
    And I press the "Quiz" button
    Then the continent "Europe" is chosen
    When I open the app again
    And I press the "Quiz" button
    Then the continent "All" is chosen

  Scenario: The test is shorter when I have few flags left in the continent
    Given I know all the flags of "South America" except those of "Chile" and "Peru"
    When I press the "Quiz" button
    And I choose the continent "South America"
    Then I see the text "Flags: 2. Capitals: 10."
    When I start a "Medium" test of "Name the country"
    Then I see 4 different countries of "South America"
    And "Chile" and "Peru" are two of them

  Scenario: I know all the flags of the continent
    Given I know all the flags of "South America", but not that of "Spain"
    When I press the "Quiz" button
    And I choose the continent "South America"
    Then I see the text "You know all the flags of South America! To practise one again, lower its level in Your flags."
    And I see the "Your flags" button below the text
    And I do not see the "Name the country" button or the "Find the flag" button
    When I choose the continent "All"
    Then I see the "Name the country" button and the "Find the flag" button
    And I do not see the "Your flags" button

  Scenario: Choosing the continent of the quiz with the keyboard
    Given I have pressed the "Quiz" button
    When I press the Tab key
    And I press the right arrow key
    Then the continent "Africa" is chosen
    And the focus is on "Africa"

  Scenario: The continents of the quiz fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I press the "Jugar" button
    Then I see all the continents and the three types of test without scrolling

  Scenario: The continents of the quiz are in Spanish
    Given the app is in Spanish
    And I know all the flags of "América del Sur"
    When I press the "Jugar" button
    Then I see the continents "Todos", "África", "América del Norte", "América del Sur" and "Europa", in this order
    When I choose the continent "América del Sur"
    Then I see the text "¡Ya te sabes todas las banderas de América del Sur! Para volver a practicar una, baja su nivel en Tus banderas."

  Scenario: Leaving a test doesn't keep my place in it
    Given I see "4/10"
    When I press the "Home" button
    And I start a test again
    Then I see "1/10"

  Scenario: I see the time that I have left
    Given the quiz shows the flag of "Spain"
    Then I see "10 s" and a full bar above the question
    When 3 seconds pass
    Then I see "7 s" and a shorter bar

  Scenario: The time runs out
    Given the quiz shows the flag of "Spain"
    When 10 seconds pass without an answer
    Then "Spain" is marked as right, and no country is marked as wrong
    And I see the text "Time's up! This is the flag of Spain."
    And I hear the sound of a wrong answer
    And I see the "Next flag" button

  Scenario: The time stops when I answer
    Given I see "6 s"
    When I press a country
    And 10 seconds pass
    Then I still see the result of my answer
    When I press the "Next flag" button
    Then I see "10 s"

  Scenario: The time starts when I can see the flag
    Given I am on a slow connection, and the flag takes 5 seconds to appear
    When the flag appears
    Then I see "10 s"

  Scenario: The time stops while I am not looking at the app
    Given I see "8 s"
    When I go to another app for a minute and come back
    Then I see "8 s"

  Scenario: Leaving a test stops the time
    Given the quiz shows a flag
    When I press the "Home" button
    And 10 seconds pass
    Then I hear nothing
    And I am still on the home page

  Scenario: Turning the timer off is remembered
    Given I have never changed the timer
    When I open the menu
    Then I see a "Timer" picker with the options "On" and "Off"
    And it shows "On"
    When I choose "Off"
    And I open the home page again
    Then the "Timer" picker in the menu shows "Off"
    When I go to the quiz and press the "Name the country" button
    Then the "Medium" button says "4 random countries" and "10 points", without seconds
    When I press the "Medium" button
    Then I do not see the seconds or the bar
    When 10 seconds pass
    Then I can still answer

  Scenario: The bar moves without an animation when my device asks for less motion
    Given my device asks for less motion
    When the quiz shows a flag
    Then the bar gets shorter once a second, without sliding

  Scenario: The limits are in Spanish
    Given the app is in Spanish
    When I press the "Jugar" button
    Then I see the text "10 preguntas."
    And the "Nombra el país" button says "4 niveles de dificultad"
    When I press the "Nombra el país" button and choose "Medio"
    And the time runs out with the flag of "España"
    Then I see the text "¡Tiempo! Es la bandera de España."
    When I finish the test with 7 right answers and press the "Ver resultado" button
    Then I see the title "7 de 10 aciertos"
    And I see the "Jugar otra vez" button

  Scenario: The result works with the keyboard and with a screen reader
    Given the focus is on the "See result" button
    When I press Enter
    Then a screen reader says "7 of 10 right"
    When I press the Tab key
    Then the focus is on the "Play again" button

  Scenario: Going home and coming back starts with a new flag
    Given the quiz shows the flag of "Spain"
    And I have pressed "Italy"
    When I press the "Home" button
    Then I see the "Learn" button and the "Quiz" button
    And I do not see the quiz
    When I press the "Quiz" button
    And I press the "Name the country" button and choose "Medium"
    Then I see the flag of a country other than "Spain"
    And none of the 4 countries is marked

  Scenario: The quiz doesn't change my country in Learn
    Given I am learning "Spain"
    When I press the "Home" button
    And I press the "Quiz" button
    And I press the "Name the country" button and choose "Medium"
    And I answer a flag
    And I press the "Home" button
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the name "Spain"

  Scenario: The quiz is in Spanish
    Given the app is in Spanish
    When I am on the home page
    Then I see a "Jugar" button below the "Aprender" button
    When I press the "Jugar" button
    Then I see the title "Jugar"
    And I see the buttons "Nombra el país" and "Encuentra la bandera"
    When I press the "Nombra el país" button and choose "Medio"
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
    And I press the Tab key 2 times
    Then the focus is on the "Name the country" button
    When I press Enter
    And I move to the "Medium" button with the Tab key and press Enter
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
    And I press the "Name the country" button and choose "Medium"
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

  Scenario: Guessing the flag of a country
    Given I have pressed the "Quiz" button
    When I press the "Find the flag" button and choose "Medium"
    Then I see a question such as "Which is the flag of Spain?", with one of the 195 countries
    And I see 4 buttons with the flags of 4 different countries, without their names
    And one of them is the flag of the country in the question
    And I do not see the "Next country" button

  Scenario: Choosing the right flag
    Given the quiz asks "Which is the flag of Spain?"
    And the options are the flags of "Ghana", "Spain", "Italy" and "Norway"
    When I press the flag of "Spain"
    Then the flag of "Spain" is marked as right, with a tick and not only with a colour
    And I see the text "Correct! This is the flag of Spain."
    And I hear the sound of a right answer
    And I see the "Next country" button

  Scenario: Choosing a wrong flag shows the right one
    Given the quiz asks "Which is the flag of Spain?"
    And the options are the flags of "Ghana", "Spain", "Italy" and "Norway"
    When I press the flag of "Italy"
    Then the flag of "Italy" is marked as wrong, with a cross and not only with a colour
    And the flag of "Spain" is marked as right
    And I see the text "Not this one. That is the flag of Italy."
    And I hear the sound of a wrong answer
    And I see the "Next country" button

  Scenario: Each country can be answered only once
    Given the quiz asks "Which is the flag of Spain?"
    And I have pressed the flag of "Italy"
    When I press the flag of "Spain"
    Then the flag of "Italy" is still marked as wrong
    And I still see the text "Not this one. That is the flag of Italy."

  Scenario: Going on to another country
    Given the quiz asks "Which is the flag of Spain?"
    And I have pressed the flag of "Spain"
    When I press the "Next country" button
    Then the quiz asks for the flag of a country other than "Spain"
    And I see 4 flags, and none of them is marked
    And I do not see the "Next country" button

  Scenario: Changing the type of test
    Given the quiz shows the flag of "Spain"
    When I press the "Home" button
    And I press the "Quiz" button
    And I press the "Find the flag" button and choose "Medium"
    Then the quiz asks for the flag of a country other than "Spain"
    And I see 4 flags, and none of them is marked

  Scenario: Guessing the flag in Spanish
    Given the app is in Spanish
    When I press the "Jugar" button
    And I press the "Encuentra la bandera" button and choose "Medio"
    Then I see a question such as "¿Cuál es la bandera de España?"
    When I press the flag of "España"
    Then I see the text "¡Correcto! Es la bandera de España."
    And I see the "Siguiente país" button

  Scenario: Choosing a wrong flag in Spanish
    Given the app is in Spanish
    And the quiz asks "¿Cuál es la bandera de España?"
    When I press the flag of "Italia"
    Then I see the text "No es esa. Esa es la bandera de Italia."

  Scenario: Guessing the flag works with the keyboard
    Given I have pressed the "Quiz" button
    When I move to the "Find the flag" button with the Tab key and press Enter
    And I move to the "Medium" button with the Tab key and press Enter
    And I press the Tab key
    Then the focus is on the first flag
    When I press Enter
    Then the focus is on the "Next country" button

  Scenario: Screen readers don't say which flag is which before I answer
    Given the quiz asks "Which is the flag of Spain?"
    Then a screen reader describes the flags as "Flag 1", "Flag 2", "Flag 3" and "Flag 4"
    When I press a flag
    Then a screen reader says whether it was right or wrong
    And it describes each flag with its country, such as "Flag of Spain"

  Scenario: Guessing the flag works without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    And I press the "Quiz" button
    And I press the "Find the flag" button and choose "Medium"
    Then I see 4 flags

  Scenario: Guessing the flag fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When the quiz asks "¿Cuál es la bandera de Bosnia y Herzegovina?"
    Then I see the whole question and the 4 flags
    And the page doesn't scroll sideways
    When I press a flag
    Then the question and the 4 flags stay where they were
