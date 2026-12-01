---
name: runbook
description: Write a runbook someone will execute step by step, under pressure, with verification and rollback for every step. Use for cutovers, deploys of risky changes, migrations, bring-ups, data repairs, or when asked for "a runbook", "a rollback manual" or "the plan for tonight".
---

# Runbook

Templates: `${CLAUDE_PLUGIN_ROOT}/modules/ops-docs/files/`. Outside Claude Code, the same path in a checkout of https://github.com/slntopp/vibecoding. Prefer the project's own copy under `docs/` when it exists: the team may have changed it. (`runbooks/0000-template.md`)

A runbook is read at 3 a.m. by someone who did not write it, possibly an agent. Write for that reader.

## Rules

1. **Where it stands** comes first: a timestamped table of measured facts (what is deployed, what is synced, error counts, load, free disk). Refresh it each time the runbook is used.
2. **Environment preamble:** the commands that set up a shell. Secrets and account IDs come from where they live (environment, vault), never pasted into the doc.
3. **Every step** has: the exact command; **Verify** (what proves it worked, and what good looks like); **Roll back** (the exact command). A step without a rollback says so in bold, and why.
4. **Order safest first.** Read-only and reversible steps before irreversible ones. One unit at a time (one company, one route, one region) before batches.
5. **Windows:** if timing matters, name the quiet window with time zones, and why it is quiet (measured traffic).
6. **Rolling back everything:** one screen, standalone, at the end.
7. **Risks to settle first** and **Decisions needed** are separate sections, so the person executing knows what is not theirs to decide.
8. **Found along the way:** things worth a ticket, kept out of the steps.

## After the run

Update **Where it stands** with what actually happened, and mark the status `done` or `replanned` with the date. If something broke, write an incident (`vibe-ops:incident`).
