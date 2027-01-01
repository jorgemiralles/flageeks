Feature: Win points in the quiz
  As a person who wants to learn the flags of the world
  I want to win points for my right answers in the quiz
  So that I can see my progress and feel like answering more flags

  Scenario: I start without points
    Given I have never answered a flag
    When I press the "Quiz" button
    Then I see "Total points: 0" below the title "Quiz"
    When I press the "Name the country" button
    Then I see the text "From the third right answer in a row, you win half as many points again."
    When I press the "Name the country" button and choose "Medium"
    Then I see "Points: 0" above the question

  Scenario: A right answer wins 10 points
    Given I have 0 points in this test
    And the quiz shows the flag of "Spain"
    When I press "Spain"
    Then I see "Points: 10"
    And I see "+10" in the place of the seconds

  Scenario: A wrong answer wins nothing and loses nothing
    Given I have 10 points in this test
    And the quiz shows the flag of "Spain"
    When I press "Italy"
    Then I still see "Points: 10"
    And I do not see any points won

  Scenario: From the third right answer in a row, each one wins 15 points
    Given I have started a test
    When I answer right 4 times in a row
    Then the points won are "+10", "+10", "+15 · 3 in a row" and "+15 · 4 in a row"
    And I see "Points: 50"

  Scenario Outline: The row ends without a right answer
    Given I have answered right 3 times in a row
    When <event>
    And I answer the next flag right
    Then I see "+10"

    Examples:
      | event             |
      | I answer wrong    |
      | the time runs out |

  Scenario: Each test starts with 0 points and a new row
    Given I have answered right 2 times in a row
    When I press the "Home" button
    And I start a test again
    Then I see "Points: 0"
    When I answer right
    Then I see "+10"

  Scenario: The points won disappear with the next question
    Given I have answered right and I see "Points: 10" and "+10"
    When I press the "Next flag" button
    Then I still see "Points: 10"
    And I see the seconds instead of "+10"

  Scenario: The result shows my points
    Given I had 200 points in total
    When I answer right the 10 flags of a test
    And I press the "See result" button
    Then I see "Points: 140"
    And I see "Total points: 340"

  Scenario: Both types of test add to the same total
    Given I have won 10 points in a "Medium" test of "Name the country"
    And I have won 10 points in a "Medium" test of "Find the flag"
    When I press the "Home" button
    And I press the "Quiz" button
    Then I see "Total points: 20"

  Scenario: Leaving a test keeps the points I have won
    Given I have 0 points in total
    And I have won 20 points in a test that I haven't finished
    When I press the "Home" button
    And I press the "Quiz" button
    Then I see "Total points: 20"

  Scenario: My total is remembered
    Given I have 50 points in total
    When I close the app and open it again
    And I press the "Quiz" button
    Then I see "Total points: 50"

  Scenario: The points work when they cannot be saved
    Given my browser does not allow the app to save data
    When I answer right
    Then I see "Points: 10"
    When I go home and press the "Quiz" button
    Then I see "Total points: 10"

  Scenario: The points are in Spanish
    Given the app is in Spanish
    And I have 12,340 points in total
    When I press the "Jugar" button
    Then I see "Puntos totales: 12.340"
    And I see the text "A partir del tercer acierto seguido, ganas la mitad más de puntos."
    When I start a test and answer right 3 times in a row
    Then I see "Puntos: 35" and "+15 · 3 seguidos"

  Scenario: Screen readers say the points won
    Given I have answered right 2 times in a row
    When I answer right
    Then a screen reader says the result, and "+15 · 3 in a row"

  Scenario: The points work without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    And I start a test and answer right
    Then I see "Points: 10"

  Scenario: The points fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I answer right the 10 flags of a test
    Then I see "10/10", "Puntos: 140" and "+15 · 10 seguidos" on one line
    And the page doesn't scroll sideways

  Scenario: The quiz stays in its place when I win points
    Given the quiz shows a flag
    When I answer right
    Then the question, the flag and the options stay where they were
