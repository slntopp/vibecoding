---
name: release
description: Prepare a mobile release driven by a version tag — release notes from merged PRs, store "what's new" text per language, version checks, the tag itself after confirmation, and a checklist for store review answers (privacy, data safety, declarations). Use for "cut a release", "ship v1.2", "release notes", "TestFlight", "Play internal track".
---

# Release

Read the project's `RELEASE.md` first; it wins over this skill.

## 1. What is in it

```sh
git describe --tags --abbrev=0
gh pr list --state merged --search "merged:>=$(git log -1 --format=%cs $(git describe --tags --abbrev=0))" --json number,title
```

Group by the title emoji (features, fixes, the rest). Leave out CI and refactors unless users notice them.

## 2. Notes

- Release notes for the GitHub Release: grouped list with PR numbers.
- Store "what's new" per language: three to five lines in user words, no internal names, no tool names. Proper names untranslated. Length limits per store checked.
- Anything that changes data collection, permissions or account handling: flag it, because privacy labels and data-safety forms must change before submission.

## 3. Checks

- Version and build numbers follow the scheme in `RELEASE.md`.
- The default branch is green, and the last merge's build actually ran.
- Store text and screenshots changes are merged.

## 4. Tag

Show the tag and the notes, and ask before pushing the tag. A pushed tag starts the pipeline. Then report the run link. Store submission is a person's click.
