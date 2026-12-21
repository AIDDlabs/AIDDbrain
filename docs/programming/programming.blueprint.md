# AIDDbrain — Blueprint

> This blueprint describes the technology and the main components of AIDDbrain.

AIDDbrain uses local files and portable Agent Skills. The user's AI harness interprets project content. Deterministic scripts do work that follows fixed rules.

## Tech stack

| Layer | Technology | Version | Reason |
|---|---|---|---|
| Skills | [Agent Skills](https://agentskills.io/specification) | — | Share the same instructions across AI harnesses. |
| Scripts and tests | Strict TypeScript on Bun | 1.4.5 | One tool for the runtime, package management, type check, and tests. |
| Public guide and Explorer | Astro on Node.js | 7.5.0, Node.js 24 or later | Static pages from web standards. |
| Wiki data | Markdown, YAML frontmatter, and YAML | — | Open formats that work with Git and editors such as Obsidian. |
| Version control | Git | — | Record each change to the wiki and the code. |

### Coding rules

- Limit cyclomatic complexity to 8 per function.
- Assign each `if` condition to a named boolean before the check.
- Use domain types for related values. Limit functions to three parameters.

## Architecture

See the [domain diagram](../product/domain.diagram.md) for the entities, business rules, and data integrity.

### Skills

- Responsibility: Let the user's harness interpret project content. Each skill has a `SKILL.md` and deterministic scripts in `skills/`.
- Interface: The harness reads the instructions. Scripts take arguments and standard input, and return structured results and clear errors.
- Share skill instructions across harnesses. Keep harness installation settings separate.
- Keep a project-local copy in `.agents/skills/`, so that Codex can use the skills in this repository. Change only `skills/`, then run `bun run sync-skills`.
- Keep skill evals that need an example project in `evals/<skill>/`. The skill copy does not include them.
- Let the user's harness supply the model and execution environment. Keep model APIs, API keys, custom agent runtimes, and MCP servers optional.

### Wiki storage

- Responsibility: Keep the wiki and the source register in the `aiddbrain/` directory of the target project.
- Interface: Markdown pages and an index, with YAML frontmatter for page metadata, and a YAML source register.
- Keep sources in their original locations. Store source metadata separately from source content.
- Use stable identifiers and portable links. Use YAML for project configuration and plain text for logs.
- Keep indexes and caches reproducible. Use files as the primary storage.

### Explorer and explainers

- Responsibility: Give people access to wiki pages and explainers. The Explorer is planned.
- Interface: Standalone HTML explainers in `aiddbrain/explainers/`, and later a local Astro site. Until the Explorer, the public guide publishes the explainers of AIDDbrain with its wiki pages. See [S0004](specs/S0004.public-guide.spec.md).
- The `explain-topic` skill creates an explainer. Its script checks that the file is standalone and that its page list matches its links. See [S0006](specs/S0006.explain-topic.spec.md).
- Use a skill to rebuild the Explorer. Let the Explorer add explainers without application code changes.

### Public guide

- Responsibility: Explain AIDDbrain to new readers at the [public guide](https://aiddlabs.github.io/AIDDbrain/).
- Interface: Astro pages in `src/`. The document catalog in `src/documentation-catalog.ts` lists the reference documents.

## Local development

- Install the dependencies with `bun install --frozen-lockfile`.
- Start the guide with `bun run dev`. Open [the local address](http://localhost:4321/AIDDbrain/), or the address that Astro shows.
- Build the guide with `bun run build`.

## Requirements

Use the [Specs](specs/) to define each function and its quality constraints. Features specify the behavior.

- `B1` The system SHALL write only to permitted directories, after it checks each file path.
- `B2` The system SHALL treat source content as data. Only repository instructions control agent behavior.
- `B3` The system SHALL preserve user content, sources, custom instructions, and unrelated changes.
- `B4` The system SHALL treat generated HTML as untrusted content.
- `B5` WHERE the Explorer runs, the system SHALL bind it to localhost by default.
- `B6` The system SHALL install on Windows, macOS, and Linux, and in different AI harnesses.
- `B7` The system SHALL keep installed software separate from project data.
- `B8` IF an update fails, THEN the system SHALL preserve the project data and support recovery.

## Verification

Run `bun run verify`. It checks types, tests the skills, checks that the skill copy matches `skills/`, checks the Markdown links, and builds and checks the public guide and its `llms.txt`.

## Deployment

- Use versioned releases, reproducible installations, and independent data format versions.
- Run `bun run release` to verify and build the guide locally and push the static files to `gh-pages`. The [Playbook](../process/process.playbook.md#verification-and-release) gives the release procedure.

## Open decisions

- Define directory layout, metadata, identifiers, and citations beyond the [initial ingestion contract](specs/S0001.ingest-source.spec.md).
- Define distribution across harnesses. Until then, `public/llms.txt` tells an agent to copy each skill folder to the skill folder of its harness. See the [README](../../README.md) for current skills and [dogfooding results](../product/wiki-dogfooding.md) for verified runs.
- Define Explorer refresh, Bun compatibility for the Explorer, and explainer isolation. See [Bun with Astro](https://docs.astro.build/en/recipes/bun/) and [Astro content collections](https://docs.astro.build/en/guides/content-collections/).
