# Lessons from the wiki dogfooding trial

> Use these results to see what readers need from wiki pages when AIDDbrain runs on its own documents.

Read the [Brief](product.brief.md) for the product context.

We tested AIDDbrain on its own documentation. The scan found candidate documents. Ingestion registered selected sources, added cited statements to wiki pages, and preserved the original files. We could follow the index to a page and verify its citations. With two sources on citations, the page kept separate statements. The agent combined them when answering, but the page did not preserve that explanation. Adding a statement from the glossary to a page about source storage also showed that sharing a subject is insufficient to guide a reader.

The wiki should help people and agents navigate the project documentation. Its index gives them a starting point. Each topic page briefly describes what the sources cover and helps the reader choose a link. When several sources answer a question together, the page can preserve the explanation with links to the originals.

In the first trial, a user could ask to index a new or changed document or select a document after a scan. Both paths used the same ingestion workflow. The LLM reads the selected sources and related pages, then decides what to summarize, where it belongs, and how to describe the links. Scripts detect changes and validate links. Hooks may invoke the same skills in the future.

Start the next trial with a real question that spans several documents. Check whether a reader can use the updated wiki to find and verify the answer without knowing where it lives.

## Milestone 2 — Update an active source

On 2026-12-04, Codex CLI 0.174.0 ran the v0.5.1 skills on the AIDDbrain repository. The README already had Active status and a citation in the Product Overview page. We revised the README to describe the current skills and refer readers to the roadmap for planned work.

We asked Codex CLI to scan the repository root against v0.5.1 with the default workflow. The scan found README.md as the only changed active source. Ingestion revised the existing Product Overview page. The source stayed Active, and its content, the source register, and the index stayed unchanged during ingestion. The query script resolved both citations on the revised page to their original documents.

This run verified the active-source update in [milestone 2](../../ROADMAP.md). The scan test and the [S0003 verification](../process/requests/archive/R0005.report.md#results-for-r0005-2026-12-04) cover the exclusion of closed sources. Both checks passed with the existing skills.

## Trial — Apply the updated alpha workflow

We asked which documents AIDDbrain keeps at closure and when it records a failed outcome. The Codex workspace ran the installed scan, ingestion, and query workflows on the AIDDbrain repository with Bun 1.4.5.

- The scan compared docs/alfa with Git commit 076a673. It reported three changed Active sources: DESIGN.md, SDLC-SDD.md, and foundation.md.
- Ingestion updated Visual Design and Repository Maintenance. It also checked the revised Playbook and Blueprint as Active sources. The source files retained their hashes during ingestion.
- The query opened Repository Maintenance from the wiki index and resolved its citations to the Playbook, SDLC, and working model. The originals support archiving a Spec-first spec or Spec-anchored Intent at closure. They distinguish a failed check during active work from a failed closure with unmet required criteria.
- The traceability audit matched all 16 criteria in the three living specs to their feature filenames and tags. Two feature titles gained their existing full requirement IDs. All six historical Intents and recorded verification outcomes remained intact.
- All 21 Bun tests, the TypeScript check, and builds of the three CLI scripts passed. This run verified citation destinations through the query workflow.
