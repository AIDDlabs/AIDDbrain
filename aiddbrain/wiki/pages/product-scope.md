---
title: "Product Scope"
topic: product-scope
---

# Product Scope

AIDDbrain keeps project knowledge current. AI agents use it to answer questions with citations. People use it to understand the product, its technology, and its processes. [AIDDbrain Brief](../../../docs/product/product.brief.md)

## Users and problem

- AI agents that work on a project in the user's harness need current project knowledge and a source for each statement.
- People who build, learn, or explain a project need to find an answer and check it in the original document.
- Project knowledge is in many documents that change over time. Agents and people cannot easily find the current answer, or check which document supports it.

## Intent and success measure

AIDDbrain maintains a Markdown wiki from project documents, with the LLM Wiki approach. Success: a user asks a question, gets an answer from the wiki, and opens the cited original document to verify it.

Principles: use the domain terms, use open formats and Git to record changes, and keep the system simple.

## Scope

- Minimum viable product: ingest a source, create or update its page and index entry, answer a question with a citation, and let the user verify it.
- Knowledge operations: ingestion and scans on request, current requirements and rules with their identifiers, history of source records, and a review for conflicts, obsolete information, gaps, and broken references.
- Human understanding: direct wiki access in Markdown editors such as Obsidian, explainers on request, the Overview as the Explorer home page, and the Explorer.
- Out of scope: code, tests, and project management, and a required development method.

Read the Brief for the complete scope and its links to the glossary, the domain, and the design system. [AIDDbrain Brief](../../../docs/product/product.brief.md)
