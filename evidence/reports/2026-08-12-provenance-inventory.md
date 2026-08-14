# Iteration 0 R0 provenance and licensing inventory

- Date: 2026-08-12
- Release stage: R0 - offline research
- Evidence class: component-only and documentary inspection
- Verdict: current adopted R0 components and dependencies inventoried; public
  distribution and the final project license remain blocked

## Result

The current workspace now has a versioned, machine-readable provenance inventory
covering all six workspace components, all 112 locked third-party Cargo packages,
12 reviewed non-Cargo records, and six user-supplied internal reference catalogs.
The curated non-Cargo set covers the pinned Rust and repository tools, both GitHub
Actions, the mutable hosted-runner boundary, the synthetic fixture, and the
audit-only EarthScope endpoint. Catalogs are hashed as reference-only inputs with
unknown redistribution rights; none of their links is treated as adopted.

This inventory does **not** select Apache-2.0, GPL/AGPL, or any other repository
license. It does not authorize publication, provider capture, redistribution, or
scientific implementation. Automated license metadata is supporting evidence,
not legal advice.

## Machine-readable evidence

- Inventory:
  [`2026-08-12-provenance-inventory.json`](2026-08-12-provenance-inventory.json)
- Inventory schema: `eew.provenance-inventory/1`
- Inventory SHA-256:
  `670de756101fc8af6cf665b82479872cc3caec58fc9b22661df20f9ab184623e`
- Locked graph input: `Cargo.lock`, SHA-256
  `2c34c9457c75d7944396e98d14d111cc8eaa0cd56174668b139ee1e41eff8fbe`
- Curated input:
  [`../../provenance/curated-records-v1.json`](../../provenance/curated-records-v1.json),
  SHA-256
  `ed2e49705c82e994a3bdb9e78cfac21b8522e9ac4a67decdc4f0357d0ce43bdd`
- Generator and maintenance contract:
  [`../../provenance/README.md`](../../provenance/README.md)

## Workspace component inventory

| Component | Current responsibility | License/publish state |
|---|---|---|
| `eew-domain` | Validated identifiers, separate UTC/monotonic time, record identity, versions | `UNKNOWN`; `publish = false` |
| `eew-capture` | Format-1 envelope, immutable chunk/manifest storage, hashes, verification | `UNKNOWN`; `publish = false` |
| `eew-core` | Typed configuration, manual/system clocks, bounded pipeline, doctor/health, fixture orchestration | `UNKNOWN`; `publish = false` |
| `eewctl` | Local versioned diagnostic and synthetic-fixture CLI | `UNKNOWN`; `publish = false` |
| `eewd` | Provider-disabled groundwork daemon and structured lifecycle diagnostics | `UNKNOWN`; `publish = false` |
| `xtask` | Cross-platform gates, bounded provider audit, provenance evidence generation | `UNKNOWN`; `publish = false` |

No additional service, plugin, FFI, broker, database, provider-ingestion, waveform,
scientific, alerting, distribution, or user-interface component is adopted.

## Locked Rust dependency inventory

`cargo metadata --locked` reports 112 third-party packages, all from the crates.io
registry and all carrying exact archive checksums in `Cargo.lock`. There are no
Git dependencies. Fourteen package/version records are direct workspace
dependencies; everything else is transitive or target-specific.

| Direct dependency | Why it exists now |
|---|---|
| `anyhow` | Operational context at binary process boundaries |
| `clap` | Strict daemon and diagnostic CLI parsing |
| `hex` | Stable hash rendering |
| `proptest` | Development-only serialization, payload, identity, and boundary properties |
| `serde`, `serde_json` | Versioned capture, manifest, evidence, and JSON diagnostic schemas |
| `sha2` | SHA-256 integrity and immutable identifiers |
| `tempfile` | Same-directory temporary capture writes and local prerequisite checks |
| `thiserror` | Typed library errors |
| `time` | UTC formatting/parsing in repository audit/evidence tooling |
| `tokio` | Bounded async channel, signals, and non-blocking orchestration |
| `toml` | Strict typed configuration and locked-inventory parsing |
| `tracing`, `tracing-subscriber` | Structured daemon/component diagnostics |

Declared Cargo license expressions are retained exactly rather than normalized
to a guessed choice:

| Declared expression | Package records |
|---|---:|
| `MIT OR Apache-2.0` | 69 |
| `MIT` | 18 |
| `Apache-2.0 OR MIT` | 8 |
| `Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT` | 5 |
| `MIT/Apache-2.0` | 4 |
| `BSD-2-Clause OR Apache-2.0 OR MIT` | 2 |
| `MIT OR Apache-2.0 OR LGPL-2.1-or-later` | 2 |
| `Unlicense OR MIT` | 2 |
| `Apache-2.0 / MIT` | 1 |
| `(MIT OR Apache-2.0) AND Unicode-3.0` | 1 |

The `deny.toml` allow list permits only reviewed permissive branches for the
current graph. The appearance of LGPL, BSD, or Unlicense as an alternative in
upstream metadata is not a project-wide approval of those licenses. Final notices
and exact branch choices remain a release review task.

Three cached crate packages have declared license expressions but no root license
or notice file in the packaged crate: `r-efi` 5.3.0, `r-efi` 6.0.0, and
`valuable` 0.1.1. Their absence is explicit in the inventory. Canonical upstream
license texts and notices must be retained and reviewed before distribution.

## Repository tools, actions, and execution environment

The curated records pin and explain Rust 1.97.0, cargo-nextest 0.9.143,
cargo-deny 0.20.2, cargo-llvm-cov 0.8.7, typos-cli 1.49.0, taplo-cli 0.10.0,
actionlint 1.7.12, `actions/checkout` at
`11bd71901bbe5b1630ceea73d27597364c9af683`, and
`actions/upload-artifact` at
`ea165f8d65b6e75b540449e92b4886f43607fa02`.

Their top-level licenses and observed license-file hashes are recorded. The
installed Cargo tools' transitive build graphs, bundled JavaScript dependencies
inside GitHub Actions, Rust/LLVM subcomponent notices, and hosted image contents
are not falsely represented as a release SBOM. The workflow's `*-latest` runner
labels are mutable, and no remote image release or CI result was observed.

## Models, weights, datasets, coefficients, and generated data

- Scientific models adopted or implemented: none.
- Model weights present: none.
- External waveform/catalog/GNSS/DAS/site/population/map datasets present: none.
- Scientific coefficient or calibration packages present: none.
- Real provider capture present: none.
- Synthetic fixture: one project-authored 191-byte opaque payload with SHA-256
  `4bee63f36e7b579dc86f7f2d411bc07ee5b312323df820c720c848bfe28a10c5`.

The fixture has no source identity as a physical sensor, is not a waveform, and
cannot establish scientific correctness or provider compatibility. Its
redistribution remains blocked with the rest of the unlicensed project even
though it contains no external data.

Six reference catalogs under `internal/user sources/` are discovery material
only. Their repository-canonical LF content hashes appear in the inventory, so
checkout line endings do not change their identities, but their licenses remain
`UNKNOWN`. Their links do not adopt source code, model weights, datasets,
coefficients, mutable feeds, or standards, and they create no permission to copy
or redistribute those artifacts.

## Provider inventory

The only provider record is the previously registered EarthScope SeedLink export
service observation. One `INFO STREAMS IU_ANMO *` request negotiated SeedLink 4.0
with RingServer 4.5.5 and returned no station match. It sent no `STATION`,
`SELECT`, or `DATA` command, requested no waveform, retained no raw payload, used
no credential, and made no retry.

The provider record is audit-only. Exact network/provider attribution, local raw
retention, and redistribution rights remain unresolved for any future stream.
There is no region selection, live adapter, availability claim, or latency claim.

## Patent/FTO and clean-room status

No detector, picker, associator, locator, magnitude method, ground-motion model,
finite-fault method, GNSS/DAS processor, alert policy, or external scientific code
is implemented. Therefore this milestone introduces no scientific-method patent
scope to review. That absence is not future FTO clearance.

Before any scientific method is selected, the project must record its paper,
implementation, code/model/data licenses, patent/FTO notes, clean-room boundary,
regional assumptions, and test provenance. Public descriptions and papers do not
grant a code, data, model-weight, or patent license. Process separation and an API
are not assumed to cure GPL/AGPL obligations.

The current implementation was built from repository requirements and general
Rust/library interfaces; no external EEW implementation is integrated. The
working repository's history and authorship still require review before a public
clean-room claim or export.

## Licensing-strategy consequence

Both canonical strategy families remain open:

- a permissive clean-room core could remain technically possible if history,
  contributor rights, notices, provider terms, method-level FTO, and dependency
  boundaries pass review; and
- an integrated copyleft platform could remain possible if maintainers knowingly
  accept its contributor, derivative-work, network-copyleft, and deployment
  consequences.

This inventory does not provide enough legal or governance evidence to choose
between them. `UNKNOWN` for workspace code, hosted-image contents, fixture rights,
and provider data is blocking, not an implied permission.

## Known limitations and blockers

- No qualified legal review, contributor agreement, repository license, or
  release notice bundle exists.
- Three cached crates lack packaged license texts.
- Tool/action/toolchain transitive notices are not a release-grade SBOM.
- GitHub hosted-runner labels are mutable; reproducible builds are not claimed.
- Provider retention and redistribution rights remain stream-specific and
  unresolved.
- No selected region or second-region comparison exists.
- The private working history has not been reviewed for a future clean export.
- Patent/FTO review must occur per adopted scientific method; none is adopted now.

## Verification performed

- `cargo fmt --all`: pass after adding the generator.
- `cargo check -p xtask --all-features`: pass.
- `cargo xtask provenance --output internal/evidence/reports/2026-08-12-provenance-inventory.json`:
  pass; 130 provenance records, including 112 locked Cargo packages, 12 curated
  non-Cargo records, and six internal reference-catalog records.
- Re-running the command against the same report: expected exit 1; the immutable
  report hash remained unchanged.
- Requesting output outside `internal/evidence/reports/`: expected exit 1; no file
  was created.
- `cargo xtask ci`: pass; formatting, all-target check, warning-denied Clippy,
  47 nextest tests, one compile-fail doctest, warning-denied Rustdoc, dependency
  policy, spelling, workflow lint, and TOML validation passed.
- `cargo llvm-cov nextest --workspace --all-features --profile ci --lcov
  --output-path target/coverage/provenance-milestone.lcov.info`: pass; all 47
  tests passed and a local LCOV engineering artifact was produced.
- `git check-attr export-ignore`: pass for `AGENTS.md`, nested `internal/` files,
  nested user-source catalogs, and a defensive `docs/` path; root `README.md`
  remains exportable.
- `git archive` public-export rehearsal: pass after adding both directory and
  descendant exclusions; 67 entries were exported, `README.md` was the only
  Markdown file, and no `AGENTS.md`, `internal/`, or `docs/` path remained.
- `cargo xtask ci` inside that extracted archive: pass with all 47 tests and the
  same documented duplicate-version warnings.

This report establishes Iteration 0 provenance groundwork only. It does not
change any canonical scientific, operational, or public-candidate gate.
