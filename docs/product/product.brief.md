# AIDDbrain — Brief

AIDDbrain keeps project knowledge current. AI agents use it to answer questions with citations. People use it to understand the product, its technology, and its processes.

## Product scope

- Maintain a Markdown wiki from project documents. Follow the [LLM Wiki approach](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) by Andrej Karpathy.
- Use the wiki for project knowledge. Use code analysis as a source of project knowledge when applicable.
- Support projects that use different development methods.
- Keep code, tests, and project management in their own systems.

## Minimum Viable Product

- Ingest a project source that the user supplies.
- Create or update its wiki page and index entry.
- Answer a question from the wiki and cite the original source.
- Let the user open the source and verify the answer.

## Knowledge operations

- Let people and agents request ingestion or a scan for new and changed sources.
- Scan new and active sources. Skip closed sources.
- Keep current requirements, rules, and acceptance criteria with their identifiers and citations.
- Update the wiki when knowledge changes. Preserve historical source records.
- Review the wiki for conflicts, obsolete information, gaps, and broken references.

## Human understanding

- Support direct wiki access in standard Markdown tools and editors such as Obsidian.
- Generate explainers on request to help people learn, onboard, or communicate. Use diagrams, interactive examples, and simulations when they help.
- Use the Overview as the Explorer home page. Introduce the project's business, technology, processes, and documentation.
- Use the Explorer to give people additional access to wiki pages and explainers.

## Project principles

- Use [domain terms and relationships](domain.diagram.md) for knowledge, sources, and explainers.
- Use open formats and Git to record changes.
- Keep the system simple. Use only the infrastructure that the project needs.
