# Product scope: [Brief](../product.brief.md#scope)
# Scenarios inherit the Feature tags. Tag other Specs that a Scenario covers.
@F0001 @S0001
Feature: Source ingestion

  @SC0001
  Scenario: Create and update a topic page
    Given a source with a project decision
    When the skill ingests the source twice with revised decision text
    Then one entry contains the revised decision
    And other entries and the source remain intact

  @SC0002
  Scenario: Cite a source with spaces in its path
    Given a project source with spaces in its path
    When the skill records the decision
    Then the citation on the decision line resolves to the original source

  @SC0003
  Scenario: Reject an external source
    When the skill receives a path outside the project
    Then ingestion fails before it writes project data

  @SC0004
  Scenario: Rebuild the index
    Given an existing wiki page for another topic
    When the skill records a decision on a new page
    Then the index links to both pages in file name order

  @SC0005
  Scenario: Complete the first ingestion
    When the skill ingests a Draft source successfully
    Then the source status is Active

  @SC0006
  Scenario: Recover from an index write failure
    Given a Draft source
    When publishing the index fails after the page is written
    Then the previous page and source status are preserved

  @SC0007
  Scenario: Explain how citations work across two documents
    Given a wiki page that links to the data model
    When the skill ingests the answer-from-wiki specification
    Then the page distinguishes linking to a document from verifying its support for an answer
    And both links resolve to the original documents
    And repeating ingestion preserves one explanation and the original files

  @SC0008
  Scenario Outline: Reject revisions without changing the wiki
    Given a topic page with an existing source
    When a revision <problem>
    Then ingestion rejects the revision before publication
    Examples:
      | problem                         |
      | omits an existing citation      |
      | cites a file outside the project |
      | uses an outdated previous body  |

  @SC0029
  Scenario: Repair a citation to a moved source
    Given a topic page cites an Active source
    And the source moved to a new path in the project
    When a revision cites the new path and replaces the old path
    Then the page cites the source at its new path
    And the source register has an Active record for the new path only

  @SC0030
  Scenario: Reject a revision that keeps a citation to a missing source
    Given a topic page cites a source that moved
    When a revision cites the new path but does not replace the old path
    Then ingestion rejects the revision and names the missing path
    And the page and the source register stay unchanged

  @SC0031
  Scenario: Keep external links and anchors in a revision
    Given a topic page cites a source
    And the page has an external link and a link to an anchor in the page
    When a revision keeps these links and adds a citation with an anchor in the source
    Then ingestion publishes the revision
    And the external link and the anchor link are not sources in the register

  @SC0033
  Scenario: Retire a deleted source that two pages cite
    Given two topic pages cite an Active source
    And the project deleted the source without a new path
    And the user approved the removal plan for the source
    When a revision of the first page removes the citations and lists the source in removes
    Then the source stays Active and the result names the second page
    When a revision of the second page removes the citations and lists the source in removes
    Then the source register shows the source as Removed
    And no page cites the source

  @SC0034
  Scenario: Ingest a removed source that returns
    Given a removed source is registered
    And its file appears again at the same path
    When the skill ingests the source
    Then the source status is Active
