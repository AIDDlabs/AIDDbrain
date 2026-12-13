@S0004R3
Feature: Reuse the publication commit
  Scenario: SC1 Repeat a release
    Given the static output is on origin/gh-pages
    When the maintainer runs bun run release with the same output
    Then the publication branch has the same commit
