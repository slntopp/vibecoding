# Catalog

**The contract:** a page anyone can open, outside the app, that renders every component in `../components.json` × each story × each axis below. It is generated; nobody edits it by hand.

## Axes

| Axis | Values | Why |
|---|---|---|
| Theme | light, dark | Most visual bugs live in one theme only. |
| Text size | default, largest accessibility size | Layouts break at the largest size first. |
| Width | compact, regular | Phones and tablets or narrow and wide windows. |
| Locale | the default, the longest, right-to-left if supported | Long words and mirrored layouts. |
| Platform | each platform you ship | One component, rendered by each implementation. |

Render the full matrix for stable components; experimental ones may show light and default size only.

## What each component page shows

Name, status (and its replacement if deprecated), purpose, when to use it and when not, the stories rendered across the axes, the tokens it uses, accessibility notes, and the code path on each platform.

## Machine-readable output

The build also writes `catalog/index.json`, listing every rendered image at `<component>/<story>/<theme>-<size>-<width>-<locale>-<platform>.png`. Agents read it to find and open the exact rendering they need to check.

## Building it for your stack

| Stack | How it renders | Where it publishes |
|---|---|---|
| Web (Vue, React, Svelte) | A catalog route or a static page in the same build, mounting the real components with each story's props. Playwright screenshots it for `index.json`. | A static page next to the app, or its own Worker/Pages site. |
| SwiftUI | A test target renders each story with `ImageRenderer` for each axis into PNGs. A small script builds the HTML from the registry and the PNGs. | Static site, rebuilt in CI when `DesignSystem/` or the registry changes. |
| Skip (SwiftUI → Android) | iOS as above. Android: render the same stories on the JVM (Robolectric with Compose) or headless on an emulator, one at a time. | The same static site, with a platform column. |
| Jetpack Compose | Paparazzi or Roborazzi screenshot tests from the registry's stories. | Static site. |
| Flutter | Golden tests per story, exported to PNG. | Static site. |

The `vibe-design:catalog` skill builds the first version for your stack and wires it into CI.

## Drift checks (run in CI)

- Every component in the design-system folder of the code has a registry entry, and every registry entry points at code that exists.
- UI code contains no raw colours or sizes outside the generated token files.
- Every story renders without error on every platform.
