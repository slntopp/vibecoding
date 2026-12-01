<!-- into: Rules -->
- **Wrangler:** set `CLOUDFLARE_ACCOUNT_ID` for every call (from the environment, never committed). Read-only commands first; a `deploy`, `d1 execute --remote` or secret change needs a stated reason.
- A job that can outlast 30 seconds, or that someone runs by hand, is a Workflow (durable steps), not an inline request. Inline jobs get cut off mid-write.
- Schema changes are D1 migrations in the repo, applied to dev before prod. Never edit a remote database by hand.
- Deploys go by branch (e.g. `main` → dev, `release` → prod) through the platform's build, not from a laptop.
- Internal services sit behind Access; only the Worker reaches them. Test against public endpoints with public data only.
- **D1 bills rows read and written.** A new query on a hot path shows `SEARCH … USING INDEX` in `EXPLAIN QUERY PLAN`, not `SCAN`; rows read per row returned stays near 1. Use `vibe-ops:query-budget` when the bill or a dashboard moves.
<!-- into: Landmines checklist -->
- [ ] New or changed D1 queries checked with `EXPLAIN QUERY PLAN`; no full scan on a request path.
<!-- into: Build, run, test -->

Workers: `wrangler dev` for local, `vitest` with the Workers pool for tests that need the runtime.
