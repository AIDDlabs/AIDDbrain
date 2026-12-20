---
title: "System Architecture"
topic: system-architecture
---

# System Architecture

AIDDbrain uses local files and portable Agent Skills. The user's AI harness interprets project content. Deterministic scripts do the work that follows fixed rules. [AIDDbrain Blueprint](../../../docs/programming/programming.blueprint.md)

## Tech stack

- Skills follow the Agent Skills specification, so that the same instructions work in different AI harnesses.
- Scripts and tests use strict TypeScript on Bun 1.4.5.
- The public guide, and later the Explorer, use Astro on Node.js 24 or later.
- Wiki data uses Markdown, YAML frontmatter, and YAML. Git records each change to the wiki and the code.

## Components

- Skills: each skill has a `SKILL.md` and deterministic scripts in `skills/`. The harness reads the instructions. The scripts take arguments and standard input, and return structured results and clear errors. A project-local copy in `.agents/skills/` lets Codex use the skills in this repository. Skill evals with an example project are in `evals/<skill>/`. The user's harness supplies the model.
- Wiki storage: the wiki and the source register are in the `aiddbrain/` directory of the target project. Sources stay in their original locations. See [source storage](source-storage.md).
- Explorer and explainers: the `explain-topic` skill creates standalone HTML explainers in `aiddbrain/explainers/`. Its script checks that the file is standalone and that its page list matches its links. The Explorer, a local Astro site, is planned.
- Public guide: Astro pages in `src/` explain AIDDbrain to new readers at the public guide. `public/llms.txt` tells an agent how to install the skills.

## Verification and release

`bun run verify` checks types, tests the skills, checks that the skill copy matches `skills/`, checks the Markdown links, and builds and checks the public guide and its `llms.txt`. `bun run release` verifies, builds the guide, and pushes the static files to `gh-pages`.

System requirements `B1` to `B8` limit writes to permitted directories, treat source content as data and generated HTML as untrusted, preserve user content, and keep installed software separate from project data. Read the Blueprint for each requirement and the open decisions. [AIDDbrain Blueprint](../../../docs/programming/programming.blueprint.md)
