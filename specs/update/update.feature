Feature: Update the app and see what's new
  As a person who keeps Flageeks open or installed on my device
  I want the app to update by itself, and to check for a new version whenever I like
  So that I always have the latest flags and corrections without doing anything

  Scenario: The app updates when I open it
    Given I have closed the app with version 0.9.0
    And version 0.10.0 has been published since then
    When I open the app with a connection
    And I stay on the home page
    Then I see "Version 0.10.0" at the bottom of the home page without pressing anything
    And I do not see the "Update" button

  Scenario: The app updates when I come back to it
    Given I have version 0.9.0 open on the home page
    And version 0.10.0 has been published since then
    When I leave the app and come back to it two minutes later
    Then I see "Version 0.10.0" at the bottom of the home page without pressing anything

  Scenario: The app updates while it stays on the screen
    Given I have version 0.9.0 open on the home page
    And version 0.10.0 has been published since then
    When I leave the app on the screen for eleven minutes
    Then I see "Version 0.10.0" at the bottom of the home page without pressing anything

  Scenario: A version without anything new for me is installed too
    Given I have version 0.9.0 open on the home page
    And version 0.9.1 has been published since then, with changes that people can't notice
    When I leave the app and come back to it two minutes later
    Then I see "Version 0.9.1" at the bottom of the home page without pressing anything

  Scenario: The connection is slow to return when I come back
    Given I have version 0.9.0 open on the home page
    And version 0.10.0 has been published since then
    When I leave the app and come back to it two minutes later, without a connection
    Then I still see "Version 0.9.0"
    When the connection returns
    Then I see "Version 0.10.0" in less than a minute

  Scenario Outline: The update takes a while
    Given the app is in <language>
    And I have version 0.9.0 open on the home page
    When the app finds version 0.10.0 with a slow connection
    Then I see "<message>" above the version
    And I can still use the app
    And the home page opens again with version 0.10.0 when it has been downloaded

    Examples:
      | language | message       |
      | English  | Updating…     |
      | Spanish  | Actualizando… |

  Scenario Outline: The update never interrupts me
    Given I have version 0.9.0 open
    And I am <place>
    When the app downloads version 0.10.0
    Then nothing changes on the screen
    When I <return>
    Then I see "Version 0.10.0" at the bottom of the home page

    Examples:
      | place                         | return                  |
      | answering a flag in the quiz  | press the "Home" button |
      | looking at a card in Learn    | press the "Home" button |
      | reading the What's new window | close the window        |

  Scenario Outline: The update fails
    Given the app is in <language>
    And I have version 0.9.0 open on the home page
    When the app finds version 0.10.0 and the connection fails while it downloads it
    Then I see "<message>" and an "<button>" button
    And I still have version 0.9.0
    When the connection returns
    And I press the "<button>" button
    Then I see version 0.10.0 at the bottom of the home page

    Examples:
      | language | button     | message                                            |
      | English  | Update     | Couldn't update. Try again with a connection       |
      | Spanish  | Actualizar | No se ha podido actualizar. Inténtalo con conexión |

  Scenario: A failed update is tried again without me
    Given the app couldn't update to version 0.10.0
    And the connection has returned
    When I leave the app and come back to it two minutes later
    Then I see "Version 0.10.0" at the bottom of the home page without pressing anything

  Scenario: The app never opens again and again
    Given I have version 0.9.0 open on the home page
    And version 0.10.0 has just been published, but some of its files still arrive as the old ones
    When the app finds version 0.10.0
    Then the home page doesn't open again until the files of version 0.10.0 arrive

  Scenario: My browser doesn't let the app save files
    Given my browser does not allow the app to save files
    And I have version 0.9.0 open on the home page
    When the app finds version 0.10.0
    Then I see "Version 0.10.0 is ready" and an "Update" button

  Scenario Outline: Checking for a new version myself
    Given the app is in <language>
    And I have version 0.9.0 open on the home page
    And version 0.10.0 has just been published
    When I press the "<check>" button at the bottom
    Then I see "<message>" and an "<button>" button above the version
    And the "Learn" and "Quiz" buttons and "Your flags" stay in the same place
    When I press the "<button>" button
    Then I see version 0.10.0 at the bottom of the home page when it has been downloaded

    Examples:
      | language | check                  | message                      | button     |
      | English  | Check for updates      | Version 0.10.0 is ready      | Update     |
      | Spanish  | Buscar actualizaciones | La versión 0.10.0 está lista | Actualizar |

  Scenario Outline: The check finds any type of version
    Given I have version 0.9.0 open on the home page
    And version <version> has just been published with <change>
    When I press the "Check for updates" button
    Then I see "Version <version> is ready" and an "Update" button

    Examples:
      | version | change                             |
      | 0.10.0  | a new feature                      |
      | 0.9.1   | a corrected error                  |
      | 0.9.1   | changes that people can't notice   |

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

  Scenario: The latest version shows no message
    Given I have the latest version open on the home page
    When I leave the app and come back to it two minutes later
    Then I do not see the "Update" button

  Scenario: Seeing what's new
    Given I am on the home page in English
    When I press the "What's new" button
    Then I see a window with the title "What's new"
    And I see the versions with their dates and their changes, from the newest to the oldest
    And under "Version 0.8.0" I see "December 23, 2026"
    And I see "Continent of each country on the Learn screen"

  Scenario: Seeing what's new before I update
    Given the app couldn't update from version 0.9.0 to version 0.10.0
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
    And the app has found version 0.10.0 but has not downloaded it
    When I lose the connection
    And I open the app again
    Then I see "Version 0.9.0" at the bottom of the home page

  Scenario Outline: The messages don't move the home page
    Given I am at the top of the home page
    When the message "<message>" appears, changes or goes away
    Then the "Learn" and "Quiz" buttons and "Your flags" stay in the same place

    Examples:
      | message                                      |
      | Checking…                                    |
      | You have the latest version                  |
      | Couldn't check. Try again with a connection  |
      | Updating…                                    |
      | Version 0.10.0 is ready                      |
      | Couldn't update. Try again with a connection |

  Scenario: The message and the buttons fit on a small phone
    Given the app is in Spanish on a phone 320 pixels wide
    And the app couldn't update
    When I am on the home page
    Then I see the whole message, the "Actualizar" button, the version, and the "Buscar actualizaciones" and "Novedades" buttons
    And the page doesn't scroll sideways
