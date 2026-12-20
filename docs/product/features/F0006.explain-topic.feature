# Product scope: [Brief](../product.brief.md#scope)
# Scenarios inherit the Feature tags. Tag other Specs that a Scenario covers.
@F0006 @S0006
Feature: Explain a topic

  @SC0046
  Scenario: save a standalone explainer
    Given an explainer links each part to an existing wiki page
    And its metadata lists exactly the linked pages
    And it loads no external resource
    When the agent saves the explainer
    Then the file is in aiddbrain/explainers with the explainer slug
    And the wiki and the sources stay unchanged

  @SC0047
  Scenario: reject an external resource
    Given an explainer loads a stylesheet, a script, a font, an image, or data from outside the file
    When the agent saves the explainer
    Then the save fails with the element that loads the resource
    And no file is written

  @SC0048
  Scenario: reject invalid links and metadata
    Given an explainer links to a missing wiki page or to a source, or its metadata does not match its links
    When the agent saves the explainer
    Then the save fails with the link or the pages that do not match

  @SC0049
  Scenario: explain a subject from the wiki
    Given the wiki has pages about the subject
    When the user asks for an explainer of the subject
    Then the explainer has a short summary, a diagram whose parts show their explanation and wiki page, and a text equivalent
    And each statement comes from a linked wiki page
    And when the wiki does not have the knowledge, the agent proposes the sources to ingest and creates no explainer
