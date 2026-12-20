---
title: "Product Overview"
topic: product-overview
---

# Product overview

AIDDbrain uses skills to maintain a local Markdown wiki from project documents. People can read the wiki in a Markdown editor. Use the README to find the current workflow and project references. [AIDDbrain README](../../../README.md)

## Current workflow

1. Use `ingest-source` to add or update one project document.
2. Use `scan-sources` with a project folder and a Git reference. By default, the scan ingests new documents and changes to active sources. It skips closed sources. Request a preview to list candidates without updating the wiki.
3. Use `review-wiki` to find broken references, conflicting statements, obsolete statements, gaps, and outdated explainers in the whole wiki or in one topic. The review only reports. Repair each finding with `ingest-source`.
4. Use `explain-topic` to create a standalone HTML explainer from the wiki, for example the Overview of the project.
5. Use `answer-from-wiki` to ask a question. Follow the citation to verify the answer in the original document.

See the [AIDDbrain README](../../../README.md) for the current workflow and the [product roadmap](../../../ROADMAP.md) for the current goals and the planned Explorer.

Use the project documents list in the README to find the Brief, the Blueprint, and the Playbook.
