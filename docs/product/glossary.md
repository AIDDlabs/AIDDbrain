# AIDDbrain — Glossary

> Use these definitions for the terms in AIDDbrain.

Read the [Brief](product.brief.md) for the product context.

## Knowledge

| Term | Definition |
| --- | --- |
| Source | A project document that provides knowledge for the wiki. |
| Wiki | A collection of linked Markdown pages that contain current project knowledge. |
| Topic | The subject of a page. |
| Index | A list of links to wiki pages. |
| Page | A Markdown document that describes a topic. |
| Citation | A reference to a source that supports a statement in the wiki. |

A source is a document, not a code file. Code analysis can also provide knowledge for the wiki. The wiki describes the project, not only its code.

## Source Status

| Term | Definition |
| --- | --- |
| Draft | A source that needs its first ingestion. |
| Active | A source that AIDDbrain processed and checks for changes. |
| Closed | A source that AIDDbrain no longer checks for changes. Its file stays in its original location. |
| Removed | A source that the project deleted. AIDDbrain keeps its record, and no page cites it. |

Source status controls ingestion, not the validity of knowledge.

## Knowledge Operations

| Term | Definition |
| --- | --- |
| Ingestion | The process that adds or updates wiki knowledge from sources. |
| Scan | The examination of project documents to find new sources and changes to active sources. |
| Query | A request for information from the wiki. |
| Review | The examination of the wiki for conflicts, obsolete knowledge, missing information, and broken references. |
| Broken reference | A link in the wiki to a source, page, or heading that does not exist, or a page that the index does not list. |
| Conflict | Two statements in the wiki, or in a page and its source, that cannot both be true. |
| Obsolete statement | A statement in a page that its source no longer supports after the source changed. |
| Gap | Knowledge in an active source that the wiki does not contain. The review reports each active source that no page cites. |

## Human Understanding

| Term | Definition |
| --- | --- |
| Explainer | A standalone HTML document that uses wiki knowledge to help humans understand a subject or process. |
| Overview | An explainer that describes the business, technology, processes, and documentation of a project. |
| Explorer | A web interface that displays wiki pages and explainers. |

The Overview is the home page of the Explorer. Humans request other explainers as necessary.
