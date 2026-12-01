---
name: dependabot-rollup
description: Roll every open Dependabot PR into one branch and one PR. Merge their real branches per manifest, regenerate lockfiles, validate like CI, pin or patch what a bump breaks, and let Dependabot close its own PRs when the roll-up lands. Use when asked to "go over", "merge" or "roll up" the Dependabot PRs.
---

# Dependabot roll-up

One PR instead of fifteen: one CI run, one review.

## 1. Inventory

```sh
gh pr list --author app/dependabot --state open --json number,title,headRefName,createdAt
```

Bucket them by manifest directory (the branch name carries it: `dependabot/<ecosystem>/<dir>/<dep>`). Note what each bumps.

Leave out, and list for closing by hand:

- **No merge base** with the default branch, or older than 30 days (Dependabot stopped rebasing it).
- **Obsolete:** the default branch has since pinned or moved the dependency on purpose. Do not "fix" the pin to make the PR apply; read why it is pinned.

## 2. Merge, per directory

Cut a branch from the default branch. In each directory, merge the **group** PR first, then the singles:

```sh
git merge --no-edit origin/<dependabot-branch>
```

Merging the real branches is what lets GitHub mark the Dependabot PRs as merged when yours lands.

Conflicts are always the manifest and the lockfile:

- Manifest: take the newest version of each dependency from either side. Never regress one.
- Lockfile: never hand-merge. Take ours, fix the manifest, regenerate with the package manager (`pnpm install --no-frozen-lockfile`, `go mod tidy`, `swift package resolve`…).

## 3. Validate like CI

Read the CI workflow and run the same commands per directory: install with the frozen lockfile, build, typecheck, test. Only directories whose dependencies moved.

## 4. When a bump breaks something

Decide whether the code or the tool is wrong:

- **Code is wrong** (an API moved, a stricter check found a real bug): fix it in the roll-up.
- **Tool regressed:** pin that dependency **exactly** (no `^` or `~`) in the affected directory only, and name the symptom and the last good version in the commit message. An exact pin keeps Dependabot proposing newer versions; a range silently accepts the broken one. Bisect by installing versions directly before blaming the code.

Dependencies that own a database schema (auth libraries, ORMs) are never only a version bump: generate the schema with the new version and diff it against the migrations. Anything unexplained gets a new additive migration.

## 5. Ship

- One PR. Title per the repo's convention, e.g. `🔧 Roll up Dependabot updates for web and api`.
- Body: a table of rolled-up PR numbers and what each bumped; the validation that ran per directory; pins and patches with their reasons; the PRs left out and why each should be closed.
