# Benchmark report - causal canonical-component correlation v1

## Identity

- Date: 2026-08-14
- Gate IDs: SC-AD-12, SC-WN-01, SC-WN-03, SC-RS-01, and SC-RS-02;
  no R, S, or C gate
- Code commit/build provenance:
  `28acf652f32e2b0b168904df485197f7568185c9` on public-code `main`,
  pushed to `origin/main`; implementation commit
  `a53d38afe33cb50efbff3f5cc57facd96f9b0914`
- Candidate lineage: admitted waveform and StationXML epoch -> typed physical
  samples -> registered causal response correction -> stable causal resampling
  -> canonical `Z(up), N, E` -> separate observation-only component
  correlation product
- Observation identity:
  `eew-core/causal-centered-zero-lag-component-correlation/1`
- Analytical reference identity:
  `analytical-centered-pearson-correlation/1`
- Conceptual seismic-QC reference: EarthScope MUSTANG `cross_talk` public
  description; explicitly not an equivalence claim
- Schemas: `eew.component-coherence-basis-identity/1`,
  `eew.component-coherence-window.summary/1`,
  `eew.component-coherence.statistics/1`, and
  `eewctl.waveform.assemble/7`
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Learned models/training/calibration: none

## Registered observation contract

The analyzer accepts only an available canonical `Z(up), N, E` product. It
uses the exact canonical valid suffix and does not fall back to resampled,
corrected, sensitivity-scaled, or digital values. The default configuration
requires 32 valid vectors and retains at most 256 trailing vectors per exact
component group. It admits at most 1,024 tracked groups and 262,144 vectors in
one input; compiled ceilings are 65,536 retained vectors, 100,000 groups, and
1,048,576 input vectors.

For each retained causal window, the implementation subtracts each axis mean
and reports the three zero-lag correlation coefficients in fixed `Z-N`, `Z-E`,
and `N-E` order, plus squared coefficients and the maximum absolute
coefficient. Arithmetic is two-pass and scale-normalized per axis, with
compensated sums. The normalized centered-energy-per-sample floor is
`4096 * f64::EPSILON^2`; it is a numerical-degeneracy guard, not a physical
amplitude or signal-to-noise threshold. Coefficients outside `[-1, 1]` by no
more than `1e-12` are clamped as roundoff; larger excursions are hard errors.

The product is centered, zero-lag, causal, and has zero lookahead. It is not
spectral coherence, event selected, a health classifier, or an EarthScope
MUSTANG `cross_talk` reproduction. The only available-product recommendation
is `observation_only_no_automatic_weight_change`; unavailable products emit
`unavailable_no_inference`. No numeric station weight or eligibility change is
emitted.

Rolling state crosses windows only when canonical basis, UTC grid, and time
continuity agree. Upstream resampling resets, basis changes, grid gaps,
invalid prefixes after prior valid state, upstream orientation unavailability,
windows without valid samples, and explicit analyzer reset are visible. State
and exact contributing segment lineage are bounded. Group/input overload and
allocation failures are transactional; a rejected input restores prior state
and counters except for the overload-rejection count.

Summaries retain the orientation product, exact basis and contributing segment
hashes, included sample ranges, analysis time/rate/duration, reset reasons,
availability, and bounded statistics. They do not serialize canonical sample
values. Original records and every earlier derived representation remain
separately retained and unchanged.

## Workload and hardware

- Analytical proportional case: 64 vectors with affine positive and negative
  scale changes, expected correlations `+1`, `-1`, and `-1`
- Analytical orthogonal case: 64 uniformly sampled sine, cosine, and doubled-
  frequency sine vectors at amplitude `1e-200`, expected zero correlation
- End-to-end product case: 160-sample project-authored three-axis signals
  passed through component assembly, health, response correction, resampling,
  canonical orientation, and correlation
- Split/one-shot case: two contiguous 96-sample input windows compared with one
  192-sample input under a 55-vector trailing correlation window, including
  partial first-segment eviction
- Failure corpus: incomplete upstream orientation, no valid samples, constant
  axis, non-finite axis, gap, explicit reset, orientation-basis change, tracked-
  group overload, input-vector overload, rollback, and recovery
- CPU/GPU/RAM/OS: Windows x86_64 MSVC host; CPU, RSS, throughput, and allocation
  peaks were not measured; no GPU
- Clock synchronization and uncertainty: no clock or latency measurement
- Provider/station exposure: none; no provider-derived waveform or metadata

## Registered commands

```text
cargo test -p eew-core component_coherence --no-fail-fast
cargo test -p eewctl --no-fail-fast
cargo clippy -p eew-core -p eewctl --all-targets --all-features -- -D warnings
cargo xtask ci
cargo xtask completion-status --json
```

## Primary results

| Metric | Registered threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| Affine scale/sign/offset analytical correlation error | <= 5.0e-13 | not retained | not applicable | 64 vectors, 3 pairs | pass |
| Tiny-amplitude orthogonal-tone absolute correlation | <= 5.0e-15 | not retained | not applicable | 64 vectors, 3 pairs | pass |
| Split-window versus one-shot coefficient difference | <= 2.0e-12 | not retained | not applicable | 55 retained vectors, 3 pairs | pass |
| Focused component-correlation cases | 8/8 | 8/8 | not applicable | registered synthetic/fault cases | pass |
| `eew-core` unit cases | all | 92/92 | not applicable | local test binary | pass |
| `eewctl` cases | all | 8/8 | not applicable | local CLI tests | pass |
| Full repository nextest cases | all, zero skipped | 408/408, zero skipped | not applicable | complete local gate | pass |
| Hosted exact-commit jobs | start and execute | 0/12 started | not applicable | run `31827891057` | externally blocked |

The full gate also passed one compile-fail doctest, the required 22-case
offline official-libmseed differential verifier, warning-denied formatting,
build, Clippy, and Rustdoc, both dependency-policy graphs, 23,417 deterministic
fuzz-smoke executions over 95 synthetic files, spelling, Actions lint, and
TOML formatting.

The exact hosted run is
`https://github.com/wellivea1/seismic-code/actions/runs/31827891057`.
All 12 jobs contain zero steps and no assigned runner. GitHub annotated job
`94856300900` that recent account payments failed or the spending limit must
be increased. This is an external account-state refusal, not a code verdict
and not cross-platform evidence.

## Registered slices and failure modes

The registered cases cover:

- exact centered `Z-N`, `Z-E`, and `N-E` pair ordering;
- positive, negative, scale, and offset invariance;
- analytically orthogonal phase/frequency relationships;
- near-zero physical amplitude without an absolute amplitude cutoff;
- constant-axis and non-finite-input failure;
- current-window validity, explicit minimum-history warmup, and no-valid input;
- rolling state across a contiguous packet split;
- partial trailing-window eviction with exact contributing segment slices;
- split-window agreement with one-shot analysis;
- upstream orientation unavailability without fallback;
- upstream gap, grid, basis, and explicit analyzer resets;
- tracked-group and input-vector bounds, rollback, overload counts, and
  recovery;
- deterministic repeated output, basis/input/observation hashes, and fixed-
  size value-free serialization;
- product reachability through optional `--component-coherence`, which
  requires `--orient-zne`; and
- explicit observation-only/no-automatic-weight recommendation.

## Baseline comparison and claim boundary

The immediate parent candidate
`bbcd6783a4b8378bf5324fde9d084a2e227cecc9` produced canonical component
vectors but no component-relationship observation. The new candidate adds a
separately typed bounded rolling observation without changing any upstream
representation or station eligibility. A direct analytical centered-correlation
calculation is the simple reference; split streaming output agrees with the
one-shot reference within the registered synthetic tolerance.

This is a capability and engineering-invariant result. It is not a paired
station-health, physical-accuracy, warning-time, latency, resource,
reliability, calibration, or scientific-improvement claim.

## Reference limitations and protected outcomes

- Evidence is synthetic/component-only on one Windows target and a small set
  of exact signals. No representative natural record was evaluated.
- A high correlation can arise from true ground motion, installation geometry,
  preprocessing, shared noise, or instrumental cross-talk. This component
  observation cannot distinguish those causes.
- The EarthScope MUSTANG public description uses selected earthquake windows;
  this implementation uses a caller-owned causal trailing window. No service
  output, provider data, or implementation was copied, and equivalence is not
  claimed.
- No lagged, frequency-domain, polarization, event-selected, or continuous-
  day comparison exists. The term `coherence` in the component name does not
  mean spectral coherence.
- The fixed sample-count window has rate-dependent wall-clock duration. No
  region, station class, instrument, magnitude, phase, or noise calibration
  selected the 32/256 defaults or any decision threshold.
- Numerically constant axes are unavailable; the energy floor is not an SNR,
  clipping, sensor-health, or physical-amplitude criterion.
- Orientation measurement uncertainty is still unavailable upstream and is
  not inferred as zero.
- No station/provider aggregation, common-mode dependency model, durable
  export, dashboard, paging, or station-weight consumer exists.
- No hosted cross-platform numeric evidence, processing latency, throughput,
  memory, or long-run state exposure was measured.
- `eewctl` remains an offline reference path; `eewd` has no live metadata,
  correction, resampling, orientation, or correlation pipeline.
- Structured errors exist for allocation, time/sample/counter arithmetic,
  summary mismatch, and correlation bounds, but deterministic tests cannot
  inject allocator failure or counter overflow.

## Resource regressions

No resource benchmark was registered or run, so resource regression is
**insufficient evidence**. Bounded state, zero lookahead, transactional
overload tests, and fixed-size value-free summaries are engineering invariants
only. No resource improvement is claimed.

## License, provenance, patent, privacy, and security changes

- The implementation and all signals, fixtures, and tests are project-authored.
- EarthScope MUSTANG public documentation is a conceptual technical reference.
  No documentation text, source, binary, metric output, waveform, metadata, or
  provider-derived payload was copied into the corpus.
- No Cargo or Python dependency, FFI, network call, credential, model,
  coefficient package, provider data, redistribution right, provider term,
  patent/FTO, privacy, signing, or deployment boundary changed.
- Both Cargo dependency-policy graphs pass with existing non-failing duplicate
  and unmatched-exception warnings only.

## Technical reference

- EarthScope MUSTANG `cross_talk` metric description:
  `https://service.earthscope.org/mustang/metrics/docs/1/desc/cross_talk/`

## Verdict and next bounded action

The causal canonical-component correlation engineering boundary passes for
the registered class-5/6 cases. SC-AD-12, SC-WN-01, SC-WN-03, SC-RS-01, and
SC-RS-02 remain partial. No R, S, or C gate changed.

Continue Iteration 3 / Phase E with the smallest separately typed bounded
station/provider aggregation and common-mode dependency observation over the
existing explicit channel, component, and correlation health products. Freeze
identity, causal window, missing/excluded exposure, reset, overload,
disagreement, provenance, and no-calibrated-weight semantics before
implementation. Do not infer a station-independent fault from correlated
channels, emit a numeric weight, or begin detection/picking from this
synthetic component result.
