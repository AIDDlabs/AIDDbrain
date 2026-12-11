@S0004R4
Feature: Stop when verification fails
  Scenario: SC1 Reject a release with a missing file
    Given verification requires .nojekyll
    When the maintainer removes .nojekyll from the public directory and runs bun run release
    Then the command fails
    And the local and remote publication branches have the same commits as before
