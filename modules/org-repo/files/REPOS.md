# Repositories

**As of {{today}}.** An agent working in one repo reads this to find the others. Clone them as siblings so relative paths in docs work.

| Repo | What it does | Stack | Deploys to (how) | Talks to | Owner |
|---|---|---|---|---|---|
| `{{project_name}}` | This hub: plans, RFCs, runbooks, incidents | Markdown | — | — | |

## How a change crosses repos

The order changes land in when an API or schema changes: producer first, behind a flag; consumers next; then the flag flips.

## Retired

| Repo | Replaced by | Since |
|---|---|---|
