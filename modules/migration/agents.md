<!-- into: Rules -->
- **Migration in progress ({{old}} → {{new}}).** Before changing behaviour, find out which side serves it: [parity guide]({{docs_root}}/guides/parity.md). A change to the side that is not serving is not a fix.
- A PR that moves a unit between states updates [the status board]({{docs_root}}/guides/migration-status.md) in the same PR.
- Every switch works in both directions without a code change. If rolling back needs a deploy, the switch is not done.
