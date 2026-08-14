# ADR-0012 — Keep public tests independent of excluded internal records

- Status: accepted
- Date: 2026-08-13
- Decision owners: repository maintainer
- Related iteration/gates/risks: Iteration 0; SC-QG-01, SC-QG-04; R7, R12, R16
- Supersedes: test-only filesystem coupling left after ADR-0003 and ADR-0011;
  production internal-path restrictions remain unchanged

## Context

ADR-0003 deliberately excludes `AGENTS.md`, `internal/`, and defensive `docs/`
paths from a future public `git archive`. The public archive must contain the
implementation, build/CI files, synthetic fixtures, `README.md`, `LICENSE`, and
`NOTICE`, and its ordinary gate must pass without private records.

The exact archive from GPL checkpoint commit
`0afe94fff25385b7b595f0e0692ea5fa9ad421ac` satisfied the file boundary: 131
files, one Markdown file (`README.md`), no private path, and exact legal-file
hashes. The first gate attempt was extracted under the source repository's
`target/` and failed before tests because Cargo correctly discovered the parent
workspace; that location was not a valid clean-export simulation.

An isolated system-temporary extraction compiled but nextest reported 11/131
failures. Ten version-3 tests loaded the excluded frozen registration, and one
version-2 test loaded its excluded registration. One version-3 test also loaded
an excluded prior source-review record. These were test dependencies, not
production runtime requirements. No network access occurred.

After those test dependencies were removed at commit
`f5c3ca1dab63d9be05109a186f7dc49353180654`, the isolated exact archive passed
all compile, 131 tests, doctest, Rustdoc, dependency-policy, and fuzz-smoke
stages, then stopped at `actionlint`: its no-argument mode searches for a Git
project, while a raw `git archive` correctly contains no `.git` directory.

## Decision drivers

- Scientific effect: none; fixtures remain synthetic and audit-only.
- Critical-path latency: none.
- Reliability/failure containment: production provider-audit commands must
  continue to accept only exact canonical internal paths and fail closed.
- Determinism/replay: public tests must deterministically exercise identical
  request, failure, ordering, retention, and validation code without private
  files.
- Licensing/data/patent/FTO: excluded internal records and unknown-rights
  reference catalogs must not be copied into the public archive to make tests
  pass.
- Security/privacy: tests must not gain a live-provider path or skip assertions
  merely because internal records are absent.
- Operational cost and staffing: a clean source export should run its standard
  gate without a second private fixture bundle.
- Migration/compatibility: production registrations/results remain append-only
  and their compiled identities remain unchanged.

## Options considered

### Export the entire internal record tree

Rejected. It violates ADR-0003 and the maintainer's publication boundary.

### Copy exact private registrations/source reviews into public test fixtures

Rejected. It duplicates canonical audit records and unnecessarily publishes
private governance/evidence material.

### Conditionally skip tests when `internal/` is absent

Rejected. A public gate that silently loses 11 tests is not equivalent evidence.

### Construct test contracts in memory

Selected. Version-2 and version-3 tests freeze registration hash constants and
request contracts in code, construct the minimal typed registration state used
by the execution engine, and build a project-authored synthetic source-review
document from compiled expected-source constants. Unknown-field, order,
change-flag, mutation, failure-isolation, and observation validation tests still
execute. Production file readers and exact-path checks are unchanged.

## Decision

No ordinary test executed by `cargo xtask ci` may read a file under
`internal/`. Tests for production internal-file readers must use bounded
temporary files or in-memory project-authored values. Public fixtures may live
under `tests/fixtures/` only when they are necessary implementation fixtures,
synthetic or clearly redistributable, and not duplicates of canonical internal
records.

Version-2's registration identity test asserts the exact 64-character compiled
SHA-256. Version-3 test execution constructs its typed `Registration` using the
frozen hash and timestamps. Its source-review validator receives an in-memory
eight-entry synthetic document derived from `EXPECTED_SOURCE_DOCUMENTS`, then
still proves strict validation and unknown-field rejection. The historical
registration and source-review files are not changed or exported.

The authoritative repository lint invokes
`actionlint .github/workflows/ci.yml` explicitly. The hosted workflow shows the
same concrete command. This validates the tracked workflow without requiring Git
metadata or weakening lint coverage.

## Consequences

### Positive

- The public archive can compile and run the same 131-test gate without private
  records.
- Workflow lint works in both Git checkouts and raw source archives.
- Internal governance/evidence files remain excluded as intended.
- Production live commands still require exact internal registration and source
  review paths and retain pre-network fail-closed checks.

### Negative

- Public unit tests freeze the registration identity constants rather than
  hashing private record bytes from disk.
- Exact internal-file byte-to-constant reconciliation remains an internal audit
  and release-review check, not an exported unit test.

### Unknown/residual risk

- Other future code could accidentally introduce an internal-file test
  dependency; archive CI must remain a release rehearsal.
- Passing a source archive does not approve public release, external rights, or
  hosted cross-platform CI.

## Validation and rollback

- Registered benchmark/gate: focused 22-test live-audit suite, root
  `cargo xtask ci`, and `cargo xtask ci` inside an isolated exact `git archive`.
- Success criterion: 131/131 tests pass in both trees; archive contains exactly
  one Markdown file and no `AGENTS.md`, `internal/`, or `docs/`; legal-file
  hashes match ADR-0010; no network test runs.
- Failure/rollback trigger: a test skips because internal files are absent, a
  production path accepts a synthetic/test registration, or the archive exposes
  private records. Restore the boundary and use in-memory/temp test inputs.
- Compatibility plan: no capture, audit registration, observation, or output
  schema changes.

## Provenance

- ADR-0003, ADR-0010, and ADR-0011
- Commit `0afe94fff25385b7b595f0e0692ea5fa9ad421ac`
- Exact archive SHA-256
  `0a69aa45084ca4a573cd52528bf7592c0e9be3fc8d8977fde4da23fe2386b067`
- Isolated archive nextest: 131 tests, 11 failures, zero skipped; all failures
  were missing excluded registration/source-review files
- `xtask/src/provider_audit/inventory_compare/live.rs`
- `xtask/src/provider_audit/inventory_compare/live/successor.rs`
