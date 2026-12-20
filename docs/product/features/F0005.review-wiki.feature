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

  @SC0043
  Scenario: report obsolete statements
    Given a source changed after the last commit of a page that cites it
    And another source has uncommitted changes
    When the user requests a review of the wiki
    Then the review compares each of these pages with the changes of its source
    And the report quotes each statement that the changed source no longer supports, with the page and source paths
    And a source change that does not affect the page gives no finding
    And the wiki and the sources stay unchanged

  @SC0044
  Scenario: report sources without pages
    Given the source register has an Active source that no page cites
    And it has Closed and Removed sources that no page cites
    When the user requests a review of the wiki
    Then the report lists only the Active source as a gap
    And a review of one topic does not report gaps

  @SC0045
  Scenario: skip the obsolete check without Git
    Given the project is not a Git repository, or a cited source has no commit
    When the user requests a review of the wiki
    Then the review skips the obsolete check for it
    And the report gives a warning
    And the review reports the other findings

  @SC0050 @S0006
  Scenario: report outdated explainers
    Given a wiki page changed after the last commit of an explainer that uses it
    And another explainer uses a page that does not exist
    When the user requests a review of the wiki
    Then the review compares the explainer with the change of the page
    And the report lists the explainer that the change makes untrue or incomplete
    And the report lists the missing page as a broken reference of the other explainer
    And a review of one topic does not report explainers
