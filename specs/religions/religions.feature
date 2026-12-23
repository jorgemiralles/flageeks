Feature: See the religions of each country on a map
  As a person who wants to learn the flags of the world
  I want to see the main religion of each region of a country, and the second one where many people follow it
  So that I can understand how religions change inside a country, as I do with its languages

  Background:
    Given I am on the home page

  Scenario Outline: The back of every card shows a map of the main religion
    When I am learning "<name>"
    And I tap the card
    Then below the map of peoples I see a map titled "Main religion"
    And the whole country has the colour of its religion
    And I see no text on the map
    And its key, below the map, says "<key>"

    Examples:
      | name         | key                     |
      | Ireland      | Catholicism 69.1%       |
      | Moldova      | Eastern Orthodoxy 94.3% |
      | Denmark      | Lutheranism 69.8%       |
      | Vatican City | Catholicism             |

  Scenario Outline: A country is split where its religions change
    When I am learning "<name>"
    And I tap the card
    Then each region has the colour of its main religion
    And the regions where at least 20% of the people follow a second religion are striped in the colours of both
    And the stripes of the main religion are wider than those of the second one
    And its key, below the map, says these lines: "<key>"

    Examples:
      | name                   | key |
      | Albania                | Islam 52.9%; Lezhë: Catholicism 74.4%; Shkodër: Islam 47.3%, Catholicism 43.5%; Gjirokastër: Islam 35.4%, Eastern Orthodoxy 25.3% |
      | Bosnia and Herzegovina | Islam 87.2%; Republika Srpska: Eastern Orthodoxy 81.4%; Central Bosnia: Islam 58%, Catholicism 37.7%; Posavina, West Herzegovina and Canton 10: Catholicism 85.7%; Herzegovina-Neretva: Catholicism 52.7%, Islam 41.2%; Brčko District: Islam 42.9%, Eastern Orthodoxy 34.5% |
      | Bulgaria               | Eastern Orthodoxy 66.2%; Shumen, Silistra and Targovishte: Eastern Orthodoxy 44.5%, Islam 35.4%; Razgrad and Smolyan: Islam 46.3%, Eastern Orthodoxy 28.2%; Kardzhali: Islam 62.8% |
      | Estonia                | Harju and Ida-Viru: Eastern Orthodoxy 24.8%; Lutheranism 10.1% |
      | Germany                | Protestantism 25.4%; Baden-Württemberg, North Rhine-Westphalia and Rhineland-Palatinate: Catholicism 32.9%, Protestantism 23.5%; Bavaria and Saarland: Catholicism 44.6% |
      | Ghana                  | Christianity 80.5%; Northern, Savannah and North East: Islam 65.1%, Christianity 22.3%; Upper East and Upper West: Christianity 48%, Islam 36% |
      | Hungary                | Catholicism 31.4%; Szabolcs-Szatmár-Bereg: Calvinism 29.7%, Catholicism 25.8%; Hajdú-Bihar: Calvinism 23.7% |
      | Montenegro             | Eastern Orthodoxy 82.1%; Bar, Berane, Bijelo Polje and Petnjica: Eastern Orthodoxy 58.4%, Islam 35.4%; Gusinje, Plav, Rožaje and Ulcinj: Islam 86.4% |
      | Netherlands            | Protestantism 17.8%; Limburg, North Brabant and North Holland: Catholicism 26% |
      | North Macedonia        | Christianity 84.2%; Islam 85.6%; Christianity 61.9%, Islam 30.4%; Islam 63.6%, Christianity 30.6% |
      | Romania                | Eastern Orthodoxy 76.6%; Mureș: Eastern Orthodoxy 48.4%, Calvinism 22.1%; Satu Mare: Eastern Orthodoxy 46.2%, Catholicism 20.9%; Harghita: Catholicism 61.3%; Covasna: Catholicism 32.2%, Calvinism 30.3% |
      | Serbia                 | Eastern Orthodoxy 85.2%; Kosovo: Islam 93.5%; Raška and Pčinja: Eastern Orthodoxy 56.6%, Islam 36.7%; North Bačka: Catholicism 46.8%, Eastern Orthodoxy 30.8%; North Banat: Eastern Orthodoxy 45.3%, Catholicism 43.5% |
      | Switzerland            | Catholicism 39.3%; Protestantism 25.1%, Catholicism 23.5%; Bern and Schaffhausen: Protestantism 43.5%; Grisons: Catholicism 38.9%, Protestantism 28.5% |
      | United Kingdom         | England: Christianity 46.3%; Northern Ireland: Catholicism 42.3%, Protestantism 37.4%; Scotland: Christianity 38.8%; Wales: Christianity 43.6% |

  Scenario: A small group of regions is named in the key
    When I am learning "Germany"
    And I tap the card
    Then the key names "Bavaria and Saarland"
    And the key gives no names for the eleven Protestant states, which I find by their colour

  Scenario: The United Kingdom keeps its four nations
    When I am learning "United Kingdom"
    And I tap the card
    Then England, Scotland and Wales have the colour of "Christianity"
    And Northern Ireland is striped in the colours of "Catholicism" and "Protestantism"
    And the key has a line for each nation

  Scenario: A country with only surveys has one colour
    When I am learning "Russia"
    And I tap the card
    Then the whole country has the colour of "Eastern Orthodoxy"
    And the key says "Eastern Orthodoxy 67%"

  Scenario: A screen reader describes the map
    When I am learning "Albania"
    And I tap the card
    Then a screen reader describes the map as "Map of the main religion of Albania: Islam 52.9%; Lezhë: Catholicism 74.4%; Shkodër: Islam 47.3%, Catholicism 43.5%; Gjirokastër: Islam 35.4%, Eastern Orthodoxy 25.3%"

  Scenario: The map of religions is in Spanish
    Given I have chosen "Español"
    When I am learning "Rumanía"
    And I tap the card
    Then I see the title "Religión principal"
    And the key says "Cristianismo ortodoxo 76,6 %"
    And the key says "Covasna: catolicismo 32,2 %, calvinismo 30,3 %"

  Scenario: The map of religions follows the theme
    Given I am looking at the map of religions of "Bosnia and Herzegovina" with the light theme
    When I change to the dark theme
    Then the map of religions has the colours of the dark theme
    And I can still tell the two colours of every stripe apart

  Scenario: The map of religions fits on a small phone
    Given I am looking at the map of religions of "Bosnia and Herzegovina" on a phone 320 pixels wide
    Then I see the whole map and its key inside the card
    And the page doesn't scroll sideways

  Scenario: The map of religions is shown without a connection
    Given I have opened the app once with a connection
    When I lose the connection
    And I look at the back of the Bosnia and Herzegovina card
    Then I see the map of religions and its key
