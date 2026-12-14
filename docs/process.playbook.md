# AIDDbrain — Playbook

This Playbook defines how to change AIDDbrain. It uses the [Spec-anchored SDLC in AIDDbook](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md). Projects that use AIDDbrain can select their own development process.

## Changes

- Start from a written purpose or refine it in discussion.
- Work in small, complete increments that you can verify.
- Follow the [Blueprint](tech.blueprint.md). Use the [AIDD document model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/foundation.md) to select project documents.
- Resolve implementation decisions within the agreed scope. Record significant decisions in the relevant document or an ADR.
- Use the SDLC to select the change path. Use Spec-anchored when the change affects a living Spec.
- Store Requests in `changes/requests/`, Specs in `changes/specs/`, and Features in `changes/features/`.
- Use one open Request per living Spec. Check the links from Requests and Specs. Save the last verified revision before you reopen a Spec.
- Write Spec sections in this order: Problem, Solution, and Verification. Put one to nine EARS requirements in Solution. Use local IDs from R1 to R9. Use full requirement IDs outside the Spec.
- Group Scenarios by function. Use one Gherkin Feature per file. Use the Feature ID and primary Spec ID as tags on the Feature. Give each Scenario a project-wide ID and tag it with the requirements that it covers. Keep IDs stable when Scenarios move.
- Use `related` to link change documents. Keep Request IDs in cycle order in each living Spec. Allocate IDs across current and archived records.

## Verification and closure

- Run `bun run verify` for the type check and skill tests.
- Run applicable builds and checks. Cover observable behavior and failure cases.
- Run skill evals in the target harnesses when available. Check installation, updates, and Explorer navigation end to end when the change affects them.
- Follow the [SDLC closure procedure](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md#4-verify-and-close). Close each verified Spec cycle on its branch.
- Use `done` when the agreed criteria pass. Keep the cycle active while you address a failed or unavailable mandatory check.
- Use `failed` when work ends with unmet criteria. Record the failed scope and evidence. Restore the last verified requirements and behavior before integration. Keep the failed cycle status and Request link.
- Record retained evidence in one report per Request. Archive closed Requests and their retained reports in `changes/requests/archive/`. Keep a living Spec in place while it applies. Archive Spec-first Specs at closure and living Specs when they cease to apply.
- Record user-facing changes under `Unreleased` in the [changelog](../CHANGELOG.md).
- Merge only when the project owner requests it.

## Releases

- Use Conventional Commits and Semantic Versioning.
- Use [package.json](../package.json) as the source of the product version.
- Use the [release command](../README.md) to verify and publish the static guide after owner approval.
- Publish the annotated tag and GitHub release after verification and owner approval.

## Sessions

- Read the [session notes](session.notes.txt) at the start of the session. Update them at the end.
- Report changes, verification results, assumptions, and remaining issues.
