# AIDDbrain — Brief

> This brief defines who uses AIDDbrain and what the product must do.

AIDDbrain keeps project knowledge current. AI agents use it to answer questions with citations. People use it to understand the product, its technology, and its processes.

## Context

### Users

- AI agents that work on a project in the user's harness. They need current project knowledge and a source for each statement.
- People who build, learn, or explain a project. They need to find an answer and check it in the original document.

### Problem

Project knowledge is in many documents that change over time. Agents and people cannot easily find the current answer, or check which document supports it.

## Product intent

Maintain a Markdown wiki from project documents. Follow the [LLM Wiki approach](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) by Andrej Karpathy.
Use the wiki for project knowledge. Use code analysis as a source of project knowledge when applicable.

### Success measure

A user asks a question, gets an answer from the wiki, and opens the cited original document to verify it. The [roadmap](../../ROADMAP.md) gives the completion check for each milestone.

### Principles

- Use [domain terms and relationships](domain.diagram.md) for knowledge, sources, and explainers.
- Use open formats and Git to record changes.
- Keep the system simple. Use only the infrastructure that the project needs.

## Scope

See the [roadmap](../../ROADMAP.md) for product priorities.

### In scope

#### Minimum Viable Product

- Ingest a project source that the user supplies.
- Create or update its wiki page and index entry.
- Answer a question from the wiki and cite the original source.
- Let the user open the source and verify the answer.

#### Knowledge operations

- Let people and agents request ingestion or a scan for new and changed sources.
- Scan new and active sources. Skip closed sources.
- Keep current requirements, rules, and acceptance criteria with their identifiers and citations.
- Update the wiki when knowledge changes. Preserve historical source records.
- Review the wiki for conflicts, obsolete information, gaps, and broken references.

#### Human understanding

- Support direct wiki access in standard Markdown tools and editors such as Obsidian.
- Generate explainers on request to help people learn, onboard, or communicate. Use diagrams, interactive examples, and simulations when they help.
- Use the Overview as the Explorer home page. Introduce the project's business, technology, processes, and documentation.
- Use the Explorer to give people additional access to wiki pages and explainers.

### Out of scope

- Code, tests, and project management. They stay in their own systems.
- A required development method. AIDDbrain supports projects that use different methods.

## Domain

Use the [glossary](glossary.md) for business terms.
Check the [domain diagram](domain.diagram.md) before you change a business rule.

## User interface

Follow the [design system](DESIGN.md) when you change documents, diagrams, or explainers.
See the [dogfooding results](wiki-dogfooding.md) for what readers need from wiki pages.

## Behavior

Specify behavior as Scenarios in [Features](features/). The Scenarios are the behavior contract.
