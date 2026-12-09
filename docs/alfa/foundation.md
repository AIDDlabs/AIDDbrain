# AIDD · Working model

> **Status: alpha.** An experimental model for AI-driven development.
> Independent of the product, technology, harness, and selected SDLC.

This document defines working principles and project artifact responsibilities.
The project Playbook selects and adapts these practices.

The four explainers provide complementary views of this model. Foundation
introduces the groups, Change compares intervention paths, Verification shows
traceability and syntax, and Catalog describes document types. The SDLC below
defines procedures for the Spec-anchored path.

- [Visual overview: Framework → Foundation → Project](AIDD-Foundation.html).
- [Change management: Spec-less · Spec-first · Spec-anchored](AIDD-Change.html).
- [Requirements and verification: Spec → Requirement → Scenario](AIDD-Verification.html).
- [Document catalog: purpose, condition, scope, and evolution](AIDD-Catalog.html).
- [Spec-anchored SDLC](SDLC-SDD.md): detailed procedures for that path.

## 1. General model

**Framework → Foundation → Project**

| Group | Question | Content |
|---|---|---|
| Framework | How do we work with AI? | Responsibilities, context, execution, verification, and continuity. |
| Foundation | What guides this project? | README and AGENTS lead to Brief, Blueprint, and Playbook. |
| Project | What do we use and change? | Knowledge, Automation, and Change. |

```mermaid
graph TD
    Framework[Framework] -->|guides| Foundation[Foundation]
    Foundation -->|defines decisions for| Project[Project]
    Project -->|maintains| Knowledge[Knowledge]
    Project -->|provides| Automation[Automation]
    Project -->|evolves through| Change[Change]
    Knowledge -->|context| Change
    Automation -->|capabilities| Change
    Change -->|updates| Knowledge
    Change -->|updates| Automation
```

Framework supplies working principles. Foundation adapts them to a project.
Project holds the resources and interventions that put the decisions to work.
These groups do not prescribe a directory structure.

### Document catalog

The [catalog](AIDD-Catalog.html) contains two tables. The first describes
document types with five columns:

| Attribute | Meaning |
|---|---|
| Document | Name or filename pattern, including its extension. |
| Purpose | Main responsibility. |
| Condition | Always required, required under a stated condition, or optional. |
| Scope | Framework, Foundation, or Project, following the visual overview groups. |
| Evolution | Living, Temporary, or Cumulative. |

The [frontmatter table](AIDD-Catalog.html#frontmatter) describes existing Intent
and Spec fields: id, slug, type, impact, status, resolution, and intent_ids.
It distinguishes state from closure outcome. It does not add fields or require
frontmatter on other document types. Document names remain in their titles.

| Evolution | Behavior |
|---|---|
| Living | Update content to keep it useful and current. This includes Notepad. |
| Temporary | Use for an intervention, then close; retain as history when useful. |
| Cumulative | Add records and preserve previous entries. |

Scope describes the document's role in the model, not its storage location.
Change records belong within Project. Continuity documents belong within Framework.
Knowledge, Automation, and Change are responsibilities within Project, not
additional Scope values. Work continuity does not add a separate Scope.
Evolution is separate from document status: a living spec can have a closed cycle.

Condition includes required and optional use. Follow the Catalog baseline:
README, Brief, Blueprint, and Playbook are always present; AGENTS is required
when agents work on the project. Apply the selected SDLC to conditional change
documents. Keep example names distinct from prescribed filename patterns.

## 2. Framework

| Role | Responsibility |
|---|---|
| Humans | Set direction, priorities, and authority boundaries. |
| Agents | Propose and carry out work within the agreed scope. |
| Checks | Verify results against expected behavior. |

Give agents relevant project decisions, current knowledge, and the change purpose.
Use references instead of duplicate facts.

### Continuity

| Mechanism | Purpose |
|---|---|
| Notepad | Next actions, blockers, and open questions. |
| Log | Relevant actions, checks, results, and handovers. |
| Memory | Selected, revisable lessons for future work. |

**Act → record → learn.** Replace immediate working state as work advances.
Move stable project rules to their reference documents.
Log records agent work; Changelog records product changes.
Memory retains lessons; Knowledge describes the project.

Notepad and Memory are Living. Log is Cumulative. Storage and detailed retention
rules remain open, except for the NOTEPAD convention in section 8.
The mechanisms do not require three new files.

### Execution

| Mechanism | Purpose |
|---|---|
| Skills | Guide interpretation, reasoning, and judgment. |
| Scripts | Execute defined operations with repeatable results. |

Prefer deterministic tools when a task does not require interpretation.
A skill can combine instructions, references, and scripts.
Framework defines their use. Project Automation contains the concrete resources.
The Catalog assigns SKILL.md to Framework for its role in agent operation.
Its use as a project resource also belongs in Automation; this does not add a Scope.

## 3. Foundation

Adapt the framework to the project: **product, technology, and process**.

### Entry points

| Artifact | Main audience | Responsibility |
|---|---|---|
| `README.md` | Humans | Introduce the project, purpose, and first steps. |
| `AGENTS.md` | Agents | State operating constraints and link relevant context and capabilities. |

Entry points guide readers to project documents. They do not duplicate them.

### Project decisions

| Document | Perspective | Question | References |
|---|---|---|---|
| Brief | Product | What do we build, and why? | Domain models, business rules, Glossary, and Roadmap. |
| Blueprint | Technology | Which architecture and technology do we use? | Data models, diagrams, ADRs, and implementation rules. |
| Playbook | Process | How do we work on this project? | Selected SDLC, quality policies, procedures, integration, and releases. |

Brief defines vision, objectives, scope, and product capabilities.
Blueprint defines the main architecture, technology, and design decisions.
Playbook selects and adapts framework practices, including continuity and automation.

These documents are living but relatively stable. They delegate details to
project resources.

## 4. Project

Knowledge and Automation support each Change. Changes can update both.

| Part | Responsibility | Examples |
|---|---|---|
| Knowledge | Describe the system and working practices. | Glossary, models, rules, ADRs, SDLC, Roadmap, Changelog, living specs, and behavior scenarios. |
| Automation | Provide reusable execution and checks. | Skills, scripts, linters, workflows, executable tests, and executable evals. |
| Change | Organize one intervention and its evidence. | Intents, issues, plans, change specs, and reports, as required by the SDLC. |

### Knowledge

Keep current system knowledge accurate. Preserve useful historical records,
such as ADRs and Changelog entries. Knowledge covers product, technology,
and process.

### Automation

Skills can apply knowledge from any Foundation perspective.
They can use scripts and other tools for deterministic operations.

Example: Blueprint sets a technical decision, a skill guides its application,
and a linter checks the rules that can be automated.
Declarative rules belong in Knowledge.

### Change

A feature, fix, refactoring, or maintenance task uses project context and resources.
The selected SDLC defines its artifacts, verification, and closure.

**[Explore change management →](AIDD-Change.html)**

Spec-less · Spec-first · Spec-anchored

## 5. Reference documents

These artifacts belong in Knowledge. They do not add a Foundation perspective.

| Artifact | Responsibility |
|---|---|
| Glossary | Define shared terms for product, technology, and process. |
| ROADMAP | Show current and planned capabilities and product direction. |
| CHANGELOG | Record implemented changes that affect users; distinguish released and unreleased changes. |

Roadmap does not plan each intervention. Changelog does not replace intents,
issues, reports, or the agent Log.

## 6. Change artifacts and paths

Reusable resources and intervention records have different lifecycles.
Both belong within Project.

| Dimension | Knowledge and Automation | Change artifacts |
|---|---|---|
| Purpose | Reusable context and capabilities. | Work and evidence for one intervention. |
| Lifetime | As long as they remain useful. | Associated with a work cycle. |
| Typical evolution | Living or Cumulative; retained decision records can be Temporary. | Temporary: create, execute, and close. |

A closed change artifact can remain as a historical record.
Classification does not prescribe storage: a change report can sit beside a living spec.
In the Spec-anchored SDLC, each cycle report is Temporary, while one physical
report file per spec accumulates records from successive cycles. Preserve the
closed cycle records when adding a later report.

### Three paths

| Path | Spec role | After implementation and verification |
|---|---|---|
| Spec-less | No spec. Start from an idea or purpose. | Keep code and Git history. Keep the change small. |
| Spec-first | One spec describes one change. | Archive the spec as a record of the change. Maintain current behavior in project resources. |
| Spec-anchored | Living specs describe current capabilities. One Intent can affect several specs. | Keep specs aligned with code. Preserve their revisions in Git. |

All paths include implementation and verification. Code and Git history are
the common result. Spec-anchored also retains current behavior in specs.

### Artifact responsibilities in SDD

| Artifact | Spec-first | Spec-anchored |
|---|---|---|
| Intent or issue, when used | Change | Change |
| Spec | Change: one intervention. | Knowledge: current system behavior. |
| EARS requirements, when used | In the change spec. | In the living spec. |
| Maintained behavior scenarios, when used | Knowledge | Knowledge |
| Executable tests and evals | Automation | Automation |
| Execution plans and reports | Change | Change |

In Spec-first, keep current knowledge in the project resources, including
any maintained scenarios. In Spec-anchored, retain spec identities and update
them through successive Intents. See the [Spec-anchored SDLC](SDLC-SDD.md).

## 7. Verification

Verification applies across the model.

| Area | Responsibility |
|---|---|
| Framework | Establish the principle: check results against expected behavior. |
| Playbook | Set project quality policies and select procedures. |
| Knowledge | Describe expected behavior through requirements and scenarios. |
| Automation | Check behavior through tests, evals, and linters. |
| Change | Record results and exceptions for an intervention. |

The selected SDLC determines whether behavior scenarios use `.feature` files,
their granularity, location, and relation to executable tests.
In the AIDD Spec-anchored variant, Gherkin supplies scenarios for generated tests;
it is not executed directly.

See the [traceability and syntax explainer](AIDD-Verification.html) for a linked
example of spec sections, EARS requirements, and Gherkin scenarios.

## 8. Working memory

`NOTEPAD.txt` is lightweight working state shared by humans and agents.
It supports Framework continuity across project work.

```text
NOTEPAD
=======

LAST
----
- Implemented source validation.

NEXT
----
- Add ingestion tests.

BLOCK
-----
- None.

QUESTION
--------
- Should duplicate sources be rejected?
```

| Section | Content |
|---|---|
| LAST | Last completed work. |
| NEXT | Next actions. |
| BLOCK | Current blockers. |
| QUESTION | Open decisions. |

Use plain text with Setext headings. Read it at session start and update it
at session end. No frontmatter, identifiers, dates, or accumulated history are required.
It can be personal and local, or versioned for a team.

Notepad does not replace official documents or verification evidence.
Move durable decisions and results to their reference artifacts.
Log and Memory have separate purposes; their formats remain open.

| Product changes | Current work | Product direction |
|---|---|---|
| CHANGELOG | NOTEPAD | ROADMAP |

Roadmap can include current capabilities. Changelog can include unreleased changes.

## 9. Principles

- Guide each audience from its entry point.
- Adapt framework practices through Foundation decisions.
- Keep Knowledge, Automation, and Change responsibilities clear.
- Link reference information instead of duplicating it.
- Prefer deterministic automation when possible.
- Verify results in every change path.
- Keep working state, activity records, and retained lessons distinct.

## Open decisions

- [ ] Define artifact templates, names, storage, and detailed lifecycle conventions.
- [ ] Define Log and Memory storage, retention, and maintenance.
- [ ] Validate the model with different methodologies and harnesses.
- [ ] Define how Spec-first maintains current knowledge.
- [ ] Define a Spec-first SDLC, including a failed test after its spec is archived.

The Catalog defines general document conditions and evolution. The selected
Playbook and SDLC define conditional requirements and detailed procedures.
Templates, storage, and retention remain open where no convention is specified.
NOTEPAD uses section 8; the Spec-anchored SDLC defines its own identifiers,
frontmatter, filename patterns, and cycle records.
