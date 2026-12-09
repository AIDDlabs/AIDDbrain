# AIDD · Spec-anchored SDLC

> **Status: alpha.** An experimental AI-driven development process based on Spec-Driven Development, in its Spec-anchored variant. Independent of the project, technology, and harness.
>
> This document defines lifecycle entities, relationships, identifiers, states, and frontmatter within the [AIDD working model](foundation.md).
> **This document takes precedence within this SDLC.** If another procedure for this SDLC conflicts with it, use this document.
> Items marked 🧪 remain experimental. Detailed templates remain open.

| Explainer | Subject |
|---|---|
| [Foundation](AIDD-Foundation.html) | Framework → Foundation → Project. |
| [Change](AIDD-Change.html) | Spec-less · Spec-first · Spec-anchored. |
| [Verification](AIDD-Verification.html) | Spec and feature files; EARS, Gherkin, and traceability. |
| [Catalog](AIDD-Catalog.html) | Document, Purpose, Condition, Scope, and Evolution. |

<a id="1-entidades"></a>

## 1. Entities

| Entity | Responsibility | Evolution |
|---|---|---|
| **Intent** | State a user problem or technical need: why a change is needed. | Temporary: close when the intervention ends. |
| **Spec** | Describe current system behavior, boundaries, data, and rules. | Living: retain its identity with the code. Each Intent that creates or reopens it starts a cycle. |
| **EARS requirement** | State one behavior as a criterion in the spec's Verification section. | Living, within its spec. |
| **.feature file** | Describe concrete scenarios for one requirement. Generate executable tests from Gherkin; do not execute Gherkin directly. | Living. |
| **Scenario** | Describe one concrete case with Given / When / Then. | Living, within a .feature file. |

Evolution is separate from state. A Living spec can have a `closed` cycle.
A Temporary cycle report can remain as history. This SDLC stores cycle reports
in a shared file per spec; section 6 defines that storage convention.

### Framework → Foundation → Project

| Group | Application in this SDLC |
|---|---|
| Framework | Humans set direction. Agents act within scope. Checks verify results. |
| Foundation | The project Playbook selects and adapts this SDLC. Brief and Blueprint guide product and technology decisions. |
| Project | Knowledge and Automation support each Change and can be updated by it. |

- Living specs, EARS requirements, and maintained `.feature` scenarios belong in Knowledge.
- Executable tests, evals, skills, scripts, and workflows belong in Automation.
- Intents, execution plans, and cycle reports belong in Change, including reports stored beside a Living spec.

These are responsibilities within Project, not additional Catalog scopes.
The Catalog uses Framework, Foundation, and Project as Scope values.

This document details Spec-anchored. One Intent can affect several specs,
and specs remain aligned with code. The `low` impact path uses no spec for
that intervention; it does not change the evolution of existing specs.

Verification applies to every change path. This SDLC defines when `.feature`
files are required for Spec-anchored. The general model does not require
them for all paths.

<a id="2-relaciones"></a>

## 2. Relationships

```mermaid
graph LR
    Intent[Intent] -->|creates or changes 0..N| Spec[Spec]
    Spec -->|defines 0..9| Req[EARS requirement]
    Req -->|described by 0..1| Feature[.feature file]
    Feature -->|contains 1..N| Scenario[Scenario]
    Spec -.->|groups 0..9| Feature
```

| Relationship | Cardinality | Rule |
|---|---|---|
| Intent → Spec | 0..N in both directions | An Intent can change several specs. A spec can change through several Intents. Impact determines the number affected by one Intent. |
| Spec → EARS requirement | 0..9 | A technical spec has no requirements. The limit keeps specs small. |
| Requirement → .feature | 0..1 | Each requirement has at most one .feature file. |
| Spec → .feature | 0..9 | At most one file per requirement. Only feat Intents with medium or high impact create files. |
| .feature → Scenario | 1..N | Each file contains at least one scenario. |

<a id="3-impacto-y-tipo"></a>

## 3. Impact and type

Two Intent fields determine which documents are required:

- `impact` determines how many specs are affected.
- `type` and `impact` determine whether `.feature` files are required.

<a id="impacto-cuántas-specs"></a>

### Impact: number of specs

Impact measures the number of system parts affected by the change.

| impact | Specs | Condition | Examples |
|---|---|---|---|
| low | 0 | A trivial change, handled directly. | Change a button color, edit a log message, or extract a loop into a function. |
| medium | 1 | The change affects one part. | Add behavior to one capability. |
| high | 2 or more | The change affects several parts. | Change behavior across several capabilities. |

<a id="tipo-los-tipos-de-conventional-commits"></a>

### Type: Conventional Commits

Use the same type terms for Intents and commits.

| type | Meaning |
|---|---|
| feat | New behavior. |
| fix | Correct a defect. |
| refactor | Change code without changing behavior. |
| chore | Maintain dependencies, configuration, or tools. |

<a id="qué-documentos-crea-cada-intent"></a>

### Required documents

Only a `feat` Intent with `medium` or `high` impact creates `.feature` files.

| type / impact | low | medium | high |
|---|---|---|---|
| feat | No spec. | One spec and its .feature files. | Several specs and their .feature files. |
| fix, refactor, chore | No spec. | One spec. | Several specs. |

<a id="matices"></a>

- **Impact measures scope, not risk.** A change to one spec can still be sensitive. No separate risk field is defined.
- **Impact is an estimate.** Set it when writing the Intent. Adjust it during analysis while the Intent is in `draft`.
- **For fixes:** consider adding a regression scenario to an existing `.feature` file. A fix does not create a new `.feature` file under the current rule.

<a id="4-identificadores"></a>

## 4. Identifiers

| Entity | ID | Regular expression | Filename |
|---|---|---|---|
| Intent | I0001 | `^I[0-9]{4}$` | `I0001.<slug>.intent.md` |
| Spec | S0001 | `^S[0-9]{4}$` | `S0001.<slug>.spec.md` |
| Local requirement | R1 to R9, within its spec | `^R[1-9]$` | Within the spec. |
| Full requirement | S0001R1: spec ID + local ID | `^S[0-9]{4}R[1-9]$` | — |
| .feature file | Full requirement ID | — | `S0001R1.<slug>.feature` |
| Optional spec report | Spec ID | — | `S0001.report.md` |

- Use lowercase kebab-case slugs: `^[a-z0-9]+(?:-[a-z0-9]+)*$`. Example: `login-user`.
- Separate the ID and slug with a dot.
- **Specs have no version number.** The opening Intent identifies a cycle. The order of `intent_ids` records cycle order. Git preserves revisions. Do not add a `version` field to spec frontmatter.

<a id="5-estados"></a>

## 5. States

Intents and specs use the same three states. Requirements use a verification
checkbox, not a separate state.

| State | Intent | Spec |
|---|---|---|
| draft | Review the Intent. | Create or reopen the spec to start a cycle. |
| active | Carry out the work. | Implement and verify the cycle's change. |
| closed | The intervention ended. | The cycle ended; resolution records the outcome. |

When an entity becomes `closed`, set `resolution`:

| resolution | Meaning | Applies to |
|---|---|---|
| completed | Implemented and verified. | Intent, spec. |
| failed | Verification found unmet required criteria, and the work ended without a fix. | Intent, spec. |
| dropped | The owner stopped the work before it reached a final verification outcome. | Intent, spec. |
| superseded | Replaced by another spec or design. | Spec. |

**For a spec, closed refers to its cycle.** A spec closed with `completed`
remains the reference for the behavior it describes. This is its normal state.

When a new Intent changes the same spec:

1. Retain the spec ID.
2. Append the new Intent to `intent_ids`. The last entry identifies the current cycle.
3. Copy the new Intent's `type` to the spec.
4. Set `status` to `draft` and remove the previous `resolution`.
5. Set `status` to `active` when implementation or verification starts.

A cycle is a spec–Intent pair. It has its own branch and, when needed,
its own section in the shared spec report.

<a id="6-frontmatter"></a>

## 6. Frontmatter and document bodies

**Intent and spec files** start with YAML frontmatter. Field names are in English.
Gherkin uses tags instead. NOTEPAD uses plain text without frontmatter.

### Intent

```yaml
---
id: I0001
slug: login-user
type: feat               # feat | fix | refactor | chore
impact: medium           # low (0 specs) | medium (1) | high (2 or more)
status: active           # draft | active | closed
resolution:              # only when closed: completed | failed | dropped
---
```

### Spec

```yaml
---
id: S0001
slug: login-user
type: feat               # feat | fix | refactor | chore; from the current Intent
status: draft            # draft | active | closed
resolution:              # only when closed: completed | failed | dropped | superseded
intent_ids: [I0001]      # in cycle order; last entry identifies the current cycle
---
```

The spec's `type` matches the Intent that opens its current cycle.
After frontmatter, use these three sections in this order:

| Section | Content |
|---|---|
| `## Problem` | State the problem from the Intent for this part of the system. |
| `## Solution` | Use numbered level-three headings and short action lists. Identify components and responsibilities. Include paths when useful. Use scripts for deterministic tasks. |
| `## Verification` | Define up to nine EARS criteria. Give each criterion a unique local ID from R1 to R9. |

See the [traceability and syntax explainer](AIDD-Verification.html).
Use the local requirement ID inside the spec, and the full ID outside it:
`S0001` + `R1` → `S0001R1`.

Each spec has a directory at `docs/specs/<id>.<slug>/`, using its ID and slug.
Store its `.feature` files and optional report beside it.

```text
docs/specs/
└── S0002.cli-help/
    ├── S0002.cli-help.spec.md
    ├── S0002R1.show-help.feature
    ├── S0002R2.show-version.feature
    └── S0002.report.md          # optional
```

<a id="informe-de-la-spec"></a>

### Spec report

A report is not required when all checks pass and no exceptions remain.
Evidence is available in spec checkboxes, tests with full requirement IDs,
and the spec–Intent commit. Also retain the evidence needed to reproduce
harness evaluations.

Create or extend the report when:

- A criterion fails or cannot be verified; leave its checkbox clear.
- A review finding remains unresolved in this cycle.
- Code differs from the spec, or the spec has a known limitation.

Record general technical decisions in Blueprint or an ADR.

**Keep one report file per spec.** Add one section per reported cycle,
identified by its Intent ID, in `intent_ids` order. Include only subsections
with content. Retain the existing report subsection labels:

```markdown
# S0003 · Informe

## I0003

### Verificación
- `S0003R4`: <qué falló o no se pudo ejecutar, y por qué>.

### Revisión
- <hallazgo sin arreglar, desviación o límite conocido>.
```

Each cycle's report is Temporary: its active work ends with that cycle.
The physical report file accumulates these records. This storage convention
does not reopen previous cycle reports or make them Living specs.
Preserve previous sections. Link an existing report from the spec's
`Verification` section.

<a id="requisito-ears"></a>

### EARS requirement

Each criterion is a checkbox in `Verification`: local ID, slug, and an EARS sentence.
Use [EARS patterns](https://alistairmavin.com/ears/) to state the condition or
event, system, and required response. An always-active requirement has no condition.

- Mark the checkbox when required verification confirms the behavior.
- Clear it when the criterion changes.
- Each criterion belongs to one spec.
- Record Intents in the spec's `intent_ids`, not in individual criteria.

```markdown
- [ ] `R1.valid-login` WHEN a user submits valid credentials, the access service SHALL grant access.
```

<a id="archivo-feature"></a>

### .feature file

Gherkin has no YAML frontmatter. Feature tags link the file and its scenarios
to the spec and full requirement ID. One file can contain several scenarios
for that requirement. Each scenario describes a concrete case: initial context
(`Given`), action or event (`When`), and observable result (`Then`).
A scenario label such as SC1 is local to its feature. The feature tags retain
requirement traceability. Use a colon after `Feature` and `Scenario`, and no colon after step keywords.
See the [Gherkin reference](https://cucumber.io/docs/gherkin/reference/).

```gherkin
@S0001 @S0001R1
Feature: S0001R1 - Valid credentials
  WHEN a user submits valid credentials, the access service SHALL grant access.

  @happy-path
  Scenario: SC1 · Correct password
    Given a registered user with a valid password
    When the user submits those credentials
    Then access is granted
```

<a id="7-ramas-de-implementación"></a>

## 7. Implementation branches

- Use **one branch per spec–Intent pair**. If an Intent changes several specs, use one branch per spec.
- Name: `<intent-type>/<spec-id>-<intent-id>`, with lowercase IDs. Use the Intent's `type`. Pattern: `^(feat|fix|refactor|chore)/s[0-9]{4}-i[0-9]{4}$`.
- Examples: `feat/s0001-i0001` for the first implementation; `fix/s0001-i0042` and `fix/s0002-i0042` when one fix affects two specs.
- Work on the current branch and preserve unrelated changes. Continue on an existing pair's branch. For a new pair, create its branch from the integration branch. Use `main` unless the repository specifies another integration branch.
- Follow repository authorization rules for commits, push, and integration.

<a id="8-verificación-de-una-funcionalidad"></a>

## 8. Feature verification

Give the implementer the Intent, affected specs, and this procedure.
Specs define acceptance criteria. This procedure defines their verification.

1. For a `feat` Intent with `medium` or `high` impact, write or update **one .feature file per affected criterion** before implementation. Use the spec directory, full requirement ID, slug, and tags defined in section 6.
2. Before implementation, identify criteria that require interactive verification. Confirm access to the target interface and who will perform the check. If a criterion requires activating a link, check its destination in that interface. A non-interactive run can check responses and paths; it does not replace required interaction.
3. Derive executable tests and harness evals from Gherkin scenarios where applicable. Use the repository test runner for deterministic behavior. Cover success, relevant edge cases, and failures. Check data preservation when an operation can fail midway. Use full requirement IDs in test names or attributes.
4. For a skill, evaluate the complete workflow in the target harness. Install it in a separate test project, invoke it through the harness, and compare the result with the criteria. Reuse setup and runs where scenarios permit. Retain prompts, setup changes, and reproducible results with their full requirement IDs.
5. Mark a criterion only after all required checks pass. If a check fails or cannot run, leave the checkbox clear and record the full ID in the cycle report's verification subsection.

<a id="granularidad-de-los-archivos-feature"></a>

### .feature granularity

Keep one file per requirement. Reuse setup and executions when possible.
Keep the limit of nine requirements per spec.

🧪 Evaluate navigation between requirements and files, repeated setup, actions,
and results. Consider grouping requirements in one `.feature` file if the current
layout makes understanding difficult. Preserve scenario-to-requirement traceability.
**Grouping is an experiment, not the current convention.**

<a id="9-cerrar-un-cambio-de-spec"></a>

## 9. Close a spec change

1. **Review the pair's diff.** Check agreement between code, spec, requirement IDs, and .feature files. Confirm that the opening Intent is last in `intent_ids`. Resolve findings. Record unresolved findings, deviations, and limitations in the cycle report. Record general technical decisions in Blueprint or an ADR.
2. **Verify the final spec state.** Run applicable tests, type checks, and builds. For a skill, evaluate the complete workflow in the target harness. Also test in the repository when it is a suitable target. Check preservation of original data. Keep local test data out of integration.
3. **Record exceptions.** When all checks pass, the checkboxes are sufficient. Record failed or unavailable checks by full requirement ID, including harness and revision when relevant. Link the report from `Verification`. Preserve earlier cycle sections. Keep the change pending while work continues on a failed or unavailable mandatory check.
4. **Close the cycle.** Set a verified spec cycle to `closed` with `completed` on its implementation branch. Use `failed` when the work ends with unmet required criteria. Record the evidence in the cycle report and retain the last verified behavior on the integration branch, when one exists. Use the resolution rules in section 5 for dropped or superseded specs. Link replacements for superseded specs. Close the Intent with `completed` only after all affected specs are implemented and verified. Archive the final Intent at closure. Retain the links from affected specs through `intent_ids`.
5. **Update CHANGELOG** when the change affects users. Add a short entry under `Unreleased` in the root CHANGELOG.md, or create it for the first entry. Describe the user effect. Keep evidence in specs, tests, and reports.
6. **Integrate.** Review the integration diff and report evidence and remaining work. Include code, optional report, final spec state, and Changelog entry in the same change. Follow repository authorization rules for commit, push, and merge. After merge, check that the changes are on the integration branch.

<a id="10-publicar-una-versión-del-producto"></a>

## 10. Publish a product version

Only the product has a SemVer version. Intent IDs identify spec cycles.

1. **Choose the version.** Use SemVer. If the project has a version manifest, use it as the source. Check release files and lockfiles where applicable.
2. **Prepare notes.** Confirm all release work is integrated and the tag is available. Move Unreleased entries to a version-and-date section. Leave an empty Unreleased section for later changes. Use this version section for release notes.
3. **Verify the candidate.** Run applicable tests, type checks, builds, installation checks, and complete workflow checks. Confirm the release contains expected files. Stop if a mandatory check fails.
4. **Create the tag.** With publication authorization, commit release changes on the integration branch. Create an annotated `v<version>` tag at that commit. Push the commit and tag to the approved remote.
5. **Publish.** Publish the release from that tag on the hosting service. Publish packages or binaries only when part of the release. Verify the remote tag, commit, and published release. If publication fails after push, retry with the same tag.

<a id="11-continuidad-del-trabajo"></a>

## 11. Work continuity

Follow the [Framework mechanisms](foundation.md#2-framework).
The Playbook selects their use for the project.

| Mechanism | Use | Scope | Evolution |
|---|---|---|---|
| Notepad | Next actions, blockers, and open questions. | Framework | Living |
| Log | Relevant actions, checks, results, and handovers. | Framework | Cumulative |
| Memory | Selected, revisable lessons for future work. | Framework | Living |

When the project uses `NOTEPAD.txt`, read it at session start and update it
at session end with LAST, NEXT, BLOCK, and QUESTION. Follow the
[working memory convention](foundation.md#8-working-memory).

Keep stable rules in project documents. Keep evidence in the artifacts required
by this SDLC. Log and Memory formats, storage, and retention remain open.
This SDLC does not require additional files for them.

<a id="abierto"></a>

## Open decisions

- [ ] 🧪 Define whether a spec can group .feature files that do not originate from an EARS requirement.
- [ ] 🧪 Validate .feature granularity and evaluate grouping requirements, as described in section 8.
- [ ] 🧪 Define where to store harness evaluation evidence: prompts, setup, and results. Sections 6 and 8 require evidence but do not prescribe its storage.
- [ ] Define detailed document templates and automate verification through a skill.
