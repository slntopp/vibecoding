---
name: incident
description: Write a blameless incident write-up from logs, deploy history, PRs and chat, with a UTC timeline that starts where the cause was introduced, impact, root cause, mitigation and follow-ups, and turn its lesson into one checklist line in AGENTS.md. Use after an outage, a bad deploy, data written wrongly, or when asked for a post-mortem.
---

# Incident write-up

Templates: `${CLAUDE_PLUGIN_ROOT}/modules/ops-docs/files/`. Outside Claude Code, the same path in a checkout of https://github.com/slntopp/vibecoding. Prefer the project's own copy under `docs/` when it exists: the team may have changed it. (`incidents/0000-00-00-template.md`)

## Gather before writing

- Deploy and release history (`gh release list`, image tags, CI runs, Argo history), merged PRs in the window, config and flag changes.
- Logs and metrics for the impact window. Count affected users, rows or requests; do not estimate what you can count.
- How the change reached production. The interesting part is usually the path, not the bug: an auto-updater, a partial sync, a flag defaulting on.

## Write

1. File as `incidents/YYYY-MM-DD-slug.md` with the date the impact started. Title: what users saw, in their words.
2. Status line: status, owner, tracking issue, severity, window with duration, services.
3. **Timeline in UTC**, starting where the cause was introduced, which may be weeks before the impact.
4. **Impact:** who, how many, how long; data written wrongly and whether it was repaired.
5. **Root cause:** systems and decisions, never people.
6. **Mitigation:** what stopped the impact, with commands and PRs.
7. **Follow-ups** as a table: action, kind (prevent / detect / recover), owner, issue.
8. **The lesson:** one line for the landmines checklist in `AGENTS.md`. Propose it in the same PR. The story stays in the incident; only the rule goes into AGENTS.md.

## Don'ts

- Don't post to issues, chats or status pages on your own. Draft the text and hand it to the user.
- Don't include customer data, tokens or internal hostnames that are not already in the repo.
