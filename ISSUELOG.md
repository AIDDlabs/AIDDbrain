# AIDDbrain issue log

> Track each open problem in AIDDbrain from the first report to the fix.

<!-- Keep one issue log at the project root. It lists only open findings. -->
<!-- Add one row to the index and one section for each finding. -->
<!-- Use the ID and a short title in the heading. Link the index row to it. -->
<!-- Use the local time when you find the problem, in the form YYYY-MM-DD HH:MM. -->
<!-- After the fix passes verification, record the fix and the checks in the daily log. -->
<!-- Then remove the row and the section. -->

Next ID: I0013

## Index

| ID | Found | Type | Finding |
|---|---|---|---|
| I0008 | 2026-12-19 20:23 | implementation | [Skill copies differ](#i0008-skill-copies-differ) |
| I0012 | 2026-12-19 21:08 | functional | [Deleted sources have no status](#i0012-deleted-sources-have-no-status) |

## I0008 Skill copies differ

- Found: 2026-12-19 20:23
- Type: implementation
- References: R0008, S0001

### Finding

Git tracks a copy of the skills in `.agents/skills/`. The copy differs from `skills/`. For example, `.agents/skills/ingest-source/scripts/ingest.test.ts` uses the path `docs/redirect/brief.md`.

### Expected

One source for each skill. An installed copy for a harness is generated from it, or is not tracked in Git.

### Cause

The copy is maintained by hand.

## I0012 Deleted sources have no status

- Found: 2026-12-19 21:08
- Type: functional
- References: R0010, S0001, S0003

### Finding

When the project deletes an Active source without a new path, the scan reports it as missing. No skill can remove its citations or its register record. `Closed` does not apply, because a closed source stays in its original location.

### Expected

The user can remove the citations to a deleted source and record the deletion in the source register.

### Cause

The source status model has no value for a source that no longer exists.
