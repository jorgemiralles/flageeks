Feature: Meet famous people from a country
  As a person who wants to learn the flags of the world
  I want to see a famous sportsperson, movie star and person from each country
  So that I can connect each country with people I already know

  Scenario: The back of the Argentina card shows three famous people
    Given I am learning "Argentina"
    When I tap the card
    Then I see the "Sportsperson" "Lionel Messi" with his photo
    And I see the "Movie star" "Ricardo Darín" with his photo
    And I see the "Famous person" "Pope Francis" with his photo
    And I still see the map of "Argentina" and the "President" "Javier Milei"

  Scenario Outline: Every other country shows its famous people too
    Given I am learning "<name>"
    When I tap the card
    Then I see the "Sportsperson" "<sportsperson>", the "Movie star" "<movie star>" and the "Famous person" "<famous person>", each with a photo

    Examples:
      | name           | sportsperson      | movie star        | famous person       |
      | Spain          | Rafael Nadal      | Penélope Cruz     | Pablo Picasso       |
      | Ghana          | Abedi Pele        | Majid Michel      | Kofi Annan          |
      | United Kingdom | David Beckham     | Daniel Craig      | William Shakespeare |

  Scenario: A country shows only the famous people it has
    Given I am learning "Monaco"
    When I tap the card
    Then I see the "Sportsperson" "Charles Leclerc" with his photo
    And I do not see a "Movie star" or a "Famous person"

  Scenario: A country without famous people shows none
    Given I am learning "Vatican City"
    When I tap the card
    Then I see the map of "Vatican City" and the "President of the Governorate" "Raffaella Petrini"
    And I do not see any famous people

  Scenario: Famous people are in Spanish
    Given the app is in Spanish
    And I am learning "Argentina"
    When I tap the card
    Then I see the "Deportista" "Lionel Messi"
    And I see the "Estrella de cine" "Ricardo Darín"
    And I see the "Personaje famoso" "Papa Francisco"
    And the photos are described as "Foto de Lionel Messi", "Foto de Ricardo Darín" and "Foto de Papa Francisco"

  Scenario: Names that are different in Spanish are translated
    Given the app is in Spanish
    And I am learning "Francia"
    When I tap the card
    Then I see the "Personaje famoso" "Napoleón Bonaparte"

  Scenario: The photos are shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I look at the back of the "Argentina" card, then of "Spain"
    Then I see the photos of the three famous people of each country

  Scenario Outline: Famous people fit on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the back of the "<name>" card
    Then I see each label, photo and name inside the card
    And the page doesn't scroll sideways

    Examples:
      | name      |
      | Argentina |
      | Greece    |
      | Iceland   |

  Scenario Outline: The names of the famous people link to Wikipedia
    Given <language>
    And I am learning "Argentina"
    When I tap the card
    Then the name "<person>" is a link to "<article>"

    Examples:
      | language                  | person          | article                                           |
      | the app is in English     | Lionel Messi    | https://en.wikipedia.org/wiki/Lionel_Messi        |
      | the app is in English     | Pope Francis    | https://en.wikipedia.org/wiki/Pope_Francis        |
      | the app is in Spanish     | Papa Francisco  | https://es.wikipedia.org/wiki/Francisco_(papa)    |

  Scenario: Without a Spanish article, a famous person's link goes to the English one
    Given the app is in Spanish
    And I am learning "Andorra"
    When I tap the card
    Then the name "Joan Verdú" is a link to "https://en.wikipedia.org/wiki/Joan_Verdú_(alpine_skier)"
