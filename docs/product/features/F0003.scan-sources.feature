# Product scope: [Brief](../product.brief.md#scope)
# Scenarios inherit the Feature tags. Tag other Specs that a Scenario covers.
@F0003 @S0003
Feature: Scan project sources

  @SC0015
  Scenario: find new sources
    Given a folder contains new and draft Markdown documents and a subfolder
    When the user scans the folder
    Then the report lists the new and draft documents directly in the folder

  @SC0016
  Scenario: check active sources
    Given active documents have changed, stayed the same, or have no baseline
    When the user scans the folder with a reference commit
    Then the report identifies changed documents and documents with no baseline

  @SC0017
  Scenario: preserve sources
    Given a folder contains a closed source and a link outside the project
    When the user scans the folder
    Then the scan excludes both entries
    And the original documents stay unchanged

  @SC0018
  Scenario: reject invalid input
    Given a folder is outside the project or the reference commit is invalid
    When the user requests a scan
    Then the scan reports an error

  @SC0019 @S0001
  Scenario: ingest a batch with a failure
    Given a folder contains a new document, a changed active source, and an active source with no baseline
    And a second new document has invalid UTF-8 encoding
    When the user scans the folder
    Then the wiki cites the three valid sources at their original paths
    And the user does not have to select a source
    And the report gives the outcome for each candidate and the reason for the failed ingestion

  @SC0020
  Scenario: preview a batch
    Given a folder contains new and changed documents and an active source with no baseline
    When the user requests a scan preview
    Then the report lists each candidate in its scan group
    And the wiki and source register stay unchanged

  @SC0028
  Scenario: report a registered source that no longer exists
    Given an active source and a closed source are registered in a folder
    And both files were moved out of the folder
    When the user scans the folder
    Then the report lists the active source and the closed source as missing
    And the scan does not ingest the missing sources
    And the wiki and source register stay unchanged

  @SC0032
  Scenario: skip a removed source and find it again when it returns
    Given a removed source is registered in a folder and has no file
    When the user scans the folder
    Then the report does not list the removed source
    When the file appears again at the same path and the user scans the folder
    Then the report lists the source as new

  @SC0040 @S0005
  Scenario: suggest a review after a scan with changes
    Given a scan finds a changed source or a missing source
    When the scan ends
    Then the agent suggests a review of the wiki
    And the agent does not run the review
