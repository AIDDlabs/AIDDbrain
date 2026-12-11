@S0004R1
Feature: Read the public guide
  Scenario: SC1 Open the example and the references
    Given the static guide is available at /AIDDbrain/
    When a reader opens the example and documentation sections
    Then the example shows the three skills and the citation check
    And the reference links point to the existing documents and AIDDbook

  Scenario: SC2 Use the menu and save a theme
    Given a reader opens the guide on a narrow screen
    When the reader selects the dark theme and reloads the guide
    Then the guide uses the dark theme
    And the navigation and footer remain available

  Scenario: SC3 Open Documentation and return to the home page
    Given the reader opens the home page
    When the reader selects Documentation
    Then each reference has a summary and a source link
    And the Home link returns to the guide

  Scenario: SC4 Open a local home alias
    Given the maintainer runs the Astro development server
    When the maintainer opens the server root or the base path without a final slash
    Then the server redirects to /AIDDbrain/
