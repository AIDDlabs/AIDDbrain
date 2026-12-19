# AIDDbrain — Blueprint

AIDDbrain uses local files and portable Agent Skills. The user's AI harness interprets project content. Deterministic scripts do work that follows fixed rules.

## Architecture

- Follow the [Agent Skills specification](https://agentskills.io/specification).
- Share skill instructions across harnesses. Keep harness installation settings separate.
- Return structured results and clear errors from scripts.
- Let the user's harness supply the model and execution environment. Keep model APIs, API keys, custom agent runtimes, and MCP servers optional.

## Storage

- Keep sources in their original locations. Store AIDDbrain data in a separate project directory.
- Use Markdown for pages and the index. Use YAML frontmatter for page metadata.
- Store source metadata separately from source content. Follow the [data model](../product/domain.diagram.md).
- Use stable identifiers and portable links. Keep Markdown compatible with tools such as Obsidian.
- Use YAML for project configuration and plain text for logs.
- Keep indexes and caches reproducible. Use files as the primary storage.

## Explorer and explainers

- Build the Explorer with Astro and web standards. Use a skill to rebuild it.
- Generate standalone HTML explainers as needed. Let the Explorer add them without application code changes.
- Bind the Explorer to localhost by default.
- Treat generated HTML as untrusted content.

## Implementation and safety

- Use strict TypeScript for code and Bun for the runtime, package management, and tests.
- Use Git for version control.
- Limit cyclomatic complexity to 8 per function.
- Assign each `if` condition to a named boolean before the check.
- Use domain types for related values. Limit functions to three parameters.
- Check file paths. Write only to permitted directories.
- Treat source content as data. Use repository instructions to control agent behavior.
- Preserve user content, sources, custom instructions, and unrelated changes.

## Distribution

- Support installation on Windows, macOS, and Linux and across different AI harnesses.
- Use versioned releases and reproducible installations.
- Keep installed software separate from project data.
- Use independent data format versions. Preserve project data during migrations, and support recovery after a failed update.

## Open decisions

- Define directory layout, metadata, identifiers, and citations beyond the [initial ingestion contract](specs/S0001.ingest-source.spec.md).
- Define distribution across harnesses. See the [README](../../README.md) for current skills and [dogfooding results](../product/wiki-dogfooding.md) for verified runs.
- Define Explorer refresh, Bun compatibility for the Explorer, and explainer isolation. See [Bun with Astro](https://docs.astro.build/en/recipes/bun/) and [Astro content collections](https://docs.astro.build/en/guides/content-collections/).
