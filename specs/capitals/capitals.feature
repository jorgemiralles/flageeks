Feature: Find the capital of a country
  As a person who wants to learn about the countries of the world
  I want a quiz that shows me a country and several capitals
  So that I can practise the capitals that I see in Learn

  Scenario: The quiz offers to find the capital
    Given I am on the home page
    When I press the "Quiz" button
    Then I see the button "Find the capital" beside "Find the flag"
    And it says "10 questions"

  Scenario: Find the capital asks for the difficulty
    Given I have pressed the "Quiz" button
    When I press the "Find the capital" button
    Then I see the title "Find the capital" and the text "Choose the difficulty."
    And I see 4 buttons, one below the other, each with its rules:
      | button    | capitals                         | time and points  |
      | Easy      | 4 random capitals                | 15 s · 5 points  |
      | Medium    | 4 capitals of the same continent | 10 s · 10 points |
      | Pro       | 6 capitals of the same continent | 8 s · 15 points  |
      | Total pro | 8 capitals, neighbours included  | 5 s · 20 points  |
    And I do not see a question yet

  Scenario: The question shows a country and four capitals
    Given I have pressed the "Quiz" button and the "Find the capital" button
    When I press the "Medium" button and the test asks for "Spain"
    Then I see the question "What is the capital of Spain?"
    And I see the flag of "Spain"
    And I see 4 different capitals, and one of them is "Madrid"
    And I do not see the "Next country" button

  Scenario: Choosing the right capital
    Given the quiz asks "What is the capital of Spain?"
    When I press "Madrid"
    Then "Madrid" is marked as right, with a tick and not only with a colour
    And I see the text "Correct! It is Madrid."
    And I hear the sound of a right answer
    And I see the "Next country" button

  Scenario: Choosing a wrong capital shows the right one
    Given the quiz asks "What is the capital of Spain?"
    And one of the options is "Rome"
    When I press "Rome"
    Then "Rome" is marked as wrong, with a cross and not only with a colour
    And "Madrid" is marked as right
    And I see the text "Not this one. It is Madrid."
    And I hear the sound of a wrong answer

  Scenario: The time runs out
    Given a "Medium" test asks "What is the capital of Spain?"
    When 10 seconds pass without an answer
    Then "Madrid" is marked as right, and no capital is marked as wrong
    And I see the text "Time's up! It is Madrid."

  Scenario Outline: Each difficulty has its capitals, its time and its points
    Given I have pressed the "Quiz" button and the "Find the capital" button
    When I press the "<difficulty>" button
    Then I see <capitals> different capitals, and one of them is the right one
    And I see "<time>"
    When I answer right 3 times in a row
    Then the points won are "+<points>", "+<points>" and "+<row points> · 3 in a row"

    Examples:
      | difficulty | capitals | time | points | row points |
      | Easy       | 4        | 15 s | 5      | 8          |
      | Medium     | 4        | 10 s | 10     | 15         |
      | Pro        | 6        | 8 s  | 15     | 23         |
      | Total pro  | 8        | 5 s  | 20     | 30         |

  Scenario Outline: The capitals are of the same continent
    When a "<difficulty>" test asks for the capital of "Spain"
    Then all the capitals are of countries of "Europe"

    Examples:
      | difficulty |
      | Medium     |
      | Pro        |

  Scenario: Total pro has the capitals of the neighbours
    When a "Total pro" test asks for the capital of "Spain"
    Then "Andorra la Vella", "Paris", "Rabat" and "Lisbon" are among the options
    And the other 3 wrong capitals are of countries of "Europe"

  Scenario: Total pro with a country without neighbours
    When a "Total pro" test asks for the capital of "Japan"
    Then I see "Tokyo" and 7 other capitals of countries of "Asia"

  Scenario: Two names for one city are never together
    When a test asks for the capital of "Israel"
    Then "East Jerusalem" is not among the options
    When a test asks for the capital of "Palestine"
    Then "Jerusalem" is not among the options
    When a "Total pro" test asks for the capital of "Jordan"
    Then only one of "Jerusalem" and "East Jerusalem" is among the options

  Scenario: The capitals of the chosen continent
    Given I have pressed the "Quiz" button and chosen the continent "South America"
    When I answer all the questions of a "Total pro" test of "Find the capital"
    Then all the questions and all the options are of countries of "South America"

  Scenario: The capitals don't change the levels of my flags
    Given the flag of "Spain" has level 2 of 3
    When I answer the capital of "Spain", right or wrong
    Then the flag of "Spain" still has level 2 of 3

  Scenario: The quiz asks for the capitals of the flags that I know
    Given I know the flag of "Spain"
    Then "Find the capital" can ask for "Spain"
    And "Madrid" can be one of the options

  Scenario: I know all the flags
    Given I know all the flags
    When I press the "Quiz" button
    Then I see the text "You know all the flags! To practise one again, lower its level in Your flags."
    And I see the buttons "Find the capital" and "Your flags"
    And I do not see the "Name the country" button or the "Find the flag" button
    When I start a "Medium" test of "Find the capital"
    Then I see "1/10" above the question

  Scenario: Few flags left
    Given I know all the flags except those of "Spain", "Italy", "Ghana" and "Norway"
    When I press the "Quiz" button
    Then the "Name the country" button and the "Find the flag" button say "4 questions"
    And the "Find the capital" button says "10 questions"

  Scenario: The points add to the same total
    Given I have 20 points in total
    When I win 10 points in a test of "Find the capital"
    And I go home and press the "Quiz" button
    Then I see "Total points: 30"

  Scenario: Playing again
    Given I see the result of a "Pro" test of "Find the capital"
    When I press the "Play again" button
    Then I see "1/10", a country and 6 capitals

  Scenario: Find the capital is in Spanish
    Given the app is in Spanish
    When I press the "Jugar" button and the "Encuentra la capital" button
    Then the buttons have these rules:
      | button    | rules                            |
      | Fácil     | 4 capitales al azar              |
      | Medio     | 4 capitales del mismo continente |
      | Pro       | 6 capitales del mismo continente |
      | Total pro | 8 capitales, con las vecinas     |
    When a test asks "¿Cuál es la capital de Italia?" and I press "Roma"
    Then I see the text "¡Correcto! Es Roma."

  Scenario: Find the capital works with the keyboard and with a screen reader
    Given a test asks "What is the capital of Spain?"
    Then the focus is on the question
    And a screen reader calls the image "Flag of Spain"
    When I move to a capital with the Tab key and press Enter
    Then a screen reader says the result
    And the focus is on the "Next country" button

  Scenario: Find the capital works without a connection
    Given the app has finished saving its files
    When I lose the connection and open the app
    Then I can play a test of "Find the capital"

  Scenario: Find the capital fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide and 568 pixels high
    When I press the "Jugar" button
    Then I see the continents, the flags and the three types of test without scrolling
    When I start a "Total pro" test of "Encuentra la capital"
    Then I see the question, the whole flag and the 8 capitals without scrolling
    And I see every name whole, even "Sri Jayawardenapura Kotte"
    When I press a capital
    Then the question, the flag and the capitals stay where they were on the card
