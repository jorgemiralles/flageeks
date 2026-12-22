Feature: See who leads each country
  As a person who wants to learn the flags of the world
  I want to see who governs each country, its president or monarch as well as its prime minister, with photos
  So that I can connect each country with the people who run it today

  Scenario Outline: A country with a president and a prime minister shows both
    Given I am learning "<name>"
    When I tap the card
    Then I see a "Government" section below the map of "<name>"
    And in it I see the "<first title>" "<president>" with a photo
    And below, the "<second title>" "<head of government>" with a photo

    Examples:
      | name    | first title | president               | second title   | head of government |
      | France  | President   | Emmanuel Macron         | Prime Minister | Sébastien Lecornu  |
      | Germany | President   | Frank-Walter Steinmeier | Chancellor     | Friedrich Merz     |
      | Ireland | President   | Catherine Connolly      | Taoiseach      | Micheál Martin     |

  Scenario Outline: A monarchy shows its monarch and its prime minister
    Given I am learning "<name>"
    When I tap the card
    Then I see the "<first title>" "<monarch>" with a photo
    And below, the "<second title>" "<head of government>" with a photo

    Examples:
      | name           | first title      | monarch     | second title                 | head of government |
      | Spain          | King             | Felipe VI   | Prime Minister               | Pedro Sánchez      |
      | United Kingdom | King             | Charles III | Prime Minister               | Andy Burnham       |
      | Luxembourg     | Grand Duke       | Guillaume V | Prime Minister               | Luc Frieden        |
      | Monaco         | Sovereign Prince | Albert II   | Minister of State            | Christophe Mirmand |
      | Vatican City   | Pope             | Leo XIV     | President of the Governorate | Raffaella Petrini  |

  Scenario: Andorra shows its two co-princes
    Given I am learning "Andorra"
    When I tap the card
    Then I see the "Co-Princes" "Josep-Lluís Serrano Pentinat" and "Emmanuel Macron", each with a photo
    And below, the "Prime Minister" "Xavier Espot Zamora" with a photo

  Scenario Outline: A country whose president runs the government shows one person
    Given I am learning "<name>"
    When I tap the card
    Then I see a "Government" section below the map of "<name>"
    And in it I see only the "<title>" "<leader>" with a photo

    Examples:
      | name      | title     | leader                |
      | Argentina | President | Javier Milei          |
      | Ghana     | President | John Mahama           |
      | Cyprus    | President | Nikos Christodoulides |

  Scenario: An acting president is shown as such
    Given I am learning "Serbia"
    When I tap the card
    Then I see the "Acting President" "Aleksandar Čupić" and the "Prime Minister" "Đuro Macut"

  Scenario: A shared presidency shows the person who chairs it
    Given I am learning "Bosnia and Herzegovina"
    When I tap the card
    Then I see the "Chairwoman of the Presidency" "Željka Cvijanović"
    And I see the "Chairwoman of the Council of Ministers" "Borjana Krišto"

  Scenario: A country led by two people shows both
    Given I am learning "San Marino"
    When I tap the card
    Then I see the "Captains Regent" "Gerardo Giovagnoli" and "William Casali"
    And I see an empty space for each photo, because there are no free photos of them

  Scenario Outline: Titles are in Spanish, for women too
    Given the app is in Spanish
    And I am learning "<name>"
    When I tap the card
    Then I see the "<title>" "<leader>"
    And the photo is described as "Foto de <leader>"

    Examples:
      | name      | title                               | leader            |
      | Argentina | Presidente                          | Javier Milei      |
      | España    | Presidente del Gobierno             | Pedro Sánchez     |
      | Dinamarca | Primera ministra                    | Mette Frederiksen |
      | Italia    | Presidenta del Consejo de Ministros | Giorgia Meloni    |

  Scenario Outline: The Government section is in Spanish
    Given the app is in Spanish
    And I am learning "<name>"
    When I tap the card
    Then I see a "Gobierno" section
    And in it I see the "<first title>" "<president>" and the "<second title>" "<head of government>"

    Examples:
      | name    | first title | president          | second title                        | head of government |
      | Italia  | Presidente  | Sergio Mattarella  | Presidenta del Consejo de Ministros | Giorgia Meloni     |
      | Irlanda | Presidenta  | Catherine Connolly | Taoiseach                           | Micheál Martin     |

  Scenario Outline: Monarchs have their Spanish names
    Given the app is in Spanish
    And I am learning "<name>"
    When I tap the card
    Then I see the "<title>" "<monarch>"

    Examples:
      | name                | title | monarch             |
      | Reino Unido         | Rey   | Carlos III          |
      | Países Bajos        | Rey   | Guillermo Alejandro |
      | Ciudad del Vaticano | Papa  | León XIV            |

  Scenario: The photos are shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I look at the back of every card
    Then I see the photo of each head of state and head of government who has one

  Scenario: Long titles fit on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the back of the "Bosnia and Herzegovina" card
    Then I see the whole titles "Chairwoman of the Presidency" and "Chairwoman of the Council of Ministers" inside the card
    And I see the photos and the names "Željka Cvijanović" and "Borjana Krišto" inside the card
    And the page doesn't scroll sideways

  Scenario Outline: Each leader's name links to their Wikipedia article
    Given I am learning "<name>"
    When I tap the card
    Then the name "<leader>" is a link to "<article>"
    And the link opens in a new tab, so the app stays open

    Examples:
      | name      | leader          | article                                       |
      | Argentina | Javier Milei    | https://en.wikipedia.org/wiki/Javier_Milei    |
      | Spain     | Pedro Sánchez   | https://en.wikipedia.org/wiki/Pedro_Sánchez   |
      | France    | Emmanuel Macron | https://en.wikipedia.org/wiki/Emmanuel_Macron |

  Scenario: Both Captains Regent link to their articles
    Given I am learning "San Marino"
    When I tap the card
    Then the name "Gerardo Giovagnoli" is a link to "https://en.wikipedia.org/wiki/Gerardo_Giovagnoli"
    And the name "William Casali" is a link to "https://en.wikipedia.org/wiki/William_Casali"

  Scenario: Without a Spanish article, the link goes to the English one
    Given the app is in Spanish
    And I am learning "San Marino"
    When I tap the card
    Then the name "Gerardo Giovagnoli" is a link to "https://en.wikipedia.org/wiki/Gerardo_Giovagnoli"

  Scenario Outline: In Spanish, the links go to the Spanish Wikipedia
    Given the app is in Spanish
    And I am learning "<name>"
    When I tap the card
    Then the name "<leader>" is a link to "<article>"

    Examples:
      | name      | leader         | article                                      |
      | Argentina | Javier Milei   | https://es.wikipedia.org/wiki/Javier_Milei   |
      | Italia    | Giorgia Meloni | https://es.wikipedia.org/wiki/Giorgia_Meloni |
      | Rusia     | Vladimir Putin | https://es.wikipedia.org/wiki/Vladímir_Putin |

  Scenario: A link tells screen reader users that it opens in a new tab
    Given I am learning "Argentina"
    When I tap the card
    And I move the focus to the name "Javier Milei"
    Then I hear that the link opens in a new tab
