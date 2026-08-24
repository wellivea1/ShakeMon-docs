# GIS-3 GeoPackage malformed-input and resource gate

## Identity

- Date: 2026-08-24
- Gate IDs: GIS-3 / EXP-0006 GeoPackage malformed-input, containment,
  cancellation, and resource gates
- Public implementation commit:
  `cfde1f2c3b6768154ff114b28bc3ba8b765b8ae9`
- Public merge: PR #83, main
  `3d0ee48f6769a3055eeee6803649063a0eb8a9a2`, tree
  `e32df72fe752f84e8cfa99b302d7674982fe4984`
- Registration lineage: internal `8164dae13aa639f66f0c3ebf88810d74c27269f8`,
  merged by PR #44 as `239c469c9766b9428c775701f0c29641f9724316`
- Candidate lineage: `geopackage` 0.9.1, `rusqlite` 0.40.2,
  `libsqlite3-sys` 0.38.2, bundled SQLite 3.53.2
- Harness lineage: `processkit` 3.3.4 behind the standalone crate's isolated
  `fault-harness` feature
- Evidence class: registered synthetic/fault-injection and component evidence
  (classes 5/6), plus disclosed code/dependency inspection (class 7)
- Public machine report:
  `tools/gis-format-spike/evidence/geopackage-fault-report.json`, 96,638 bytes,
  SHA-256
  `8d1340bc1f7df6051e8c241393849e0808d15a8ee31b9e11fa3b7091fe9d67c2`
- Deterministic mutation corpus SHA-256:
  `65ff96cc11fecef562404efb6a2e83aebf59386267eb34b8c928983f16722f40`

This is the standalone safety/resource stage registered by EXP-0006. It is
not the complete experiment report and does not admit the format into the
application.

## Host and containment

- Host: Windows 11 Pro 10.0.26200 build 26200; AMD Ryzen 5 6600U, 12
  logical processors, 21,243,588,608 bytes physical RAM;
  `x86_64-pc-windows-msvc`; Rust 1.97.0
  (`2d8144b7880597b6e6d3dfd63a9a9efae3f533d3`).
- Each of the 89 cases independently generated its artifact twice and required
  byte identity before execution.
- Each case ran in a fresh child created suspended, assigned to its own
  one-child Windows Job Object with a 268,435,456-byte committed-memory hard
  cap, and then resumed. The wall timeout was 2,000 ms and resident working set
  was sampled every 1 ms.
- Every child received only one isolated local path. The harness rejected any
  unregistered path creation and any SQLite WAL, SHM, or journal sidecar.
- No runtime network, external object store, provider payload, private
  coordinate, geocoder, OS-location permission, or application renderer entered
  this stage.

## Results

| Metric | Frozen requirement | Observation | Verdict |
| --- | ---: | ---: | --- |
| Dynamic cases | every registered case passes | 89/89 pass; 0 fail | pass |
| Independent artifact generation | byte-identical twice per case | exact for 89/89 | pass |
| Wall time | every child <= 2,000 ms | maximum 500,729 microseconds | pass |
| Peak working set | every child <= 268,435,456 bytes | maximum 74,637,312 bytes | pass |
| Peak Job Object committed bytes | every child <= 268,435,456 bytes | maximum 69,537,792 bytes | pass |
| Dangerous allocation-count mutations | >= 3 under verified hard cap | 3/3 pass | pass |
| Cancellation checkpoints | every registered stage | 11/11 typed cancellations | pass |
| Prohibited SQLite policy actions | query-only write, ATTACH, writable schema, WAL, extension load blocked | 5/5 blocked | pass |
| Unexpected writes/sidecars | none | none in 89/89 cases | pass |
| Replacement while open | replacement performed; stable snapshot or typed rejection | replacement performed; typed rejection after decode | pass |
| Registered coverage requirements | honest per-requirement verdict | 37 pass; 1 insufficient evidence; 1 not applicable | pass with stated limits |

The slowest case was the registered locked/busy database case at 500,729
microseconds. The maximum resident and committed-memory observations both came
from the oversized-package case. The three dangerous cases were the WKB
element-count, polygon-ring-count, and collection-count bombs; all were
rejected while contained below the hard cap.

The complete corpus covers empty/truncated/appended/corrupt SQLite files,
header and page-count anomalies, catalogue/schema/extension/CRS failures,
foreign-key and R-tree inconsistency, malicious schema expressions, identifier
injection, invalid properties, GeoPackageBinary flags/envelopes, WKB structure,
topology, nonfinite coordinates, nesting and count bombs, oversized package and
blob cases, lock/busy, path traversal, replacement, policy probes, valid
controls, and all registered cancellation stages. Full case-level mutation,
hash, outcome, exit, timing, memory, and write receipts are retained in the
public machine report.

The application-cache/scientific-scene requirement is **insufficient evidence**:
the standalone spike owns neither application state nor a scientific scene,
and integration remains prohibited until the standalone experiment completes.
The tile-matrix requirement is **not applicable** to the registered EPSG:4326
vector-feature/R-tree role. Neither status is silently counted as scientific or
application evidence.

## Dependency and production containment

- The harness adds exactly 16 packages relative to the candidate graph. The
  complete names, exact versions, declared license expressions, and isolated
  roles are embedded in the public machine report and match locked Cargo
  metadata.
- Isolated-graph `cargo deny` advisory, ban, license, and source gates passed
  for the GeoPackage/fault-harness graph. The already-stopped optional PMTiles/
  MVT subtree was not used to claim this GeoPackage-only gate.
- `processkit` and its async dependencies are reachable only through the
  standalone crate's non-default `fault-harness` feature. They are absent from
  the default candidate graph and the production workspace graph.
- The production root `Cargo.lock` and production metadata are unchanged.
- A fresh default package rebuild produced all 11 outputs byte-identical to the
  preceding registered inventory.
- Exact candidate package count, PE/imported-DLL receipt, compiler linkage, and
  complete candidate license inventory remain pending for the registered
  Windows-packaging stage. This report does not claim them.

## Validation

The exact implementation tree passed:

```text
cargo test --release --manifest-path tools/gis-format-spike/Cargo.toml
  10 passed, 0 failed
cargo test --release --all-features --manifest-path tools/gis-format-spike/Cargo.toml
  14 passed, 0 failed
cargo clippy --all-targets --all-features ... -- -D warnings
  pass
cargo check --no-default-features --features fault-harness ...
  pass
cargo deny check for the isolated GeoPackage/fault-harness graph
  advisories, bans, licenses, and sources pass
cargo xtask ci
  1,392/1,392 nextest; 28,107 fuzz-smoke; all configured gates pass
```

The uninterrupted aggregate gate also passed format, check, strict Clippy,
doctests, Rustdoc, root/fuzz dependency policy, the 22-case EarthScope libmseed
verifier, exact bundled-context verification, and repository lints on the exact
public implementation tree.

## Hosted and independent evidence

GitHub run `32709285456` for PR #83 completed as failure with zero executed
steps in all 12 jobs under the already recorded billing/spending condition. It
contributes no hosted-platform, sanitizer, coverage, or independent evidence.
Local execution is one maintainer-machine evidence only, and PR merge is not
independent review.

## Verdict and next bounded action

- GeoPackage malformed-input/resource/cancellation gate: **pass** on this
  Windows host for the exact registered candidate and corpus.
- PMTiles/MVT: remains **failed and stopped** by the preceding deterministic
  real-fixture semantic gate; it was not timed.
- Overall EXP-0006: **in progress**. Windows packaging/license and frozen
  cold-open/steady-query performance gates remain pending.
- Format adoption: **prohibited**. The separate rights-cleared detailed-corpus
  need gate and later ADR remain absent.

Next: record the isolated candidate's exact Windows package, PE/imported-DLL,
compiler, and license receipt, then execute the frozen 31 fresh-subprocess
cold-open runs and all registered steady-query orders. Do not weaken thresholds,
time the stopped PMTiles stack, or integrate GeoPackage into the application.

## Claim limits

This result is registered synthetic/fault-injection and component evidence. It
does not establish cartographic need, application-cache invariance, scientific
accuracy, intensity fidelity, warning time, operational safety, supported-
platform qualification, independent security review, patent clearance, or
permission to adopt or distribute a detailed context corpus.
