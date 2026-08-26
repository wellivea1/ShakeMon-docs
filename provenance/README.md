# Provenance inventory

This directory holds the reviewed, non-Cargo inputs to the machine-readable
Iteration 0 provenance inventory. It is internal project evidence and is excluded
from a future public source export. ADR-0010 selects `GPL-3.0-only` for
project-authored material; the inventory retains external rights separately.

## Files and command

[`curated-records-v1.json`](curated-records-v1.json) records pinned repository
tools, GitHub Actions, the hosted-runner boundary, the synthetic fixture, and the
only provider endpoint observed in this iteration. It also records the pinned
nightly, cargo-fuzz, and direct libfuzzer-sys boundary; `fuzz/Cargo.lock` pins its
tool-only transitive graph and receives a separate `cargo deny` check. ADR-0058
adds the exact CPython 3.14.7 and uv 0.11.17 reference tools plus the pinned
setup-python/setup-uv actions before workflow integration. The root
locked Rust package graph is not copied into the curated file. User-supplied Markdown catalogs under
`internal/user sources/` are discovered separately and represented as
reference-only records with unknown redistribution rights. Generate a complete
dated observation with:

```text
cargo xtask provenance --output internal/evidence/reports/<new-file>.json
```

The command:

- invokes `cargo metadata --format-version 1 --locked`;
- parses `Cargo.lock` and records each registry package's archive checksum;
- records all locked third-party packages, including target-specific and
  development-only packages;
- beginning with inventory schema 2, parses the bounded
  `research/eew-reference/uv.lock` graph and records each exact PyPI sdist URL,
  size, and SHA-256 while leaving unavailable package-license expressions
  explicitly unknown;
- hashes each internal user-source Markdown catalog in the repository's
  canonical LF text form without embedding its contents or treating any listed
  item as adopted;
- hashes root license, copying, notice, unlicense, and copyright files present in
  each cached crate package;
- merges and validates the curated records;
- rejects duplicate identifiers, unsupported enum values, malformed timestamps,
  and malformed SHA-256 values;
- writes only directly under `internal/evidence/reports/`;
- refuses to replace an existing report and uses a same-directory temporary file
  before finalization.

The output is an observation of the current lockfile and local package cache. A
package `retrieved_at` value is the observation time, not a fabricated original
download time. Absolute cache paths are never emitted.

The current merged-tree observation is
[`../evidence/reports/2026-08-26-python-quality-gate-provenance.json`](../evidence/reports/2026-08-26-python-quality-gate-provenance.json),
schema `eew.provenance-inventory/2`. It validates 567 records: 504 locked Cargo
packages, 35 locked Python packages, 22 curated records, and six internal
references. Its SHA-256 is
`d8bff0650f66990defc3b352c8899a66878e1cdd0f17844cc22009db60aaf2dc`.

## Maintenance rule

For every dependency, model, weight bundle, dataset, provider, coefficient
package, standard incorporated by reference, or generated production artifact:

1. add or update a record before integration;
2. use an exact version, commit, DOI, provider identifier, or snapshot;
3. retain canonical license/terms locations and hashes;
4. treat `UNKNOWN` rights as blocking distribution for the affected material;
5. record integration mode, data/weight terms, attribution, limitations, and
   patent/FTO notes;
6. generate a new immutable dated inventory instead of replacing old evidence;
7. run `cargo deny check` and review the diff; and
8. obtain qualified legal review before publication or deployment where rights
   or patents matter.

Candidate links in internal reference catalogs are discovery aids only. Listing a
repository, paper, feed, model, or dataset does not adopt it and does not establish
license, access, retention, redistribution, scientific, or operational approval.

## Current limits

The inventory is not an SBOM, legal opinion, or reproducible-build attestation.
It records but does not itself make the project license selection. Cargo tool
transitive graphs, bundled GitHub Action JavaScript
dependencies, the separate fuzz lock's transitive package records, Rust
toolchain subcomponents, and mutable hosted-runner images are recorded as
limitations rather than silently declared cleared. Release tooling must
eventually produce reviewed SPDX or CycloneDX material and a notice bundle.
