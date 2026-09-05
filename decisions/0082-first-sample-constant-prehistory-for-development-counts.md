# ADR-0082 — First-sample constant prehistory for development counts

- Status: accepted for implementation; Gate A promotion requires validation
- Date: 2026-09-05
- Decision owners: maintainer-directed completion campaign, Codex implementation
- Related iteration/gates/risks: iteration 3, DSP Gate A, reset transients
- Supersedes: ADR-0080's zero-state choice for new development conditioning only;
  its registered EXP-0018 path and all frozen evidence remain unchanged

## Context

The [development review](../evidence/reports/2026-09-05-qualified-count-development-gate-a.md)
found matching Rust/SciPy values but unresolved raw-offset transients. A constant
-5,000-count signal produces about +145 counts at the first eligible sample
after the current 150-sample warmup. Waiting for numerical equivalence cannot
resolve a shared initialization assumption. The representation remains native
100 Hz, vertical digital counts with the same causal 0.5–20 Hz passband.

## Decision drivers

- Scientific effect: remove an artifact caused solely by an arbitrary constant
  count offset without fitting onset data or choosing detector thresholds.
- Latency: consume no future samples, retain native timestamps and the existing
  150-sample eligibility warmup.
- Reliability: make every anchor and reset explicit, clear it on unavailable
  input, and preserve atomic rollback with the filter state.
- Determinism: constant translation, packetization, interleaving and prefix
  relationships must hold in the consumed count composition.
- Rights/privacy: reuse the already recorded development inputs and private
  artifact boundary; acquire no new data or rights.
- Cost: extend the existing bounded Rust component and independent reference;
  no new decoder, DSP framework or production Python dependency.
- Compatibility: retain zero-state v1 readers/execution and distinguish the new
  product, basis and development artifact identities.

## Options considered

1. **Lengthen warmup.** Simple, but the required duration depends on arbitrary
   offset and a selected residual threshold. It discards more input at frequent
   profile/reset boundaries and does not give constant-translation invariance.
2. **Initialize the SOS delay state at the first sample's constant steady
   state.** Causal and standard, but subtracting large terms inside recurrence
   introduces avoidable cancellation and coefficient-dependent rounding.
3. **Subtract the first observed integer of each state segment, then apply the
   unchanged zero-state recurrence.** Selected. This is equivalent in exact
   arithmetic to constant-prehistory initialization for the zero-DC-gain
   high-pass cascade. Exact i32 differences fit in f64, making arbitrary
   representable constant translations cancel before recurrence.
4. **Estimate a mean over a window or retain state across discontinuities.**
   Neither is justified here: the former adds observation delay/estimator choices,
   while the latter can bridge genuinely unknown metadata or sample histories.

## Decision

Add explicit `FirstSampleAnchor` conditioning to the existing count component.
For every new uninterrupted state lineage, retain its first count `a` and apply
the existing filter to `float64(x[n]) - float64(a)`. Keep `a` until a visible
reset/unavailable boundary. Record its exact count, raw-record SHA-256, source
sample index and timestamp in every available frame's input basis. The anchor
is an assumption of constant prehistory, not an estimated pre-event mean.

Use product identity `eew-core/qualified-count-detector-input/2` and anchor
identity `first_sample_constant_prehistory/1`. New development execution selects
this mode explicitly by its v2 artifact identity; v1 zero-state execution and
reading remain supported. The station adapter must carry the selected product
identity and refuse a frame inconsistent with its configured mode.

Keep the sample rate, passband, causal information budget, qualification rules,
reset reasons, raw counts/hashes and 150-sample warmup unchanged. Do not rescale
sensitivity, shift time, interpolate gaps, bridge metadata changes, or infer
physical amplitude. This decision does not select detector thresholds or claim
phase-pick/event performance.

## Consequences

Constant inputs become exactly zero before filtering; post-anchor changes and
onsets remain causal. Input beginning during an event, a clipped first sample,
or a noisy anchor still supplies uncertain prehistory. Warmup is retained and
this mode does not recover an onset that occurred before acquisition/restart.
An explicit restart begins new conditioning; reconstructing a previous stream
requires replay from a known prior boundary. No persisted filter checkpoint
format or seamless crash-resume claim is introduced.

## Validation and rollback

Before a new natural development run, check authored constant and translated
offset-plus-onset cases, reset/gap/profile/metadata behavior, exact time and
validity, partition/prefix/interleaving relationships, cold restart and replay,
and error rollback. Compare the new Rust recurrence to an independent SciPy
constant-prehistory SOS reference. Retain existing per-sample/stream numerical
thresholds for the natural comparison; do not select thresholds from its result.
Use the same retained main and supplemental windows with new outputs. Record
negative results and preserve the zero-state baseline. Any contradiction in
causality, provenance, invariants or reference agreement blocks promotion.

## Provenance

The independent initialization oracle uses SciPy 1.18.0
[sosfilt_zi](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.sosfilt_zi.html)
and its documented steady-state relationship, with
[lfilter_zi](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.lfilter_zi.html)
describing the transposed direct-form-II initialization. These are numerical
references, not evidence of earthquake detector accuracy. The equivalence and
tradeoffs above are this project's engineering interpretation. Existing
ADR-0031 input rights and ADR-0081 development rules continue to apply.
