---
name: investigate
description: Investigate what happened in a deployed system from its telemetry — logs, metrics, traces, analytics tables — through Grafana (gcx CLI or a Grafana MCP server), read-only. Starts from docs/observability.md, establishes when it started and how many were affected, compares against a baseline, and hands back evidence with the exact queries, ready for an incident write-up. Use for "is X broken", "since when", "how many users", "check the logs", "why did the alert fire", or before fixing a production bug.
---

# Investigate from telemetry

Read-only. Never create or change alerts, silences, dashboards, datasources or on-call state without the user's yes.

## 0. Access

- `docs/observability.md` (or the org repo's) says where each signal lives. If it does not exist, say so, and offer the `observability` module after the investigation.
- **gcx:** `gcx config view` shows the context; `gcx datasources list` the datasources. If gcx has its own skills installed (`gcx agent skills list`), use `debug-with-grafana`, `investigate-alert` and `slo-investigate` for the Grafana mechanics.
- **MCP:** if a Grafana MCP server is connected, its query tools do the same. Prefer whichever is already set up; do not install either without asking.

## 1. Frame it

Write down before querying: the symptom in the user's words, the service, the environment, and the time window to look at. Ask only if the window is unknowable.

## 2. Find the start and the size

1. Error or symptom rate over a window wide enough to include "normal" (at least 24 h before the suspected start).
2. The first bad minute: narrow the window until it is pinned.
3. Blast radius: by tenant, platform, region, version, endpoint, whichever labels exist.
4. What changed at that minute: deploys and releases (`gh release list`, image tags, CI runs), config and flag changes, upstream status.

## 3. Get specific

- Sample a handful of failing log lines and one trace. Quote them, redacting customer data.
- Compare one failing and one healthy request (`gcx traces` diff, or side by side).

## 4. Say what kind of number it is

For every number: the query, the datasource, and whether the source is **sampled** (Analytics Engine, adaptive telemetry) or **exact**. Never give an exact-sounding count from a sampled source.

## 5. Hand back

- Timeline (UTC), blast radius, the likely cause with its evidence, and what you could not see (a missing signal is a finding: propose adding it to `docs/observability.md`).
- Every query, copy-pasteable.
- If it is an incident, offer `vibe-ops:incident` with this as its timeline.

## When the data is out of reach

If the answer lives where Grafana cannot read it (an edge database, an internal service), say so. Propose the bridge-Worker pattern in `docs/observability.md`; do not query production databases directly unless the user asks.
