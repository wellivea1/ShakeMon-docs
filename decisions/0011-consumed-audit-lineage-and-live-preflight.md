# ADR-0011 — Separate consumed audit lineage from live dependency preflight

- Status: accepted
- Date: 2026-08-13
- Decision owners: repository maintainer
- Related iteration/gates/risks: Iteration 0; SC-RS-03, SC-RS-09, SC-QG-01;
  R7, R12, R16
- Supersedes: ADR-0009 only where registration loading unconditionally compared
  the current repository manifests with the consumed version-3 live baseline

## Context

ADR-0009's version-3 executor compiled the SHA-256 values of `Cargo.toml`,
`Cargo.lock`, and `xtask/Cargo.toml` and checked them while loading the frozen
registration. That was a valid fail-closed pre-network condition for its one
authorized live execution. The registration was subsequently consumed and its
append-only result preserved.

ADR-0010 then added only the selected SPDX license metadata to the root and
`xtask` manifests. The first licensing-checkpoint `cargo xtask ci` attempt
reached nextest and failed 13 version-3 successor tests because registration
loading still demanded the old root-manifest hash. No live command, resolver,
provider request, or output write occurred. The defect would have made every
legitimate post-observation dependency or package-metadata change incompatible
with reading and testing the consumed lineage.

## Decision drivers

- Scientific effect: none; this is audit-evidence compatibility only.
- Critical-path latency: none; the executor is audit-only and consumed.
- Reliability/failure containment: an unconsumed live command must still fail
  before resolver construction when its reviewed dependency files differ.
- Determinism/replay: historical registration and observation bytes, hashes,
  request order, and parser semantics must remain unchanged and readable.
- Licensing/data/patent/FTO: SPDX maintenance must not require falsifying old
  evidence; provider and artifact rights remain unchanged.
- Security/privacy: moving the check may not create a path to provider contact
  after dependency drift or after the create-new result path is consumed.
- Operational cost and staffing: future repository maintenance must not require
  vendoring entire historical manifests or disabling deterministic tests.
- Migration/compatibility: released evidence readers remain available while
  live execution preconditions stay exact.

## Options considered

### Update the compiled hashes to current manifests

Rejected. That would reinterpret ADR-0009's reviewed dependency baseline and
make current code appear to be the code authorized for the historical live run.

### Keep the unconditional check and freeze the repository

Rejected. A one-shot audit must not permanently prevent license, dependency,
security, or package-metadata maintenance.

### Commit complete historical dependency files as test fixtures

Rejected. It would duplicate a large lockfile and still confuse historical
execution identity with current reader compatibility.

### Separate immutable registration validation from live preflight

Selected. Registration loading validates the exact frozen registration bytes
and semantic invariants. `run_live` retains the original dependency hashes and
checks current files after output/authorization/source-review preconditions but
before clock/transport construction. Current deterministic tests exercise the
frozen semantics without claiming to recreate the historical execution binary.

## Decision

`load_registration` no longer compares current repository dependency files.
It continues to require the exact path, 19,394 registered bytes, SHA-256
`7306433fb84c80def4b4a7cb35b4546e6f6fe776ff9332378b1fcbc872ef94c5`,
and every version-3 document invariant.

The version-3 `run_live` path retains the three original compiled hashes and
calls the dependency preflight before constructing `SystemLiveClock` or
`HttpsTransport`. It first applies the create-new output check. Because the
registered live result exists, the consumed command stops before the dependency
preflight and cannot reach resolver construction. If the output were absent,
the changed GPL manifests fail the historical dependency preflight.

The dependency checker accepts an internal expected-file slice so unit tests can
prove exact success, mutation failure, and bound/type handling with small
project-authored files. Production still uses only the three ADR-0009 constants.
The registration, source review, fixture result, live result, reports, and their
hashes are not modified.

## Consequences

### Positive

- Consumed evidence remains readable and testable after legitimate repository
  maintenance.
- The historical live dependency baseline remains byte-identical and cannot be
  silently upgraded.
- An unconsumed command still fails before any resolver or socket construction
  when reviewed dependency bytes differ.

### Negative

- Registration loading alone no longer proves that current files match the
  historical executable; callers requiring live eligibility must use the live
  preflight, not the reader.
- Tests distinguish compatibility behavior from exact historical-binary replay.

### Unknown/residual risk

- The version-3 observation is component-only live metadata failure evidence,
  not a reproducible-build attestation.
- Future live registrations should freeze narrower execution artifacts or a
  release manifest rather than use mutable workspace manifests as a permanent
  reader prerequisite.

## Validation and rollback

- Registered benchmark/gate: focused successor tests and `cargo xtask ci`.
- Success criterion: the ten successor tests pass; frozen registration/result
  bytes stay unchanged; synthetic dependency files pass then fail on mutation;
  current changed manifests fail the historical live dependency contract; no
  external network test runs.
- Failure/rollback trigger: any path constructs a resolver before the historical
  dependency check, mutates frozen evidence, or accepts a mismatched dependency
  set for live execution. Restore fail-closed ordering and record a superseding
  ADR rather than updating old hashes.
- Compatibility plan: preserve version-1, version-2, and version-3 readers and
  append-only results. Use a new registration/schema lineage for any successor
  provider observation.

## Provenance

- ADR-0009 and its version-3 registration
- `internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json`
- First GPL checkpoint aggregate attempt: nextest failed 13 successor cases on
  the exact message `version-3 dependency contract file Cargo.toml differs from
  its registered baseline`; no network operation occurred
- `xtask/src/provider_audit/inventory_compare/live/successor.rs`
