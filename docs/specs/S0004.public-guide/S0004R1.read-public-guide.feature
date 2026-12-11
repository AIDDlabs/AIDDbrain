@S0004R1
Feature: Read the public guide
  Scenario: SC1 Open the example and the references
    Given the static guide is available at /AIDDbrain/
    When a reader opens the example and documentation sections
    Then the example shows the three skills and the citation check
    And the reference links point to the existing documents and AIDDbook
