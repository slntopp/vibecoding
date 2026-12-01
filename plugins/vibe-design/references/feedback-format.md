# Design feedback format

Each finding:

```
[severity] Where (file:line, or screen › element, plus the axis: dark / largest text / compact / de / Android)
What: what is wrong, as observed.
Rule: the principle or heuristic, by name.
Fix: the concrete change, with tokens or components named.
```

Severities:

- **blocker:** inaccessible, broken on an axis, misleading data, off-system in a way users notice.
- **should:** off-system (raw value, wrong component, deprecated component), weak hierarchy.
- **nit:** polish, copy tone, spacing that is on-token but uneven.

Close with what was not checked.
