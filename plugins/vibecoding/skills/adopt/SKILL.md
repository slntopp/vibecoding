---
name: adopt
description: Restructure an existing repo whose agent docs have sprawled (a CLAUDE.md of hundreds or thousands of lines, specs and incident stories mixed with rules, platform knowledge copied between repos) into the vibecoding layout — a short AGENTS.md index, CLAUDE.md importing it, and everything else moved verbatim into docs, RFCs, incidents, status, decisions, design and skills — proving no line was lost. Use for "slim CLAUDE.md", "adopt vibecoding", "make this repo agent-ready" on a repo that already has agent docs.
argument-hint: "[--dry-run]"
---

# Adopt

## Find the tool

`vibe` below means the vibecoding CLI (Node 18+, no dependencies). In Claude Code it ships with this plugin:

```sh
node "${CLAUDE_PLUGIN_ROOT}/bin/vibe.mjs" list
```

Where that path does not exist (skills installed with `npx skills`, Codex, Cursor), run it from GitHub instead:

```sh
npx -y github:slntopp/vibecoding list
```

The goal is **moving, not rewriting.** Every line in the old file was paid for once; it goes somewhere an agent can still find it. The new `AGENTS.md` is the index that says where.

## 1. Audit

Run `vibecoding:audit` first, or at least:

```sh
vibe lint .
grep -n '^## \|^### ' CLAUDE.md | head -100
```

## 2. Classify every section

Build a move map: one row per `##`/`###` section, with its line count and destination.

| Kind | Looks like | Goes to |
|---|---|---|
| Rule | "never", "always", one-liners | `AGENTS.md` → Rules (one line each, linking to where its story went) |
| Landmine | a checklist item, a trap that compiles fine | `AGENTS.md` → Landmines checklist |
| Spec | how a feature works, screens, flows | `docs/specs/<feature>.md` or an existing `docs/ux/` page |
| Architecture | how the parts fit, seams, data model | `docs/architecture.md` or an RFC/ADR |
| Platform knowledge | rules for a framework that other repos share | a shared skill (e.g. `vibe-mobile:skip-landmines`) plus a project `docs/reference/<platform>.md` for what is project-specific |
| Incident story | "on <date> X broke because…" | `docs/incidents/YYYY-MM-DD-slug.md`; its rule stays as one landmine line |
| State | "where it stands", "what's next", dated progress | `docs/status.md` |
| Decision | "decided", "we chose", owner answers | `docs/decisions.md` (date, decision, why) |
| Open question | "open decisions", "TBD" | `AGENTS.md` → Open decisions |
| Workflow | numbered steps run repeatedly (release, screenshots, demos) | a skill in `.claude/skills/`, or a vibecoding skill if it is generic; `RELEASE.md` for releasing |
| Design | colours, type, components, galleries | `design/` (design-system module) |

Show the map and the proposed `AGENTS.md` outline. **Wait for a yes.** Sections the user wants kept in place stay.

## 3. Move

- On a branch. Apply the modules first (`vibe apply … --target .`); merge `.vibecoding/proposed/` into the existing files.
- Move text verbatim with its headings. Fix only relative links and section numbers that moved. Add a status line with today's date to each new doc.
- `AGENTS.md`: the core skeleton, filled with the rules, landmines, open decisions, and a **Where things live** table that points at every new file. Stay inside the budget.
- `CLAUDE.md`: `@AGENTS.md` plus only Claude-specific notes.
- Nested `CLAUDE.md` files in areas: the same treatment, each with its own `AGENTS.md` (area budget 150 lines).

## 4. Prove nothing was lost

```sh
git show HEAD:CLAUDE.md > /tmp/old-claude.md
node --input-type=module - <<'JS'
import fs from 'node:fs'
import { execSync } from 'node:child_process'
const old = fs.readFileSync('/tmp/old-claude.md', 'utf8').split('\n').map(l => l.trim()).filter(l => l.length > 20)
const files = execSync('git ls-files -co --exclude-standard "*.md"', { encoding: 'utf8' }).split('\n').filter(f => f && fs.existsSync(f))
const now = files.map(f => fs.readFileSync(f, 'utf8')).join('\n')
const missing = old.filter(l => !now.includes(l))
console.log(`${old.length - missing.length}/${old.length} lines found`)
console.log(missing.slice(0, 50).join('\n'))
JS
```

Every missing line is either moved with edits (say where) or dropped on purpose (list it, with the reason, for the user to confirm).

## 5. Finish

`vibe lint .` passes. The report: old size → new `AGENTS.md` size, the move map, dropped lines, and what the user should check. Commit and open a PR only when asked.
