---
name: rfc
description: Write or update an RFC (a design still being argued) or an ADR (a decision already taken) in the project's docs/rfcs folder. Use when asked to propose a design, write up an approach, record a decision, or "write an RFC/ADR".
---

# RFC or ADR

Templates: `${CLAUDE_PLUGIN_ROOT}/modules/ops-docs/files/`. Outside Claude Code, the same path in a checkout of https://github.com/slntopp/vibecoding. Prefer the project's own copy under `docs/` when it exists: the team may have changed it.

## Which one

- **RFC** (`0000-rfc-template.md`): the design is open. People will comment, and open questions get answered in it.
- **ADR** (`0000-adr-template.md`): the decision is made. Record it with the strongest alternatives and why they lost. Half a page.
- A small decision with no alternatives worth recording: one row in `docs/decisions.md`, not a document.

## Writing it

1. Find the next free number in `docs/rfcs/` (or the org repo's `rfcs/` for decisions that span repos).
2. Measure "where we are" before proposing anything. Numbers with dates and sources: traffic, sizes, costs, counts. Read the code to get them; do not estimate what you can count.
3. Put the one idea that makes the design work in its own section, so a reader finds it without reading the rest.
4. Every phase gets **scope**, **out of scope**, **exit criteria** (a number or a check) and **rollback**.
5. Alternatives: the strongest two, each with what would have to change for it to win.
6. Open questions are numbered and name who decides. When answered, write the answer and date next to the question; never delete it.
7. Status line on top, with the date. Add a changelog line on every revision.

## Don'ts

- Don't decide open questions yourself. List them and recommend one option each.
- Don't copy secrets, account IDs or customer data into the document. Say where they live.
- Don't let the RFC become the status page. Link to `docs/status.md` or the migration board for live state.
