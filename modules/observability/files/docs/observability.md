# Observability

**Status:** current · **Owner:** @handle · **Date:** {{today}}

Where every signal about this system lives, and how a person or an agent queries it. An agent investigating anything that happened in a deployed environment starts here, not in the code.

## Access

| Way | For | Set up |
|---|---|---|
| **gcx** (Grafana's CLI) | Any agent with a shell, and people | `gcx login` once (OAuth), then `gcx config view`. Agent skills: `gcx agent skills install`. |
| **Grafana MCP** | Agents that prefer tools to a shell | `.mcp.json` runs `mcp-grafana` with a read-only service account token from `GRAFANA_SERVICE_ACCOUNT_TOKEN` (never committed). A hosted Grafana Cloud MCP connector works the same way. |
| **Grafana UI** | People | {{grafana_url}} |

Agents use a **read-only** identity: a Viewer service account for the MCP, and `gcx` commands that only read unless the user approved a write.

## Where each signal lives

| Question | Signal | Datasource (name) | Labels / table | Example |
|---|---|---|---|---|
| Errors from the API | logs | `TODO-loki` | `{service="api", level="error"}` | `gcx logs query '{service="api"} \|= "error"' --since 1h` |
| Request rate and latency | metrics | `TODO-prometheus` | `http_requests_total{service="api"}` | `gcx metrics query 'sum(rate(http_requests_total[5m])) by (code)'` |
| One slow request, end to end | traces | `TODO-tempo` | `service.name="api"` | `gcx traces …` |
| Product analytics | SQL | `TODO-analytics` | `events` | … |

Keep one row per question someone actually asked. Copy the query that answered it.

## Sampled or exact

| Source | Sampled? | Good for | Not good for |
|---|---|---|---|
| | | | |

A sampled source (Cloudflare Analytics Engine, adaptive telemetry) recovers counts only in expectation. Use it for "which platform fails most this month", not for "did it drop at 14:00" or an alert threshold. Keep a small exact table for the numbers you alert on.

## Data Grafana cannot reach: a bridge Worker

Some data lives where Grafana has no datasource: a D1 or KV store, an internal database behind Access, a vendor API that needs a secret. Bridge it with a small **read-only** Worker instead of copying it somewhere:

- One route per purpose (e.g. `/analytics/sql`), and an **allowlist** of databases or tables, never a free-form id: a parameterised id turns it into a general console.
- It forwards the caller's own credentials, or checks a Grafana-only token, and runs read-only queries only.
- Grafana reads it through a generic datasource (Infinity for JSON/GraphQL, or a SQL datasource pointed at the Worker's URL).
- Cloud provider analytics APIs (e.g. Cloudflare's GraphQL Analytics) can be read directly through Infinity, without a Worker.

Logs and traces from Workers: export them to Grafana Cloud's OTLP endpoint where the platform supports an OpenTelemetry destination; otherwise a Tail Worker that forwards batches to Loki.

## What we pay for

| Billed unit | Included per cycle | Price past it | Cycle | Dashboard |
|---|---|---|---|---|
| | | | | |

Usage this cycle, projected to its end, is the number to watch. The queries or endpoints that spend most of it are listed on the dashboard; `vibe-ops:query-budget` is how to bring one down.

## Dashboards

Dashboards are code in [`dashboards/`](../dashboards/README.md). What each one answers and which source each panel reads is in that README.

## Alerts and on-call

Where alert rules live, who gets paged, and the runbook each alert links to.
