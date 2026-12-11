---
title: "Repository Maintenance"
topic: repository-maintenance
---

# Repository maintenance

Start with the [AIDDbrain Playbook](../../../docs/process.playbook.md) to find the development process, traceability and closure rules, release procedure, and session handoff instructions. Use the [repository agent instructions](../../../AGENTS.md) for the required context, development limits, and safety rules.

Use the [alpha Spec-anchored SDLC](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/SDLC-SDD.md) to determine which change documents to create, how to verify a spec cycle, and when to close it. Consult the [AIDD document model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/foundation.md) to see how permanent project knowledge, automation, and records of individual changes fit together. AIDDbrain uses this process to develop the product. Projects that use AIDDbrain can select their own process.

For verification, use a local ID such as R1 in the spec and the full ID such as S0001R1 in the feature filename, tags, and tests. When required, keep one feature file per affected criterion. A failed check can leave the cycle active. Use the failed resolution when the cycle ends with confirmed unmet required criteria. See the [SDLC traceability and closure rules](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/SDLC-SDD.md).

All three paths can start from a written purpose or an idea refined in chat. Spec-less verifies the change directly. Spec-first archives the change spec and retains useful regression coverage. Spec-anchored keeps specs current and archives the final Intent. Compare the paths in the [AIDD working model](https://github.com/AIDDlabs/AIDDbook/blob/main/docs/framework/foundation.md).
