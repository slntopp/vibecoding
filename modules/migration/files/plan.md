# {{old}} → {{new}}: migration plan

**Status:** draft · **Owner:** @handle · **Date:** {{today}} · **Tracking:** #issue

What is built so far and what is deployed, in one line. ("Built and tested offline; nothing deployed.")

## Why now

Measured, with the date and the source of each number. A migration argued from adjectives gets reopened.

| | |
|---|---|
| Traffic (30 days) | |
| Data size and growth | |
| What runs out, and when | |

## Target architecture

```
diagram
```

Decisions, each with its reason. Prefer choices that keep rollback possible: same data layout, same token format, same URLs, so moving back is a copy and not a transformation.

## Units and switches

The system is split into units that move independently. Each has one switch, and the switch is configuration, not code.

| Unit | Switch | Default |
|---|---|---|

## Modes

- **Off:** {{old}} serves, {{new}} sees nothing.
- **Shadow:** {{old}} serves; {{new}} runs alongside on the same inputs, sends nothing, and reports where it disagrees.
- **On:** {{new}} serves; {{old}} is kept warm for rollback until the bake time ends.

## Validation

1. **Replay (soak):** recorded real traffic through {{new}}, diffed against what {{old}} did. Read-only.
2. **Shadow:** live inputs, nothing sent, diffs on current state.
3. **Cutover:** per unit, in a quiet window, behind the switch.

The gate between stages is a number: e.g. "zero unexplained mismatches over 7 days of replay". Write it here before the first run.

## Sync and cutover

How data is copied, kept in sync, and checked. How one unit is cut over. Bake time before the old path is removed.

## Tests

The parity harness: one scenario file, run against both implementations, required in CI for any PR that touches either side.

## Open questions
