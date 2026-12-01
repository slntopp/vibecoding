# vibecoding

Modules, templates and skills that make a repository ready for coding agents (Claude Code, Codex, Cursor and the rest) when you start a project or bring an old one up to date.

It is distilled from a year of building real products mostly through agents: mobile apps shipped to iOS and Android, Cloudflare Workers backends, a Go rewrite of a Django platform done unit by unit behind switches, and a messaging channel moved from a VM to Workers. The same lessons kept being written into each repo separately, and the files grew to thousands of lines. This repo writes them once.

**Browse the modules and build an install command:** [slnt-opp.xyz/posts/vibecoding](https://slnt-opp.xyz/posts/code_n_shit/vibecoding)

## Install

**Claude Code**, as a plugin marketplace:

```
/plugin marketplace add slntopp/vibecoding
/plugin install vibecoding@vibecoding
/vibecoding:bootstrap
```

Add `vibe-ops`, `vibe-design`, `vibe-mobile` or `vibe-housekeeping` the same way, or let bootstrap write a `.claude/settings.json` that offers them to everyone who opens the repo.

**Any agent**, skills only:

```sh
npx skills add slntopp/vibecoding
```

**No agent**, just the files (Node 18+, nothing to install):

```sh
npx -y github:slntopp/vibecoding plan --profile worker-service
npx -y github:slntopp/vibecoding apply --profile worker-service
```

## What is in it

| Kind | Modules |
|---|---|
| **core** | `core`: AGENTS.md as a short index and rulebook, CLAUDE.md importing it, status and decisions pages, a line budget. `working-agreement`: user-level rules for how agents behave on your machine and your CI. |
| **layout** | `monorepo`: one short AGENTS.md per area. `org-repo` and `member-repo`: a hub for a product split across many repos, and the pointer each repo carries. |
| **practice** | `observability`: where every signal lives, agent access through `gcx` or a Grafana MCP, dashboards as code, a bridge Worker for data Grafana cannot reach. `ops-docs`: RFCs, ADRs, runbooks, incidents, roadmaps, guides, handovers. `migration`: strangler states, replay and shadow gates, parity, status board. `release-mobile`: releases from a tag. `housekeeping`: chores as skills. |
| **stack** | `skip-app`, `cf-worker`, `go-service`, `nuxt-web`. |
| **design** | `design-system`: principles, tokens, a component registry, heuristics, artboards and a catalog rendered outside the app. |
| **ci** | `ci-github`: PR title check, grouped Dependabot, a PR template that asks what was checked. |

Profiles bundle them: `minimal`, `skip-app`, `web-app`, `worker-service`, `go-service`, `migration`, `org-hub`, `member`. Run `bin/vibe list`.

Skills, by plugin:

- **vibecoding**: `bootstrap`, `adopt`, `audit`
- **vibe-ops**: `rfc`, `runbook`, `incident`, `handover`, `migration`, `investigate`, `query-budget`
- **vibe-design**: `design`, `design-qa`, `artboard`, `catalog`
- **vibe-mobile**: `skip-landmines`, `store-screenshots`, `release`
- **vibe-housekeeping**: `clear-caches`, `dependabot-rollup`, `pr-consolidate`

## Skills from elsewhere we recommend

| Skill | Install | Why |
|---|---|---|
| Cloudflare's **security-audit** | `npx skills add cloudflare/security-audit-skill` | A source-first, defensive security review: a finding has to cross a real trust boundary and comes with evidence, a safe reproduction and the smallest fix. The best security skill I have used. |
| Grafana's **gcx** skills | `gcx agent skills install` | Debugging from metrics, logs and traces; alerts, SLOs and dashboards as code. |

Modules list these under `recommends`; `vibe plan` and the website show them.

## The ideas

1. **AGENTS.md is an index, not an encyclopedia.** It is loaded into every session, so every line costs every session. Rules and landmines stay; specs, incident stories, platform knowledge and state move to where an agent looks them up when it needs them. `vibe lint` enforces a budget.
2. **One rulebook for every agent.** `AGENTS.md` holds the rules; `CLAUDE.md` is `@AGENTS.md` plus Claude-only notes.
3. **Rules about you are not rules about the repo.** "One heavy build at a time" and "CI minutes are a budget" travel with you, in a user-level working agreement, instead of being copied into every project.
4. **Docs are dated or they are not trusted.** Every RFC, runbook and incident opens with a status line and a date. State lives in one status page, updated in the PR that changes it.
5. **Lessons become checklist lines.** The story of an incident goes into `docs/incidents/`; the rule it taught becomes one line in the landmines checklist.
6. **A design system an agent can use** is a vocabulary it can look up: tokens in one file, a registry of components, and a catalog it can open, outside the app.
7. **Ask the telemetry first.** An agent that can query logs and metrics read-only answers "since when, for how many" with evidence instead of guessing from code.
8. **Shared knowledge is a shared skill.** Framework traps that three repos need are one skill, not three copies drifting apart.

More in [docs/ideas.md](docs/ideas.md). The module format is in [docs/schema.md](docs/schema.md).

## Contributing a module

`modules/<id>/module.json`, its `files/`, and an optional `agents.md` fragment. Skills go in a plugin under `plugins/`. Run `bin/vibe catalog` and commit `catalog.json`; `node scripts/check.mjs` is what CI runs.

## License

MIT
