Feature: Install the app and use it offline
  As a person who wants to learn the flags of the world
  I want to install Flageeks on my device and open it without a connection
  So that I can keep learning anywhere, like with any other app

  Scenario: The app can be installed
    Given my browser can install web apps
    When I open the home page
    Then my browser can install the app with the name "Flageeks" and its own icon

  Scenario: The installed app opens in its own window
    Given I have installed the app
    When I open it from my device
    Then I see the home page
    And I do not see the browser's address bar

  Scenario: The app opens without a connection after one visit
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When I lose the connection
    And I open the home page again
    Then I see the "Learn" button
    When I press the "Learn" button
    And I press the "Start" button
    Then I see the name "Argentina"
    And I see the flag of "Argentina"

  Scenario Outline: Flags and maps I have never seen are shown without a connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    And I have not opened Learn
    When I lose the connection
    And I press the "Learn" button
    And I press the "Start" button
    And I search for "<name>" and open its card
    Then I see the flag and the map of "<name>"

    Examples:
      | name        |
      | Spain       |
      | Switzerland |
      | Vanuatu     |

  Scenario: Saved flags don't wait for a slow connection
    Given I have opened the home page once with a connection
    And the app has finished saving its files
    When the connection becomes so slow that no flag arrives
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the flag of "Argentina" at once
    When I press the next arrow
    Then I see the flag of the next country at once

  Scenario: A corrected flag is shown the next time
    Given the app has saved the flag of "Argentina"
    And that flag has been corrected since then
    When I see "Argentina" in Learn with a connection
    Then I see the flag that was saved
    When I open the app again and see "Argentina" in Learn
    Then I see the corrected flag

  Scenario: The first flags don't wait for all the maps and photos
    Given I open the home page for the first time on a slow connection
    And the app is still saving its maps and photos
    When I start a quiz
    Then I see the flag of each question before all the maps and photos are saved

  Scenario: Opening the app never waits for a new version
    Given I have opened the home page before
    And a new version of the app has been published since then
    When I open the home page with a slow connection
    Then I see at once the version that I had before
    And I see the new version when it has been downloaded

  Scenario: The files of two versions are never mixed
    Given I have opened the home page less than 10 minutes ago
    And a new version of the app has been published since then
    When I open the home page with a connection
    Then I see the texts, the styles and the buttons of the version that I had before
    When the app has updated
    Then I see the texts, the styles and the buttons of the new version

  Scenario: The connection fails while the app updates
    Given I have opened the home page before
    And a new version of the app has been published since then
    When the app updates and the connection fails for only some of the files
    And I open the home page again
    Then I see the whole version that I had before
    And the "Learn" button works

  Scenario: The app works when its files cannot be saved
    Given my browser does not allow the app to save files
    When I open the home page with a connection
    And I press the "Learn" button
    And I press the "Start" button
    Then I see the name "Argentina"
    And I see the flag of "Argentina"
