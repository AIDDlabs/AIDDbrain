# AIDDbrain

> AIDDbrain helps AI agents and people to answer project questions from a living wiki, with citations to the original documents.

[![Version](https://img.shields.io/github/v/tag/AIDDlabs/AIDDbrain?sort=semver&label=version)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/github/license/AIDDlabs/AIDDbrain)](LICENSE)
[![Public guide](https://img.shields.io/badge/guide-online-60A5FA)](https://aiddlabs.github.io/AIDDbrain/)

AIDDbrain keeps project knowledge in a local Markdown wiki. Use the skills in your AI harness to maintain the wiki and answer questions with citations. Read the wiki in any Markdown editor.
The current skills ingest sources, scan for changes, review the wiki, explain a topic, and answer questions. The Explorer is planned in the [roadmap](ROADMAP.md).

[Read the public guide](https://aiddlabs.github.io/AIDDbrain/)

## Use the skills

1. Use [ingest-source](skills/ingest-source/SKILL.md) to add or update one project document.
2. Use [scan-sources](skills/scan-sources/SKILL.md) with a project folder and a Git reference to ingest new documents and changes to active sources. Request a preview to list candidates.
3. Use [review-wiki](skills/review-wiki/SKILL.md) to find broken references, conflicting statements, obsolete statements, gaps, and outdated explainers in the wiki, or in one topic.
4. Use [explain-topic](skills/explain-topic/SKILL.md) to create a standalone HTML explainer from the wiki, for example the [Overview](https://aiddlabs.github.io/AIDDbrain/aiddbrain/explainers/overview.html) of the project.
5. Use [answer-from-wiki](skills/answer-from-wiki/SKILL.md) to ask a question and follow the citation to the original source.

An agent can install the skills from [llms.txt](https://aiddlabs.github.io/AIDDbrain/llms.txt).

## Read the wiki in Obsidian

The wiki is in `aiddbrain/wiki/`. Start from `index.md`. The citations link to the original documents in the project.

1. Open the project root as a vault, not the `aiddbrain/wiki/` folder. Citations that go outside the vault do not open.
2. In Settings > Files and links > Excluded files, exclude the build and dependency folders, for example `dist/` and `node_modules/`. In this repository, also exclude `.agents/`. These folders can contain copies of the wiki and the skills.
3. Add `.obsidian/` to `.gitignore`, so that Git does not record the vault settings.

## Get started

1. Install Bun 1.4.5 and Node.js 24 or later.
2. Run `bun install --frozen-lockfile`.
3. Run `bun run dev`.
4. Check that [the local guide](http://localhost:4321/AIDDbrain/) opens. If Astro selects another port, use the address it shows.

## Project documents

- Read the [Brief](docs/product/product.brief.md) for the product scope.
- See the [Blueprint](docs/programming/programming.blueprint.md) for the system design.
- Follow the [Playbook](docs/process/process.playbook.md) to make a change.
- See [AGENTS.md](AGENTS.md) for agent instructions.
- See the [Changelog](CHANGELOG.md) for released changes.
- See [AIDDbook](https://github.com/AIDDlabs/AIDDbook) and its [interactive explainers](https://aiddlabs.github.io/AIDDbook/) for the AIDD framework.

> [!TIP]
> See the planned goals in the [Roadmap](ROADMAP.md) and the open problems in the [Issue log](ISSUELOG.md).

## Links

[AIDDbrain on GitHub](https://github.com/AIDDlabs/AIDDbrain) · [AIDDlabs](https://github.com/AIDDlabs) · [AIDDbot](https://aiddbot.com)

[Alberto Basalo](https://albertobasalo.dev) · [X](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/) · [MIT License](LICENSE)

Inspired by Andrej Karpathy's [LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).
