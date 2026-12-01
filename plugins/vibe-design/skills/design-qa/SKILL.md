---
name: design-qa
description: Review UI against the project's design system and report findings in a fixed format — tokens, registry components, heuristics, accessibility, every catalog axis (theme, text size, width, locale, platform). Use for "does this look right", "is this on-system", "review/audit this page or component", or after design built or changed something. Reports; does not redesign.
---

# Design QA

Load the project's `design/principles.md`, `design/heuristics.md`, `design/tokens.json`, `design/components.json`, and `${CLAUDE_PLUGIN_ROOT}/references/feedback-format.md` (how findings are written).

## 1. Look at it, really

Get renderings for every axis that matters: the catalog's images (`design/catalog/index.json` lists them), or screenshots you take now: light and dark, default and largest text, narrow and wide, longest language, each platform.

**Describe what you see in each image** before judging it. Seeing an image is not checking it: name the elements, their alignment, what is cut off, what overlaps.

## 2. Check

- **Tokens:** grep the changed code for raw colours, sizes, durations. Each one is a finding.
- **Registry:** components used exist in `components.json` and are not deprecated. New components have an entry and a story.
- **Principles and heuristics:** each finding cites the rule by name.
- **Accessibility:** target size, contrast, labels on icon-only controls, status not by colour alone, focus order, reduced motion, largest text.
- **Content:** realistic, localised, no placeholder, no invented data shown as real.

## 3. Report

Use the feedback format: severity, where, what is wrong, the rule, the fix. Group by severity. Say what you could not check (a platform you could not render, a locale missing). Do not fix unless asked; offer to hand the list to `design`.
