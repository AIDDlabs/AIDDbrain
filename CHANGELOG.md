# Changelog

## Unreleased

### Added

- Open the [Overview](https://aiddlabs.github.io/AIDDbrain/aiddbrain/explainers/overview.html) explainer on the public guide, from the Documentation page. The guide also publishes the wiki pages that it links to. The local development server serves the same files.
- Explain a topic with the new `explain-topic` skill. The agent creates a standalone HTML explainer from wiki pages, for example the Overview of the project, and saves it in `aiddbrain/explainers/`. Each part links to its wiki page. The review reports an explainer when one of its pages changes.
- Find obsolete statements and gaps with the `review-wiki` skill. With Git, the review finds the pages that cite a source changed after the last commit of the page, and the agent quotes each statement that the change makes untrue. A full review lists each `Active` source that no page cites. Without Git, the review skips the obsolete check and gives a warning.
- Point an agent to [llms.txt](https://aiddlabs.github.io/AIDDbrain/llms.txt). It lists each skill and its scripts as raw links, and tells the agent how to install them in its harness.
- Update the public guide. The home page shows four steps with the review. The library example moves the source, finds it with a review and a scan, and repairs the citation. A new "How it works" page explains the data in `aiddbrain/`, the source statuses, and each skill.
- Review the wiki with the new `review-wiki` skill. It reports broken references and conflicting statements, with the affected pages, for the whole wiki or one topic. It does not change the wiki. After a scan with changed or missing sources, the agent suggests a review.
- Retire a deleted source on request. The agent proposes a plan for the statements that cite it, and a page revision lists the path in `removes`. When no page cites the path, the source register keeps its record with the status `Removed`. A file that returns at the same path is a new source.

### Fixed

- Show the target theme on the theme button of the public guide.
- Update the project-local Codex skills in `.agents/skills/` with the current fixes. Run `bun run sync-skills` after a skill change. Verification fails if the copy differs.
- Use the skill directory in the answer-from-wiki commands, so that the skill works in any harness.
- Keep external links and anchors on a wiki page when you revise it. Only links to project paths are citations.
- Repair wiki citations to a moved source. A page revision can replace the old path, and the source register keeps the status at the new path.
- Report registered Active and Closed sources that no longer exist in a scan, so that you can repair the wiki after a source moves or the project deletes it.

### Changed

- Organize the project documents in the AIDDbook 0.10.0 layout: `docs/product/`, `docs/programming/`, and `docs/process/`. Replace Intents with Requests.
- Check the links in all project Markdown documents during verification.

### Documentation

- Read the wiki in Obsidian: open the project root as a vault and exclude the build and dependency folders. Git ignores `.obsidian/`.
- Use the AIDDbook 0.10.2 templates: badges and a tip in the README, and ranked goals with status and confidence badges in the Roadmap.
- Use the AIDDbook 0.10.0 change model. Use Scenarios as the behavior contract and EARS requirements only for quality constraints. Record system constraints `B1` to `B8` in the Blueprint.
- Apply the AIDDbook templates to the foundation documents. Track open findings in the issue log.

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

- Document the failed closure resolution for changes that end with unmet verification criteria.
- Add the `test` type for Intents and Specs that improve coverage of existing behavior.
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
