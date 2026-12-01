---
name: audit
description: Read-only check of how ready a repo (or a set of sibling repos) is for coding agents, against the vibecoding modules — agent docs size and AGENTS.md interop, sources of truth, build/run/test commands, landmines, status and decisions, dated ops docs with rollbacks, design tokens/registry/catalog, CI checks, skills copied between repos, and memory files that repeat the working agreement. Ends with the modules to apply and the exact vibe command. Use for "audit", "how agent-ready is this", "what should we add".
---

# Audit

## Find the tool

`vibe` below means the vibecoding CLI (Node 18+, no dependencies). In Claude Code it ships with this plugin:

```sh
node "${CLAUDE_PLUGIN_ROOT}/bin/vibe.mjs" list
```

Where that path does not exist (skills installed with `npx skills`, Codex, Cursor), run it from GitHub instead:

```sh
npx -y github:slntopp/vibecoding list
```

Read-only. Change nothing.

## Checks

Run `vibe lint .`, then check each row and mark **ok**, **thin** or **missing**, with the evidence (path, line count, command output).

| Area | Check |
|---|---|
| Agent docs | `AGENTS.md` exists; `CLAUDE.md` imports it; both within budget; nested area files within 150 lines |
| Orientation | pitch, sources of truth in order, where things live, build/run/test commands that actually run |
| Safety | rules are one line each; a landmines checklist exists; open decisions are listed, not decided silently |
| State | `docs/status.md` dated within the last month; `docs/decisions.md` |
| Ops | RFC/ADR folder; runbooks with a rollback per step; incidents with a rule carried into AGENTS.md; every doc has a status line with a date |
| Migration | if two implementations run: a status board, a parity guide, a PR template question |
| Design | tokens in one file; a component registry; a catalog outside the app; heuristics with "defaults agents get wrong" |
| CI | PR title check; grouped Dependabot; PR template asking what was checked |
| Skills | repeated workflows as skills; the same skill copied into several repos (diff them: copies drift); generic ones that a vibecoding skill already covers |
| Secrets | account IDs, tokens and personal home-directory paths in committed docs (grep for long hex strings and absolute home paths) |
| Security | when the last security review ran and where its findings went; for a deeper pass, recommend Cloudflare's `security-audit` skill (`npx skills add cloudflare/security-audit-skill`) |
| Cost | for billed-by-usage platforms: the allowance, the cycle, and a dashboard of what spends it (`vibe-ops:query-budget`) |
| Memory | for Claude Code users: `~/.claude/projects/*/memory/*.md` rules that appear in several projects belong in the working agreement |

For a multi-repo product, run it per repo and add: is there an org repo with a map of repos; does each repo point at it.

## Report

1. The table.
2. The three changes with the most effect, in order.
3. The command:

```sh
vibe plan --profile <p> --modules <a,b> --target .
```

and whether it is a **bootstrap** (little agent docs) or an **adopt** (sprawled docs).
