---
name: clear-caches
description: Report and reclaim disk used by build caches (Xcode DerivedData, SwiftPM, Gradle, node_modules caches, Go build cache, Docker), stale simulators and emulators, and screenshot scratch. Shows sizes and free disk before and after. Use when disk is tight, a build behaves oddly, or a session ends. Report first; delete only what the user's scope allows.
---

# Clear caches

Builds on a laptop eat 10–20 GB and nothing gives it back. This is how to reclaim it without breaking someone else's build.

## 1. Report before deleting

Measure first, delete nothing:

```sh
df -h /
du -sh ~/Library/Developer/Xcode/DerivedData ~/Library/Caches/org.swift.swiftpm ~/.gradle/caches \
  ~/Library/Developer/CoreSimulator/Devices ~/.cache/go-build ~/Library/pnpm/store 2>/dev/null
du -sh .build build node_modules/.cache 2>/dev/null     # this repo
xcrun simctl list devices unavailable 2>/dev/null | head
docker system df 2>/dev/null
```

If the repo has its own `scripts/clear-caches.sh`, run it without arguments instead: it knows the repo's trees.

Show the table, with free disk, before removing anything.

## 2. Scopes

| Scope | Covers | Cost of being wrong |
|---|---|---|
| repo | this repo's build output and scratch | one cold build here |
| shared | DerivedData for every project, SwiftPM/Gradle/Go/pnpm caches | **other projects** build cold and re-download; another agent may be mid-build |
| devices | unavailable or corrupt simulators, emulators you created | a device must be recreated |
| docker | dangling images and build cache | the next image build is cold |

Default to **repo**. You may clear caches that you or this repo's builds created without asking. Ask before **shared**: another session may be using it right now. Never delete a booted simulator, anything tracked by git, or a cache you cannot attribute.

## 3. Traps

- Deleting a package manager's downloaded artifacts while leaving its state file makes it think they are still there. Remove the whole build directory, or use the tool's own clean (`swift package purge-cache`, `gradle --stop` then delete, `go clean -cache`).
- Stop Gradle daemons and simulators before deleting their caches.
- `du` overstates what APFS gives back (clones share blocks). Quote the `df` before and after, not the sum.

## 4. Report

Free disk before and after, what was removed, and what it costs: "the next iOS build is cold, about N minutes", "Gradle will re-download". The person who just freed space is often about to build.
