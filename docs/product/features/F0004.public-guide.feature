# Product scope: [Brief](../product.brief.md#scope)
# Scenarios inherit the Feature tags. Tag other Specs that a Scenario covers.
@F0004 @S0004
Feature: Publish the public guide

  @SC0021
  Scenario: Open the example and the references
    Given the static guide is available at /AIDDbrain/
    When a reader opens the example and documentation sections
    Then the example shows the four skills, the citation check, and the repair of a moved source
    And the reference links point to the existing documents and AIDDbook

  @SC0041
  Scenario: Learn how AIDDbrain works
    Given the reader opens the home page
    When the reader selects How it works
    Then the page explains the data in aiddbrain/ and the source statuses with their changes
    And the page lists each skill with what it changes and a link to its instructions

  @SC0051
  Scenario: Open an explainer from the guide
    Given the static guide is available at /AIDDbrain/
    When a reader selects the Overview on the Documentation page
    Then the guide opens the Overview explainer
    And each wiki link of the Overview opens a wiki page under the base path

  @SC0042
  Scenario: An agent finds the skills in llms.txt
    Given the static guide is available at /AIDDbrain/
    When an agent opens llms.txt under the base path
    Then the file has a title, a summary, and installation steps
    And it links to each skill instructions and each skill script as raw files

  @SC0022
  Scenario: Use the menu and save a theme
    Given a reader opens the guide on a narrow screen
    When the reader selects the dark theme and reloads the guide
    Then the guide uses the dark theme
    And the navigation and footer remain available

  @SC0023
  Scenario: Open Documentation and return to the home page
    Given the reader opens the home page
    When the reader selects Documentation
    Then each reference has a summary and a source link
    And the Home link returns to the guide

  @SC0024
  Scenario: Open a local home alias
    Given the maintainer runs the Astro development server
    When the maintainer opens the server root or the base path without a final slash
    Then the server redirects to /AIDDbrain/

  @SC0025
  Scenario: Publish to a local remote
    Given an isolated Git repository with a local origin
    When the maintainer runs bun run release and verification passes
    Then origin has the static files and .nojekyll on gh-pages
    And the source branch has the same commit and working files

  @SC0026
  Scenario: Repeat a release
    Given the static output is on origin/gh-pages
    When the maintainer runs bun run release with the same output
    Then the publication branch has the same commit

  @SC0027
  Scenario: Reject a release with a missing file
    Given verification requires .nojekyll
    When the maintainer removes .nojekyll from the public directory and runs bun run release
    Then the command fails
    And the local and remote publication branches have the same commits as before
