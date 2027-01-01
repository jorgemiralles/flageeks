Feature: Choose what to learn
  As a person who wants to learn the flags of the world
  I want to choose the continents, and whether I see the flags that I have learned, before the cards
  So that I can learn new flags, or go over the ones that I know, in the part of the world that I want

  Background:
    Given there are 195 available countries
    And a flag is learned when it has level 3 of 3
    And the app is in English

  Scenario: Learn asks what I want to learn
    Given I am on the home page
    When I press the "Learn" button
    Then I see the title "Learn"
    And I see "The whole world", "Africa", "Asia", "Europe", "North America", "Oceania" and "South America", in this order
    And each of them has its shape on the map and its number of flags
    And only "The whole world" is chosen, with a tick
    And I see the flags "All", "Not yet learned" and "Learned", in this order, each with its number
    And "Not yet learned" is chosen
    And I see the text "A flag is learned at level 3."
    And I see the "Start" button, with "195 flags"
    And I do not see a card yet

  Scenario: The numbers of the continents are those of the chosen flags
    Given I have learned only the flags of "Spain" and "Ghana"
    When I press the "Learn" button
    Then I see these numbers:
      | The whole world | Africa | Asia | Europe | North America | Oceania | South America |
      | 193             | 53     | 47   | 44     | 23            | 14      | 12            |
    When I choose the flags "Learned"
    Then I see these numbers:
      | The whole world | Africa | Asia | Europe | North America | Oceania | South America |
      | 2               | 1      | 0    | 1      | 0             | 0       | 0             |

  Scenario: The numbers of the flags are those of the chosen continents
    Given I have learned only the flags of "Spain" and "Ghana"
    When I press the "Learn" button
    Then I see "All" with 195, "Not yet learned" with 193 and "Learned" with 2
    When I choose the continent "Europe"
    Then I see "All" with 45, "Not yet learned" with 44 and "Learned" with 1

  Scenario: Learning the flags of several continents
    Given I have pressed the "Learn" button
    When I choose the continent "Europe"
    Then "The whole world" is no longer chosen
    And I see "45 flags"
    When I also choose the continent "Africa"
    Then "Europe" and "Africa" are chosen
    And I see "99 flags"
    When I press the "Start" button
    Then I see the card of "Spain"
    And I see the filter "2 continents" above the card
    When I press the next arrow
    Then I see the name "Ghana"
    And the arrows only go through the countries of "Europe" and "Africa"

  Scenario: Taking out a continent
    Given I have chosen the continents "Europe" and "Africa" in Learn
    When I press "Europe"
    Then only "Africa" is chosen
    And I see "54 flags"
    When I press "Africa"
    Then "The whole world" is chosen
    And I see "195 flags"

  Scenario: Choosing the whole world at once
    Given I have chosen the continents "Europe" and "Africa" in Learn
    When I press "The whole world"
    Then only "The whole world" is chosen
    And I see "195 flags"

  Scenario: Choosing the continents one by one until I have them all
    Given I have chosen all the continents in Learn except "Oceania"
    When I press "Oceania"
    Then only "The whole world" is chosen

  Scenario: "The whole world" cannot be taken out
    Given only "The whole world" is chosen in Learn
    When I press "The whole world"
    Then "The whole world" is still chosen

  Scenario Outline: Choosing which flags I see
    Given I have learned only the flags of "Spain" and "Ghana"
    And I have pressed the "Learn" button
    When I choose the flags "<flags>"
    Then I see "<count>"
    When I press the "Start" button
    Then I see the card of "<first>"
    When I press the next arrow
    Then I see the name "<second>"

    Examples:
      | flags           | count     | first     | second  |
      | All             | 195 flags | Argentina | Spain   |
      | Not yet learned | 193 flags | Argentina | Albania |
      | Learned         | 2 flags   | Spain     | Ghana   |

  Scenario: The continents and the flags work together
    Given I have learned only the flags of "Spain" and "Ghana"
    And I have pressed the "Learn" button
    When I choose the continent "Europe"
    And I choose the flags "Learned"
    Then I see "1 flag"
    When I choose the flags "Not yet learned"
    Then I see "44 flags"

  Scenario: I have no learned flags
    Given I have not learned any flag
    And I have pressed the "Learn" button
    When I choose the flags "Learned"
    Then I see the text "You have no learned flags here yet."
    And I see the "Your flags" button instead of the "Start" button
    When I choose the flags "All"
    Then I see "195 flags" and the "Start" button

  Scenario: I have learned all the flags of the continents
    Given I have learned all the flags of "Oceania" and "South America"
    And I have pressed the "Learn" button
    When I choose the continents "Oceania" and "South America"
    Then I see the text "You know all the flags of these continents! To practise one again, lower its level in Your flags."
    And I see the "Your flags" button instead of the "Start" button
    When I choose the flags "Learned"
    Then I see "26 flags" and the "Start" button

  Scenario: A learned flag that I lower stays until I move
    Given I have learned only the flags of "Spain" and "Ghana"
    And I am looking at the card of "Spain", with the flags "Learned"
    When I choose "Level 2" for "Spain"
    Then I still see the card of "Spain"
    When I press the next arrow
    Then I see the name "Ghana"
    When I press the next arrow
    Then I still see the name "Ghana"

  Scenario: The last learned flag is no longer learned
    Given I have learned only the flag of "Spain"
    And I am looking at the card of "Spain", with the flags "Learned"
    When I choose "Level 2" for "Spain"
    And I press the next arrow
    Then I see the text "You have no learned flags here yet."
    And I do not see a card or the arrows

  Scenario: The choice stays until I open the app again
    Given I am learning with the continents "Europe" and "Africa" and the flags "All"
    When I press the "Home" button
    And I press the "Learn" button
    Then "Europe" and "Africa" are chosen, and the flags "All"
    When I open the app again
    And I press the "Learn" button
    Then "The whole world" and the flags "Not yet learned" are chosen

  Scenario: Another profile starts with its own choice
    Given "Ana" is learning with the continent "Africa" and the flags "Learned"
    When I change to "Luis" and press the "Learn" button
    Then "The whole world" and the flags "Not yet learned" are chosen

  Scenario: The search and Learn share the continents
    Given I am learning with the continents "Europe" and "Africa"
    When I press the "Search" button
    Then "Europe" and "Africa" are chosen
    When I take out "Africa" and close the search
    Then I see the filter "Europe" above the card
    When I go to the home page and press the "Learn" button
    Then only "Europe" is chosen

  Scenario: Going home without starting
    Given I have pressed the "Learn" button
    When I press the "Home" button
    Then I see the "Learn" button
    And the focus is on it

  Scenario: Choosing with the keyboard and a screen reader
    Given I have pressed the "Learn" button with a screen reader
    Then the title "Learn" is announced
    When I move to the continents with the Tab key
    Then they are announced as a group called "Continents", and each one says its name, its number and whether it is chosen
    When I press the Space key on "Europe"
    Then "45 flags" is announced
    And the focus stays on "Europe"

  Scenario: The choice is in Spanish
    Given the app is in Spanish
    When I press the "Aprender" button
    Then I see the titles "Continentes" and "Banderas"
    And I see "Todo el mundo", "África", "América del Norte", "América del Sur", "Asia", "Europa" and "Oceanía", in this order
    And I see the flags "Todas", "Por aprender" and "Aprendidas"
    And I see "Una bandera está aprendida en el nivel 3.", and the "Empezar" button with "195 banderas"

  Scenario: The choice fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide and 568 pixels high
    When I press the "Aprender" button
    Then I see all the choices and the "Empezar" button without scrolling

  Scenario: The text for an empty choice fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide and 568 pixels high
    And I have learned all the flags of "Oceania"
    When I press the "Aprender" button and choose the continent "Oceanía"
    Then I see all the choices, the text and the "Tus banderas" button without scrolling
