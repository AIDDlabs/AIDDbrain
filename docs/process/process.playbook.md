# AIDDbrain — Playbook

This Playbook defines how to change AIDDbrain. It uses the [Spec-anchored SDLC in AIDDbook](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md). Projects that use AIDDbrain can select their own development process.

## Changes

- Start from a written purpose or refine it in discussion.
- Work in small, complete increments that you can verify.
- Follow the [Blueprint](../programming/programming.blueprint.md). Use the [AIDD document model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/foundation.md) to select project documents.
- Resolve implementation decisions within the agreed scope. Record significant decisions in the relevant document or an ADR.
- Use the SDLC to select the change path. Use Spec-anchored when the change affects a living Spec.
- Store Requests in `docs/process/requests/`, Specs in `docs/programming/specs/`, and Features in `docs/product/features/`.
- Use one open Request per living Spec. Check the links from Requests and Specs. Save the last verified revision before you reopen a Spec.
- Write Spec sections in this order: Problem, Solution, and Verification. Put one to nine EARS requirements in Solution. Use local IDs from R1 to R9. Use full requirement IDs outside the Spec.
- Group Scenarios by function. Use one Gherkin Feature per file. Use the Feature ID and primary Spec ID as tags on the Feature. Give each Scenario a project-wide ID and tag it with the requirements that it covers. Keep IDs stable when Scenarios move.
- Use `related` to link change documents. Keep Request IDs in cycle order in each living Spec. Allocate IDs across current and archived records.

## Set up local verification

1. Use the Bun version in [package.json](../../package.json) and Node.js 24 or later for Astro.
2. Run `bun install --frozen-lockfile`.
3. Run `bun run verify`.

Run `bun run dev` to open the guide at [the local address](http://localhost:4321/AIDDbrain/). Use the address Astro shows if it selects another port.

## Verification and closure

- `bun run verify` checks types, tests the skills, checks Markdown links, and builds and checks the public guide. Check success and failure cases for the affected behavior.
- Run skill evals in the target harnesses when available. Check installation, updates, and Explorer navigation end to end when the change affects them.
- Follow the [SDLC closure procedure](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md#3-verify-and-close). Close each verified Spec cycle on its branch.
- Use `done` when the agreed criteria pass. Keep the cycle active while you address a failed or unavailable mandatory check.
- Use `failed` when work ends with unmet criteria. Record the failed scope and evidence. Restore the last verified requirements and behavior before integration. Keep the failed cycle status and Request link.
- Record retained evidence in one report per Request. Archive closed Requests and their retained reports in `docs/process/requests/archive/`. Keep a living Spec in place while it applies. Archive Spec-first Specs at closure and living Specs when they cease to apply.
- Record user-facing changes under `Unreleased` in the [changelog](../../CHANGELOG.md).
- Merge only when the project owner requests it.

## Releases

- Use Conventional Commits and Semantic Versioning.
- Use [package.json](../../package.json) as the source of the product version.
- Publish the annotated tag and GitHub release after verification and owner approval.

### Publish the guide

- Push source changes to `main` as usual. The source push does not build the site.
- Run `bun run release` when the owner approves a web publication. The command verifies and builds the site locally, then pushes the generated files to `gh-pages`.
- Check the [public guide](https://aiddlabs.github.io/AIDDbrain/) after GitHub Pages deploys the new revision.

## Sessions

- Read the [session notes](session.notes.txt) at the start of the session. At the end, update them in Spanish with one short entry each for LAST, NEXT, and BLOCK and at most two open questions under QUESTION. Use `Ninguno` when there is no blocker.
- Append work and checks to `docs/process/logs/YYYY-MM-DD.log` and track the daily Log in Git. Follow the [AIDD Log format](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/foundation.md#continuity). Use `WARN` for release entries.
- Report changes, verification results, assumptions, and remaining issues.
