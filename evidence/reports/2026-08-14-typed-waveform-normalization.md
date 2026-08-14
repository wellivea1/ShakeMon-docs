# Benchmark report - typed waveform normalization boundary v1

## Identity

- Date: 2026-08-14
- Gate IDs: DP-1; DP-2; SC-RA-08; SC-WN-01; SC-WN-05
- Code commit/build provenance:
  `c13ac35a298db305156ef63579d607c003417255` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: strict SeedLink framing and immutable capture, strict
  miniSEED admission at parser identity
  `miniseed-rs/0.2.1+eew-preflight/1`, strict StationXML admission at parser
  identity `stationxml-rs/0.2.4+eew-preflight/1`, and normalizer identity
  `eew-core/instrument-sensitivity-normalization/1`
- Model/preprocessing/calibration versions: no learned model or filter;
  instrument-sensitivity scalar division version 1; response removal is false
- Configuration/coefficient/schema identity:
  `eew.waveform-normalization.summary/1` and
  `eewctl.waveform.normalize/1`; sample-rate comparison relative tolerance
  `1e-9`; no fitted coefficient
- Corpus and split version: project-authored synthetic unit/integration cases
  plus committed `project-synthetic-miniseed-v1` v3 INT16 fixture; no
  train/test split
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Reference-data version: admitted StationXML 1.2 synthetic snapshots; no
  natural-event or reviewed catalog reference

## Workload and hardware

- Region/provider/station inventory: synthetic `XF.DIF01.00.HHZ`; no provider
  connection and no provider-derived waveform or metadata byte
- Channel/sample-rate profile: one vertical channel at 100 Hz; four- and
  five-sample records in focused and product-path cases
- CPU/GPU/RAM/OS: x64 CPU path; no GPU; Microsoft Windows NT 10.0.26200.0
- Toolchain: Rust 1.97.0 (`2d8144b78`, LLVM 22.1.6), MSVC target
- Queue/batch/reorder settings: synchronous one-record normalization after
  immutable capture verification; no queue, batch, or reorder buffer in this
  boundary
- Clock synchronization and uncertainty: synthetic UTC/monotonic values; no
  clock-performance claim

## Registered commands

```text
cargo test -p eew-core normalization -- --nocapture
cargo test -p eewctl -- --nocapture
cargo clippy -p eew-ingest -p eew-core -p eewctl --all-targets --all-features -- -D warnings
cargo run -p eewctl -- waveform normalize --help
cargo xtask ci
```

## Primary results

| Metric | Threshold | Estimate | Sample/exposure | Verdict |
|---|---:|---:|---:|---|
| Focused normalization boundary tests | all | 9/9 | 9 synthetic cases | pass |
| Reference CLI tests | all | 4/4 | 4 synthetic/local cases | pass |
| Authorized SI dimensions | 3/3 | acceleration, velocity, displacement | 3 typed cases | pass |
| Silent physical-unit assumption | 0 | 0 observed | unknown units, wrong output units, pressure, missing response | pass |
| Exact identity/epoch substitution acceptance | 0 | 0 observed | sequence, configured station, v4 wire station, canonical source, ambiguous/crossing epoch faults | pass for registered boundary |
| Full local repository gate | all | 337/337, zero skipped | exact public tree | pass |

These are engineering invariants, not estimates of natural-event frequency;
confidence intervals are not applicable. The complete gate also passed one
compile-fail doctest, warning-denied build/lint/docs, both dependency graphs,
the 22-case offline official-libmseed verifier, 23,417 deterministic fuzz-smoke
executions over 95 synthetic files, spelling, Actions lint, and TOML format.

## Registered slices

| Slice | Expected behavior | Result |
|---|---|---|
| Epoch start exactly equals record start | admit | pass |
| Exclusive epoch end exactly equals expected next-sample time | admit | pass |
| Record overlaps but is not wholly contained by an epoch | fail closed as crossing | pass |
| No canonical source epoch | fail closed as missing | pass |
| More than one covering snapshot epoch | fail closed as ambiguous | pass |
| Sample-rate difference within `1e-9` relative tolerance | admit | pass |
| Sample-rate difference beyond tolerance | fail closed | pass |
| Capture sequence versus SeedLink sequence disagreement | fail before metadata join | pass |
| Configured subscription station versus decoded station disagreement | fail before metadata join | pass |
| v4 wire station versus decoded station disagreement | fail before metadata join | pass |
| `M/S**2`, `M/S`, `M` to `COUNTS` | typed scalar series | pass |
| Unknown input unit or non-count output | preserve digital samples; explicit non-physical state | pass |
| Admitted pressure unit | preserve digital samples; unsupported physical dimension | pass |
| Missing response/sensitivity | preserve digital samples; explicit non-physical state | pass |
| Zero/non-finite sensitivity | reject at StationXML admission | pass |
| Finite input whose division overflows | preserve digital samples; explicit non-finite-output state | pass |
| Repeated normalization | identical object and canonical summary bytes | pass |
| CLI output | hashes/counts/state only; no sample values or exact metadata source URL | pass |

## Latency decomposition

Not measured. DP-6 remains insufficient. The tests establish bounded input
sizes and constant-memory epoch candidate resolution but make no ingestion,
normalization, throughput, allocation, CPU, or end-to-end latency claim.

## Calibration and sharpness

No probabilistic calibration or sharpness applies. Available physical values
are computed as exact admitted digital values divided by the positive finite
StationXML instrument sensitivity. The basis retains sensitivity value and
frequency, complete-response versus sensitivity-only support, response hash,
input/output units, and `response_removed = false`.

The result has an SI dimension but is not a passband-limited response-removed
or scientifically validated ground-motion series. Complete response presence
is retained for a later causal calibration milestone; it is not silently
applied here.

## Failures and counterexamples

- Missing, ambiguous, crossing, sample-rate-mismatched, or identity-
  inconsistent metadata produces a typed hard failure; there is no nearest-
  epoch, same-station, or alternative-snapshot fallback.
- Unsupported response/unit states do not discard or rewrite decoded digital
  samples. They produce structured non-physical reasons.
- A scalar division that would produce a non-finite value is downgraded without
  exposing a partial physical vector.
- The summary hashes decoded sample bits and physical-value bits separately,
  retains capture/miniSEED/metadata provenance, deliberately omits all sample
  values, and emits a hash rather than the exact metadata source URL.

## Comparison with baselines and prior candidate

The prior exact public candidate
`d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` had strict miniSEED and
StationXML admissions but no join, typed physical state, or product-reachable
normalization command. This milestone adds that boundary. No paired accuracy,
latency, resource, or scientific comparison was run, so no improvement claim
is made.

## Reference limitations

- All normalization cases are project-authored synthetic component evidence.
- Only a single-record, single-snapshot reference CLI path is product-
  reachable. `eewd` has no metadata registry, refresh, immutable metadata
  storage, or live streaming normalization integration.
- No three-component grouping, orientation transform, causal filter,
  resampling, clipping/stuck/spike detector, noise model, station eligibility,
  or health weighting exists.
- The `1e-9` sample-rate comparison tolerance is an engineering numeric-
  representation bound, not a calibrated clock-drift or resampling policy.
- Full StationXML XSD conformance and an independent physical-processing
  comparison remain absent.
- No R, S, or C scientific/operational gate is satisfied by this result.

## Resource regressions

Not measured. The admitted miniSEED record and original digital samples remain
owned unchanged; an available physical representation adds one bounded `f64`
vector with the same sample count. Epoch resolution allocates no candidate
collection. A registered workload benchmark remains required before any
resource or DP-6 claim.

## License/provenance/security changes

- No dependency, license, provider-terms, patent/FTO, model, coefficient,
  credential, privacy, or data-redistribution boundary changed.
- The product path operates only on a previously verified immutable capture
  and a caller-supplied local StationXML snapshot with explicit provider,
  endpoint, session, retrieval UTC, and HTTPS source provenance.
- CLI summaries never display raw or converted samples and emit a domain-
  separated source-URL hash rather than the exact URL.

## Verdict and next bounded action

**DP-2 and SC-WN-05 pass for the registered typed normalization boundary.**
Unknown or unsupported units/calibration cannot become physical measurements.

**DP-1 passes for this exact single-record product seam only.** Capture,
SeedLink, decoded waveform, canonical StationXML source, and complete epoch
interval identities are cross-checked with no registered substitution path.
Live metadata refresh/version selection and multi-channel continuity remain
insufficient.

**SC-WN-01 becomes partial.** Exact epoch/unit/response identity exists, but
three-component grouping, orientation transformation, causal response work,
and station health remain absent.

Next, build bounded three-component assembly and per-stream continuity state
using exact source/epoch identity, followed by explicit orientation,
missing-component, gap/overlap/late-record, and station-health reasons. Do not
begin detection or any interface before that dependency passes.
