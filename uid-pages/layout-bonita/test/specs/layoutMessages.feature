Feature: The Bonita layout follows only the messages of the pages it hosts

  Background:
    Given The current language in BOS_Locale is "en"
    And The URL target to the application "appName1"
    And A user is connected without sso
    And I visit the index page

  Scenario: A message from another website cannot run a script in the layout
    When A window of another origin posts a success message with the target URL "javascript:void(window.injectedScriptRan=true)"
    Then The script of the target URL has not run

  Scenario: A message from another website cannot make the layout navigate
    When A window of another origin posts a success message with the target URL "index.html?navigated=true"
    Then The page has not navigated

  Scenario: A message from another website cannot change the layout URL
    When A window of another origin posts a replaceState message setting "filter" to "open"
    Then The URL has no parameter "filter"

  Scenario: A page of the layout cannot make it run a javascript URL
    When A window of the same origin posts a success message with the target URL "javascript:void(window.injectedScriptRan=true)"
    Then The script of the target URL has not run

  Scenario: A page of the layout cannot make it run a javascript URL written with spaces and capitals
    When A window of the same origin posts a success message with the target URL "  JavaScript:void(window.injectedScriptRan=true)"
    Then The script of the target URL has not run

  Scenario: A page of the layout cannot make it navigate to a data URL
    When A window of the same origin posts a success message with the target URL "data:text/html,navigated"
    Then The page has not navigated

  Scenario: A page of the layout makes it navigate to the target URL after a success
    When A window of the same origin posts a success message with the target URL "index.html?navigated=true"
    Then The URL parameter "navigated" is "true"

  Scenario: A page of the layout makes it navigate to another website after a success
    When A window of the same origin posts a success message with a target URL on another website
    Then The layout navigates to the page of the other website

  Scenario: A page of the layout makes it reload after a task is submitted
    When A window of the same origin posts a success message for the action "Submit task"
    Then The page has been reloaded

  Scenario: A page of the layout updates the layout URL parameters
    When A window of the same origin posts a replaceState message setting "filter" to "open"
    Then The URL parameter "filter" is "open"
