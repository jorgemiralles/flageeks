Feature: Meet famous people from a country
  As a person who wants to learn the flags of the world
  I want to see a famous sportsperson, movie star and person from a country
  So that I can connect each country with people I already know

  Scenario: The back of the Argentina card shows three famous people
    Given I am learning "Argentina"
    When I press the "Back" button
    Then I see the "Sportsperson" "Lionel Messi" with his photo
    And I see the "Movie star" "Ricardo Darín" with his photo
    And I see the "Famous person" "Pope Francis" with his photo
    And I still see the map of "Argentina" and the "President" "Javier Milei"

  Scenario: A country without famous people shows none
    Given I am learning "Argentina"
    When I press the next arrow
    And I press the "Back" button
    Then I see the map of "Spain" and the "Prime Minister" "Pedro Sánchez"
    And I do not see any famous people

  Scenario: Famous people are in Spanish
    Given the app is in Spanish
    And I am learning "Argentina"
    When I press the "Reverso" button
    Then I see the "Deportista" "Lionel Messi"
    And I see the "Estrella de cine" "Ricardo Darín"
    And I see the "Personaje famoso" "Papa Francisco"
    And the photos are described as "Foto de Lionel Messi", "Foto de Ricardo Darín" and "Foto de Papa Francisco"

  Scenario: The photos are shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I look at the back of the "Argentina" card
    Then I see the photos of the three famous people

  Scenario: Famous people fit on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the back of the "Argentina" card
    Then I see each label, photo and name inside the card
    And the page doesn't scroll sideways

  Scenario Outline: The names of the famous people link to Wikipedia
    Given <language>
    And I am learning "Argentina"
    When I press the "<button>" button
    Then the name "<person>" is a link to "<article>"

    Examples:
      | language                  | button  | person          | article                                           |
      | the app is in English     | Back    | Lionel Messi    | https://en.wikipedia.org/wiki/Lionel_Messi        |
      | the app is in English     | Back    | Pope Francis    | https://en.wikipedia.org/wiki/Pope_Francis        |
      | the app is in Spanish     | Reverso | Papa Francisco  | https://es.wikipedia.org/wiki/Francisco_(papa)    |
