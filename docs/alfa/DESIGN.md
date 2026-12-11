---
version: alpha
name: AIDD
description: Visual identity for AIDD documents and diagrams.
aiddbot:
  id: design-system
  type: design-system
  title: AIDD Design System
  status: draft
  created: "2026-11-24"
  updated: "2026-12-07"
  links:
    sources:
      - https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md
      - https://github.com/Testing-IA-TrIT/testing-ia-repaso/blob/main/assets/styles.css
      - https://albertobasalo.dev/logo_2.png
      - https://www.w3.org/TR/WCAG22/
    related: []
    supersedes: []
colors:
  canvas: "#040711"
  surface: "#111A31"
  outline: "#334166"
  on-surface: "#E8ECF8"
  muted: "#9AA5C4"
  primary: "#60A5FA"
  on-primary: "#040711"
  accent: "#4ADE80"
  on-accent: "#040711"
  verified: "#4ADE80"
  warning: "#FBBF24"
  danger: "#F87171"
  brand-blue: "#3B82F6"
  brand-green: "#22C55E"
  light-canvas: "#F8FAFC"
  light-surface: "#FFFFFF"
  light-outline: "#CBD5E1"
  light-on-surface: "#0F172A"
  light-muted: "#475569"
  light-primary: "#1D4ED8"
  light-on-primary: "#FFFFFF"
  light-accent: "#15803D"
  light-on-accent: "#FFFFFF"
  light-verified: "#15803D"
  light-warning: "#B45309"
  light-danger: "#B91C1C"
typography:
  display:
    fontFamily: Audiowide
    fontSize: 2rem
    fontWeight: 400
    lineHeight: 1.2
  headline-md:
    fontFamily: Roboto
    fontSize: 1.5rem
    fontWeight: 500
    lineHeight: 1.3
  headline-sm:
    fontFamily: Roboto
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.4
  body-md:
    fontFamily: Roboto
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label-sm:
    fontFamily: Roboto
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.4
  code:
    fontFamily: Fira Code
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: '"liga" 0, "calt" 0'
---

# AIDD Design System

## Overview

Use this visual identity for AIDD documents and diagrams. Use clear labels and
the theme colors below. Blue marks actions. Green marks important context.
[Testing Inteligente stylesheet](https://github.com/Testing-IA-TrIT/testing-ia-repaso/blob/main/assets/styles.css)

## Working model presentation

Use the [working model](foundation.md) for artifact responsibilities and the
[visual overview](AIDD-Foundation.html) for the presentation pattern.

| Explainer | Visual responsibility |
|---|---|
| [Foundation](AIDD-Foundation.html) | Introduce the working model groups. |
| [Change](AIDD-Change.html) | Compare three change paths. |
| [Verification](AIDD-Verification.html) | Explore traceability and syntax. |
| [Catalog](AIDD-Catalog.html) | Compare document types and essential frontmatter in two tables. |

| View | Order and content |
|---|---|
| Overview | Framework → Foundation → Project. |
| Framework | `session.notes.txt` and `yyyymmdd.log`. |
| Foundation | `README.md` and `AGENTS.md` → `product.brief.md`, `tech.blueprint.md`, `process.playbook.md`. |
| Project | Knowledge and Change. |
| Change | Shared Vibe / Intent and verified code. Align Spec-less, Spec-first, and Spec-anchored in three lanes. |
| Verification | Spec and feature panels with matching selectors. Show Markdown and Gherkin examples together. |
| Catalog | Scope, Document, Evolution, Purpose, Condition. Show scope and evolution filter buttons. |

- Prefer diagrams, short labels, and one-line descriptions.
- In the model overview, start with a compact title and the Framework diagram. Avoid a separate menu,
  overview, or introductory role summary that repeats the main sections.
- Put additional detail behind selection controls. Reserve enough space for the
  detail card so the layout stays steady when the selection changes.
- Keep principles compact. Avoid introductory text cards with long paragraphs.
- Highlight the link from Project to [Change management](AIDD-Change.html)
  with a blue border, a clear title, and an arrow. Show the three path names.
- Link back from Change to the Project section.
- Link from Change to Verification, and back from Verification to Change.
- Link from Foundation to Catalog, and back from Catalog to Foundation.
- Group catalog entries by Foundation, Project, and Framework, in that order.
  List Project entries from Intent to Spec. Include filename extensions and
  show required or optional use in Condition. Use Living, Temporary, and
  Cumulative for Evolution. Use one row per filename or pattern. Show both
  evolution values when a document can be Temporary or Living.
- Keep frontmatter in a second table: Attribute, Purpose, Applies to, Values / rule.
  Its rows are independent of the document-type filters. Distinguish status from
  resolution. List enumerated values in the table and link each list to its
  definitions below.
- In Verification, show the filename in each panel. Use matching buttons
  for requirements and scenarios. Show the full requirement ID and local
  scenario ID in the trace. Keep execution and evidence procedures in the SDLC.
- Keep the reading order on mobile. Show keyboard focus and support both themes.

## Brand mark

<img src="https://albertobasalo.dev/logo_2.png" alt="Alberto Basalo icon" width="80" height="80">

Use the original icon beside the text `AIDD`. Keep its proportions and colors. [Original PNG](https://albertobasalo.dev/logo_2.png)

Open question: AIDD uses the author's icon for now. Decide later if AIDD needs its own logo.

## Colors

The tokens without a prefix are the default dark theme. The `light-` tokens are the light theme. Each `light-` token replaces the token with the same name. The brand accents apply in both themes. Use the light theme for documents and print.

- Use `canvas` for the page and `surface` for cards, tables, and code blocks. Pair both with `on-surface` for main text and `muted` for secondary text.
- Draw a 1px `outline` border around cards and tables. `surface` alone is too close to `canvas`.
- Blue means "you can act on it". Use `primary` for every element that the reader can act on: links, buttons, controls, boxes that are links, hover, and keyboard focus. Pair solid blue buttons with `on-primary` text.
- Green means "you cannot act on it, but it is important". Use `accent` only for elements that the reader cannot act on: borders of important boxes, the current page, highlighted connections, highlighted text, and decoration. Pair solid green fills with `on-accent` text.
- Never use `accent` on an element that the reader can act on.
- In syntax examples, use `accent` for keywords and headings. Use the normal
  text color and bold monospace for identifiers and tags. Keep the existing palette.
- Do not use `accent` as a status. A status always has its text label.
- Use the status colors with a text label, never alone:
  - `verified` green for checks that pass.
  - `warning` amber for conflicts, open questions, and risks.
  - `danger` red for failed checks and errors.
- Use `brand-blue` and `brand-green` only for the brand mark and for illustrations. In a user interface, use `primary` and `accent`. `brand-green` does not have enough contrast for text on the light theme.
- Verify `4.5:1` contrast for regular text and `3:1` for required visual cues. [WCAG 2.2](https://www.w3.org/TR/WCAG22/#distinguishable)

## Typography

- Use `display` (Audiowide) for the wordmark and titles.
- Use Roboto for reading text, controls, tables, and section headings: `headline-md`, `headline-sm`, `body-md`, and `label-sm`.
- Use `code` (Fira Code) for commands, source code, paths, and document IDs. Its ligatures are off, so the reader sees each character.
- Fallback fonts: `system-ui, sans-serif` after Audiowide and Roboto; `ui-monospace, Consolas, monospace` after Fira Code.
- All three fonts use the SIL Open Font License. Online HTML explainers can
  load them from Google Fonts, with the fallbacks above. Host or embed them
  for offline artifacts and exports.

## Mermaid diagrams

In repository Markdown, use only the portable subset. It renders in GitHub, VS Code, and older Mermaid versions:

- Diagram types: `graph` (with `LR` or `TD`) and `sequenceDiagram`.
- Node IDs: letters and digits only, such as `ChangeType`. Put the visible text in square brackets: `ChangeType[Change type]`.
- Edges: `-->` for a relationship and `-.->` for a secondary one, such as "is a". Put the label between bars: `A -->|has| B`.
- Do not use styles, classes, themes, `init` directives, icons, HTML, or new diagram types. Put counts and other details in a table next to the diagram.
- Do not set a theme. GitHub adapts the diagram to the reader's theme.
- Label nodes and connections. Give each diagram a text equivalent.
