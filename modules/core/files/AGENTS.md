# {{project_name}}

{{pitch}}

<!--
  vibecoding:core. This file is read at the start of every agent session, by
  Claude Code (through CLAUDE.md) and by Codex, Cursor and others directly.
  Budget: {{agents_budget}} lines. It is an index and a rulebook, not an
  encyclopedia:
  - a feature spec goes to {{docs_root}}/ (or an RFC),
  - the story of an incident goes to {{docs_root}}/incidents/, and only the
    rule it taught stays here, as one line in the landmines checklist,
  - platform knowledge that more than one repo needs goes into a shared skill,
  - state ("where it stands") goes to {{docs_root}}/status.md.
  `vibe lint` fails when the budget is exceeded.
-->

## Sources of truth, in order

When two of these disagree, the higher one wins. Fix the lower one in the same change.

1. The code and its tests.
2. Accepted RFCs and ADRs in `{{docs_root}}/rfcs/`.
3. This file.
4. The guides and other docs listed below.

## Where things live

| Path | What |
|---|---|
| `AGENTS.md` | This file: the rules. `CLAUDE.md` imports it. |
| `{{docs_root}}/status.md` | Where it stands: what works, what is thin, what is next. |
| `{{docs_root}}/decisions.md` | Decisions the owner took, with dates. Revisit only with the owner. |

## Build, run, test

```bash
# TODO: the three commands a newcomer needs: install, run locally, test.
```

The fastest check that proves a change works: TODO (a targeted test, not the whole suite).

## Rules

Each rule is one line. If it needs a story, link to the incident or RFC that paid for it.

- Land every change through a pull request. Nobody pushes to the default branch.
- Do not claim a change works until you have run the check that proves it. Say what you did not verify.

## Landmines checklist

Run it before you call a change finished.

- [ ] The targeted tests for what you touched pass locally.
- [ ] New behaviour has a test, or the PR says why it cannot have one.
- [ ] Docs that describe what you changed are updated in the same PR.

## Open decisions

Raise these; do not pick silently. When the owner decides, move the row to `{{docs_root}}/decisions.md`.

| Decision | Options | Waiting on |
|---|---|---|
