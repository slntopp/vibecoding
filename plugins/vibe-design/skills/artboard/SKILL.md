---
name: artboard
description: Draw an artboard — a single-file HTML exploration that uses the project's tokens and registry component names, showing several labelled variants side by side in light and dark with realistic content — and record the brief and decision next to it, ready for design's translate mode. Works in Claude Code, Codex or any agent that writes files; can also be published as a shareable page. Use for "sketch", "mock up", "explore options", "artboard", "show me variants".
argument-hint: "<what to explore>"
---

# Artboard

An artboard is where a design is argued before it is built. It is cheap, it uses the real vocabulary, and it ends in a decision.

## 1. Brief

Write `design/artboards/YYYY-MM-DD-slug/README.md` first:

- the problem and who has it, the screen or flow it belongs to,
- constraints (platforms, data available, accessibility),
- what the variants should explore (layout? hierarchy? density?).

Ask one round of questions if the brief is thin.

## 2. Draw

`design/artboards/YYYY-MM-DD-slug/index.html`, one file:

- Load the tokens: link the generated `tokens.css` if the project has one, otherwise generate CSS custom properties from `design/tokens.json` into a `<style>` block, light and dark (`prefers-color-scheme` plus a toggle).
- **Three variants, side by side**, each in a frame at the target size (e.g. 390×844 for a phone, 1280 wide for desktop), labelled **A, B, C** with one line on what differs.
- Name elements after registry components (`data-component="button"`); label anything new with a visible **new** badge.
- Realistic content in the longest supported language for at least one frame. No lorem ipsum.
- A frame at the largest text size for the leading variant.

If the agent can publish pages (an artifact, a preview server), offer to show it; otherwise give the path to open in a browser.

## 3. Decide

Ask the user which variant and what to change. Record in the README: **Decision**, date, reason, and changes. Iterate on the artboard until there is one.

## 4. Hand off

When decided, hand to `design` in translate mode with the artboard path. List the **new** elements: they become registry entries or tokens, or they get dropped.

## From elsewhere

An artboard made in a design canvas, Figma or on paper: save a screenshot or export into the folder, write the same README, and translate from it. The rules are the same: decision first, then mapping.
