# Benchmark report - bounded StationXML response-stage retention v1

## Identity

- Date: 2026-08-14
- Gate IDs: SC-RA-08, SC-AD-02, SC-WN-01, SC-RS-01; no R, S, or C gate
- Code commit/build provenance:
  `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: exact StationXML 1.2 snapshot admission through pinned
  `stationxml-rs` 0.2.4, project preflight, channel-epoch indexing, exact
  waveform/epoch joining, typed scalar-sensitivity normalization, and the
  new project-owned admitted response model
- Model/preprocessing/calibration versions: no learned model and no response
  correction; `eew.stationxml.instrument-response/1` retains the decoded
  response without changing samples
- Schemas: `eew.stationxml.instrument-response/1`,
  `eew.waveform-normalization.summary/2`, and
  `eewctl.waveform.normalize/2`
- Parser identity: `stationxml-rs/0.2.4+eew-preflight/1`
- Corpus and split version: project-authored StationXML strings embedded in
  component tests; no train/test split and no provider-derived metadata
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Reference-data version: FDSN StationXML 1.2 field semantics as represented
  by the pinned decoder; no independent numerical scientific reference was
  needed because this milestone retains metadata and performs no transform

## Workload and hardware

- Region/provider/station inventory: no real inventory or provider exposure;
  locally generated one-channel StationXML documents only
- Response profile: one four-stage chain containing Laplace-radians
  poles/zeros, digital coefficients, even-symmetry FIR, gain-only conversion,
  stage gains, and decimation; separate sensitivity-only, missing-response,
  and mismatched-unit cases
- CPU/GPU/RAM/OS: Windows x86_64 MSVC host; CPU, RSS, throughput, and
  allocation peaks were not measured; no GPU
- Queue/batch/reorder settings: not applicable; admission remains under the
  existing document, element, stage, value, and nesting bounds
- Clock synchronization and uncertainty: no clock or latency measurement

## Registered commands

```text
cargo test -p eew-ingest stationxml --no-fail-fast
cargo test -p eew-core normalization --no-fail-fast
cargo test -p eewctl --no-fail-fast
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo xtask ci
cargo xtask completion-status --json
```

## Primary results

| Metric | Threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| Represented response-stage families retained | 4/4 | 4/4 | not applicable | poles/zeros, coefficients, FIR, gain-only | pass |
| Numeric stage order retained | exact 1,2,3,4 | exact 1,2,3,4 | not applicable | one four-stage synthetic chain | pass |
| Sensitivity, units, gains, transfer parameters, and decimation retained | exact equality | exact equality | not applicable | one four-stage synthetic chain | pass |
| Repeated admitted response/model bytes and hashes | exact equality | exact equality | not applicable | two admissions of one exact document | pass |
| Changed coefficient changes response/model identity | required | changed | not applicable | one registered coefficient mutation | pass |
| Missing, sensitivity-only, and unsupported states remain distinct | all explicit | 3/3 explicit | not applicable | three registered states | pass |
| Normalization summary omits response coefficient arrays | zero arrays | zero arrays | not applicable | deterministic serialized summary | pass |
| Focused StationXML cases | all | 21/21 | not applicable | synthetic/component cases | pass |
| Focused normalization cases | all | 9/9 | not applicable | synthetic/component cases | pass |
| Reference CLI cases | all | 7/7 | not applicable | synthetic/local cases | pass |
| Full local repository gate | all | 373/373, zero skipped | not applicable | exact public tree | pass |

Confidence intervals are not meaningful for these deterministic engineering
invariants. No natural metadata population or scientific output was sampled.

## Registered slices

| Slice | Expected behavior | Result |
|---|---|---|
| Exact raw snapshot | bytes and SHA-256 remain authoritative | pass |
| Decoded response | pinned-parser response hash remains explicit | pass |
| Project-owned response | schema, parser, snapshot, decoded-response, and streaming full-model hashes retained | pass |
| Instrument sensitivity | value, reference frequency, and normalized input/output units retained | pass |
| Poles/zeros | convention, normalization, zero/pole identifiers, and complex values retained | pass |
| Coefficients | convention, numerator order, and denominator order retained | pass |
| FIR | symmetry and coefficient order retained | pass |
| Gain-only stage | units and gain retained without inventing a filter | pass |
| Decimation | input rate, factor, offset, delay, and correction retained | pass |
| Unit-chain mismatch | model remains auditable but calibration support stays unsupported | pass |
| Sensitivity-only response | model and sensitivity retained with zero stages | pass |
| Missing response | no response model and explicit unsupported calibration reason | pass |
| Changed response content | decoded-response and retained-model hashes change | pass |
| Product summary | fixed-size hashes/counts only; no poles, zeros, coefficients, or sample values | pass |
| Existing resource limits | overbound documents/stages/values fail at the preflight boundary | pass |

## Resource and failure behavior

The existing conservative defaults remain 16 MiB per document, 1,000,000
response stages, 4,000,000 response values, 8,000,000 total elements, and
nesting depth 128. Compiled hard maxima remain 64 MiB, 16,000,000 stages,
32,000,000 response values, 64,000,000 elements, and depth 256. These are
admission ceilings, not measured or recommended operating sizes.

The project model is allocated only after the existing preflight and decoded
structure validation pass. The full retained-model hash is streamed directly
through SHA-256 rather than creating another complete serialization buffer.
Stage hashes use bounded per-stage decoded serialization. Missing response,
missing sensitivity, unsupported units, non-count output, missing stage units,
and unit-chain mismatch remain explicit. Ambiguous multiple transfer functions,
non-contiguous stage numbers, duplicate pole/zero identifiers, non-finite
values, zero decimation factors, and overbound input fail closed.

## Comparison with baseline and prior candidate

The prior exact candidate
`e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` retained a decoded response hash,
stage count, sensitivity summary, and calibration support but discarded every
decoded response-stage parameter after admission. The new candidate retains
the bounded parser-independent response model in every admitted channel epoch
and exposes fixed-size lineage/count observations through normalized products.
This is a capability delta, not a paired accuracy, latency, resource, or
scientific improvement claim.

## Reference limitations

- Evidence is synthetic/component-only on one Windows target.
- The four-stage fixture covers each represented family but not every transfer
  subtype, symmetry, coefficient length, pole/zero count, instrument, or
  provider convention.
- Exact raw snapshot bytes remain authoritative. The response and stage hashes
  are decoded-model hashes stable only under the pinned parser/provenance
  identity; no independent raw XML response-subtree segmentation is claimed.
- Unit names are normalized for the project model; the exact original spelling
  and optional descriptions remain recoverable only from the exact snapshot.
- No response-stage chain is yet selected as causally correctable. Unsupported
  correction reasons and correction output belong to the next bounded slice.
- No response removal, deconvolution, resampling, orientation transformation,
  component coherence, representative natural-record comparison, latency,
  throughput, physical accuracy, warning capability, or operational
  qualification is established.
- The reachable normalization product path is offline `eewctl`; `eewd` has no
  live metadata refresh or scientific normalization pipeline.

## Resource regressions

No resource benchmark was registered or run, so resource regression is
insufficient evidence. The admission ceilings are unchanged, the retained
vectors are bounded by those ceilings, and the model hash avoids an additional
whole-model buffer. No resource improvement is claimed.

## License/provenance/security changes

- No production or development dependency changed; the already selected
  `stationxml-rs` 0.2.4 boundary remains pinned by `Cargo.lock` and ADR-0027.
- All new response fixtures, Rust code, and tests are project-authored.
- No provider-derived data, network call, credential, model, FFI, external
  executable, redistribution right, provider terms, patent/FTO, privacy,
  signing, or deployment boundary changed.
- Both dependency-policy graphs pass with the existing non-failing duplicate
  and unmatched-exception warnings only.

## Verdict and next bounded action

The bounded StationXML response-stage retention engineering boundary passes for
the registered class-5/6 cases. SC-RA-08, SC-AD-02, SC-WN-01, and SC-RS-01
remain partial: exact retained provenance is stronger, but live metadata
versioning/refresh, response correction, resampling, orientation transformation,
coherence, durable metrics, and representative records remain absent. No R, S,
or C gate changed.

Next, define an explicit response-correction availability contract over this
retained model, select only the smallest stable passband-limited causal subset,
keep original counts, scalar-sensitivity values, passband-only values, and
response-corrected values distinct, and compare exact transfer/output behavior
with an independent scientific implementation. Do not begin detection,
picking, or UI work.
