# AIDDbrain issue log

> Track each open problem in AIDDbrain from the first report to the fix.

<!-- Keep one issue log at the project root. It lists only open findings. -->
<!-- Add one row to the index and one section for each finding. -->
<!-- Use the ID and a short title in the heading. Link the index row to it. -->
<!-- Use the local time when you find the problem, in the form YYYY-MM-DD HH:MM. -->
<!-- After the fix passes verification, record the fix and the checks in the daily log. -->
<!-- Then remove the row and the section. -->

Next ID: I0012

## Index

| ID | Found | Type | Finding |
|---|---|---|---|
| I0008 | 2026-12-19 20:23 | implementation | [Skill copies differ](#i0008-skill-copies-differ) |
| I0009 | 2026-12-19 20:31 | functional | [Scan ignores moved and deleted sources](#i0009-scan-ignores-moved-and-deleted-sources) |
| I0010 | 2026-12-19 20:31 | functional | [Revision fails on a moved source](#i0010-revision-fails-on-a-moved-source) |
| I0011 | 2026-12-19 20:31 | functional | [Revision rejects external links](#i0011-revision-rejects-external-links) |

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

## I0009 Scan ignores moved and deleted sources

- Found: 2026-12-19 20:31
- Type: functional
- References: R0008, S0003, F0003

### Finding

After three registered Active sources moved, `scan-sources` reported them as new sources. It did not report that the registered paths no longer exist.

### Expected

The scan reports each registered source that no longer exists, so that the user can update the wiki and the source register.

### Cause

The scan compares files in the folder with the baseline. It does not check the source register for missing files.

## I0010 Revision fails on a moved source

- Found: 2026-12-19 20:31
- Type: functional
- References: R0008, S0001, F0001

### Finding

`ingest-source revise` failed with `ENOENT` when the previous page body cited a source that moved. The skill cannot repair the citation.

### Expected

The revision can replace a citation to a source that no longer exists with a citation to its new location.

### Cause

The script resolves every source in the previous body to check that the revision keeps them. A missing source makes the check fail.

## I0011 Revision rejects external links

- Found: 2026-12-19 20:31
- Type: functional
- References: R0008, S0001, F0001

### Finding

`ingest-source revise` rejected the pages `repository-maintenance` and `visual-design`, because they contain `https://` links.

### Expected

The revision keeps external links as links. Only project paths are sources.

### Cause

The citation pattern in `ingest.ts` matches all Markdown links. The script resolves each link as a project path.
