# Module format

**Status:** current · **Date:** 2026-12-01

A module is a folder in `modules/` with a `module.json`, the files it writes, and optionally a fragment it adds to `AGENTS.md`.

```
modules/<id>/
  module.json      what it is, what it needs, what it writes
  agents.md        optional: blocks merged into named AGENTS.md sections
  files/           templates, copied with {{param}} substitution
```

## module.json

| Field | Type | Meaning |
|---|---|---|
| `id` | string | Folder name, kebab-case. |
| `title`, `summary` | string | Shown by `vibe list`, `vibe show` and the website. The summary is one or two sentences: what changes in a repo that has it. |
| `kind` | `core` · `layout` · `practice` · `stack` · `design` · `ci` | Ordering and grouping. |
| `fits` | list | Project surfaces: `any`, `backend`, `web`, `mobile`, `infra`. |
| `layouts` | list | `single`, `monorepo`, `multi-repo`. |
| `role` | `org` · `member` | Only for multi-repo layout modules. |
| `scope` | `user` | The module writes to the user's home, not the repo (`working-agreement`). |
| `requires` | list of ids | Applied first, automatically. |
| `plugin` | string | The plugin whose skills this module relies on. |
| `params` | list of `{id, ask, default}` | Values substituted as `{{id}}`. Built-ins: `today`, `dir_name`. Override with `--set id=value`. |
| `files` | list | See below. |
| `agents` | path | The AGENTS.md fragment. |
| `skills` | list of `plugin:skill` | Skills the module makes useful. Bootstrap enables their plugins in `.claude/settings.json`. |
| `recommends` | list of `{skill, source, install, why}` | Skills published elsewhere that fit the module. Shown by `vibe plan` and the website; never installed automatically. |

### files

| Field | Meaning |
|---|---|
| `from` | Template path inside `files/`. |
| `to` | Destination, relative to the target repo. May use params. `~/…` is user scope, written only with `--user`. |
| `compose` | `true`: the file is AGENTS.md, composed from the core skeleton and every module's fragment. `"settings"`: `.claude/settings.json`, generated from the selected modules' plugins. |
| `append` | Appended to whatever another module writes to the same destination. |
| `each` | Name of a comma-separated param; the file is written once per item, with `{{area}}` set. |
| `import_into` | For user-scope files: add `@<file>` to this CLAUDE.md. |

## agents.md fragments

```markdown
<!-- into: Rules -->
- One rule per line.
<!-- into: Where things live -->
| `path/` | What it holds. |
```

Each block is appended to the end of the named `##` section of the composed AGENTS.md. A section that does not exist is created before `## Open decisions`. Table rows and list items join the table or list they follow.

## Apply never overwrites

When a destination exists and differs, `vibe apply` writes the new version to `.vibecoding/proposed/<path>` and leaves the original alone. A person, or the `vibecoding:adopt` skill, merges it. `.vibecoding/manifest.json` records the modules, params and vibecoding version that were applied.

## Plugins and skills

Skills live in plugins under `plugins/<name>/skills/<skill>/SKILL.md`, in the Agent Skills format, so `npx skills add` finds them as well as Claude Code. A plugin that needs templates reaches them through its `modules` symlink (`${CLAUDE_PLUGIN_ROOT}/modules/…`); Claude Code dereferences it when it installs the plugin.

## catalog.json

`bin/vibe catalog` (`lib/vibe.mjs`, Node 18+, no dependencies) writes every module (with file contents and fragments), every profile and every skill into `catalog.json`. The website reads it. CI fails if it is stale.
