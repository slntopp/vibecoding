# Docs

| Folder | What goes there | Name |
|---|---|---|
| `rfcs/` | **RFC**: a proposal still being argued. **ADR**: a decision already taken, with the options it beat. | `NNNN-slug.md` |
| `runbooks/` | Operations someone will execute step by step, with a rollback for each step. | `NNNN-slug.md` |
| `incidents/` | What broke, when, why, and what we changed so it does not happen again. | `YYYY-MM-DD-slug.md` |
| `roadmaps/` | Multi-phase initiatives: where we are, the target, the phases and their exit criteria. | `slug.md` |
| `guides/` | How to do a recurring thing, for people and for the agents they work with. | `slug.md` |
| `handovers/` | Where a session or a person stopped, and how to pick it up. | `YYYY-MM-DD-slug.md` |

Every document opens with a status line: **Status** · **Owner** · **Date**, plus **Tracking** when an issue exists. Statuses: `draft`, `proposed`, `accepted`, `superseded by NNNN`, `done`.

Copy a `*template.md` file to start a new one. Number RFCs and runbooks with the next free number.
