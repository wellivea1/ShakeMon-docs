# Repository reorientation and completion-contract report

Date: 2026-08-13
Evidence class: 6 — component tests and analytical reasoning

## Outcome

The transferred repository was a clean, untagged local `main` at
`6a229fbab8d82bbe951b4d3a33ca46757d3c5f5a` with no remotes. It is now connected
to the private repository `wellivea1/seismic-code`, and the complete existing
history is pushed on `main`. The pinned Rust 1.97.0 MSVC toolchain is available
on the Windows x86-64 host.

GitHub milestone `v0.1 Experimental Software Complete` tracks six concise
dependency-ordered product issues: acquisition, replay/normalization, the
source-science chain, ground motion/alerting, distribution/client, and final
reliability/packaging. The milestone explicitly excludes operational
qualification.

The implementation record was materially out of balance: production code
stopped at typed opaque capture, bounded local pipeline, diagnostics, and
provider-disabled daemon groundwork, while extensive one-use provider-audit
transport and parser machinery dominated recent history. No production
waveform acquisition, replay ledger, normalization, scientific chain, alert
protocol, desktop client, or packaging path exists.

## Corrections

- The current iterative plan now states that a bounded milestone is a
  reviewable commit unit and requires immediate continuation to the next
  dependency-ordered item.
- The completion matrix records ADR-0025's actual implementation rather than
  calling it pending.
- All 97 matrix rows now use an exact state vocabulary.
- `cargo xtask completion-status [--json]` validates the contract schema,
  expected row count, row identifiers, uniqueness, state vocabulary, and
  operational-qualification flag. It exits nonzero while required software is
  incomplete and distinguishes an external-only block from ordinary
  unimplemented work.
- `internal/STATUS.md` now describes the current product, gates, blockers,
  standing lanes, and next product action; historical audit evidence remains
  immutable in its original ADR, registration, result, and report files.

## Observed result and gates

The authoritative command reports `Checkpoint — continuation required`: 97
total rows, 96 required, 15 implemented, 14 partial, 67 not implemented, zero
externally blocked software rows, one superseded row, and zero invalid/stale
entries. Both `software_complete` and `operationally_qualified` are false.

Five focused Rust tests pass for incomplete, complete-but-unqualified,
external-only, stale-state, and deleted-row cases. This evidence says nothing
about scientific accuracy, warning time, provider latency, stream continuity,
or operational reliability.

The complete local `cargo xtask ci` gate passes with 237/237 nextest cases, one
doctest, warning-denied formatting/check/Clippy/Rustdoc, both dependency-policy
graphs, 21,919 deterministic fuzz-smoke cases, spelling, Actions lint, and TOML
formatting.

The first hosted run on the transferred head passed Linux/Windows/macOS tests,
coverage, dependency policy, Rust lint, and all five 100,000-run Linux sanitizer
jobs. Its only failure was `repository-lint-linux`: `go install` placed
`actionlint` outside the next step's `PATH`. The workflow now publishes
`$(go env GOPATH)/bin` through `GITHUB_PATH`, and the focused local actionlint
gate passes. Hosted confirmation awaits the milestone push.

GPL-3.0-only remains the settled project license. The root license is 35,149
bytes with SHA-256
`3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`, and all
six workspace packages expose `GPL-3.0-only` through Cargo metadata. Public
source distribution still requires the separate publishing, provenance,
security, and legal gates.

## Next dependency-ordered action

Use controlled public metadata observations to compare metropolitan France
with at least one serious alternative, including current channel classes,
metadata quality, protocol behavior, access/retention/redistribution terms, and
failure behavior. Select one initial region/provider or record a genuine
external blocker, then continue immediately into production acquisition and
raw-capture work.

Machine-readable evidence is adjacent in
`2026-08-13-repository-reorientation.json`.
