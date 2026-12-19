# Changelog

## Unreleased

## 0.5.4 - 2026-12-13

### Added

- Add a public guide with a sample wiki workflow and a local release command for GitHub Pages.
- Include project-local copies of the three skills so Codex can use them in this repository.

### Changed

- Align the public guide with AIDDbook. Use the same navigation and footer layout, and let readers select a light or dark theme.
- Add a Documentation explainer with a summary and source link for each reference. Link back to the home page from the menu and the brand.
- Keep the public guide menu centered on wide screens and place the repository link in the footer. Let readers skip to the main content with the keyboard.
- Use one catalog for the Documentation page and its link checks.

### Documentation

- Use the AIDDbook change model. Store Requests, Specs, and Features in the AIDDbook 0.10.0 folders under `docs/`. Archive verification reports with their Requests.
- Document the `failed` cycle status for changes that end with unmet verification criteria.
- Add the `test` type for Requests and Specs that improve coverage of existing behavior.
- Link to AIDDbook for the AIDD framework and explainers.
- Simplify the README and Playbook. Archive closed Intents and use `related` to record the cycle history in each Spec.

## 0.5.3 - 2026-12-05

### Documentation

- Record the project owner's acceptance of the original-source citation requirement (S0002R2) based on the existing verification evidence.

## 0.5.2 - 2026-12-05

### Documentation

- Explain how to keep the wiki current when an active source changes.
- Adopt the alpha spec-driven development process for AIDDbrain contributors.

## 0.5.1 - 2026-12-04

### Added

- Add five verified source guides to the AIDDbrain project wiki from the v0.5.0 dogfooding run. The index covers the product, roadmap, release history, repository maintenance, and visual design.

## 0.5.0 - 2026-12-04

### Changed

- The scan-sources skill ingests every candidate by default and reports the result for each source. Request a preview to inspect candidates without updating the wiki.

## 0.4.0 - 2026-12-04

### Changed

- Use the ingest-source skill to update a topic page with guidance and verified links from multiple sources.

## 0.3.0 - 2026-12-04

### Added

- Use the scan-sources skill to preview new documents and changes to active sources in a project folder against a Git reference before ingestion.

## 0.2.0 - 2026-12-04

### Added

- Use the `answer-from-wiki` skill to ask about a project decision and get a verified link to the original document. The skill reports missing evidence, conflicts, and citations it cannot verify.

## 0.1.0 - 2026-12-03

### Added

- Use the `ingest-source` skill to record a project decision from a local Markdown or plain-text document. The skill links the decision to the original document, adds the wiki page to the index, and marks a new or draft source as `Active`.
