<!-- into: Where things live -->
| `{{docs_root}}/observability.md` | Where every log, metric, trace and analytics table lives, how to query it, and which sources are sampled. |
| `dashboards/` | Grafana dashboards as code. |
<!-- into: Rules -->
- **Ask the telemetry first.** "Is it broken, since when, for how many" is answered from logs and metrics ([observability.md]({{docs_root}}/observability.md)), through `gcx` or the Grafana MCP, before reading code. Quote the query with the answer.
- Telemetry access is **read-only** for agents. Creating or changing alerts, silences, dashboards, datasources or on-call state needs the user's yes, every time.
- A sampled source (Analytics Engine, adaptive metrics or logs) answers distributions, not exact counts or alert thresholds. Say which kind of source a number came from.
- Dashboards are code in `dashboards/`. A change made in the Grafana UI is pulled back into the repo in the same week.
