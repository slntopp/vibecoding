# The ideas, and where they came from

**Status:** current · **Date:** 2026-12-01

Each idea below came out of a mistake that happened more than once, in more than one repo.

## Agent docs grow until nobody can read them

Four product repos ended up with CLAUDE.md files of 1,000 to 3,300 lines. Nobody decided that. Each incident, each platform trap, each feature spec and each "where it stands" got written into the one file every session reads, because that was the file every session reads. The cost is paid on every session: context spent on Android rendering rules while fixing a backend endpoint.

What grew them, in order: feature specs (a 1,000-line "scope" section that duplicated the UX docs); dated incident narratives; platform knowledge copied between repos (one repo kept 9,700 lines of digests of its siblings' CLAUDE.md files); state that went stale.

What stays small: the skeleton that every one of those files had anyway. What the project is and how it talks, the sources of truth in order, where things live, how to build and test, one-line rules, a landmines checklist, open decisions. That skeleton is `modules/core`. Everything else has a folder.

## Rules about you are not rules about the repo

The machine has 16 GB of RAM, and two parallel builds crashed it, more than once, in different repos. CI minutes ran out. An agent polled a build for forty minutes. These rules were written into each project's memory separately: about a hundred memory files across ten projects, many of them the same rule. They belong to the person, so they live in a user-level working agreement (`modules/working-agreement`).

## Docs without dates are not trusted

The documents that held up during a backend rewrite and a runtime migration all opened with a status line (status, owner, date, tracking issue) and kept a "where it stands" table with a timestamp. The ones that did not were re-verified every time someone used them. Hence the templates, and `vibe lint` failing on an undated RFC, runbook or incident.

## A migration is a set of switches

Moving a Django platform to Go and a messaging channel from a VM to Workers, both while serving traffic, worked because of a few rules: cut the system into units; give each unit one switch in configuration that works both ways without a deploy; move units through four states (code only, dev, validated, prod) on a board updated in the same PR; make the gate between stages a number decided before the first run; and while both sides run, find out which side serves a thing before changing it. That is `modules/migration` and the `vibe-ops:migration` skill.

## A design system is a vocabulary the agent can look up

The design systems that worked had principles the agent could cite when pushing back, tokens in one file, and a list of what agents reflexively get wrong that grows every time someone corrects one. The gap was the catalog: every app had an in-app gallery behind a developer menu, which nobody browses and no agent can open. So the module asks for a registry of components and a catalog rendered from it outside the app, for any stack, plus artboards: explorations drawn with an agent using the real tokens and component names, so translating one to code is a mapping and not a reinvention.

## Ask the telemetry first

The fastest investigations started from logs and metrics, not from code: when did it start, for how many, what changed at that minute. Agents can do that read-only through Grafana's CLI (`gcx`) or an MCP server, if the repo says where each signal lives and which sources are sampled. Data Grafana cannot reach (an edge database) gets a small read-only bridge Worker with an allowlist, instead of a copy. That is `modules/observability` and `vibe-ops:investigate`.

## Shared knowledge is a shared skill

The same cache-clearing skill existed in two repos and had drifted. The Skip platform rules existed in three CLAUDE.md files. Knowledge that more than one repo needs is a skill, installed from one place and updated in one place.
