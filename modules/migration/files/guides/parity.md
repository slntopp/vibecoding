# Changing behaviour during the migration ({{old}} ↔ {{new}})

**Audience:** anyone changing behaviour while both stacks run, and the agents they work with.

**The rule:** find out which side serves the thing before you write code. If data is shared, check who owns the table.

## Step 0: who serves it?

Where the routing switch lives, and how to read it: "listed here = {{old}}, absent = {{new}}". Dev and prod may differ while dev flips first.

## Changing something {{new}} serves

1. Change it in {{new}}.
2. If prod still routes it to {{old}}, the change lands on **both** sides until the prod flip, or waits for it.
3. Add or update the parity scenario.

## Adding something new

New work goes to {{new}} only. Say where new async work, new tables and new endpoints go.

## Shared data

Who may write each shared table. A row with two writers needs a written rule.

## What stays on {{old}} on purpose
