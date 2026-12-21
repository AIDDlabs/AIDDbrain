---
title: "Domain Model"
topic: domain-model
---

# Domain Model

The domain model shows how sources, topics, pages, the index, and explainers relate, and which rules keep the data valid. [AIDDbrain domain](../../../docs/product/domain.diagram.md)

## Entities and relationships

- A source supplies evidence. A citation in a page points to one source. A source can exist before a page cites it. Removing a citation leaves the source intact.
- A topic identifies a subject. Each page describes one primary topic. A topic can have several pages.
- The index is derived from the pages. It can be rebuilt when a page moves.
- An explainer draws knowledge from one or more pages. A page can contribute to any number of explainers. Each part of an explainer links to its page, and the explainer lists the pages that it uses. The Overview is the explainer with the role of Explorer home page.

## Representation

- Source: the original document, with separate source metadata for location and status.
- Page: Markdown with YAML frontmatter, with the topic, the current statements, and the identifiers of requirements, rules, and acceptance criteria.
- Citation: a link in the Markdown text, next to the statement that it supports.
- Index: a reproducible Markdown list.
- Explainer: standalone HTML with a subject and an explanation based on wiki knowledge.

Read the domain for the diagram, the entity attributes, an example, and the open design questions. [AIDDbrain domain](../../../docs/product/domain.diagram.md)
