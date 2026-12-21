Feature: See who leads each country
  As a person who wants to learn the flags of the world
  I want to see who leads the government of each country, with a photo
  So that I can connect each country with the people who run it today

  Scenario Outline: The back of each card shows who leads the government
    Given I am learning "<name>"
    When I press the "Back" button
    Then I see the "<title>" "<leader>"
    And I see a photo of "<leader>"
    And I still see the map of "<name>"

    Examples:
      | name      | title          | leader         |
      | Argentina | President      | Javier Milei   |
      | Spain     | Prime Minister | Pedro Sánchez  |
      | Ghana     | President      | John Mahama    |
      | Germany   | Chancellor     | Friedrich Merz |
      | Ireland   | Taoiseach      | Micheál Martin |

  Scenario: A country led by two people shows both
    Given I am learning "San Marino"
    When I press the "Back" button
    Then I see the "Captains Regent" "Gerardo Giovagnoli" and "William Casali"
    And I see an empty space for each photo, because there are no free photos of them

  Scenario Outline: Titles are in Spanish, for women too
    Given the app is in Spanish
    And I am learning "<name>"
    When I press the "Reverso" button
    Then I see the "<title>" "<leader>"
    And the photo is described as "Foto de <leader>"

    Examples:
      | name      | title                               | leader            |
      | Argentina | Presidente                          | Javier Milei      |
      | España    | Presidente del Gobierno             | Pedro Sánchez     |
      | Dinamarca | Primera ministra                    | Mette Frederiksen |
      | Italia    | Presidenta del Consejo de Ministros | Giorgia Meloni    |

  Scenario: The photos are shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I look at the back of every card
    Then I see the photo of each leader who has one

  Scenario: Long titles fit on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the back of the "Bosnia and Herzegovina" card
    Then I see the whole title "Chairwoman of the Council of Ministers", the photo and the name "Borjana Krišto" inside the card
    And the page doesn't scroll sideways

  Scenario Outline: Each leader's name links to their Wikipedia article
    Given I am learning "<name>"
    When I press the "Back" button
    Then the name "<leader>" is a link to "<article>"
    And the link opens in a new tab, so the app stays open

    Examples:
      | name      | leader        | article                                         |
      | Argentina | Javier Milei  | https://en.wikipedia.org/wiki/Javier_Milei      |
      | Spain     | Pedro Sánchez | https://en.wikipedia.org/wiki/Pedro_Sánchez     |

  Scenario: Both Captains Regent link to their articles
    Given I am learning "San Marino"
    When I press the "Back" button
    Then the name "Gerardo Giovagnoli" is a link to "https://en.wikipedia.org/wiki/Gerardo_Giovagnoli"
    And the name "William Casali" is a link to "https://en.wikipedia.org/wiki/William_Casali"

  Scenario: Without a Spanish article, the link goes to the English one
    Given the app is in Spanish
    And I am learning "San Marino"
    When I press the "Reverso" button
    Then the name "Gerardo Giovagnoli" is a link to "https://en.wikipedia.org/wiki/Gerardo_Giovagnoli"

  Scenario Outline: In Spanish, the links go to the Spanish Wikipedia
    Given the app is in Spanish
    And I am learning "<name>"
    When I press the "Reverso" button
    Then the name "<leader>" is a link to "<article>"

    Examples:
      | name      | leader         | article                                         |
      | Argentina | Javier Milei   | https://es.wikipedia.org/wiki/Javier_Milei      |
      | Italia    | Giorgia Meloni | https://es.wikipedia.org/wiki/Giorgia_Meloni    |

  Scenario: A link tells screen reader users that it opens in a new tab
    Given I am learning "Argentina"
    When I press the "Back" button
    And I move the focus to the name "Javier Milei"
    Then I hear that the link opens in a new tab
