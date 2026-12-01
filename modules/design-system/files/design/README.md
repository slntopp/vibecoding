# Design system

**Status:** current as of {{today}}. This folder is the design system. The code implements it; when they disagree, fix one of them in the same PR.

It is written for two readers: a person deciding how something should look, and the coding agent that will build it. The agent loads these files through the `vibe-design` skills. Everything here is plain Markdown and JSON, so any agent and any stack can use it.

## The layers

| Layer | File | What it holds | Who changes it |
|---|---|---|---|
| 1. Principles | [principles.md](principles.md) | The few rules everything else follows. The agent pushes back with them. | Rarely, the owner |
| 2. Tokens | [tokens.json](tokens.json) | Every colour, size, radius, duration and type style, by name. | When a need is real and recurring |
| 3. Components | [components.json](components.json) | The registry: every component, its purpose, when not to use it, variants, states, tokens and code paths. | With every new component |
| 4. Catalog | [catalog/](catalog/README.md) | Every component × variant × state rendered **outside the app**, in every theme and text size. | Generated |
| 5. Heuristics | [heuristics.md](heuristics.md) | Layout, copy and motion rules, and the defaults agents get wrong. | Whenever an agent gets one wrong |
| 6. Artboards | [artboards/](artboards/README.md) | Explorations drawn with an agent, before they become code. | Anyone |

## Why a catalog outside the app

An in-app developer gallery is useful: it is the only way to see a component on a real device, at the largest accessibility size, on Android when there is no previewer. But it lives behind a build, a simulator and a menu, so nobody browses it, and an agent cannot open it.

A catalog outside the app is a page anyone can open, including a designer, a reviewer or an agent. It is generated from the registry, so it cannot drift from it. It shows each component in every state side by side, and it is where a design review starts. Keep both: the catalog as the reference, the in-app gallery for device checks.

## How a change flows

1. **Explore** on an artboard (`vibe-design:artboard`): HTML, the project's tokens, several variants side by side.
2. **Decide** which variant, and why. Write the decision into the artboard's README.
3. **Translate** to code (`vibe-design:design`, translate mode). Every value maps to a token, every element to a registry component, or the gap is named.
4. **Register** new components in `components.json`, with a catalog story.
5. **Check** with `vibe-design:design-qa`: catalog renders, heuristics, accessibility.

## Principles of the system itself

- **One source per fact.** Tokens are defined once, in `tokens.json`, and generated into each platform's format. A raw colour or size in UI code is a bug.
- **The registry is the agent's vocabulary.** An agent can only reuse what it can find. If a component is not in the registry, it effectively does not exist, and someone will rebuild it.
- **Deprecation is explicit.** A deprecated component names its replacement. The agent migrates the code it touches.
- **Rules carry their reason.** A rule without a reason gets argued away by the next agent that finds it inconvenient.
- **Heuristics grow from corrections.** When you correct an agent's design, the correction goes into `heuristics.md` → "Defaults agents get wrong", so you make it once.
