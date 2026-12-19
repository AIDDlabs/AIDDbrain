@F0003 @S0003
Feature: Scan project sources

  @SC0015 @S0003R1
  Scenario: find new sources
    Given a folder contains new and draft Markdown documents and a subfolder
    When the user scans the folder
    Then the report lists the new and draft documents directly in the folder

  @SC0016 @S0003R2
  Scenario: check active sources
    Given active documents have changed, stayed the same, or have no baseline
    When the user scans the folder with a reference commit
    Then the report identifies changed documents and documents with no baseline

  @SC0017 @S0003R3
  Scenario: preserve sources
    Given a folder contains a closed source and a link outside the project
    When the user scans the folder
    Then the scan excludes both entries
    And the original documents stay unchanged

  @SC0018 @S0003R4
  Scenario: reject invalid input
    Given a folder is outside the project or the reference commit is invalid
    When the user requests a scan
    Then the scan reports an error

  @SC0019 @S0003R5
  Scenario: ingest a batch with a failure
    Given a folder contains a new document, a changed active source, and an active source with no baseline
    And a second new document has invalid UTF-8 encoding
    When the user scans the folder
    Then the wiki cites the three valid sources at their original paths
    And the user does not have to select a source
    And the report gives the outcome for each candidate and the reason for the failed ingestion

  @SC0020 @S0003R6
  Scenario: preview a batch
    Given a folder contains new and changed documents and an active source with no baseline
    When the user requests a scan preview
    Then the report lists each candidate in its scan group
    And the wiki and source register stay unchanged
