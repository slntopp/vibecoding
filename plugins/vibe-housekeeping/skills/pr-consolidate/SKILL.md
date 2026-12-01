---
name: pr-consolidate
description: Turn a sprawl of open PRs or stacked branches into a few reviewable PRs, one per feature or phase. Inventory, group, rebuild each group as one branch, verify, and close the originals with a pointer. Use when asked to tidy, squash, merge down or consolidate PRs or stacks.
---

# Consolidate pull requests

Reviewers can follow three to five PRs. They cannot follow fifteen stacked ones.

## 1. Inventory

```sh
gh pr list --author @me --state open --json number,title,headRefName,baseRefName,isDraft,mergeable,statusCheckRollup
```

Draw the stacks (which PR is based on which). For each PR: what it changes, whether its checks pass, whether it is already superseded.

## 2. Group

Propose groups to the user before touching branches: one per feature, track or phase, at most five. Show which PRs go into each, the proposed title, and what is left out and why. Wait for a yes.

## 3. Rebuild each group

For each group, a fresh branch from the default branch, then the group's commits in dependency order (`git cherry-pick` or merge the branches). Resolve conflicts once, here. Keep commit history readable; squash fix-ups.

## 4. Verify

Run the targeted checks for what each group touches, locally, before pushing. Push each branch once.

## 5. Open and close

- Open the new PRs with a body listing the PRs each replaces.
- Comment on each original "Superseded by #N" and close it. Do not delete branches someone else may use.
- Report the mapping: old PR → new PR.
