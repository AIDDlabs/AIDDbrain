# AIDDbrain — Playbook

This Playbook defines how to change AIDDbrain. It uses the [Spec-anchored SDLC in AIDDbook](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/SDLC-SDD.md). Projects that use AIDDbrain can select their own development process.

## Changes

- Start from a written purpose or refine it in discussion.
- Work in small, complete increments that you can verify.
- Follow the [Blueprint](tech.blueprint.md). Use the [AIDD document model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/foundation.md) to select project documents.
- Resolve implementation decisions within the agreed scope. Record significant decisions in the relevant document or an ADR.
- Use the SDLC to select the change documents and verification steps. Record the agreed purpose when the SDLC requires an Intent.
- Write Spec sections in this order: Problem, Solution, and Verification.
- Keep the Spec ID, local requirement ID, and full requirement ID stable.
- Use the [EARS example](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/SDLC-SDD.md#requisito-ears) for new or revised criteria.
- Use one Gherkin feature file per affected requirement when the SDLC requires scenarios.
- Use the full requirement ID in each feature filename and tags. Use local labels such as SC1 and SC2 for scenarios in the file.

## Verification and closure

- Run `bun run verify` for the type check and skill tests.
- Run applicable builds and checks. Cover observable behavior and failure cases.
- Run skill evals in the target harnesses when available. Check installation, updates, and Explorer navigation end to end when the change affects them.
- Use the [SDLC closure procedure](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/SDLC-SDD.md#9-cerrar-un-cambio-de-spec). Close the verified Spec cycle on its branch.
- Use `completed` for work that passes verification. Keep the cycle active while you address a failed or unavailable mandatory check. Use `failed` when the work ends with unmet required criteria.
- Archive the Intent at closure. Keep its ID in each affected Spec's history.
- Record user-facing changes under `Unreleased` in the [changelog](../CHANGELOG.md).
- Merge only when the project owner requests it.

## Releases

- Use Conventional Commits and Semantic Versioning.
- Use [package.json](../package.json) as the source of the product version.
- Follow the [release procedure](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/SDLC-SDD.md#10-publicar-una-versión-del-producto).
- Publish the annotated tag and GitHub release after verification and owner approval.

## Sessions

- Read the [session notes](session.notes.txt) at the start of the session. Update them at the end.
- Report changes, verification results, assumptions, and remaining issues.
