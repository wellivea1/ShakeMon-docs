# ADR-0058 — Automate the locked Python reference quality gate

- Status: accepted
- Date: 2026-08-26
- Decision owners: project maintainer
- Related iteration/gates/risks: standing security/quality lane; SC-QG-03,
  SC-RS-06, SC-QG-01, SC-QG-04, ADR-0010, ADR-0012, ADR-0045, ADR-0056;
  R8, R12, R15
- Supersedes: none

## Context

The maintained `research/eew-reference` package now contains 35 locked PyPI
packages plus the editable project. Its local quality commands already pass
Ruff formatting and lint, strict mypy, and 252 pytest cases under Python 3.14
when the caller supplies the exact hash-pinned FDSN StationXML 1.2 XSD. The
public GitHub Actions workflow runs only Rust/repository gates, and
`cargo xtask ci` does not invoke the Python package. The SC-QG-03 matrix row is
therefore correctly `partial`: commands exist, but no authoritative automated
gate prevents their regression.

One of the 252 tests intentionally requires the unredistributed official XSD.
ADR-0056 forbids fetching, committing, or treating that schema as a production
dependency. A hosted quality job cannot silently skip that boundary and call
the resulting count complete. Conversely, blocking all routine Python quality
on a separately supplied standards artifact would make the ordinary source
gate unavailable to fresh and hosted checkouts.

Adding hosted Python automation also adds exact build-tool and GitHub Action
dependencies. Internal provenance policy requires their identities, licenses,
source locations, limitations, and integration modes to be recorded before the
workflow uses them. The current provenance generator records `Cargo.lock` but
not `research/eew-reference/uv.lock`, so the locked Python graph would remain
outside the machine inventory unless that format advances.

## Decision drivers

- Scientific effect: no scientific metric, threshold, corpus, evaluator
  verdict, or protected access may change.
- Critical-path latency: Python remains offline/non-authoritative and cannot
  enter the real-time path.
- Reliability/failure containment: stale locks, formatting, lint, typing, test,
  missing-tool, and missing-cache failures must fail the local command
  explicitly.
- Determinism/replay: interpreter, environment manager, action commits, lock
  file, and every package artifact remain versioned and hash-bound.
- Licensing/data/patent/FTO: tools/actions receive explicit curated records;
  every PyPI package receives a lock-derived machine record; package-level
  license review remains visible where the lock has no license metadata.
- Security/privacy: workflow permissions remain `contents: read`; no provider,
  private corpus, internal record, XSD, credential, or cache is uploaded.
- Operational cost and staffing: one bounded Linux job is sufficient for the
  non-production reference package; cross-platform science equivalence is a
  separate gate.
- Migration/compatibility: existing direct `uv` commands remain valid, and the
  caller-supplied exact-XSD command remains independently executable.

## Options considered

### Option A — Keep manual Python commands

Continue documenting Ruff, mypy, and pytest without invoking them from the
authoritative local gate or hosted workflow.

Rejected. This preserves the exact SC-QG-03 gap and allows Python regressions to
merge while Rust CI remains green.

### Option B — Fetch or commit the official XSD in hosted CI

Download or vendor the StationXML 1.2 XSD so all 252 tests execute remotely.

Rejected. No affirmative redistribution grant was observed, a mutable network
fetch would weaken the exact reference boundary, and the schema must not become
a production or ordinary-checkout dependency.

### Option C — Automate a zero-skip self-contained gate and retain the XSD gate separately

Mark the one exact-schema test with a registered marker. The ordinary automated
gate explicitly excludes only that marker and must pass the remaining 251 tests
with zero skips. A separate caller-supplied exact-XSD run remains mandatory for
changes to the XSD reference boundary and continues to pass all 252 tests.

Selected. This makes the ordinary source-controlled boundary fully automated
without misrepresenting the unavailable external standard.

## Decision

1. Pin the maintained reference environment to CPython 3.14.7 in
   `research/eew-reference/.python-version` and retain `uv.lock` as the package
   graph authority.
2. Add `cargo xtask python`. It performs a locked, offline all-extras sync and
   then runs Ruff format, Ruff lint, strict mypy, and pytest excluding only
   `requires_fdsn_stationxml_xsd`. `cargo xtask ci` invokes this command before
   repository lints. The offline sync may use only an already populated uv
   cache; dependency acquisition is an explicit prior step.
3. Add one `python-quality-linux` GitHub Actions job. It uses:
   - `actions/setup-python` v7.0.0 at
     `5fda3b95a4ea91299a34e894583c3862153e4b97`;
   - `astral-sh/setup-uv` v10.0.1 at
     `20cfd1bf945f4377ade1205e4dbc17946fc9a30d`;
   - uv 0.11.17, whose Linux x86-64 archive SHA-256 is
     `0017ccecaeb4d431d7f93b583ebff0c5c38e00eb734fcf13d05f72ca419125fe`;
   - cache persistence disabled; and
   - an explicit locked dependency-acquisition step followed by offline
     quality/test commands.
4. Register the pytest marker and document both boundaries. The hosted/local
   self-contained gate is 251 tests with zero skips. The exact-XSD local gate
   remains 252 tests with zero skips when
   `EEW_FDSN_STATIONXML_1_2_XSD` names the exact 86,162-byte, hash-pinned
   schema.
5. Advance the generated provenance inventory to version 2. It adds
   `research/eew-reference/uv.lock` source evidence and one record for each of
   its 35 registry packages, using the exact locked sdist URL, size, and
   SHA-256. The lock does not supply trustworthy package-license expressions,
   so those generated records remain `UNKNOWN`/redistribution-unknown until a
   separate package-level license inventory is reviewed. The curated inventory
   separately records CPython, uv, setup-python, and setup-uv before workflow
   integration.
6. After the exact public tree passes both the self-contained aggregate and the
   caller-supplied-XSD full Python run, SC-QG-03 may move from `partial` to
   `implemented`. Hosted billing refusal remains absence of hosted evidence,
   not a Python test failure, under ADR-0045.

No Python package or action enters a production binary. No XSD, provider data,
private corpus, internal record, or test artifact is uploaded.

## Consequences

### Positive

- Python formatting, lint, typing, and self-contained tests become one
  source-controlled gate locally and in the hosted workflow.
- The ordinary gate contains no silent skip and performs no provider or
  standards-artifact access.
- The exact XSD boundary remains independently reproducible and honestly
  unavailable when the caller does not supply it.
- Python package and tool/action provenance become machine-visible.

### Negative

- `cargo xtask ci` now requires CPython 3.14.7, uv 0.11.17, and a populated
  locked-package cache.
- A clean local machine must run the documented online locked sync once before
  the otherwise network-free aggregate gate.
- Hosted CI gains one job and downloads locked Python packages from PyPI.
- Package-license expressions remain unknown in lock-derived records until a
  distinct legal inventory reviews them.

### Unknown/residual risk

- Hosted runner images, setup-action bundled JavaScript dependencies, CPython
  distribution packaging, and PyPI availability remain external supply-chain
  boundaries.
- GitHub billing may continue to prevent every hosted job from starting.
- Linux quality execution does not establish cross-platform numerical
  equivalence, scientific correctness, or operational suitability.

## Validation and rollback

- Registered gate: SC-QG-03 engineering invariant at evidence class 6; existing
  test fault cases retain class-5 evidence in their own scopes.
- Success criterion: pinned tools/actions and workflow lint pass; uv lock
  provenance validates 35 unique registry packages; the self-contained gate
  passes Ruff format/lint, strict mypy, and exactly 251 pytest cases with zero
  skips; the caller-supplied-XSD gate passes all 252; the full Rust/repository
  aggregate remains green.
- Failure/rollback trigger: mutable tool selection, an unpinned action, cache or
  network use during test execution, any unexpected skip, XSD fetch/commit,
  Python production linkage, incomplete provenance, or a regression in the
  existing Rust gate.
- Rollback: revert the workflow/xtask integration and marker change together;
  retain this ADR, the released `.python-version`/lock readers, and all evidence
  as historical. Never weaken the XSD boundary or reinterpret a partial hosted
  run as success.
- Compatibility plan: no runtime, wire, capture, ledger, product, model,
  coefficient, or configuration schema changes. Existing direct uv commands
  remain supported.

## Provenance

- CPython v3.14.7, commit
  `823f0323ee6ec1402088b73bce1a38473cac36dc`, Python-2.0;
- uv 0.11.17, commit `a33a629d66753e9722a0040212c004ba66ad04b4`,
  MIT OR Apache-2.0;
- `actions/setup-python` v7.0.0 at
  `5fda3b95a4ea91299a34e894583c3862153e4b97`, MIT;
- `astral-sh/setup-uv` v10.0.1 at
  `20cfd1bf945f4377ade1205e4dbc17946fc9a30d`, MIT;
- `research/eew-reference/uv.lock`, 35 registry packages plus one editable
  project; and
- ADR-0056 and
  `evidence/reports/2026-08-26-stationxml-xsd-conformance.{md,json}` for the
  exact external-XSD boundary.
