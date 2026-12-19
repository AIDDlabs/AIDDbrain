@F0001 @S0001
Feature: Source ingestion

  @SC0001 @S0001R1
  Scenario: Create and update a topic page
    Given a source with a project decision
    When the skill ingests the source twice with revised decision text
    Then one entry contains the revised decision
    And other entries and the source remain intact

  @SC0002 @S0001R2
  Scenario: Cite a source with spaces in its path
    Given a project source with spaces in its path
    When the skill records the decision
    Then the citation on the decision line resolves to the original source

  @SC0003 @S0001R2
  Scenario: Reject an external source
    When the skill receives a path outside the project
    Then ingestion fails before it writes project data

  @SC0004 @S0001R3
  Scenario: Rebuild the index
    Given an existing wiki page for another topic
    When the skill records a decision on a new page
    Then the index links to both pages in file name order

  @SC0005 @S0001R4
  Scenario: Complete the first ingestion
    When the skill ingests a Draft source successfully
    Then the source status is Active

  @SC0006 @S0001R4
  Scenario: Recover from an index write failure
    Given a Draft source
    When publishing the index fails after the page is written
    Then the previous page and source status are preserved

  @SC0007 @S0001R5
  Scenario: Explain how citations work across two documents
    Given a wiki page that links to the data model
    When the skill ingests the answer-from-wiki specification
    Then the page distinguishes linking to a document from verifying its support for an answer
    And both links resolve to the original documents
    And repeating ingestion preserves one explanation and the original files

  @SC0008 @S0001R6
  Scenario Outline: Reject revisions without changing the wiki
    Given a topic page with an existing source
    When a revision <problem>
    Then ingestion rejects the revision before publication
    Examples:
      | problem                         |
      | omits an existing citation      |
      | cites a file outside the project |
      | uses an outdated previous body  |
