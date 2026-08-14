# Benchmark report - metadata-derived canonical orientation v1

## Identity

- Date: 2026-08-14
- Gate IDs: SC-RA-08, SC-WN-01, and SC-RS-01; no R, S, or C gate
- Code commit/build provenance:
  `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: admitted StationXML orientation metadata -> typed physical
  samples -> registered causal response correction -> stable causal resampling
  -> separate canonical `Z(up), N, E` representation
- Orientation identity:
  `eew-core/stationxml-direction-cosine-zne/1`
- Analytical reference identity:
  `closed-form-3x3-direction-cosine-inversion/1`
- Metadata convention: FDSN StationXML azimuth clockwise from true north and
  dip positive down
- Schemas: `eew.canonical-orientation.design/1`,
  `eew.canonical-orientation-component-window.summary/1`,
  `eew.canonical-orientation.statistics/1`, and
  `eewctl.waveform.assemble/6`
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Learned models/training/calibration: none

## Registered orientation contract

The first boundary accepts exactly three complete, separately typed causal-
resampled components. It deterministically sorts the sensor rows by canonical
source identity, but retains each channel label only as provenance. Labels do
not determine direction and cannot provide a fallback. The sole direction
inputs are admitted StationXML azimuth and dip values from the exact retained
metadata epochs.

The canonical vector is ordered `Z(up), N, E`. For StationXML azimuth `a` and
dip `d`, one sensor direction row is:

```text
[-sin(d), cos(d) * cos(a), cos(d) * sin(a)]
```

The implementation applies a closed-form 3-by-3 inverse. The default
engineering admission limits require absolute determinant at least `0.1`,
infinity-norm condition number at most `10`, and normalized reconstruction
residual at most `1e-12`. Direction cosines within `1e-15` of zero or unit
magnitude are snapped deterministically. Output sign is positive up, geographic
true north, and east. Input-row handedness is retained rather than silently
changed.

The transform is pointwise, stateless, causal, and has zero lookahead. The
default per-axis capacity inherits the admitted miniSEED sample ceiling; the
compiled orientation ceiling is 1,048,576 samples per axis. Input components
must agree exactly on station position admission, StationXML snapshot, physical
unit, target rate, output start/end/count, resampling design and grid semantics,
response-correction configuration, and response-removal state. Their validity
is the exact intersection of the three causal validity boundaries.

Missing or duplicate components, unavailable resampling, non-response-removed
input, position/snapshot/unit/rate/grid/count/design/config mismatches, invalid
azimuth or dip, singular or ill-conditioned geometry, and non-finite geometry
produce explicit unavailable states. Broken summary/basis lineage, capacity,
non-finite sample arithmetic, residual, arithmetic-overflow, and counter errors
are hard transactional failures. No unavailable state falls back to unrotated
values while claiming canonical axes. Every earlier representation remains
separately retained and unchanged.

The admitted StationXML model currently does not retain optional azimuth/dip
measurement-error attributes. Every design therefore reports metadata
orientation uncertainty as unavailable for that exact reason; it does not
claim zero uncertainty.

## Workload and hardware

- Corpus: project-authored identity, horizontal rotation, oblique triad,
  permutation/sign, impulse, vector-norm, invalid-geometry, incomplete,
  duplicate, asymmetric-validity, gap/reset, non-finite, and capacity cases
- End-to-end product corpus: 80-sample three-axis synthetic canonical series
  passed through component assembly, health, passband, response correction,
  resampling, and orientation
- Input ordering: deterministic canonical-source sort, including deliberately
  non-semantic numeric channel labels
- Streaming/reset case: two complete windows separated by a three-channel gap
  and upstream reset
- Reference: analytical direction-cosine forward model and closed-form inverse;
  no runtime external reference library
- CPU/GPU/RAM/OS: Windows x86_64 MSVC host; CPU, RSS, throughput, and allocation
  peaks were not measured; no GPU
- Clock synchronization and uncertainty: no clock or latency measurement
- Provider/station exposure: none; no provider-derived waveform or metadata

## Registered commands

```text
cargo test -p eew-core --no-fail-fast
cargo test -p eewctl --no-fail-fast
cargo clippy -p eew-core --all-targets --all-features -- -D warnings
cargo clippy -p eewctl --all-targets --all-features -- -D warnings
cargo xtask ci
cargo xtask completion-status --json
```

## Primary results

| Metric | Registered threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| Identity-axis transform | exact | exact | not applicable | analytical triad | pass |
| Horizontal/oblique vector maximum absolute error | <= 2.0e-14 | not retained | not applicable | analytical vectors | pass |
| Orthogonal vector-norm absolute error | <= 5.0e-14 | not retained | not applicable | analytical vectors | pass |
| End-to-end horizontal/oblique product maximum absolute error | <= 2.0e-12 | not retained | not applicable | 2 x 80 vectors x 3 axes | pass |
| Normalized solve reconstruction residual | <= 1.0e-12 | checked per vector | not applicable | every emitted vector | pass |
| Focused canonical-orientation cases | 7/7 | 7/7 | not applicable | registered synthetic/fault cases | pass |
| `eew-core` unit cases | all | 84/84 | not applicable | local test binary | pass |
| `eewctl` cases | all | 8/8 | not applicable | local CLI tests | pass |
| Full repository nextest cases | all, zero skipped | 400/400, zero skipped | not applicable | complete local gate | pass |
| Hosted exact-commit jobs | start and execute | 0/12 started | not applicable | run `31823535606` | externally blocked |

The full gate also passed one compile-fail doctest, the required 22-case
offline official-libmseed differential verifier, warning-denied formatting,
build, Clippy, and Rustdoc, both dependency-policy graphs, 23,417 deterministic
fuzz-smoke executions over 95 synthetic files, spelling, Actions lint, and TOML
formatting.

The exact hosted run is
`https://github.com/wellivea1/seismic-code/actions/runs/31823535606`.
All 12 jobs contain zero steps. GitHub annotated job `94842190859` that recent
account payments failed or the spending limit must be increased. This is an
external account-state refusal, not a code verdict and not cross-platform
evidence.

## Registered slices and failure modes

The registered cases cover:

- exact identity axes and positive-up sign;
- horizontal rotation and an oblique triad;
- input permutation, sign, impulse, and orthogonal vector norm;
- channel labels that are retained but not used for direction;
- exact output timestamps, sample count, unit, rate, grid, group delay, and
  response-removal lineage;
- exact intersection of asymmetric causal validity;
- missing and duplicate components;
- invalid azimuth/dip and near-singular geometry;
- unavailable upstream input and no fallback;
- non-finite sensor input failure;
- per-axis capacity failure, transactional rollback, and recovery;
- three-channel gap/reset visibility and later recovery;
- deterministic repeated output and geometry/value hashes;
- product reachability through optional `--orient-zne`, which requires
  `--resample-hz`; and
- fixed-size value-free product serialization.

## Baseline comparison and claim boundary

The immediate parent `02058bac2c52173b7f1946801bd906fe0613b33c` produced
separately typed resampled component values but no canonical-axis product. The
new candidate adds a bounded metadata-derived transform without changing any
earlier representation. Identity-oriented input is the simple baseline;
horizontal and oblique sensor representations match that baseline within the
registered synthetic tolerance.

This is a capability and engineering-invariant result. It is not a paired
physical-accuracy, warning-time, latency, resource, reliability, calibration,
or scientific-improvement claim.

## Reference limitations and protected outcomes

- Evidence is synthetic/component-only on one Windows target and a small set of
  exact geometries.
- No legally reusable representative natural record or surveyed orientation
  uncertainty was evaluated. Natural-record and real-metadata equivalence are
  **insufficient evidence**, and no scientific threshold or gate changed.
- StationXML azimuth/dip measurement-error attributes are not retained by the
  current admission representation, so uncertainty propagation is unavailable.
- The determinant, condition-number, residual, and snap limits are engineering
  bounds, not region/instrument calibration.
- Exact station-coordinate compatibility currently depends on the upstream
  assembler's exact position comparison and structured quality reason.
- The upstream component assembler may classify an oblique triad as ineligible
  under its earlier geometry policy even when this independently typed
  orientation solve is numerically admissible. Both outcomes remain visible;
  orientation does not rewrite the earlier eligibility result.
- No hosted cross-platform numeric evidence, processing latency, throughput,
  memory, representative waveform accuracy, or downstream scientific behavior
  was measured.
- `eewctl` remains an offline reference path; `eewd` has no live metadata,
  correction, resampling, orientation, or station-health pipeline.
- Structured unavailable/error variants exist for position, snapshot, unit,
  rate, grid, count, design, correction-configuration, non-finite output, and
  solve-residual faults, but the seven focused cases do not independently
  inject every one of those variants.

## Resource regressions

No resource benchmark was registered or run, so resource regression is
**insufficient evidence**. Bounded sample capacity, zero retained cross-window
transform state, deterministic output, and atomic failure tests are engineering
invariants only. No resource improvement is claimed.

## License, provenance, patent, privacy, and security changes

- The implementation and all fixture metadata, signals, and tests are project-
  authored.
- The FDSN StationXML reference is an external public technical standard. No
  documentation text, schema, waveform, or provider-derived payload was copied
  into the test corpus.
- No Cargo or Python dependency, FFI, network call, credential, model,
  coefficient package, provider data, redistribution right, provider term,
  patent/FTO, privacy, signing, or deployment boundary changed.
- Both Cargo dependency-policy graphs pass with existing non-failing duplicate
  and unmatched-exception warnings only.

## Technical reference

- FDSN StationXML channel azimuth/dip convention:
  `https://docs.fdsn.org/projects/stationxml/en/latest/reference.html`

## Verdict and next bounded action

The metadata-derived canonical-orientation engineering boundary passes for the
registered class-5/6 cases. SC-RA-08, SC-WN-01, and SC-RS-01 remain partial.
No R, S, or C gate changed.

Continue Phase E with a separately typed, causal, bounded component-coherence
observation over available canonical Z/N/E samples. Freeze its observation
window, valid-sample intersection, numerical safeguards, warmup/reset/
unavailability, value-free lineage, categorical station-health recommendation,
and synthetic comparison before implementation. Do not infer a calibrated
numeric station weight or begin detection/picking from this component result.
