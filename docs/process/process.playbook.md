# AIDDbrain — Playbook

> Change, verify, and release AIDDbrain so that each change has a reason, a proof, and a record.

## Goals

- Each change has a clear reason and a check that proves it.
- The next session, human or agent, can continue without questions.
- Documents stay short because agents load them as context. Write each foundation document in 10 to 100 STE sentences. Keep each other document at 100 lines or less. The changelog and the daily logs can be longer.
- Foundation documents show the essentials first and link down to the details. Each detail links back up.
- Each Markdown document starts with one level 1 heading and a `> ` purpose statement.
- AIDDbrain uses its own wiki. Record each problem that a skill shows on this repository.

Projects that use AIDDbrain can select their own development process.

## Change paths

Use the path that the user selects. If there is no selection, use the lightest path that keeps the change traceable.
This project follows the [AIDDbook 0.10.2 change model](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/change-model.md) for storage, IDs, metadata, and tracing.

- Spec-less: The change does not alter a living Spec. A chore that changes no behavior and no constraint uses this path.
- Spec-first: A temporary Spec helps to agree on the change before the code. Archive it after verification.
- Spec-anchored: The change alters the Scenarios or the constraints of a living Spec. Open one Request and update the living Specs. Follow the [Spec-anchored SDLC](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/SDLC-SDD.md).

Keep the Features that still apply on all paths.
Keep [Requests](requests/) in `docs/process/requests/`, [Specs](../programming/specs/) in `docs/programming/specs/`, and [Features](../product/features/) in `docs/product/features/`.
Use the [AIDDbook templates](https://github.com/AIDDlabs/AIDDbook/tree/v0.10.2/examples/templates) for their format.

- Scenarios are the behavior contract. Use EARS requirements only for quality constraints. Tag each Scenario with the Spec IDs that it covers.
- Record the verification evidence of a Request in its Result section, or in a Report next to it. Archive the Request with its Reports.
- IDs are unique in the project. Search the archives too before you assign a new ID.

## Git workflow

Start from `main`. Name each branch `<type>/<request-or-spec-id>-<slug>`, for example `chore/r0008-adopt-aiddbook-0-10`.
Follow Conventional Commits. Get approval from the project owner before each commit, push, and merge.

## Verification and release

A change is done when `bun run verify` passes and the [daily log](logs/) records the result.
Check success and failure cases for the affected behavior. Run skill evals in the target harnesses when available. Check installation, updates, and Explorer navigation end to end when the change affects them.
Record user changes under `Unreleased` in the [changelog](../../CHANGELOG.md). Archive closed Requests and completed temporary Specs.

To release, after the owner approves:

1. Set the version in [package.json](../../package.json) and the changelog heading. Use Semantic Versioning.
2. Publish the annotated tag `v<version>` and the GitHub release.
3. For a web publication, run `bun run release`. It verifies and builds the guide locally, then pushes the static files to `gh-pages`. A source push does not build the site.
4. Check the [public guide](https://aiddlabs.github.io/AIDDbrain/) after GitHub Pages deploys the new revision. Record the result in the daily log with `WARN`.

## Session records

- [Session notes](session.notes.txt): Read them first. Write them in Spanish. Write NEXT as soon as you know it, because a session can stop at any time.
  If nobody gave a next action, use unfinished work, an open finding, or the current goal in the [roadmap](../../ROADMAP.md).
  Before you stop, move completed work to LAST.
- [Daily log](logs/): Record what you did and the evidence in `docs/process/logs/YYYY-MM-DD.log`. Use `INFO`, `WARN`, or `ERROR`.
- [Issue log](../../ISSUELOG.md): Record open problems. Remove each one after its fix passes verification.
