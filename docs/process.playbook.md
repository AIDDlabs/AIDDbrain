# AIDDbrain — Playbook

Use the [alpha Spec-anchored SDLC](alfa/SDLC-SDD.md) to develop AIDDbrain. Projects that use AIDDbrain can select their own development process. See the [AIDD document model](alfa/foundation.md) for the role of each project document.

## Changes and verification

- Use the SDLC to select the change documents and verification steps. Use [AGENTS.md](../AGENTS.md) for repository rules.
- Follow the [spec change procedure](alfa/SDLC-SDD.md#9-cerrar-un-cambio-de-spec). Close the verified spec cycle on its branch. Record changes that affect users under `Unreleased` in the [changelog](../CHANGELOG.md). Merge only when the user requests it.
- Read [session.notes.txt](session.notes.txt) at the start of the session. Update it at the end of the session and follow the instructions in the file.

## Traceability and closure

- Start from a written purpose or refine it in chat. When the SDLC requires an Intent, record the agreed purpose and archive the Intent at closure. Keep its ID in each affected spec's history.
- Keep the spec ID, local requirement ID, and full requirement ID stable. For new or revised criteria, use the compact EARS example in the [SDLC](alfa/SDLC-SDD.md#requisito-ears). Use one Gherkin feature file per affected requirement when the SDLC requires scenarios.
- Use the full requirement ID in each feature filename and tags. Use local labels such as SC1 and SC2 to distinguish scenarios in a feature.
- Use completed for implemented and verified work. Keep work active while addressing a failed or unavailable mandatory check. Use failed when work closes with confirmed unmet required criteria.

## Releases

Follow the [release procedure](alfa/SDLC-SDD.md#10-publicar-una-versión-del-producto). Use [package.json](../package.json) as the source of the product version. Publish the annotated tag and the GitHub release after verification and user authorization.
