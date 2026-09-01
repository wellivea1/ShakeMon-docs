# ADR-0080 — Use a qualified count-domain passband for first detector development

- Status: accepted
- Date: 2026-09-01
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, Lane S1/S2, DSP Gate A, C1,
  ADR-0044, ADR-0075–0079, EXP-0012–0017, R3, R15, R19, SC-WN-01,
  SC-WN-02, SC-SP-01, SC-RS-01, SC-RS-09
- Supersedes: ADR-0076 for future first-detector development only. Every prior
  experiment, artifact, report, and verdict remains immutable.

## Context

The first transparent detector remains implemented with unselected thresholds,
but real-data tuning and selection are blocked until its consumed representation
passes DSP Gate A/C1. ADR-0075 selected scalar-sensitivity-normalized native
vertical passband values. ADR-0076 corrected that path to preserve GSC
acceleration and PASC velocity as separate typed quantities.

That decision has not produced a qualifying natural representation:

- EXP-0012 stopped on its frozen cross-unit contract;
- EXP-0013 completed and failed every registered natural numerical condition on
  both typed streams;
- EXP-0014 stopped before amplitudes because its preregistered raw profiles did
  not match the development records;
- EXP-0015 and EXP-0016 then discovered and publicly qualified all six exact raw
  profiles without making a natural-signal claim; and
- EXP-0017 reached both stream metrics only after two invalid engineering
  attempts, but its required diagnostics exceeded the immutable artifact cap.
  Atomic cleanup left no emitted metric, numerical verdict, or review, so C1 is
  terminal `insufficient_evidence` for that lineage.

The accepted planning assumption that scalar-sensitivity-normalized physical
values are the smallest necessary first-detector input is therefore no longer a
useful dependency. Document 10 requires Gate A for the representation actually
consumed by the first detector; it does not require detector development to wait
for ground-motion-grade calibration. ADR-0044's recursive STA/LTA candidate is
station-local and scale-invariant. Its threshold remains `Unselected`; it does
not need absolute physical amplitude or cross-station amplitude comparability.

Filtered raw counts were retained as a rollback candidate in ADR-0076. Its
recorded disadvantages were loss of unit/sensitivity lineage and opaque behavior
at gain or metadata changes. Those are provenance and reset problems, not a
requirement to divide the samples. The existing normalized record already
retains exact digital samples, metadata epoch, declared units, sensitivity,
response identity, timing, and raw-record/source-sample lineage independently.
A count-domain path can preserve and enforce all of them while leaving the
sample values unscaled.

This decision is required before another private attempt. Retrying EXP-0017,
raising its cap, narrowing its streams, changing its review artifacts, or using
its unobserved in-memory outcome would be post-result churn and is prohibited.

## Decision drivers

- Scientific effect: qualify the smallest representation an explicitly scale-
  invariant station-local onset detector consumes, without claiming physical
  amplitude, cross-unit equivalence, or ground-motion readiness.
- Critical-path latency: retain native 100 Hz timing, zero lookahead, a fixed
  causal 0.5–20 Hz passband, and a 150-sample warmup.
- Reliability/failure containment: require exact raw profile and metadata
  identity, reset at every continuity/profile/epoch/gain boundary, and fail
  closed on unsupported or ambiguous input.
- Determinism/replay: preserve raw-record/source-sample ownership and require
  packetization, station-order, prefix, reset, replay, and restart invariance.
- Licensing/data/patent/FTO: reuse only the already authorized immutable SCEDC
  development objects under a fresh binding; publish no provider payload or
  reconstructive derivative; make no professional FTO conclusion.
- Security/privacy: keep every private input, path, value, metric, and review
  artifact outside Git under no-clobber and fixed byte/count caps.
- Operational cost and staffing: add one narrow Rust production component and
  public reference fixture; do not fork the decoder, capture stack, or broad
  detector-input pipeline.
- Migration/compatibility: preserve all physical-processing paths and released
  readers; add distinct count-domain identities and provenance rather than
  relabeling a physical frame.

## Options considered

### Option A — Retry EXP-0017 with smaller or fewer diagnostics

This could expose its in-memory numerical result, but the diagnostic cap and
review selection were immutable. Changing them after the private resource
outcome would be a same-lineage relaxation rather than a new scientific
strategy. Rejected.

### Option B — Repeat the typed physical representation on another corpus

Additional natural records might be useful later, but no current power,
rights, or domain-gap calculation justifies expansion. A new corpus would not
remove the dependency on scalar physical equivalence and would risk searching
for a favorable development slice. Rejected for this milestone.

### Option C — Qualified filtered digital counts with complete metadata lineage

Start from exact admitted integers, retain the exact qualified miniSEED profile
and StationXML epoch/sensitivity/unit/response lineage, cast counts to `float64`,
and run the existing causal native-rate passband without sensitivity division.
Reset all detector-conditioning state at any continuity, profile, metadata
epoch, declared unit, sensitivity, or response change. Label the output digital
counts, not a physical quantity. Selected.

### Option D — Gate the recursive STA/LTA characteristic function directly

This would combine representation validation with a detector algorithm and its
window/noise-state choices. It would make a Gate-A pass look like detector
selection and could contaminate later threshold development. Keep the
characteristic function behind its own unselected detector candidate. Rejected.

### Option E — Wait for ground-motion-grade physical processing

Full response, three-component orientation, strong-motion calibration, and
ground-motion products remain necessary later. They are not required by a
scale-invariant first onset detector and would keep unrelated future scope on
the critical path. Rejected.

## Decision

Select Option C and preregister EXP-0018 before implementation or private
access.

The development population remains both exact preselected streams across the
five existing development days; neither station or instrument family may be
dropped:

```text
CI.GSC.--.HNZ  strong-motion vertical  declared M/S**2 → COUNTS  native 100 Hz
CI.PASC.00.HHZ broadband vertical      declared M/S    → COUNTS  native 100 Hz
```

Every private raw record must first match one of the six EXP-0016-qualified
miniSEED profiles and its observed secondary domain. For each exact stream,
metadata epoch, profile, and uninterrupted segment, the consumed representation
is:

```text
exact admitted integer source sample
→ retain exact profile, time, metadata epoch, unit, sensitivity, and response provenance
→ cast the integer to float64 digital counts without sensitivity division
→ second-order 0.5 Hz causal Butterworth high-pass
→ second-order 20 Hz causal Butterworth low-pass
→ native 100 Hz qualified count-domain vertical detector input
```

The two sections use direct-form-II-transposed zero state initially and after
every visible gap, overlap, discontinuity, profile change, metadata epoch
change, unit change, sensitivity change, response change, or explicit reset. A
sample becomes eligible after 150 samples in one uninterrupted state lineage.
Lookahead is zero.

Every frame records `digital_counts`, `sensitivity_applied = false`,
`response_removed = false`, the original declared input/output units, exact
sensitivity value and anchor frequency, metadata/response hashes, profile ID,
raw-record/source-sample ownership, filter identity, reset lineage, validity,
and timing. A metadata or gain change is therefore explicit and state-breaking
even though it is not applied numerically. Missing, invalid, ambiguous, or
unsupported metadata remains unavailable; counts are not a fallback around a
failed admission.

No mean removal, taper, response inverse, water level, integration,
differentiation, sensitivity scaling, unit conversion, resampling,
interpolation, orientation, fitted shift, timestamp relabeling, cross-station
state, value-selected exclusion, or hidden delay is permitted.

EXP-0018 must provide a product-reachable Rust frame consumed through a narrow
station adapter seam, not only an offline exporter. It may factor the existing
qualified decoder, normalized-record digital samples, causal passband, health,
and provenance code. It may not create a second decoder, capture path, generic
DSP framework, or Python runtime dependency.

The independent reference begins from the exact production-admitted integers
and times only after public qualification proves the exact six raw profiles. It
independently parses StationXML for identity/provenance, casts integers to
NumPy `float64`, designs the frozen SciPy SOS sections, and runs continuous
causal state per exact reset lineage. It never uses production filtered values,
coefficients, residuals, metrics, or private miniSEED as expected values.

The natural comparison remains per stream. Cross-stream amplitude pooling is
forbidden. Passing qualifies only implementation equivalence for the exact
qualified digital-count passband representation. It does not show that the
band, detector, threshold, or station set is accurate or optimal.

### Bounded physical-review contract

The new registration must replace EXP-0017's occurrence-unbounded plot family
with a fixed, value-independent review contract:

- retain machine-readable topology and counts for every reset and recovery;
- select plots from the independent reference, never candidate disagreement;
- cover quiet, noisy, all three predeclared catalog contexts, both instrument
  families, at least one impulsive and one emergent arrival or explicit
  `insufficient_evidence`, every observed profile, and one representative plus
  first recovery for each distinct reset class;
- emit at most 32 candidate-name-blinded 960-by-720 indexed-color PNGs;
- cap each PNG at 1,048,576 bytes and all diagnostic PNGs at 33,554,432 bytes;
- reserve 1,048,576 bytes for the aggregate result and keep the unchanged
  134,217,728-byte total private-artifact cap; and
- pass a public worst-case artifact-count and high-entropy raster bound before
  any execution binding.

A complete review still requires an actual blinded human reviewer. An
unavailable required morphology or review class is `insufficient_evidence`.
An automated or model-generated judgment is not a human review.

## Consequences

### Positive

- The first detector's Gate-A dependency no longer waits on absolute physical
  calibration it does not consume.
- Exact units, sensitivity, response, gain changes, epochs, and raw ownership
  remain visible and fail closed; filtered counts are not an opaque fallback.
- The representation is station-local, causal, bounded, scale-compatible with
  recursive STA/LTA, and independent of cross-unit amplitude comparison.
- The review artifact count and bytes become public worst-case invariants rather
  than private-data-dependent occurrence counts.

### Negative

- Count-domain values are instrument-specific and cannot support magnitude,
  ground motion, intensity, cross-station amplitude comparison, or an absolute-
  amplitude detector feature.
- A second product-reachable detector-input representation must coexist with
  the broader physical pipeline, with explicit identities preventing silent
  interchange.
- Later detector candidates using physical values, horizontal components,
  another band/rate, or multi-station features require their own Gate-A scope.

### Unknown/residual risk

- Natural count-domain filtering may still expose numerical, topology, energy,
  or review failures.
- The public fixture may show that the proposed combined tolerance or diagnostic
  encoding is not portable before private access; that would require a new
  pre-access decision or registration, not a private retry.
- One station per instrument family remains development evidence only and
  cannot establish regional transfer or protected performance.
- A C1 pass would still leave threshold tuning, detector comparison, phase
  picking, latency utility, and protected Gate B entirely open.

## Validation and rollback

- Registered benchmark/gate: EXP-0018 qualified count-domain native-passband
  Gate A, evidence class 4 for the natural comparison and class 5/6 for public
  authored and fault-injection evidence.
- Success criterion: both exact streams and all six profiles map once; the
  product-reachable Rust path and independent SciPy reference agree on time,
  profile/metadata/reset topology, coefficients, filtered count values, sample
  floor, registered metrics, and required human review under frozen caps; every
  engineering and repository gate passes.
- Failure/rollback trigger: any sufficient numerical miss is `fail`; missing
  identity, topology, energy, exposure, review, or power is
  `insufficient_evidence`; an unsupported profile/metadata state, forbidden
  transform, value-selected exclusion, cap breach, old derived artifact reuse,
  or pre-binding private access kills the attempt. Keep thresholds unselected
  and C1 closed.
- Compatibility plan: preserve all EXP-0012–0017 readers, artifacts, reports,
  and verdicts. Add distinct EXP-0018 frame, fixture, plan, production,
  evaluation, diagnostic, result, and binding identities. The physical
  detector-input and ground-motion paths retain their existing claims only.

## Provenance

- `planning/03-iterative-build-plan.md` sections 4 and 6;
- `planning/08-detection-and-phase-picking-evidence-plan.md` sections 4, 5,
  and 10;
- `planning/09-validation-datasets-and-corpus-plan.md` sections 8 and 13;
- `planning/10-independent-streaming-dsp-review-plan.md` sections 4–11;
- `planning/11-regional-statistical-power-and-latency-budget.md`;
- ADR-0044 and ADR-0075–0079;
- terminal EXP-0013 report SHA-256
  `f7b3e8f8e4343cb9b6810273ac1c5cdcd6976f43154d26b5e763fd2b484a069b`;
- terminal EXP-0017 report SHA-256
  `cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`;
- EarthScope libmseed 3.5.4, ObsPy 1.5.0, NumPy 2.5.2, and SciPy 1.18.0;
- SCEDC DOI `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`, and the
  retained development-only provider grant;
- public project code remains `GPL-3.0-only`; external tools and data retain
  their own terms. No professional patent/FTO conclusion is claimed.
