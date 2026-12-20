Feature: See the president of Argentina
  As a person who wants to learn the flags of the world
  I want to see who the current president of Argentina is, with a photo
  So that I can connect the country with the person who leads it today

  Scenario: The back of Argentina's card shows its president
    Given I am learning "Argentina"
    When I press the "See map" button
    Then I see the president "Javier Milei"
    And I see a photo of "Javier Milei"
    And I still see the map and the neighbours of "Argentina"

  Scenario: Other countries don't show a president
    Given I am looking at the back of the "Argentina" card
    When I move to the next country
    And I press the "See map" button
    Then I see the map of "Spain"
    And I do not see a president or a photo
    When I move to the previous country
    And I press the "See map" button
    Then I see the president "Javier Milei"

  Scenario: The president is shown in Spanish
    Given the app is in Spanish
    And I am learning "Argentina"
    When I press the "Ver mapa" button
    Then I see the "Presidente" "Javier Milei"
    And the photo is described as "Foto de Javier Milei"

  Scenario: The photo is shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    And I have not opened Learn
    When I lose the connection
    And I look at the back of the "Argentina" card
    Then I see a photo of "Javier Milei"

  Scenario: The president fits on a small phone
    Given I am on a phone 320 pixels wide
    When I look at the back of the "Argentina" card
    Then I see the whole photo and the name "Javier Milei" inside the card
    And the page doesn't scroll sideways
