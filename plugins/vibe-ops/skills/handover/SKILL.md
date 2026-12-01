---
name: handover
description: Write a handover note when stopping work that someone else, or another session, will resume: what is done and verified, what is in flight and where it lives, the very next step, exact resume commands, and what was not verified. Use at the end of a long or unattended session, before a context reset, or when asked to "hand over" or "write where we are".
---

# Handover

Template: `${CLAUDE_PLUGIN_ROOT}/modules/ops-docs/files/handovers/template.md` (or the project's `docs/handovers/template.md`).

## Collect the facts, don't recall them

```sh
git status --short; git log --oneline @{u}.. 2>/dev/null; git stash list
git worktree list
gh pr list --author @me --state open --json number,title,headRefName,isDraft,statusCheckRollup
```

Also: background processes you started (servers, simulators, port forwards), and anything temporary on disk.

## Write

- **Done:** each item with the check that verified it.
- **In flight:** branch, worktree, unpushed commits, open PRs and their CI state.
- **Next:** the very next step, specific enough to start without reading anything else.
- **Resume:** exact commands.
- **Not verified:** what was assumed.

Save it to `docs/handovers/YYYY-MM-DD-slug.md` if the project keeps them, otherwise give it in the reply. Update `docs/status.md` if the state of the project changed.

Stop what you started (servers, simulators) unless the handover says they must stay up.
