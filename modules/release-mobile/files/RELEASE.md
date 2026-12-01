# Shipping a release

A version tag starts it, GitHub Actions checks it, the cloud build (Xcode Cloud, Play via Gradle) signs and uploads it, testers get it. Nothing in CI holds a store key.

## The three things you will do

**Ship a new version.**

```sh
git tag v0.1.0 && git push origin v0.1.0
```

**Build the same version again** (an expired beta, a failed upload):

```sh
gh workflow run release.yaml -f tag=v0.1.0 -f channel=beta
```

**Send it to the store:** publish a GitHub Release on the version once its beta has been tested. The run summary says which build to submit and what changed in the listing.

## The shape

1. Tag → Actions: tests, lint, version checks, release notes from merged PR titles.
2. Actions pushes a `beta-<version>-<build>` tag → the cloud build signs and uploads.
3. Store listing text and screenshots live in the repo (`fastlane/`), changed through PRs.

## What Actions checks

## Android

## When something goes wrong

| Symptom | Cause | Fix |
|---|---|---|
