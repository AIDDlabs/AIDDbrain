---
version: alpha
name: AIDDbrain
description: Visual identity for AIDDbrain documents and diagrams.
aiddbot:
  id: design-system
  type: design-system
  title: AIDDbrain Design System
  status: draft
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
  display: { fontFamily: Audiowide, fontSize: 2rem, fontWeight: 400, lineHeight: 1.2 }
  headline-md: { fontFamily: Roboto, fontSize: 1.5rem, fontWeight: 500, lineHeight: 1.3 }
  headline-sm: { fontFamily: Roboto, fontSize: 1.25rem, fontWeight: 500, lineHeight: 1.4 }
  body-md: { fontFamily: Roboto, fontSize: 1rem, fontWeight: 400, lineHeight: 1.6 }
  label-sm: { fontFamily: Roboto, fontSize: 0.875rem, fontWeight: 500, lineHeight: 1.4 }
  code: { fontFamily: Fira Code, fontSize: 0.9375rem, fontWeight: 400, lineHeight: 1.6, fontFeature: '"liga" 0, "calt" 0' }
---

# AIDDbrain — Design system

> Use these rules for the visual identity of AIDDbrain documents, diagrams, and explainers.

Read the [Brief](product.brief.md) for the product context.

## Overview

Use this visual identity for AIDDbrain documents and diagrams. It follows the [DESIGN.md format](https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md). Use dark surfaces and clear labels. Blue marks what the reader can act on. Green marks what is important.

### Brand mark

<img src="https://albertobasalo.dev/logo_2.png" alt="Alberto Basalo icon" width="80" height="80">

Use the original icon beside the text `AIDDbrain`. Keep its proportions and colors. [Original PNG](https://albertobasalo.dev/logo_2.png)

AIDDbrain uses the author's icon for now. Decide later if AIDDbrain needs its own logo.

## Colors

The tokens without a prefix are the default dark theme. The `light-` tokens are the light theme. Each `light-` token replaces the token with the same name. The brand accents apply in both themes. Use the light theme for documents and print.

- Use `canvas` for the page and `surface` for cards, tables, and code blocks. Pair both with `on-surface` for main text and `muted` for secondary text.
- Draw a 1px `outline` border around cards and tables. `surface` alone is too close to `canvas`.
- Blue means "you can act on it". Use `primary` for every element that the reader can act on: links, buttons, controls, boxes that are links, hover, and keyboard focus. Pair solid blue buttons with `on-primary` text.
- Green means "you cannot act on it, but it is important". Use `accent` only for elements that the reader cannot act on: borders of important boxes, the current page, highlighted connections, highlighted text, and decoration. Pair solid green fills with `on-accent` text.
- Never use `accent` on an element that the reader can act on.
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
- All three fonts use the SIL Open Font License. Host them with the artifact or embed them in exported files.

## Components

### Mermaid diagrams

In repository Markdown, use only the portable subset. It renders in GitHub, VS Code, and older Mermaid versions:

- Diagram types: `graph` (with `LR` or `TD`) and `sequenceDiagram`.
- Node IDs: letters and digits only, such as `ChangeType`. Put the visible text in square brackets: `ChangeType[Change type]`.
- Edges: `-->` for a relationship and `-.->` for a secondary one, such as "is a". Put the label between bars: `A -->|has| B`.
- Do not use styles, classes, themes, `init` directives, icons, HTML, or new diagram types. Put counts and other details in a table next to the diagram.
- Do not set a theme. GitHub adapts the diagram to the reader's theme.
- Label nodes and connections. Give each diagram a text equivalent.

### Explainers

An explainer is one standalone HTML file. See the [explainer Spec](../programming/specs/S0006.explain-topic.spec.md).

- Embed all CSS, JavaScript, and SVG. Load no external resource. Use the fallback fonts, or embed the fonts as `data:` URLs. Show the brand as the text `AIDDbrain` in the `display` style, without the icon.
- Use the dark theme by default. Use the `light-` tokens with `prefers-color-scheme: light`.
- Start with the title and one short summary paragraph. Keep each section to five sentences or fewer. End with the list of wiki pages that the explainer uses.
- Draw diagrams as inline SVG. Draw each part as a box with a `surface` fill and a 1px `outline` border. Draw connections with `muted` lines and labels.
- A part that the reader can select is a control. Give it a `primary` border on hover and on keyboard focus. Let Enter and Space select it.
- Show the explanation of the selected part in a detail panel next to the diagram, or below it on narrow screens. Give the selected part an `accent` border. End the panel with a link to the wiki page.
- Give each diagram a text equivalent: a list of the parts with the same explanations and links.
