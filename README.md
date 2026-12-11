# AIDDbrain

**Living knowledge for AI-driven software development.**

[Read the public guide](https://aiddlabs.github.io/AIDDbrain/) · [AIDDbrain repository on GitHub](https://github.com/AIDDlabs/AIDDbrain)

AIDDbrain maintains a Markdown wiki from project documents. AI agents use it to answer questions with citations. People can read the wiki in any Markdown editor.

## Current workflow

1. Use the ingest-source skill to add or update one project document.
2. Use the scan-sources skill with a project folder and a Git reference. It ingests new documents and changes to active sources. It skips closed sources. Request a preview to list candidates without updating the wiki.
3. Use the answer-from-wiki skill to ask a question and follow the citation to the original document.

The roadmap describes planned work for wiki review, explainers, and the Explorer.

## Run the public guide locally

Use Bun 1.4.5 and Node.js 24 or later.

1. Run `bun install --frozen-lockfile`.
2. Run `bun run dev`.
3. Open [the local guide](http://localhost:4321/AIDDbrain/). If Astro selects another port, use the address it shows.

## Verify changes

Run `bun run verify` to check types, run the skill tests, build the guide in `dist/`, and check the home page and its links.

## Publish the guide

1. Run `bun run release`. The command runs verification locally and pushes the static files to `origin/gh-pages`.
2. For the first deployment, open **Settings → Pages**, select **Deploy from a branch**, and select **gh-pages** and **/ (root)**.
3. Open [the public guide](https://aiddlabs.github.io/AIDDbrain/) after GitHub Pages completes the deployment.

Push source changes to `main` separately. Use the [Playbook](docs/process.playbook.md#releases) to publish a product tag and a GitHub Release. A guide release keeps the product and skill versions.

## Design principles

- **Local-first:** keep project data local and use your own AI harness.
- **File-based:** store knowledge in open formats compatible with Git and Obsidian.
- **Skills-driven:** extend your AI tools without a new AI platform.
- **Methodology-agnostic:** work with your existing development process.

> [!NOTE]
> **AI when necessary, code when possible.**
> Use AI for semantic operations and deterministic scripts for everything else where possible.

## Documentation

| Document | Purpose |
| --- | --- |
| [Brief](docs/product.brief.md) | Product vision and scope. |
| [Roadmap](ROADMAP.md) | MVP and proposed milestones. |
| [Glossary](docs/glossary.md) | Domain terminology. |
| [Data model](docs/data-model.md) | Relationships, cardinality, and knowledge lifecycle. |
| [Blueprint](docs/tech.blueprint.md) | Architecture and technology stack. |
| [Playbook](docs/process.playbook.md) | Development process for this repository. |
| [AIDDbook](https://github.com/AIDDlabs/AIDDbook) | AIDD framework, development process, and [interactive explainers](https://aiddlabs.github.io/AIDDbook/). |

Inspired by Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

## License

[MIT License](LICENSE)

## Author

Created by [Alberto Basalo](https://albertobasalo.dev).

[AIDDbot.com](https://aiddbot.com) · [AIDDlabs on GitHub](https://github.com/AIDDlabs) · [X](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/)
