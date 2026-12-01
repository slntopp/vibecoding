<!-- into: Rules -->
- Bound local builds and tests (`GOMAXPROCS`, `go test -p 2`); the local cluster runs one heavy thing at a time.
- Feature switches live in chart values per environment. The code ships first, inert; flipping the value is a separate PR.
- PR checks do not build the image. After a merge, confirm the image build on the default branch passed before saying it shipped.
- Reproduce production bugs locally with recorded traffic or a scrubbed data copy before guessing at fixes in a deployed environment.
<!-- into: Build, run, test -->

Go: `go test ./pkg/<area>/...` for the area you touched; the full suite only for cross-cutting changes.
