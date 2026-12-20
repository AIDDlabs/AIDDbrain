# Product scope: [Brief](../product.brief.md#scope)
# Scenarios inherit the Feature tags. Tag other Specs that a Scenario covers.
@F0005 @S0005
Feature: Review the wiki

  @SC0035
  Scenario: report broken references
    Given a page links to a missing source, a missing page, and a missing heading anchor
    And the index links to a missing page and has no entry for another page
    When the user requests a review of the wiki
    Then the report lists each broken reference with its type, page, and link target
    And the report does not list external links or links in code
    And the wiki and the sources stay unchanged

  @SC0036
  Scenario: group pages to compare
    Given two pages cite the same source
    And two linked pages cite no common source
    When the user requests a review of the wiki
    Then the review compares the pages that cite each source with that source
    And the review compares the two linked pages
    And the review does not join groups that share a page

  @SC0037
  Scenario: limit a review to a topic
    Given the wiki has pages in different groups
    When the user requests a review of one topic
    Then the review covers the topic page and each group that contains it
    And the report has no findings for other pages

  @SC0038
  Scenario: reject invalid input
    Given the topic does not exist, the topic slug is invalid, a page has no frontmatter, or the wiki is outside the project
    When the user requests a review
    Then the review reports an error

  @SC0039
  Scenario: report conflicting statements
    Given two pages that cite the same source make statements that cannot both be true
    And a page makes a statement that its source contradicts
    When the user requests a review of the wiki
    Then the report quotes the statements of each conflict with the path of each page or source
    And the report tells the user how to repair each finding
    And the wiki stays unchanged
