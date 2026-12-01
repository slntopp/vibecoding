<!-- into: Sources of truth, in order -->

For anything visible: `{{design_root}}/principles.md` → `{{design_root}}/tokens.json` → `{{design_root}}/components.json` → the catalog → `{{design_root}}/heuristics.md`.
<!-- into: Where things live -->
| `{{design_root}}/` | The design system: principles, tokens, the component registry, heuristics, artboards and the catalog. Start at its README. |
<!-- into: Rules -->
- Never invent a token. A value that does not map to `{{design_root}}/tokens.json` is either a new token (added there, with a reason) or a mistake. Say which.
- Reuse before you build. Look the need up in `{{design_root}}/components.json` first. A new component gets a registry entry and a catalog story in the same PR.
- Mark judgment calls in code with `// [{{annotation}}: reason]`, so the next agent knows the choice was deliberate.
<!-- into: Landmines checklist -->
- [ ] UI changes: only tokens and registry components; the catalog story for every touched component still renders, in light and dark, at the largest text size.
