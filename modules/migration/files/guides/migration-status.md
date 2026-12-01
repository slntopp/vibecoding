# Migration status board

**As of {{today}}.** The one page that answers: what is migrated, what is switched, what is validated, and the exact switch that moves each unit forward or back. **Update it in the PR that changes a state.**

The four states (a unit moves right; its switch moves it either way):

1. **Code only:** merged in {{new}}, serving nothing.
2. **Switched (dev):** serving real dev traffic.
3. **Validated:** replayed or shadowed against production with the gate met.
4. **Switched (prod):** serving production.

| Unit | Dev | Prod | Validation | Switch | Notes |
|---|---|---|---|---|---|

## Rollback cheat-sheet

| To move a unit back | Do |
|---|---|
