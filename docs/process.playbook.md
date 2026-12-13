# AIDDbrain — Playbook

This Playbook defines how to change AIDDbrain. Projects that use AIDDbrain can select their own development process.

## Changes

- Agree on the purpose and work in small increments that you can verify. Follow the [Blueprint](tech.blueprint.md) and record significant decisions in the relevant document or an ADR.
- Follow the [Spec-anchored SDLC](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md) when a change affects a living Spec. Use the Spec-less path for other changes and verify the result against the agreed purpose.
- Keep active Intents in `docs/intents/` and Specs in `docs/specs/`. Move closed Intents to `docs/intents/archive/` and update their links.
- Record changes that affect users under `Unreleased` in the [Changelog](../CHANGELOG.md).

## Set up local verification

1. Use the Bun version in [package.json](../package.json) and Node.js 24 or later for Astro.
2. Run `bun install --frozen-lockfile`.
3. Run `bun run verify`.

Run `bun run dev` to open the guide at [the local address](http://localhost:4321/AIDDbrain/). Use the address Astro shows if it selects another port.

## Verification and closure

- `bun run verify` checks types, tests the skills, checks Markdown links, and builds and checks the public guide. Check success and failure cases for the affected behavior.
- Run skill evals in the target harnesses when available. Check installation, updates, and Explorer navigation end to end when the change affects them.
- Follow the [SDLC closure procedure](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md#9-cerrar-un-cambio-de-spec) to record results and close a Spec cycle. Merge only when the project owner requests it.

## Releases

- Use Conventional Commits and Semantic Versioning. Use [package.json](../package.json) as the source of the product version.
- Follow the [release procedure](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md#10-publicar-una-versión-del-producto). Publish after verification and approval from the project owner.

### Publish the guide

- Push source changes to `main` as usual. The source push does not build the site.
- Run `bun run release` when the owner approves a web publication. The command verifies and builds the site locally, then pushes the generated files to `gh-pages`.
- Check the [public guide](https://aiddlabs.github.io/AIDDbrain/) after GitHub Pages deploys the new revision.

## Sessions

- Read the [session notes](../.aidd/session.notes.txt) at the start of the session. At the end, update them in Spanish with one short entry each for LAST, NEXT, and BLOCK and at most two open questions under QUESTION. Use `Ninguno` when there is no blocker.
- Append work and checks to `.aidd/logs/YYYY-MM-DD.log` and track the daily Log in Git. Follow the [AIDD Log format](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/foundation.md#continuity). Use `WARN` for release entries.
- Report changes, verification results, assumptions, and remaining issues.
