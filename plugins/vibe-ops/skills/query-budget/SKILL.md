---
name: query-budget
description: Find and fix what a database and an edge platform actually bill for — rows read and written per query, requests per worker and endpoint — against the plan's allowance and billing cycle. Ranks queries by rows read and rows read per row returned, confirms full table scans with the query plan, fixes them (index, partial or covering index, precomputed artifact, keyset pagination), and proves the drop with before/after numbers. Use for "D1 rows read", "why is the bill up", "slow query", "full table scan", "optimize queries", "requests quota", or a cost/quota dashboard.
---

# Query budget

On Cloudflare, D1 bills **rows read and rows written**, and Workers bill **requests**. A query that scans a whole table on every request is both the slowest thing in the system and the biggest line on the invoice. The same scan is the classic production database problem on Postgres or MySQL too; there it costs CPU, I/O and latency instead of money.

Read-only until the fix: measure first, change one thing, measure again.

## 1. The budget

Write down the plan's allowance and the billing cycle before looking at queries. On Workers Paid (check current pricing, it changes): requests, D1 rows read, D1 rows written, each with an included amount and a per-million price, over the account's billing cycle (which is not the calendar month). The number to watch is **usage this cycle, projected to its end**.

If the project has a cost dashboard (`docs/observability.md`), use it. If not, offer to build one after the fix (below).

## 2. Rank the queries

| Source | Gives |
|---|---|
| Cloudflare GraphQL Analytics: `d1QueriesAdaptiveGroups` by `query` | per query: count, rows read, rows written, rows returned, P50/P99 |
| `d1AnalyticsAdaptiveGroups` | per database and hour: totals |
| Postgres: `pg_stat_statements` | calls, total time, rows, shared blocks read |

Rank by **rows read**, then compute **rows read per row returned** for each. Near 1 is an index lookup; in the thousands is a scan. A query with a modest count and a huge ratio is the usual culprit.

## 3. Confirm the scan

- SQLite / D1: `EXPLAIN QUERY PLAN <query>` against a local copy with the same schema. `SCAN <table>` is a full scan; `SEARCH <table> USING INDEX` is a lookup. Watch for `USE TEMP B-TREE FOR ORDER BY` on large sets.
- Postgres: `EXPLAIN (ANALYZE, BUFFERS)` on a copy, never on production data you may not read. `Seq Scan` on a large table, or `Rows Removed by Filter` far above the rows returned, is the scan.

## 4. Fix, cheapest first

1. **An index that matches the filter and the order**, columns in the order the query uses them. A **partial index** when the query only ever wants a small slice (`WHERE dirty = 1`); a **covering index** when the read can be answered from the index alone.
2. **Ask less often:** cache the answer (KV, Cache API, in-isolate memo) with an explicit freshness rule, or precompute it into an artifact that a write path invalidates. Write down every writer that must invalidate it; a new writer that forgets is the bug.
3. **Read less per call:** keyset pagination instead of `OFFSET`, select only the needed columns, push filters into the query.
4. **Write less:** batch writes; avoid rewriting unchanged rows; count with upserts into hourly rollups instead of a row per event.

Schema changes are migrations in the repo, applied to dev first.

## 5. Prove it

Same query, same data, before and after: the plan (`SEARCH … USING INDEX`), rows read per call, and a day later the rank in the dashboard. Put the numbers in the PR.

## Requests

The billed number is Worker **invocations**, per script. To learn *why*, use the zone's HTTP request analytics by host and path, which counts at the edge (including requests that never reach a Worker) and is sampled: read it as shares of the billed number. Fold ids in paths (`/pois/14/8161/6320.mvt` → `/pois/{n}/{n}/{n}.mvt`) and drop a Worker's own internal cache lookups before ranking.

## A cost dashboard

Rows on top for the budget (usage this cycle, projected to its end, per billed unit), then per worker and per endpoint for requests, then the top queries table (count, rows read, rows read per row returned, rows written, P99), then the same per day for the weekly check. On Grafana, Cloudflare's GraphQL Analytics API reads live through the Infinity datasource with an account token that has Analytics: Read; nothing needs copying.
