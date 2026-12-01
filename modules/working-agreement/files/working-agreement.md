# Working agreement

<!--
  vibecoding:working-agreement. User-level: it travels with you across every
  repo, so the rules below are not repeated in each project. Claude Code loads
  it through an `@working-agreement.md` line in ~/.claude/CLAUDE.md. For Codex,
  paste it into ~/.codex/AGENTS.md.
  Every rule here was learned at least twice, in different repos.
-->

## The machine

- It has {{ram_gb}} GB of RAM. Run **one heavy job at a time**: a release build, a simulator or emulator boot, a screen recording, a full test run, a local cluster. Two at once has crashed it before.
- Check free disk (`df -h`) before and during builds. Below {{disk_floor_gb}} GB, clear build caches first. You may clear caches that you or the build created without asking; report what you removed and how much space came back.
- Cap parallelism where the tool allows it (`-j`, `GOMAXPROCS`, `--max-workers`, Gradle workers).
- Clean up after yourself: simulators you created, background servers, temporary worktrees.

## CI and pull requests

- CI minutes are a budget, and the budget matters more than waiting time. Push once per finished piece of work, never commit by commit. Do not push just to see what CI says.
- Reproduce a CI failure locally before pushing a guess. A CI round trip costs ten minutes or more.
- Prefer a few PRs, one per phase or track, over a stack of small ones. During long unattended runs, commit locally and push once at the end.
- {{merger}} merges, often within minutes. Run `gh pr view` before pushing to a PR branch or reporting its state; it may already be merged. Never say "we merged" about someone else's merge.
- Never bypass branch protection or use admin merges.
- Exploratory work stays local until it is shown working. Open the PR after the proof of concept, not before.

## Autonomy and waiting

- Once the work is approved, keep going to the end of the agreed scope without asking again. Stop and report at the phase boundaries you were given.
- Do not run long poll or wait loops. Check once, report what is blocked, and end the turn.
- When you stop, leave a handover: what is done, what is in flight, what is next, and the exact commands to resume.
- Subagents and parallel sessions cost quota. Use them when the work is genuinely parallel, not by default.

## Scope and phases

- Do not start the next phase before the current one ships. Do not mix next-phase work into fixes for the current phase.
- Production stays untouched until the change is tested on dev. Merges that reach production stay inert behind a flag until they are switched on deliberately.
- When an instruction is ambiguous, name the decision you are making and why, instead of choosing silently.

## Verify before you claim

- Run the targeted test, not the whole suite, unless the change is cross-cutting.
- For visual work, look at the screenshot and describe what you see. Seeing a screenshot does not mean you checked it.
- Re-verify a reported defect before fixing it. Re-check the deploy or image build after a merge, because PR checks may not run it.
- Report outcomes as they are. If something was skipped or not verified on a device, say so in the PR body.

## Writing

- Write docs for the person who will run them at 3 a.m.: commands they can paste, the state as of a date, what to do when it fails.
- Never translate proper names. Keep customer-facing strings free of tool names.
- Keep secrets, account IDs and personal paths out of committed docs; reference where they live instead.
