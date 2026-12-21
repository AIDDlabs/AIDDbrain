---
title: "Domain Terms"
topic: domain-terms
---

# Domain Terms

Use these terms when you talk about AIDDbrain. [AIDDbrain Glossary](../../../docs/product/glossary.md)

## Knowledge

- A source is a project document that provides knowledge for the wiki. It is a document, not a code file. Code analysis can also provide knowledge.
- The wiki is a collection of linked Markdown pages with current project knowledge. A page describes a topic. The index lists links to the pages.
- A citation is a reference to a source that supports a statement in the wiki.

## Source status

- `Draft`: the source needs its first ingestion.
- `Active`: AIDDbrain processed the source and checks it for changes.
- `Closed`: AIDDbrain no longer checks the source. Its file stays in its original location.
- `Removed`: the project deleted the source. AIDDbrain keeps its record, and no page cites it.

Source status controls ingestion, not the validity of knowledge.

## Knowledge operations

- Ingestion adds or updates wiki knowledge from sources. A scan finds new sources and changes to active sources. A query asks the wiki for information.
- A review examines the wiki. It finds broken references, conflicts, obsolete statements, and gaps.
- A broken reference is a link to a source, page, or heading that does not exist, or a page that the index does not list. A conflict is two statements that cannot both be true. An obsolete statement is a statement that its source no longer supports after the source changed. A gap is knowledge in an active source that the wiki does not contain.

## Human understanding

- An explainer is a standalone HTML document that uses wiki knowledge to help people understand a subject or process. The Overview is the explainer that describes the business, technology, processes, and documentation of a project.
- The Explorer is a web interface that displays wiki pages and explainers. The Overview is its home page.

Read the Glossary for the exact definitions. [AIDDbrain Glossary](../../../docs/product/glossary.md)
