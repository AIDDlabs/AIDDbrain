---
title: "Repository Maintenance"
topic: repository-maintenance
---

# Repository maintenance

Start with the [AIDDbrain Playbook](../../../docs/process/process.playbook.md) to find the development process, traceability and closure rules, release procedure, and session handoff instructions. Use the [repository agent instructions](../../../AGENTS.md) for the required context, development limits, and safety rules.

Use the [Spec-anchored SDLC](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md) to determine which change documents to create, how to verify a spec cycle, and when to close it. Consult the [AIDD document model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/foundation.md) to see how permanent project knowledge, automation, and records of individual changes fit together. AIDDbrain uses this process to develop the product. Projects that use AIDDbrain can select their own process.

Group Scenarios by function in `docs/product/features/`. Give each Feature an ID such as F0001 and each Scenario an ID such as SC0001. Put full requirement IDs such as S0001R1 on the Scenarios that cover them. Keep one open Request per living Spec. If a cycle ends with unmet criteria, record the failed result and restore the last verified requirements and behavior before integration. See the [SDLC verification and closure rules](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/SDLC-SDD.md#3-verify-and-close).

All three paths can start from a written purpose or an idea refined in chat. Spec-less verifies the change directly. Spec-first archives the change spec and retains useful regression coverage. Spec-anchored keeps specs current and archives the closed Request and any retained report in `docs/process/requests/archive/`. The `related` field in each affected Spec records Request IDs in cycle order and can link to Features. Compare the paths in the [AIDD working model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/aiddbot/foundation.md).
