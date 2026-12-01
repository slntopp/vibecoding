# Artboards

Explorations drawn with an agent (Claude, Codex or any other) before they become code. One folder per exploration: `YYYY-MM-DD-slug/`.

Each folder holds:

- `index.html`: the artboard. A single file, linking `../../tokens.css` (generated from `tokens.json`) or inlining the same values. Several variants side by side, each labelled, in light and dark.
- `README.md`: the brief (what problem, for whom, which screen), the variants and what differs, the **decision** with its date and reason, and the open questions.
- Screenshots or exports, if the artboard was made somewhere else (a design canvas, Figma).

Rules:

- Artboards use the project's tokens and the names from `components.json`, so translation is a mapping, not a reinvention. Anything new is labelled **new** on the artboard.
- Use realistic, localised content, including the longest language you support.
- An artboard is not a spec until its README records a decision. The translate step refuses an undecided artboard.
