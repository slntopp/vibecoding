---
name: migration
description: Plan and run a migration of a live system to a rewrite or a new runtime (strangler fig): measured reasons, units that move through code-only → dev → validated → prod behind reversible switches, replay/shadow validation gated by numbers, a parity rule for changes mid-migration, a status board, and cutover runbooks. Use when rewriting a backend, moving a service to another platform, or replacing a database or queue while it serves traffic.
---

# Migration

Templates: `${CLAUDE_PLUGIN_ROOT}/modules/migration/files/` (plan, status board, parity guide, PR template). Runbooks: `vibe-ops:runbook`.

## The playbook

1. **Measure why now.** Traffic, data size and growth, what runs out and when. Date and source for each number.
2. **Pick a target that keeps rollback cheap.** Keep the old data layout, token format and URLs where you can, so moving back is a copy, not a transformation.
3. **Cut the system into units** that move independently (route groups, tenants, job types). Each gets **one switch, in configuration**, that works in both directions without a deploy.
4. **Four states per unit:** code only → switched on dev → validated against production → switched on prod. The status board shows every unit's state and switch. It is updated in the PR that changes a state.
5. **Validate in stages:** replay recorded real traffic (read-only, diffed against what the old system did), then shadow on live inputs (sends nothing), then cut over. **The gate between stages is a number** written down before the first run ("zero unexplained mismatches over 7 days"), not a feeling.
6. **Parity while both run:** before changing behaviour, find out which side serves it. If prod still routes to the old side, the change lands on both or waits. A parity scenario runs both implementations in CI; the PR template asks about it.
7. **Dev goes first, prod is untouched until dev is tested.** Code that reaches prod stays inert behind its switch.
8. **Cut over in quiet windows, one unit before a batch,** with a runbook per wave. Bake before removing the old path.
9. **Build a record-and-replay loop early.** Bugs found in shadow are fixed fastest against replayed production inputs on a laptop.

## Doing it with an agent

- Phases are phases. Don't start the next one before the current one ships, and don't mix next-phase work into current fixes.
- Ship code first, flip switches second, as separate PRs. A chart or config change can land minutes before its image does.
- After a merge, confirm the image or deploy actually built before saying it shipped.
- Write the cutover runbook (`vibe-ops:runbook`) and the rollback manual before the first prod flip, not after.
