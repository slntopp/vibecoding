---
name: bootstrap
description: Set up a new or barely documented repo for coding agents from vibecoding modules — detect the stack and layout, pick a profile and modules, ask for the few facts only a person knows, write AGENTS.md (with CLAUDE.md importing it), docs, design system, CI and skill settings, then fill the TODOs from the repo itself. Use for "bootstrap", "set this repo up for Claude/Codex/agents", "add AGENTS.md", or a new project. For a repo that already has a long CLAUDE.md, use adopt.
argument-hint: "[profile] [--modules a,b] [--set key=value]"
---

# Bootstrap

## Find the tool

`vibe` below means the vibecoding CLI (Node 18+, no dependencies). In Claude Code it ships with this plugin:

```sh
node "${CLAUDE_PLUGIN_ROOT}/bin/vibe.mjs" list
```

Where that path does not exist (skills installed with `npx skills`, Codex, Cursor), run it from GitHub instead:

```sh
npx -y github:slntopp/vibecoding list
```

## 1. Look before asking

- Agent docs already there? A `CLAUDE.md` or `AGENTS.md` over ~100 lines means **adopt**, not bootstrap. Say so and switch.
- Stack, from files: `Package.swift` + `Skip.env` → skip-app · `wrangler.toml`/`wrangler.jsonc` → cf-worker · `go.mod` + `charts/` → go-service · `nuxt.config.*` or another web framework → nuxt-web (if non-developers will change it) · a `DesignSystem/` or `components/ui/` folder → design-system.
- Layout: several apps or services in one repo → monorepo (areas = their folders). Sibling repos with a shared org, or an `organization`/`docs` repo next door → member-repo, and org-repo for the hub itself.
- Ops: a backend or anything deployed → ops-docs. A rewrite or runtime move in progress → migration.
- Build, run and test commands from `package.json` scripts, `Makefile`, CI workflows, the README.

## 2. Propose

One message: the profile, the modules with a reason each, and the params you inferred. Ask only for what the repo cannot tell you: the one-sentence pitch (who it is for, how it talks), who merges PRs, anything ambiguous. Accept the user's arguments as given.

## 3. Plan, then apply

```sh
vibe plan --profile <p> --modules <extra> --set project_name=… --set pitch="…" --target .
```

Show the plan. On a yes:

```sh
vibe apply … --target .
```

Files that already exist are not overwritten; proposals land in `.vibecoding/proposed/`. Merge them by hand with judgment (keep the project's text, add the missing parts), then delete `.vibecoding/proposed/`. Keep `.vibecoding/manifest.json`: audit and future updates read it.

## 4. Fill the TODOs from the repo

- **Build, run, test:** the real commands, verified by running the fastest one.
- **Sources of truth, Where things live:** real paths. Remove rows for folders that do not exist.
- **Rules and landmines:** only what the repo shows (CI checks, lint configs, pinned versions with comments, README warnings). Do not invent rules.
- **docs/status.md:** from `git log`, open PRs and issues: what works, what is thin, what is next.
- **design/** (if selected): seed `components.json` from the existing component folder with `vibe-design:catalog` step 0; tokens from the existing theme file. Mark guesses.

## 5. Finish

- `vibe lint .` must pass.
- `.claude/settings.json` registers the marketplace and enables the plugins these modules use. Tell the user teammates install them with `/plugin install <name>@vibecoding` (Claude Code) or `npx skills add slntopp/vibecoding` (other agents).
- `vibe plan` lists **recommended skills from elsewhere** (e.g. Cloudflare's security-audit). Offer each with its install command; do not install without a yes.
- The working agreement is user-level. Offer, do not force: `vibe apply --modules working-agreement --user --set ram_gb=…`.
- Do not commit unless asked. If asked: one branch, one commit, one PR, titled by the repo's convention.
