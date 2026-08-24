# GIS-3 pre-timing package inventory and deterministic gate

## Identity

- Date: 2026-08-24
- Gate IDs: GIS-3 / EXP-0006 pre-timing package, provenance, determinism,
  and semantic gates
- Public code commit: `8fc563e3adf58fe8500ce8a0f7e9b368a7dfe75a`
- Public merge: PR #82, main
  `6996b23404db03e1ed71885ecae41b89e86cd917`, tree
  `e754d885a07f6f5f5a97ef90dad6f7de1a61c792`
- Registration lineage: internal `8164dae13aa639f66f0c3ebf88810d74c27269f8`,
  merged by PR #44 as `239c469c9766b9428c775701f0c29641f9724316`
- Candidate lineage: current quantized-JSON baseline; `pmtiles` 0.24.0 plus
  `mvt-reader` 2.4.0 and offline `mvt` 0.15.0; `geopackage` 0.9.1 plus
  `rusqlite` 0.40.2, `libsqlite3-sys` 0.38.2, and bundled SQLite 3.53.2
- Evidence class: registered synthetic/component evidence (classes 5/6),
  plus disclosed code/dependency inspection (class 7)
- Public machine inventory:
  `tools/gis-format-spike/evidence/package-inventory.json`, tracked-file
  SHA-256
  `e8dc282dcc9c3acae261d1213e03489022a24f3f52756c859ad75533d14773cb`
- Reference input: exact admitted Natural Earth-derived package SHA-256
  `245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`

This is the package inventory that EXP-0006 required to be committed before
timing. It is not the complete experiment report.

## Workload and hardware

- Real fixture: exact 417,285-byte admitted package, 859 features, 14,087
  coordinate tuples, 243 label candidates, exact source/style/rights lineage.
- Registered synthetic fixture: 340 exact z6-z9 tiles, 32,640 features,
  108,800 coordinate tuples, 256 registered queries; fixture semantic SHA-256
  `f4fa4bc6ee0336401d95742c8f3f3c4f85a2bd7556f6a74a4a797f29c87ac0db`.
- Host: Windows 11 Pro 10.0.26200 build 26200; AMD Ryzen 5 6600U, 12
  logical processors, 21,243,588,608 bytes physical RAM;
  `x86_64-pc-windows-msvc`; Rust 1.97.0
  (`2d8144b7880597b6e6d3dfd63a9a9efae3f533d3`).
- No network or provider payload was used. Candidate files are generated under
  ignored `target/`; only their exact hashes, sizes, provenance, and semantic
  receipts are public evidence.

## Registered commands

```text
cargo fmt --manifest-path tools/gis-format-spike/Cargo.toml -- --check
cargo clippy --manifest-path tools/gis-format-spike/Cargo.toml --all-targets --all-features -- -D warnings
cargo test --release --manifest-path tools/gis-format-spike/Cargo.toml --all-features
cargo run --release --manifest-path tools/gis-format-spike/Cargo.toml -- build --output target/gis3-package-build-v6
cargo metadata --locked --no-deps --format-version 1
git diff --exit-code -- Cargo.lock
```

The standalone release suite passed 10/10 tests. Each representation was built
twice independently and compared byte for byte before the final inventory was
written. The production workspace metadata remained locked and its root
`Cargo.lock` did not change.

## Primary results

| Metric | Frozen requirement | Baseline | PMTiles/MVT | GeoPackage | Verdict |
| --- | ---: | ---: | ---: | ---: | --- |
| Independent builds | byte-identical | yes | yes | yes | pass |
| Real package bytes | <= 67,108,864 | 417,285 | 50,953 | 491,520 | pass |
| Synthetic package bytes | <= 67,108,864 | 7,699,241 | 569,359 | 8,527,872 | pass |
| Real identities/properties | exact | exact | exact | exact | pass |
| Real coordinate tuples | exact 14,087 | 14,087 | **13,920** | 14,087 | **PMTiles fail; GeoPackage pass** |
| Synthetic coordinate tuples | exact 108,800 | 108,800 | 108,800 | 108,800 | pass |
| Synthetic maximum coordinate error | <= 0.500001 tile unit | n/a | 0.49987586273346096 | 0 | pass |
| 256 synthetic query receipts | exact baseline hash | `9b154a…01de` | exact | exact | pass |
| Fault/resource/timing suite | all registered gates | pending | stopped | pending | incomplete |

There is no confidence interval for these deterministic invariants. The
machine inventory retains every complete hash and value.

## Registered slices

- Exact real versus synthetic: reported separately.
- Point, line, polygon, zoom, clamped, and cross-tile query content: all
  contribute to the exact canonical receipts; detailed timing slices have not
  run.
- Baseline, PMTiles/MVT, and GeoPackage: reported separately.
- Protected holdout: none, as registered.

## Failure and counterexample

The exact real PMTiles/MVT artifact retains all 859 feature identities and all
properties but decodes only 13,920 coordinate tuples instead of 14,087. The
matched coordinates remain within one half tile unit, but the missing 167
tuples make the exact coordinate-sequence invariant fail. This is consistent
with standard MVT quantization/simplification at the chosen registered
representation; it is recorded as a counterexample, not excused as visual
equivalence.

EXP-0006 states that a representation mismatch stops timing and is a
deterministic-gate failure. Therefore no PMTiles cold-open or steady-query
timing is permitted in this lineage. The exact
`pmtiles`-0.24.0/`mvt-reader`-2.4.0 stack is not eligible for promotion for the
frozen role. A materially different tiling/encoding profile would require a
new registered experiment; thresholds and fixtures are not changed here.

GeoPackage preserves both fixtures exactly at this gate. That permits its
registered fault, resource, packaging, and timing work to continue; it is not
a candidate-wide pass and does not adopt GeoPackage.

## Resource and parser boundary

- Candidate dependencies live in a standalone crate explicitly excluded from
  the production workspace. The production dependency graph and lock remain
  unchanged.
- PMTiles uses a bounded owned byte backend, not mmap, HTTP, S3, or object
  storage. Its narrow preflight checks exact v3 header/ranges/counts,
  clustered no-leaf layout, single-member bounded gzip, directory varints and
  payload ranges, MVT protobuf dictionaries/tags, command sequencing,
  coordinates, and per-tile counts before upstream decode.
- GeoPackage opens read-only with SQLite defensive mode, trusted schema off,
  query-only on, triggers/views disabled, mmap zero, ATTACH limit zero, and
  reduced runtime limits. It binds exact DDL and catalogues, performs
  quick/foreign-key checks, preflights every GPB/WKB geometry before upstream
  WKB decode, and audits the complete R-tree.
- These implemented boundaries have component coverage but have not yet
  passed the full registered malformed-input subprocess corpus. No security
  qualification is claimed.
- Source/style/license/attribution identity is repeated for every artifact in
  the public inventory. No new provider, private coordinate, geocoder,
  runtime network, OS-location, scientific product, or renderer entered.

## Hosted and independent evidence

GitHub run `32703590714` for PR #82 completed as failure in about 12 seconds;
all 12 jobs contain zero executed steps, the same hosted billing/spending
condition recorded by ADR-0045. It contributes no Linux, macOS, hosted Windows,
sanitizer, coverage, dependency-policy, or independent evidence. Local gates
above are one maintainer-machine evidence only. PR merge is not independent
review.

## Claim limits

- The synthetic fixture proves resource/semantic behavior only. It cannot
  establish that detailed context is needed.
- The Natural Earth fixture is low-detail and cannot establish cartographic
  accuracy or suitability for local boundary/distance decisions.
- No scientific product, intensity, warning-time, latency, operational,
  supported-platform, privacy-certification, patent-clearance, or public-alert
  claim follows.
- No format is adopted. The separate rights-cleared detailed-corpus need gate
  remains absent.

## Verdict and next bounded action

- Package size/determinism/provenance: **pass** for all three representations.
- Exact PMTiles/MVT semantic gate: **fail** on the real fixture; stop this
  stack's timing and retain the negative result.
- GeoPackage pre-timing deterministic/semantic gate: **pass**, with fault,
  resource, Windows-packaging, license-inventory, and performance gates still
  pending.
- Overall EXP-0006: **in progress**, not passed and not an adoption decision.

Next: publish this record, then execute the registered fresh-subprocess
GeoPackage malformed-input/resource suite. Only if those safety gates pass may
the frozen 31-run cold-open and complete steady-query timing proceed.
