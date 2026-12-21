Feature: See the religions of the United Kingdom on two maps
  As a person who wants to learn the flags of the world
  I want to see how religion changes between the nations and regions of the United Kingdom
  So that I can understand that its parts are not alike

  Background:
    Given I am on the home page

  Scenario: The back of the United Kingdom card shows the religions by nation
    When I am learning "United Kingdom"
    And I tap the card
    Then below the famous people I see a map titled "Religion by nation"
    And it colours each nation by the largest answer in its census, with a key below the map:
      | Nation           | Largest answer |
      | England          | Christian      |
      | Northern Ireland | Christian      |
      | Scotland         | No religion    |
      | Wales            | No religion    |
    And I see the names "England", "Northern Ireland", "Scotland" and "Wales" on the map
    And Ireland is drawn as other land, without a name

  Scenario: A table below the map of nations gives the figures of each nation
    When I am learning "United Kingdom"
    And I tap the card
    Then below the map of nations I see this table:
      | Nation           | Christian | No religion | Other religions |
      | England          | 46.3%     | 36.7%       | 11.0%           |
      | Northern Ireland | 79.7%     | 17.4%       | 1.3%            |
      | Scotland         | 38.8%     | 51.1%       | 3.9%            |
      | Wales            | 43.6%     | 46.5%       | 3.6%            |

  Scenario: The back of the United Kingdom card shows the religions by region
    When I am learning "United Kingdom"
    And I tap the card
    Then below the table of nations I see a map titled "Religion by region"
    And it colours each region of England, and Northern Ireland, Scotland and Wales, by the largest answer in its census, with the same key
    And every region of England is "Christian"
    And I see the names of the nine regions of England and of the other three nations on the map
    And below the map I see this table:
      | Region                   | Christian | No religion | Other religions |
      | North East               | 50.8%     | 40.0%       | 4.2%            |
      | North West               | 52.5%     | 32.6%       | 9.6%            |
      | Yorkshire and The Humber | 44.9%     | 39.4%       | 9.9%            |
      | East Midlands            | 45.4%     | 40.0%       | 8.8%            |
      | West Midlands            | 46.6%     | 32.9%       | 14.9%           |
      | East of England          | 46.6%     | 40.2%       | 7.1%            |
      | London                   | 40.7%     | 27.1%       | 25.3%           |
      | South East               | 46.5%     | 40.2%       | 7.2%            |
      | South West               | 46.2%     | 44.1%       | 3.2%            |
      | Northern Ireland         | 79.7%     | 17.4%       | 1.3%            |
      | Scotland                 | 38.8%     | 51.1%       | 3.9%            |
      | Wales                    | 43.6%     | 46.5%       | 3.6%            |
    And below the table I read "Censuses of 2021, and of 2022 in Scotland. The rest didn't answer."

  Scenario: A screen reader describes both maps
    When I am learning "United Kingdom"
    And I tap the card
    Then a screen reader describes the first map as "Map of the largest answer about religion in each nation of the United Kingdom: Christian in England and Northern Ireland; no religion in Scotland and Wales"
    And it describes the second map as "Map of the largest answer about religion in each region of England and in the other nations of the United Kingdom: Christian in every region of England and in Northern Ireland; no religion in Scotland and Wales"
    And it reads both tables with their column and row headers

  Scenario: Other countries don't show the maps of religions
    When I am learning "Ukraine"
    And I tap the card
    Then I do not see "Religion by nation" or "Religion by region"
    When I move to the next country
    And I tap the card
    Then I see "Religion by nation" and "Religion by region"
    When I move to the next country
    And I tap the card
    Then I do not see "Religion by nation" or "Religion by region"

  Scenario: The maps of religions are in Spanish
    Given I have chosen "Español"
    When I am learning "Reino Unido"
    And I tap the card
    Then I see the titles "Religión por nación" and "Religión por región"
    And the keys say "Cristianos" and "Sin religión"
    And the first map has the names "Inglaterra", "Irlanda del Norte", "Escocia" and "Gales"
    And the second map has names such as "Nordeste", "Midlands del Oeste" and "Londres"
    And the tables have the columns "Nación" or "Región", "Cristianos", "Sin religión" and "Otras religiones"
    And the first row of the first table is "Inglaterra", "46,3 %", "36,7 %" and "11,0 %"
    And below the tables I read "Censos de 2021, y de 2022 en Escocia. El resto no respondió."

  Scenario: The maps of religions follow the theme
    Given I am looking at the maps of religions of "United Kingdom" with the light theme
    When I change to the dark theme
    Then the maps of religions have dark colours
    And every name, the keys and the tables can still be read

  Scenario: The maps of religions fit on a small phone
    Given I am looking at the maps of religions of "United Kingdom" on a phone 320 pixels wide
    Then I see both whole maps and both whole tables inside the card
    And I can read every name on the maps
    And the page doesn't scroll sideways

  Scenario: The maps of religions are shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the United Kingdom card
    Then I see both maps of religions
