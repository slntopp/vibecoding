<!-- into: Where things live -->
| `{{docs_root}}/rfcs/` | Design proposals (RFC) and recorded decisions (ADR), `NNNN-slug.md`. |
| `{{docs_root}}/runbooks/` | Step-by-step operations with rollback, `NNNN-slug.md`. |
| `{{docs_root}}/incidents/` | Incident write-ups, `YYYY-MM-DD-slug.md`, each tracked by an issue. |
| `{{docs_root}}/roadmaps/` | Long-running initiatives, split into phases with exit criteria. |
| `{{docs_root}}/guides/` | How-tos for the team and the agents they work with. |
| `{{docs_root}}/handovers/` | Where a stopped session left off, and how to resume it. |
<!-- into: Rules -->
- Every doc in `{{docs_root}}/` opens with a status line: **Status** · **Owner** · **Date** (and **Tracking** issue when there is one). A doc without a date is not trusted.
- Changing a state described in a status page or board? Update that page in the same PR.
- Lessons from an incident: the story goes into `{{docs_root}}/incidents/`, and the rule it taught becomes one line in the landmines checklist here.
