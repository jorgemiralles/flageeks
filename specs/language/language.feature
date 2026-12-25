Feature: Use the app in Spanish
  As a Spanish speaker who wants to learn the flags of the world
  I want to choose between English and Spanish
  So that I can learn the countries and their facts in my own language

  Scenario: The language picker offers English and Spanish
    Given I am on the home page in English
    When I open the menu
    Then I see a "Language" picker with the options "English" and "Español"

  Scenario Outline: The first language follows the device
    Given my device prefers these languages, in order: <languages>
    And I have never chosen a language
    When I open the home page
    Then the language picker in the menu shows "<shown>"
    And I see the "<button>" button

    Examples:
      | languages                | shown   | button   |
      | Spanish (Argentina)      | Español | Aprender |
      | Catalan, Spanish         | Español | Aprender |
      | English (United Kingdom) | English | Learn    |
      | French                   | English | Learn    |

  Scenario: The app changes language at once
    Given I am on the home page in English
    When I open the menu
    And I choose the language "Español"
    Then I see an "Idioma" picker with the options "English" and "Español"
    And I see a "Tema" picker with the options "Sistema", "Claro" and "Oscuro"
    When I press the "Inicio" button
    Then I see the text "Aprende las banderas del mundo."
    And I see the "Aprender" button
    When I open the menu
    And I choose the language "English"
    And I press the "Home" button
    Then I see the text "Learn the flags of the world."
    And I see the "Learn" button

  Scenario Outline: A chosen language wins over the device language and is remembered
    Given my device is in <device>
    And I have never chosen a language
    And I am on the menu screen
    When I choose the language "<choice>"
    And I open the home page again
    Then the language picker in the menu shows "<choice>"
    And I see the "<button>" button

    Examples:
      | device  | choice  | button   |
      | English | Español | Aprender |
      | Spanish | English | Learn    |

  Scenario Outline: Each country shows its facts in Spanish
    Given the app is in Spanish
    When I am learning "<name>"
    Then I see the "Capital" "<capital>"
    And I see the "Continente" "<continent>"
    And I see the "Población" "<population>" with the source "<source>"
    And I see the "Idioma" "<language>"
    And I see the "Religión principal" "<religion>"
    And I see the "Moneda" "<currency>"
    And I see the "IDH" "<hdi>" with the year "2025"
    And I see the "PIB per cápita" "<gdp>" with the year "2025"
    And I see the "Inicio" button
    And a screen reader finds the "Reverso" button on the card

    Examples:
      | name      | continent       | capital      | population | source        | language | religion     | currency             | hdi   | gdp        |
      | Argentina | América del Sur | Buenos Aires | 45.892.285 | censo de 2022 | Español  | Catolicismo  | Peso argentino (ARS) | 0,861 | 14.944 US$ |
      | España    | Europa          | Madrid       | 47.400.798 | censo de 2021 | Español  | Catolicismo  | Euro (EUR)           | 0,926 | 38.690 US$ |
      | Ghana     | África          | Acra         | 30.832.019 | censo de 2021 | Inglés   | Cristianismo | Cedi ghanés (GHS)    | 0,640 | 3257 US$   |

  Scenario: Estimates and missing figures are in Spanish
    Given the app is in Spanish
    When I am learning "Ciudad del Vaticano"
    Then I see the population "882" with the source "estimación de 2024"
    And I see the HDI "Sin datos" without a year
    And I see the GDP per capita "Sin datos" without a year

  Scenario Outline: The map is in Spanish
    Given the app is in Spanish
    And I am learning "<name>"
    When I tap the card
    Then I see the names of "<name>" and its neighbours on the map, in Spanish only
    And a screen reader describes the map as "<description>", with the neighbours in Spanish alphabetical order
    And a screen reader finds the "Anverso" button on the card

    Examples:
      | name   | description                                                                        |
      | España | Mapa de España y sus alrededores: Andorra, Francia, Marruecos, Portugal, Gibraltar (Reino Unido) |
      | Ghana  | Mapa de Ghana y sus alrededores: Burkina Faso, Costa de Marfil, Togo               |
      | Suiza  | Mapa de Suiza y sus alrededores: Alemania, Austria, Francia, Italia, Liechtenstein |
      | Malta  | Mapa de Malta y sus alrededores                                                    |

  Scenario: Screen readers get Spanish too
    Given the app is in Spanish
    When I am learning "España"
    Then the page says that its language is Spanish
    And the flag is described as "Bandera de España"
    And the map is described as "Mapa de España y sus alrededores: Andorra, Francia, Marruecos, Portugal, Gibraltar (Reino Unido)"
    And the arrows are called "País anterior" and "País siguiente"
    And "IDH" is explained as "Índice de Desarrollo Humano"

  Scenario: Changing the language keeps my country
    Given the app is in English
    And I am learning "Spain"
    Then I do not see the language picker
    When I go back to the home page
    And I choose the language "Español" in the menu
    And I go back to the home page
    And I press the "Aprender" button
    Then I see the name "España"

  Scenario: The language can be changed when choices cannot be saved
    Given my browser does not allow the app to save data
    And I am on the menu screen in English
    When I choose the language "Español"
    And I press the "Inicio" button
    Then I see the "Aprender" button

  Scenario: Spanish fits on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    When I open the home page
    Then the page doesn't scroll sideways
    When I am learning "Bosnia y Herzegovina"
    Then the page doesn't scroll sideways
