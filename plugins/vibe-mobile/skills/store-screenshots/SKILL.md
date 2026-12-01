---
name: store-screenshots
description: Produce App Store and Google Play screenshots for every required device size and language from a scripted shot list — deterministic data, pinned clock and status bar, captions, framing — then check every image. Use for "store screenshots", "fastlane snapshot/screengrab", "Play screenshots", "update the listing images".
---

# Store screenshots

## The shot list is code

Keep `fastlane/screenshots.yml` (or the project's equivalent): each scene with its id, the launch arguments or deep link that opens it, the fixture data, and the caption key. Changes to the list go through PRs like code.

## Make it deterministic

- **Data:** a demo or fixture mode, switched on by a launch argument, with realistic localised content. Never production accounts.
- **Clock and status bar:** `xcrun simctl status_bar <device> override --time 9:41 --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3`; on Android, demo mode (`adb shell settings put global sysui_demo_allowed 1` then the demo broadcasts).
- **Locale:** launch arguments `-AppleLanguages (de) -AppleLocale de_DE` on iOS; the locale per run on Android.
- **Animations off** on Android; wait for idle on both.

## Run it

- One device, one language at a time. Never two simulators and an emulator at once on a laptop; check free disk first. Builds for screenshots fill DerivedData.
- Requirements change: check the current required sizes in App Store Connect and Play Console docs before a run, not from memory.
- Store each run under `fastlane/screenshots/<lang>/` with stable names, so diffs between runs are visible in the PR.

## Check every image

Open each one and describe it: right screen, no debug UI, no placeholder, caption fits, text not cut off in the longest language, status bar clean. A batch of 48 images with one broken is a broken batch.

## Captions and framing

Captions come from the localisation files (never hard-coded in images), framed by a script (`frameit` or the project's composer). Proper names are never translated.

## Deliver

A PR with the images and the shot-list change. Uploading to the stores is a person's job (or a release workflow's), not the agent's.
