# Locked Python reference quality gate

## Identity

- Date: 2026-08-26
- Gate ID: SC-QG-03 engineering invariant
- Evidence class: 6, component tests, deterministic tooling, and analytical
  review
- Public implementation commit:
  `e2156a0a55a510ef0e48a4828314b59a825908b8`
- Public PR and merged main: PR #114 at
  `6d7b6404478cc95a0e41aee73d89431ba90282c6`, exact tree
  `df605c3bc1386fe70c2b2f550e0779d239eaee5c`
- Governing decision: ADR-0058, with the external-XSD boundary retained from
  ADR-0056 and the hosted-run policy retained from ADR-0045
- Machine report SHA-256:
  `551f5d426a99531672682775ad953460b9973dcc9837687649c9e2463db5adf9`
- Provenance inventory SHA-256:
  `d8bff0650f66990defc3b352c8899a66878e1cdd0f17844cc22009db60aaf2dc`

## Implemented boundary

The maintained offline Python reference environment is now one explicit,
source-controlled quality gate. `.python-version` pins CPython 3.14.7;
`uv.lock` pins 35 PyPI registry packages plus the editable project; and the
local task runner adds `cargo xtask python`. That command forbids Python
downloads, performs a locked offline all-extras sync, then runs:

- Ruff formatting over 35 files;
- Ruff lint;
- strict mypy over 33 source/test files; and
- pytest excluding only `requires_fdsn_stationxml_xsd`.

`cargo xtask ci` invokes the same Python command after the Rust aggregate and
before repository lints. A fresh machine must first perform the documented
explicit `uv sync --locked --all-extras` acquisition. Missing uv, a missing
cache entry, a stale lock, an unavailable exact interpreter, or any quality or
test failure terminates the local aggregate explicitly.

The new `python-quality-linux` workflow job retains `contents: read`, disables
setup-uv cache persistence, and pins:

| Input | Exact identity |
|---|---|
| Python | CPython 3.14.7 from `.python-version` |
| uv | 0.11.17; Linux archive SHA-256 `0017ccecaeb4d431d7f93b583ebff0c5c38e00eb734fcf13d05f72ca419125fe` |
| setup-python | v7.0.0 at `5fda3b95a4ea91299a34e894583c3862153e4b97` |
| setup-uv | v10.0.1 at `20cfd1bf945f4377ade1205e4dbc17946fc9a30d` |

The hosted job has one explicit online locked acquisition step. Formatting,
lint, typing, and tests then run offline. It receives no provider data, private
corpus, internal record, credential, or StationXML XSD and uploads no artifact.
Python remains offline and non-authoritative; no package enters a production
binary or the real-time scientific path.

## Honest external-XSD split

The ordinary source-controlled gate selected exactly 251 tests, passed all
251, skipped none, and explicitly deselected the one registered
`requires_fdsn_stationxml_xsd` test. This is a visible selection boundary, not
a silent skip.

The stronger separate local command supplied the exact FDSN StationXML 1.2 XSD
through `EEW_FDSN_STATIONXML_1_2_XSD` and passed all 252 tests with zero skips.
The schema was 86,162 bytes with SHA-256
`5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`.
Its bytes and local path are not retained. The hosted job neither fetches nor
receives that schema, consistent with ADR-0056.

## Provenance inventory version 2

`cargo xtask provenance` now parses the bounded uv lock format in addition to
`Cargo.lock`. It requires lock version 1/revision 3, exactly one expected
editable `eew-reference`, the exact PyPI registry, a bounded source
distribution from `files.pythonhosted.org`, a nonzero bounded size, and a
lowercase SHA-256 for every registry package. Tests prove an unsupported
registry, missing sdist, or invalid digest fails closed.

The immutable schema-2 inventory at
`evidence/reports/2026-08-26-python-quality-gate-provenance.json` validates 567
records:

| Class | Records |
|---|---:|
| Locked Cargo packages | 504 |
| Locked Python packages | 35 |
| Curated records | 22 |
| Internal reference records | 6 |

Each Python record binds the exact sdist URL, size, and SHA-256. `uv.lock` does
not provide a trustworthy license expression or packaged license-text digest,
so all 35 generated Python records remain `UNKNOWN` with redistribution
unknown until a separate package-level review. The inventory is not an SBOM,
legal opinion, notice bundle, or reproducible-build attestation.

## Exact local aggregate

The implementation and merge commits have the same exact tree. That tree
completed one uninterrupted `cargo xtask ci` on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,470/1,470 Rust tests passed, zero skipped;
- 251/251 self-contained Python tests passed, zero skipped, one explicit
  external-boundary deselection;
- Ruff formatting/lint and strict mypy passed;
- 22 EarthScope libmseed differential cases passed;
- 28,107 deterministic offline fuzz-smoke executions passed with corpus-set
  SHA-256
  `f10e057cbb4168c03799cf2ec42f87c776fda250949a7c82dff5597d5754b4a8`;
  and
- workspace/fuzz format, checks, strict Clippy, doctests, rustdoc, dependency
  policy, bundled-context verification, spelling, workflow, and TOML gates
  passed.

The separate exact-XSD run then passed 252/252 Python tests with zero skips.

## Hosted observation

GitHub Actions run `32959834289` created all 13 expected jobs, including
`python-quality-linux`. Every job completed with runner ID 0, an empty runner
name, zero executed steps, and the account payment/spending-limit annotation.
No hosted repository code executed. The run therefore adds no Linux Python,
cross-platform, sanitizer, or coverage evidence and is not interpreted as a
code-test failure or pass.

## Verdict, limits, and next action

SC-QG-03 passes its full current engineering criterion at evidence class 6 and
moves from `partial` to `implemented`. The completion counts become 21
implemented, 25 partial, and 50 not implemented; the repository remains
software-incomplete.

This gate does not establish cross-platform Python equivalence, reviewed
Python package licenses, scientific accuracy, latency, warning time, warning
capability, public-candidate qualification, operational qualification, or
equivalence to an official alert system. No scientific metric, threshold,
corpus, provider authorization, runtime schema, model, coefficient, or public
claim changed.

The next bounded action is external review of ADR-0058, the pinned workflow,
the zero-skip marker boundary, the offline local gate, and provenance schema 2.
After that review, resume with a bounded SC-CR-09 gap audit for the smallest
software-only retention, capacity-alarm, excluded-exposure, and scheduled-stop
milestone. Do not start a live capture campaign without a separately current
authorization and registration.
