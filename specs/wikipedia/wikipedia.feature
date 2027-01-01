Feature: Open the Wikipedia article of a country from its card
  As a person who wants to learn the flags of the world
  I want to open the Wikipedia article of a country from its card
  So that I can read more about it without looking for it

  Scenario Outline: The back of the card has a link to the article of the country
    Given the app is in <language>
    And I am learning "<name>"
    When I tap the card
    Then I see the link "<link>" between the map and the section "<section>"
    And there is a line below the link
    And the link goes to "<article>"
    And it opens in a new tab, so the app stays open

    Examples:
      | language | name        | link                   | section    | article                                   |
      | English  | Argentina   | Read more on Wikipedia | Government | https://en.wikipedia.org/wiki/Argentina   |
      | English  | Spain       | Read more on Wikipedia | Government | https://en.wikipedia.org/wiki/Spain       |
      | Spanish  | España      | Leer más en Wikipedia  | Gobierno   | https://es.wikipedia.org/wiki/España      |
      | Spanish  | Reino Unido | Leer más en Wikipedia  | Gobierno   | https://es.wikipedia.org/wiki/Reino_Unido |

  Scenario Outline: A name with several meanings links to the country
    Given the app is in <language>
    And I am learning "<name>"
    When I tap the card
    Then the link below the map goes to "<article>"

    Examples:
      | language | name       | article                                                       |
      | English  | Georgia    | https://en.wikipedia.org/wiki/Georgia_(country)               |
      | English  | Ireland    | https://en.wikipedia.org/wiki/Republic_of_Ireland             |
      | English  | Micronesia | https://en.wikipedia.org/wiki/Federated_States_of_Micronesia  |
      | Spanish  | Georgia    | https://es.wikipedia.org/wiki/Georgia                         |
      | Spanish  | Granada    | https://es.wikipedia.org/wiki/Granada_(país)                  |
      | Spanish  | Micronesia | https://es.wikipedia.org/wiki/Estados_Federados_de_Micronesia |

  Scenario: Pressing the link doesn't turn the card
    Given I am looking at the back of the "Argentina" card
    When I press "Read more on Wikipedia"
    Then the article opens in a new tab
    And I still see the back of the "Argentina" card

  Scenario: The link changes with the country
    Given I am looking at the back of the "Argentina" card
    When I move to the next country
    Then the link "Read more on Wikipedia" goes to "https://en.wikipedia.org/wiki/Spain"

  Scenario: The link tells screen reader users that it opens in a new tab
    Given I am looking at the back of the "Argentina" card
    When I move the focus to "Read more on Wikipedia"
    Then I see an outline around it
    And I hear that the link opens in a new tab
