<!-- into: Rules -->
- **Skip:** most traps compile cleanly on iOS and fail only on Android. Load `vibe-mobile:skip-landmines` before writing UI or state code.
- Check that an API exists in SkipSwiftUI by grepping its source (an `@available(*, unavailable)` on the line above means it is not there). Do not guess.
- Android icons are ours, vendored as paths. A platform fallback icon is a bug, not a compromise.
<!-- into: Landmines checklist -->
- [ ] Touched screens rendered on Android (emulator with `-gpu host`, or the JVM renderer), not only on iOS.
- [ ] Checked at the largest accessibility size, in dark mode, and in landscape.
