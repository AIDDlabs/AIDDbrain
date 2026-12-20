---
title: "Repository Maintenance"
topic: repository-maintenance
---

# Repository maintenance

Start with the [AIDDbrain Playbook](../../../docs/process/process.playbook.md) to find the change paths, the Git workflow, the verification and release procedure, and the session records. Use the [repository agent instructions](../../../AGENTS.md) for the context to read first, the project rules, and the verification command.

AIDDbrain follows the [AIDDbook 0.10.2 change model](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/change-model.md). Use the lightest path that keeps the change traceable. Spec-less changes alter no living Spec. Spec-first changes use a temporary Spec and archive it after verification. Spec-anchored changes open one Request and update the living Specs before the code, as the [Spec-anchored SDLC](https://github.com/AIDDlabs/AIDDbook/blob/v0.10.2/docs/aiddbot/SDLC-SDD.md) describes. Projects that use AIDDbrain can select their own process.

Keep Requests in `docs/process/requests/`, Specs in `docs/programming/specs/`, and Features in `docs/product/features/`. Scenarios are the behavior contract. Tag each Scenario with the Spec IDs that it covers. Use EARS requirements only for quality constraints, and put system constraints in the Blueprint with a `B` ID. Archive a closed Request with its Reports in `docs/process/requests/archive/`.

Record each open problem in the issue log, and each action and check in the daily log in `docs/process/logs/`.
