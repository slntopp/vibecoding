<!-- into: Rules -->
- **Wrangler:** set `CLOUDFLARE_ACCOUNT_ID` for every call (from the environment, never committed). Read-only commands first; a `deploy`, `d1 execute --remote` or secret change needs a stated reason.
- A job that can outlast 30 seconds, or that someone runs by hand, is a Workflow (durable steps), not an inline request. Inline jobs get cut off mid-write.
- Schema changes are D1 migrations in the repo, applied to dev before prod. Never edit a remote database by hand.
- Deploys go by branch (e.g. `main` → dev, `release` → prod) through the platform's build, not from a laptop.
- Internal services sit behind Access; only the Worker reaches them. Test against public endpoints with public data only.
<!-- into: Build, run, test -->

Workers: `wrangler dev` for local, `vitest` with the Workers pool for tests that need the runtime.
