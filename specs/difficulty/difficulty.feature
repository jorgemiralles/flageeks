Feature: Choose the difficulty of the quiz
  As a person who wants to learn the flags of the world
  I want to choose how hard it is to find the flag of a country, or to name the country of a flag
  So that I can start with easy questions, and still have a challenge when I know many flags

  Scenario: Find the flag asks for the difficulty
    Given I have pressed the "Quiz" button
    When I press the "Find the flag" button
    Then I see the title "Find the flag" and the text "Choose the difficulty."
    And I see 4 buttons, one below the other, each with its rules:
      | button    | flags                      | time and points  |
      | Easy      | 4 very different flags     | 15 s · 5 points  |
      | Medium    | 4 random flags             | 10 s · 10 points |
      | Pro       | 6 flags, some of them alike | 8 s · 15 points  |
      | Total pro | 9 flags that look alike    | 5 s · 20 points  |
    And I do not see a question yet

  Scenario: Name the country asks for the difficulty
    Given I have pressed the "Quiz" button
    When I press the "Name the country" button
    Then I see the title "Name the country" and the text "Choose the difficulty."
    And I see 4 buttons, one below the other, each with its rules:
      | button    | countries                          | time and points  |
      | Easy      | 4 countries, very different flags  | 15 s · 5 points  |
      | Medium    | 4 random countries                 | 10 s · 10 points |
      | Pro       | 6 countries, some flags alike      | 8 s · 15 points  |
      | Total pro | 8 countries, flags that look alike | 5 s · 20 points  |
    And I do not see a question yet

  Scenario Outline: Each difficulty has its flags, its time and its points
    Given I have pressed the "Quiz" button and the "Find the flag" button
    When I press the "<difficulty>" button
    Then I see <flags> flags of different countries, and one of them is the right one
    And I see "<time>"
    When I answer right 3 times in a row
    Then the points won are "+<points>", "+<points>" and "+<row points> · 3 in a row"

    Examples:
      | difficulty | flags | time | points | row points |
      | Easy       | 4     | 15 s | 5      | 8          |
      | Medium     | 4     | 10 s | 10     | 15         |
      | Pro        | 6     | 8 s  | 15     | 23         |
      | Total pro  | 9     | 5 s  | 20     | 30         |

  Scenario Outline: Each difficulty of Name the country has its countries, its time and its points
    Given I have pressed the "Quiz" button and the "Name the country" button
    When I press the "<difficulty>" button
    Then I see a flag and <countries> different countries, and one of them is the right one
    And I see "<time>"
    When I answer right 3 times in a row
    Then the points won are "+<points>", "+<points>" and "+<row points> · 3 in a row"

    Examples:
      | difficulty | countries | time | points | row points |
      | Easy       | 4         | 15 s | 5      | 8          |
      | Medium     | 4         | 10 s | 10     | 15         |
      | Pro        | 6         | 8 s  | 15     | 23         |
      | Total pro  | 8         | 5 s  | 20     | 30         |

  Scenario: The flags of Total pro look alike
    Given I have never answered a flag
    When a "Total pro" test asks for the flag of "Chad"
    Then the flags of "Romania", "Andorra" and "Moldova" are among the options

  Scenario: Some flags of Pro look alike
    Given I have never answered a flag
    When a "Pro" test asks for the flag of "Chad"
    Then the flags of "Romania", "Andorra" and "Moldova" are among the options
    And the other 2 wrong flags are random

  Scenario: The flags of Easy look different
    Given I have never answered a flag
    When an "Easy" test asks for the flag of "Chad"
    Then the flags of "Romania", "Andorra" and "Moldova" are not among the options
    And no two flags of the question look alike

  Scenario Outline: The countries of Name the country have flags like the one shown
    Given I have never answered a flag
    When a "<difficulty>" test of "Name the country" shows the flag of "Chad"
    Then "Romania", "Andorra" and "Moldova" <are or not> among the countries

    Examples:
      | difficulty | are or not |
      | Easy       | are not    |
      | Pro        | are        |
      | Total pro  | are        |

  Scenario: The flags that I know stay out of every difficulty
    Given I know the flag of "Romania"
    When a "Total pro" test asks for the flag of "Chad"
    Then the flag of "Romania" is not among the options

  Scenario: The difficulty keeps the continent
    Given I chose the continent "South America" in the quiz
    When I start a "Total pro" test
    Then the 9 flags are of countries of "South America"

  Scenario: Flags that I know complete the options when there are no others
    Given I know all the flags except those of "Spain" and "Italy"
    When I start a "Total pro" test
    Then I see 9 flags
    And those of "Spain" and "Italy" are two of them

  Scenario: Playing again keeps the difficulty
    Given I see the result of a "Pro" test
    When I press the "Play again" button
    Then I see "1/10" and 6 flags

  Scenario: Playing Name the country again keeps the difficulty
    Given I see the result of a "Pro" test of "Name the country"
    When I press the "Play again" button
    Then I see "1/10", a flag and 6 countries

  Scenario: Each type of test has its own rules
    Given I have pressed the "Quiz" button and the "Name the country" button
    When I press the "Home" button
    And I press the "Quiz" button and the "Find the flag" button
    Then I see the title "Find the flag"
    And the "Total pro" button says "9 flags that look alike"
    When I press the "Total pro" button
    Then I see 9 flags

  Scenario: The time runs out in Total pro
    Given a "Total pro" test asks "Which is the flag of Spain?"
    When 5 seconds pass without an answer
    Then the flag of "Spain" is marked as right
    And I see the text "Time's up! This is the flag of Spain."

  Scenario: The difficulties without the timer
    Given I have turned the timer off
    When I press the "Quiz" button and the "Find the flag" button
    Then the "Total pro" button says "9 flags that look alike" and "20 points", without seconds

  Scenario: The difficulties of Name the country without the timer
    Given I have turned the timer off
    When I press the "Quiz" button and the "Name the country" button
    Then the "Total pro" button says "8 countries, flags that look alike" and "20 points", without seconds

  Scenario: Going home without choosing a difficulty
    Given I have pressed the "Quiz" button and the "Find the flag" button
    When I press the "Home" button
    Then I see the "Learn" button and the "Quiz" button
    And the focus is on the "Quiz" button

  Scenario: The difficulties are in Spanish
    Given the app is in Spanish
    When I press the "Jugar" button and the "Encuentra la bandera" button
    Then I see the text "Elige la dificultad."
    And I see the buttons "Fácil", "Medio", "Pro" and "Total pro"
    And the button "Total pro" says "9 banderas parecidas" and "5 s · 20 puntos"

  Scenario: The difficulties of Name the country are in Spanish
    Given the app is in Spanish
    When I press the "Jugar" button and the "Nombra el país" button
    Then I see the title "Nombra el país" and the text "Elige la dificultad."
    And the buttons have these rules:
      | button    | rules                             |
      | Fácil     | 4 países, banderas muy distintas  |
      | Medio     | 4 países al azar                  |
      | Pro       | 6 países, alguna bandera parecida |
      | Total pro | 8 países, banderas parecidas      |

  Scenario: Choosing the difficulty with the keyboard
    Given I have pressed the "Quiz" button
    When I move to the "Find the flag" button with the Tab key and press Enter
    Then the focus is on the title "Find the flag"
    When I press the Tab key
    Then the focus is on the "Easy" button

  Scenario: The difficulties work without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    And I start a "Total pro" test
    Then I see 9 flags

  Scenario: The difficulties fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide and 568 pixels high
    When I press the "Jugar" button and the "Encuentra la bandera" button
    Then I see the 4 difficulties without scrolling
    When I press the "Total pro" button
    Then I see the whole question and the 9 flags without scrolling
    When I press a flag
    Then the question and the 9 flags stay where they were

  Scenario Outline: The countries fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide and 568 pixels high
    When I start a "<difficulty>" test of "Name the country"
    Then I see the question, the whole flag and the <countries> countries without scrolling
    And I see every name whole, even "República Democrática del Congo"

    Examples:
      | difficulty | countries |
      | Pro        | 6         |
      | Total pro  | 8         |
