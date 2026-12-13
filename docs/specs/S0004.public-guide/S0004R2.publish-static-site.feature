@S0004R2
Feature: Publish the static site
  Scenario: SC1 Publish to a local remote
    Given an isolated Git repository with a local origin
    When the maintainer runs bun run release and verification passes
    Then origin has the static files and .nojekyll on gh-pages
    And the source branch has the same commit and working files
