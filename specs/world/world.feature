Feature: See my progress on a world map
  As a person who wants to learn the flags of the world
  I want to see on a world map how well I know the flag of each country
  So that I can see which parts of the world I know and which ones I still have to learn

  Background:
    Given I know the flags of "Spain" and "France"
    And I am learning the flag of "Italy" at level 1
    And all the other flags are new

  Scenario: Your flags starts with the list
    When I press the "Your flags" button on the home page
    Then I see the choice "List" and "Map", with "List" chosen
    And I see my flags in groups

  Scenario: Seeing the world map
    Given I am on the screen "Your flags"
    When I choose "Map"
    Then I see a map of the world instead of the list
    And "Spain" and "France" have the colour of "Known"
    And "Italy" has the colour of "Learning"
    And "Portugal" has the colour of "New"
    And above the map I see "2 Known", "1 Learning" and "192 New", each with its colour
    And I see the text "Press a country to see its flag and choose its level."

  Scenario: Seeing the detail of each continent
    When I look at the map
    Then below it I see "The whole world" with "2 of 195 known"
    And I see "Europe" with "2 of 45 known", and "Africa" with "0 of 54 known"
    And each one has a bar with a part for each group, as long as its number of flags

  Scenario: Looking at one continent
    When I choose "Europe" below the map
    Then the map shows Europe closer
    And above the map I see "2 Known", "1 Learning" and "42 New"
    And the countries of the other continents have no colour of progress, and pressing them does nothing
    When I choose "The whole world"
    Then I see the whole map again, with "2 Known", "1 Learning" and "192 New"

  Scenario: Seeing the detail of a country
    When I press "Italy" on the map
    Then I see a window with the flag and the name of "Italy"
    And I see its 5 levels, with "Level 1" marked as the current one

  Scenario: Changing a level on the map
    Given I have chosen "Europe" and pressed "Italy" on the map
    When I press "Level 3: I know it"
    Then the window closes
    And "Italy" has the colour of "Known"
    And I see "3 Known", "0 Learning" and "42 New"
    And "Europe" has "3 of 45 known"
    And the map still shows the same place

  Scenario Outline: Very small countries can be seen and pressed
    Given I have chosen "<continent>" below the map
    Then I see "<country>" as a dot with the colour of its progress
    When I press the dot
    Then I see the window of "<country>"

    Examples:
      | continent     | country      |
      | Europe        | Vatican City |
      | Oceania       | Kiribati     |
      | North America | Barbados     |

  Scenario: A press beside a small country chooses it
    Given I have chosen "Europe" on a phone
    When I press the sea very near "Malta"
    Then I see the window of "Malta"

  Scenario: Pressing the open sea does nothing
    When I press the middle of the Atlantic Ocean
    Then no window opens

  Scenario Outline: Coming closer to the map
    When I <action>
    Then I see the middle of the map closer
    And the dots don't grow as much as the countries

    Examples:
      | action                           |
      | press the button "Zoom in"       |
      | spread two fingers over the map  |

  Scenario: Moving the map
    Given I have pressed "Zoom in"
    When I drag the map with the mouse or with a finger
    Then the map moves with it, and never past its edges
    And no window opens

  Scenario: Going back to the whole map
    Given I see the whole world without zoom
    Then I can't press the button "Zoom out"
    When I press "Zoom in" and then "Zoom out"
    Then I see the whole world again

  Scenario: The page still scrolls on a phone
    Given I see the whole world without zoom on a phone
    When I swipe up on the map
    Then the page scrolls

  Scenario: Land without a flag in the app
    When I look at the map
    Then I see land such as "Greenland" without a colour of progress
    And pressing it does nothing

  Scenario: The app keeps my view until I open it again
    Given I have chosen "Map" and "Asia"
    When I go to the home page and press "Your flags" again
    Then I see the map with "Asia" chosen
    When I open the app again and press "Your flags"
    Then I see the list

  Scenario: The map is of the profile in use
    Given I am looking at the map, and there is another profile that knows only "Japan"
    When I change to that profile and open the map
    Then only "Japan" has the colour of "Known"

  Scenario: Every country is on the map
    When I look at the map
    Then I can find the 195 countries of the app on it

  Scenario: The map is in Spanish
    Given the app is in Spanish
    When I choose "Mapa" on the screen "Tus banderas"
    Then I see the text "Pulsa un país para ver su bandera y elegir su nivel."
    And I see "Todo el mundo" with "2 de 195 aprendidas", and "Europa" with "2 de 45 aprendidas"

  Scenario: The map works with the keyboard and with a screen reader
    Given I am on the screen "Your flags"
    When I choose "Map" and then "Europe" with the keyboard
    Then a screen reader says "Europe" and "2 of 45 known"
    And it describes the map as "Map of your progress: Europe. The list has the level of each flag."
    And I can choose the level of each country in "List", which has the same window

  Scenario: The map follows the theme
    When I change between the light and the dark theme
    Then I can tell the three groups and the sea apart in both

  Scenario: The map works without a connection
    Given the app has finished saving its files
    When I lose the connection and open the app again
    Then I can see the world map and its continents

  Scenario: The map fits on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the map in English and in Spanish
    Then I see the whole map, and the page doesn't scroll sideways
    And nothing covers the countries
