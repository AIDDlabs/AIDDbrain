# Product scope: [Brief](../product.brief.md#scope)
# Scenarios inherit the Feature tags. Tag other Specs that a Scenario covers.
@F0002 @S0002
Feature: Answer a question from the wiki

  @SC0009
  Scenario: Answer a question about an ingested decision
    Given the wiki records that customers can cancel an invoice before payment
    When the user asks when a customer can cancel an invoice
    Then the answer says that a customer can cancel the invoice before payment

  @SC0010
  Scenario: Open a citation to a file with spaces in its name
    Given the wiki statement cites the original file "docs/decisions/Billing policy.md"
    When the user opens the citation from the answer in Codex CLI
    Then the citation opens that original file
    And the file supports the answer

  @SC0011
  Scenario: Ask a question the wiki cannot answer
    Given the wiki contains no statement about refund deadlines
    When the user asks about refund deadlines
    Then the response reports that the wiki has insufficient information

  @SC0012
  Scenario: The original file is unavailable
    Given the wiki records the invoice cancellation decision
    And the original source file is unavailable
    When the user asks when a customer can cancel an invoice
    Then the response reports that the citation cannot be verified

  @SC0013
  Scenario: The citation points outside the project
    Given the wiki records the invoice cancellation decision
    And its citation resolves outside the project root through a symbolic link
    When the user asks when a customer can cancel an invoice
    Then the response reports that the citation cannot be verified
    And the skill does not read the file outside the project

  @SC0014
  Scenario: The original file does not support the wiki statement
    Given the wiki records the invoice cancellation decision
    And the original source only describes how to download an invoice
    When the user asks when a customer can cancel an invoice
    Then the response reports that the citation cannot be verified
    And the response omits that citation
