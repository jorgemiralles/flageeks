Feature: Update the app and see what's new
  As a person who keeps Flageeks open or installed on my device
  I want to know when a new version is ready and what has changed, and to update only with a button
  So that the app changes when it suits me and I can find the new things

  Scenario Outline: The home page says that a new version is ready
    Given the app is in <language>
    And I have version 0.9.0 open on the home page
    And version 0.10.0 has been published since then
    When I leave the app and come back to it two minutes later
    Then I see "<message>" and an "<button>" button above the version

    Examples:
      | language | message                      | button     |
      | English  | Version 0.10.0 is ready      | Update     |
      | Spanish  | La versión 0.10.0 está lista | Actualizar |

  Scenario: Updating the app
    Given I have version 0.9.0 open on the home page
    And I see "Version 0.10.0 is ready"
    When I press the "Update" button
    Then I see "Version 0.10.0" at the bottom of the home page
    And I do not see the "Update" button

  Scenario: A new version is found while the app stays on the screen
    Given I have version 0.9.0 open on the home page
    And version 0.10.0 has been published since then
    When I leave the app on the screen for eleven minutes
    Then I see "Version 0.10.0 is ready"

  Scenario: The connection is slow to return when I come back
    Given I have version 0.9.0 open on the home page
    And version 0.10.0 has been published since then
    When I leave the app and come back to it two minutes later, without a connection
    Then I do not see the "Update" button
    When the connection returns
    Then I see "Version 0.10.0 is ready" in less than a minute

  Scenario: Opening the app doesn't update it
    Given I have closed the app with version 0.9.0
    And version 0.10.0 has been published since then
    When I open the app with a connection
    Then I see "Version 0.9.0" at the bottom of the home page
    And I see "Version 0.10.0 is ready" and an "Update" button

  Scenario Outline: The update takes a while
    Given the app is in <language>
    And a new version is ready
    When I press the "<button>" button with a slow connection
    Then I see "<message>" above the version
    And the home page opens again with the new version when it has been downloaded

    Examples:
      | language | button     | message       |
      | English  | Update     | Updating…     |
      | Spanish  | Actualizar | Actualizando… |

  Scenario Outline: The update fails
    Given the app is in <language>
    And I have version 0.9.0 open on the home page
    And version 0.10.0 is ready
    When I press the "<button>" button without a connection
    Then I see "<message>" and the "<button>" button
    And I still have version 0.9.0
    When the connection returns
    And I press the "<button>" button
    Then I see version 0.10.0 at the bottom of the home page

    Examples:
      | language | button     | message                                            |
      | English  | Update     | Couldn't update. Try again with a connection       |
      | Spanish  | Actualizar | No se ha podido actualizar. Inténtalo con conexión |

  Scenario: The update never interrupts me
    Given I have pressed the "Update" button with a slow connection
    When I start a quiz before the new version has been downloaded
    Then the quiz doesn't change when the download ends
    When I press the "Home" button
    Then I see "Version 0.10.0 is ready" and an "Update" button

  Scenario Outline: Checking for a new version myself
    Given the app is in <language>
    And I have version 0.9.0 open on the home page
    And version 0.10.0 has just been published
    When I press the "<check>" button at the bottom
    Then I see "<message>" and an "<button>" button above the version

    Examples:
      | language | check                  | message                      | button     |
      | English  | Check for updates      | Version 0.10.0 is ready      | Update     |
      | Spanish  | Buscar actualizaciones | La versión 0.10.0 está lista | Actualizar |

  Scenario: I check and I have the latest version
    Given I have the latest version open on the home page
    When I press the "Check for updates" button
    Then I see "You have the latest version" above the version
    And I do not see the "Update" button

  Scenario: I check without a connection
    Given I am on the home page
    And I have no connection
    When I press the "Check for updates" button
    Then I see "Couldn't check. Try again with a connection" above the version

  Scenario: The check takes a while
    Given I am on the home page with a slow connection
    When I press the "Check for updates" button
    Then I see "Checking…" above the version
    When 10 seconds have passed without an answer
    Then I see "Couldn't check. Try again with a connection"

  Scenario: I check and the new version has nothing that I can notice
    Given I have version 0.9.0 open on the home page
    And version 0.9.1 has been published since then, with changes that people can't notice
    When I press the "Check for updates" button
    Then I see "Version 0.9.1 is ready" and an "Update" button

  Scenario: The latest version shows no message
    Given I have the latest version open on the home page
    When I leave the app and come back to it two minutes later
    Then I do not see the "Update" button

  Scenario: A version without anything new for me shows no message
    Given I have version 0.9.0 open on the home page
    And version 0.9.1 has been published since then, with changes that people can't notice
    When I leave the app and come back to it two minutes later
    Then I do not see the "Update" button

  Scenario: The message never interrupts me
    Given I am answering a flag in the quiz
    When a new version is found
    Then the quiz doesn't change
    When I press the "Home" button
    Then I see "Version 0.10.0 is ready"

  Scenario: Seeing what's new
    Given I am on the home page in English
    When I press the "What's new" button
    Then I see a window with the title "What's new"
    And I see the versions with their dates and their changes, from the newest to the oldest
    And under "Version 0.8.0" I see "December 23, 2026"
    And I see "Continent of each country on the Learn screen"

  Scenario: Seeing what's new before I update
    Given I have version 0.9.0 open on the home page
    And I see "Version 0.10.0 is ready"
    When I press the "What's new" button
    Then the first version is "Version 0.10.0", marked as "New"
    And the second version is "Version 0.9.0", without a mark

  Scenario: Versions without anything new for me are not in the list
    When I press the "What's new" button
    Then I do not see "Version 0.8.1"

  Scenario Outline: Closing what's new
    Given I have pressed the "What's new" button
    When I <action>
    Then I see the home page
    And the focus is on the "What's new" button

    Examples:
      | action                   |
      | press the Close button   |
      | press the Escape key     |
      | click outside the window |

  Scenario: What's new is in Spanish
    Given the app is in Spanish
    When I press the "Novedades" button
    Then I see a window with the title "Novedades"
    And under "Versión 0.8.0" I see "23 de diciembre de 2026"
    And I see "Continente de cada país en la pantalla Aprender"

  Scenario: Everything works without a connection
    Given I have opened the app once with a connection
    And I have no connection
    When I open the app again
    Then I do not see the "Update" button
    When I press the "What's new" button
    Then I see the changes of each version

  Scenario: Looking for a new version doesn't change the saved app
    Given I have version 0.9.0 open on the home page
    And I see "Version 0.10.0 is ready"
    When I lose the connection
    And I open the app again
    Then I see "Version 0.9.0" at the bottom of the home page

  Scenario: The message and the buttons fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    And a new version is ready
    When I open the home page
    Then I see the whole message, the "Actualizar" button, the version, and the "Buscar actualizaciones" and "Novedades" buttons
    And the page doesn't scroll sideways
