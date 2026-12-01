---
name: skip-landmines
description: Traps in SwiftUI apps shipped to Android with Skip (Fuse or Lite) that compile cleanly on iOS and fail later on Android, on a device, or in the background — state, view trees, strings, formatting, platform seams, icons, checking API availability, and rendering Android without an emulator. Load before writing UI or state code in a Skip project.
---

# Skip landmines

A seed list: each line was paid for once. The project's own `AGENTS.md` checklist wins where they differ. Add to the project's list, not here, unless the trap is Skip's and not the project's.

## Before you use an API

- Grep the SkipSwiftUI (or SkipUI) source in `.build/checkouts/` for it. `@available(*, unavailable)` on the line above means it does not exist on Android. Do not guess, and do not trust that it compiled for iOS.

## View trees

- Keep the on-screen view tree shallow: `List`/`Form` with one small `View` struct per row, not deeply nested stacks. Deep trees can overflow the stack on Android (`SIGSEGV` in generic metadata) while iOS renders them fine.
- Galleries and catalogs render one section at a time for the same reason.
- `ForEach` over `Array`, with ids unique across the whole list. No bare `if` directly inside a `List`.
- No `private` property wrappers. Small view structs.

## State

- No `didSet` on `@Observable` properties; use explicit setters. No `lazy var`.
- Initialisers are pure; side effects go in an explicit `activate()`.
- No `@State var model = SomeModel()` for anything with side effects or a lifetime beyond the view.
- Sheets and covers re-inject the environment and theme explicitly.

## Strings, numbers, dates

- Every visible string goes through the project's localisation function; user content is shown verbatim. No `Text + Text`.
- Never concatenate a number into a sentence. Plurals go through the plural-aware helper.
- Every `DateFormatter` sets locale, time zone and calendar. Avoid `MeasurementFormatter`, `DateComponentsFormatter` and `String(localized:)` in shared code.
- Ticking numbers use tabular digits (the project's helper; `monospacedDigit()` may be unavailable).
- Money is integer minor units, formatted by hand.

## Platform seams

- Apple-only frameworks are imported only in files that are wholly guarded for Darwin, in a platform folder. Shared code imports Foundation only.
- No `#if os(iOS)` "phone path" in shared code; availability checks name iOS and macOS.

## Icons

- Icons are the project's own, vendored as vector paths. An SF Symbol with no Android counterpart falls back to something users have never seen. A fallback is a bug.

## Checking it on Android

- Emulator: headless, `-gpu host`, one at a time, after any other heavy job has finished.
- No emulator: render screens to PNG on the JVM (Robolectric with the real activity, a pinned clock, every window captured). Faster, and works unattended.
- Look at the image and describe it. Then check at the largest font size, in dark mode and in landscape.
