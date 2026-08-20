# ADR-0038: Bounded full-response correction uses a validated causal equalizer

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0035,
  ADR-0037, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: the two-origin-zero/two-pole-only correction subset for newly
  admitted response families; its released reader and behavior remain supported

## Context

The production corrector admits only one analog family with two zeros at the
origin and two stable poles. The exact 2017 C0 development targets do not have
that shape. Their component-specific families are:

- `CI.GSC..HN[ENZ]`: 0 zeros / 4 poles, native acceleration;
- `CI.PASC.00.HHE` and `HHZ`: 4 zeros / 6 poles, native velocity; and
- `CI.PASC.00.HHN`: 2 zeros / 4 poles, native velocity.

All six exact epochs contain the same 65-tap digital FIR. ADR-0037 showed that
leaving that FIR in place fails the registered phase-dispersion and individual
delay-declaration limits. Seven of its 64 roots are outside the unit circle, so
an exact causal stable inverse is unavailable. A corrector that ignores the FIR,
uses a source/rate-neighboring epoch, evaluates the analog response as a digital
one, or silently changes velocity into acceleration would not close the actual
detector-input boundary.

Open development analysis used the six exact epoch-bound metadata profiles
before this decision. That analysis is permitted for design selection and found
a feasible bounded candidate; it is not protected or prospective confirmation.
The scientific limits remain the limits frozen in ADR-0035 before the exact
targets were measured. The candidate registry and kill criteria are frozen in
`evidence/experiments/EXP-0001-bounded-full-response-correction.md` before
production implementation.

## Decision drivers

- Scientific effect: the corrected series must match one declared causal
  passband response in the instrument's native physical quantity and retain a
  bounded amplitude/phase residual against the complete admitted response.
- Critical-path latency: no lookahead is permitted; the chosen seven-sample
  equalization delay and startup invalidity must be explicit and propagated.
- Reliability/failure containment: unsupported roots, stages, units, rates,
  numerics, resource use, transient behavior, or validation results must leave
  the channel unavailable rather than select a weaker correction.
- Determinism/replay: root ordering, cancellations, section pairing, least-
  squares construction, candidate order, validation grids, and coefficient
  hashes must be deterministic.
- Licensing/data/patent/FTO: coefficients are derived at admission from supplied
  StationXML; provider-derived roots or taps are not embedded in public source.
  The method uses standard filter-design and regularized least-squares methods;
  this is not a patent-clearance conclusion.
- Security/privacy: every metadata-derived loop, allocation, matrix, state map,
  and cache has a fixed cap. No waveform values enter filter design.
- Operational cost and staffing: one Rust runtime path and offline independent
  references are preferable to a Python sidecar or a provider-specific table.
- Migration/compatibility: this is a new versioned corrected representation.
  Prior schemas and the narrow released corrector remain readable; unsupported
  channels do not fall back to the old method under the new identity.

## Options considered

### Option A: leave the digital chain in place

This preserves the existing narrow analog inverse, but the exact chain already
fails ADR-0035 on 7.027870 ms sampled group-delay spread and a 0.965896 ms
stage-delay disagreement. It cannot admit the selected target epochs. Rejected.

### Option B: exact causal inversion

An exact inverse places poles at the FIR's seven outside-unit-circle zeros and is
unstable. Reflecting roots, deleting phase, or clipping gain would create a new
response without an explicit objective or error bound. Rejected.

### Option C: noncausal frequency-domain deconvolution

An offline tapered or water-level deconvolution is useful as an independent
reference, but it needs future samples and has different edge and regularization
semantics. It cannot be the causal detector-input representation. Rejected for
production; retained as an offline comparator.

### Option D: stable rational base plus a validated FIR residual

Build a stable causal rational correction from the admitted analog roots and a
common target passband, then fit a short real FIR against the directly evaluated
analog and digital response. Admit the candidate only when dense independent
validation, gain, state, transient, and resource checks pass. Selected.

### Option E: move or omit low-frequency sensor zeros

Moving the PASC non-origin zeros away from their declared values shortens the
inverse pole time constants, but 33- and 65-tap residuals then fail the registered
phase bound. Omitting them is worse. Rejected; declared roots remain exact.

## Decision

### 1. Supported input and output contract

1. The input is the existing finite, positive-sensitivity-scaled physical
   series. The output retains the stage-1 native quantity and unit: GSC remains
   `M/S**2`; PASC remains `M/S`. No differentiation, integration, or implicit
   cross-quantity conversion is performed.
2. The selected analog stage must be `LAPLACE (RADIANS/SECOND)` and one of the
   registered cardinality families `0/4`, `2/4`, or `4/6`. Poles must be strictly
   left-half-plane. Zeros must be at the origin or strictly left-half-plane.
   A coordinate is treated as zero only when its absolute value is at most
   `1e-12 * max(1, root magnitude)`. Non-real roots require one unambiguous
   conjugate partner within `1e-10 * max(1, root magnitude)`. Right-half-plane,
   non-origin imaginary-axis, nonconjugate, non-finite, or out-of-cap roots are
   typed refusals; repeated real roots and repeated complete conjugate pairs are
   allowed and retained.
3. The sensitivity frequency must be finite, positive, inside the configured
   correction band, and below Nyquist. Exact source, epoch, snapshot, response,
   stage, rate, unit, sensitivity, and coefficient lineage from ADR-0037 is
   retained.
4. The post-sensor response uses only the bounded declared digital families and
   rate composition admitted by ADR-0037. A digital pole-zero stage, analog
   coefficient stage, missing rate, incomplete stage, or over-limit chain stays
   unavailable.

### 2. Declared target and rational base

5. The target is a cascade of a fourth-order digital Butterworth high-pass at
   the configured low corner and a fourth-order digital Butterworth low-pass at
   the configured high corner. Both are designed for the admitted sample rate
   and represented as second-order sections. This order supplies the exact
   `z=+1` and `z=-1` zeros needed to remove cancellable bilinear-transform poles
   while keeping the supported inverse proper.
6. The analog stage is transformed with the bilinear/Tustin mapping without
   prewarping. This transformed stage is only a stable rational initializer; it
   is never used as the evidence oracle for the StationXML analog response.
7. The initializer composes `target / transformed_analog`. Exact mapped origin
   poles are cancelled only against target zeros at `z=+1`; exact degree-fill
   poles are cancelled only against target zeros at `z=-1`. No approximate root
   cancellation is permitted. Remaining roots are paired deterministically into
   real direct-form-II-transposed second-order sections, with at most five
   sections for the selected families.
8. A positive scalar anchors the magnitude of the complete admitted
   analog-plus-digital response and rational base to the target magnitude at the
   declared sensitivity frequency. Phase is not discarded or re-anchored.

### 3. Bounded residual fit and selection

9. The evidence response is evaluated directly as
   `A(j 2 pi f) * D(exp(j 2 pi f / Fs))`, using the admitted StationXML
   normalization, exact expanded digital coefficients, declared stage rates,
   and sensitivity anchor. This direct response, not the bilinear initializer,
   defines every fitted and reported error.
10. A real causal FIR residual is fitted on 4,097 endpoint-inclusive uniformly
    spaced frequencies over the exact configured band. For a tap vector `e`,
    the complex least-squares target is the declared Butterworth response times
    `exp(-j omega 7)`. Real and imaginary rows are stacked into one real normal
    system. Ridge is `lambda * max(diag(G)) * I` after sample-count normalization.
11. Candidate tap counts are tried in the fixed order `[9, 17, 33, 65]` and
    ridge values in the fixed strongest-to-weakest order
    `[2^-14, 2^-16, 2^-18, 2^-20, 2^-22, 2^-24, 2^-26]`. Cholesky pivots must be
    finite, positive, and at least `2^-40` times the largest diagonal scale.
    The first passing candidate is selected; there is no outcome-dependent
    search outside this registry.
12. Selection uses guard limits equal to half the unchanged ADR-0035 limits:
    maximum magnitude error at most 1.0%, trapezoidal RMS magnitude error at
    most 0.5%, residual group-delay spread at most 0.25 ms, and mean delay error
    around seven samples at most 0.5 ms. The residual FIR must also have sampled
    maximum gain at most 4 and tap L1 norm at most 8.
13. Final validation uses a 16,385-point endpoint-inclusive grid plus the nested
    4,097-point grid. Fine/coarse changes must be at most `1e-6` amplitude
    fraction and `1e-6` seconds for delay quantities. The observed resolution
    delta is added conservatively to every applicable guard and ADR-0035 check.
    Extrema remain sampled estimates, not claimed continuous-domain extrema.
14. The selected equalization delay is seven input samples. The summary retains
    that delay, the cumulative declared StationXML correction already applied to
    time tags, and `7 / Fs - declared_correction` as the signed known residual
    signal delay. It does not describe the Butterworth target's frequency-
    dependent phase as a constant delay.

### 4. Streaming, transient, resource, and cache behavior

15. Runtime filtering has zero lookahead. It applies the rational SOS cascade
    and the selected residual FIR with per-stream state. Corrected output remains
    invalid until the greatest of the caller warmup, complete FIR history, and a
    30-second correction startup interval has elapsed.
16. The selected design must also pass bounded impulse, step, constant, and
    finite multi-tone transient checks. Over a maximum 262,144-sample impulse
    simulation, absolute tail mass after the 30-second startup must be no more
    than `1e-6` of total sampled absolute impulse mass, and the final 4,096-sample
    guard block must be no more than `1e-10`. These are explicitly sampled
    transient checks, not a proof for infinite time. Failure leaves the response
    unsupported.
17. Root, stage, coefficient, grid, matrix, tap, SOS, tracked-stream, sample,
    transient, and arithmetic caps are hard failures. No partial channel output
    or cache mutation is committed after a failed preflight.
18. A successful immutable design is reused while exact response lineage,
    sample rate, and correction configuration are unchanged. Gaps and explicit
    resets clear sample state but may retain that exact design. Response, epoch,
    rate, unit, sensitivity, or configuration changes reset state and require a
    newly validated design. Cache capacity is bounded by the configured tracked-
    stream limit and has deterministic refusal behavior.
19. Every coefficient set and configuration receives a content hash. Summaries
    version and retain the target identity, direct-response identity, root and
    stage lineage, SOS and residual-tap hashes, candidate parameters, validation
    metrics and deltas, gain/L1/transient bounds, warmup, equalization and known
    residual delays, reset reason, and availability verdict.
20. No fit failure falls back to sensitivity-only values, the old narrow
    corrector, a left-in-place digital chain, or an offline Python result. The
    channel is unavailable with a typed reason and original representations are
    preserved.

## Consequences

### Positive

- One deterministic causal design covers the three exact development response
  families without embedding provider-derived coefficients.
- Direct StationXML response evaluation corrects bilinear warping and the
  nonminimum-phase FIR only to a declared bounded approximation.
- Native acceleration and velocity remain separately typed and visible.
- Delay, startup invalidity, residual error, resource use, and every failure are
  explicit and product-reachable.

### Negative

- The target changes from the earlier second-order/second-order passband to a
  fourth-order/fourth-order response. Detector development must use and retain
  this new identity; results from the older representation are not interchangeable.
- The correction adds seven samples of fitted equalization delay. For the exact
  100 Hz targets and 41.407 ms declared correction, the known residual is
  28.593 ms before downstream resampling delay.
- New or reset streams are invalid for at least 30 seconds. This is material to
  restart and gap recovery and must remain visible in availability evidence.
- Design construction is substantially more expensive than applying a fixed
  two-section filter, so exact-key reuse and design-time resource measurement are
  required.

### Unknown/residual risk

- Dense sampled validation and sampled transient tails do not prove continuous-
  frequency extrema or infinite-time error bounds.
- The six exact profiles are open development evidence from two stations and one
  datalogger FIR family. They do not establish transfer, natural-event
  suitability, regional passband calibration, or operational reliability.
- A causal approximate inverse can alter onset morphology even when registered
  amplitude and group-delay residuals pass. Representative records and an
  independent evalresp/ObsPy comparison remain required by DSP Gate A.
- Numerical agreement with SciPy is a reference check, not proof that SciPy or
  this implementation is scientifically authoritative.

## Validation and rollback

- Registered benchmark/gate:
  `evidence/experiments/EXP-0001-bounded-full-response-correction.md`; synthetic
  analytical and SciPy 1.18 vectors; the exact six-channel epoch-bound
  development comparison; full streaming/reset/resource/failure matrix; and
  `cargo xtask ci`.
- Success criterion: every selected synthetic family agrees with the independent
  reference within frozen coefficient/output/response tolerances; every exact
  target selects one registered candidate and passes the guard plus unchanged
  ADR-0035 limits; all invalid and overload cases refuse atomically; full local
  CI passes. This promotes only the bounded correction component.
- Failure/rollback trigger: no registered candidate, unstable or non-real
  section, numerical or convergence failure, gain/L1/transient excess,
  coefficient/reference disagreement, timing-lineage loss, packetization or
  prefix failure, cache/state leak, or full-gate regression. Roll back the new
  representation and keep these families unavailable; never reinstate a naive
  inverse or the failed pass-through profile.
- Compatibility plan: retain readers for all released correction and downstream
  summary schemas. The new identity is opt-in by exact supported response; prior
  series remain unchanged and cannot be relabeled.

DSP Gate A still requires representative natural-record inspection and an
independent response comparison. Passing the component criteria does not close
C0 by itself.

## Provenance

- FDSN StationXML response theory and FIR symmetry conventions:
  <https://docs.fdsn.org/projects/stationxml/en/latest/response.html> (consulted
  2026-08-20).
- SciPy 1.18 `bilinear_zpk`, `butter`, `zpk2sos`, and SOS documentation:
  <https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.bilinear_zpk.html>,
  <https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.butter.html>,
  and
  <https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.zpk2sos.html>
  (consulted 2026-08-20). SciPy documents that `bilinear_zpk` performs no
  prewarping and recommends SOS form for general-purpose filtering.
- ObsPy 1.5 response-removal documentation:
  <https://docs.obspy.org/packages/autogen/obspy.core.trace.Trace.remove_response.html>
  (consulted 2026-08-20). Its frequency-domain pre-filter/water-level path is an
  offline comparison, not the adopted causal runtime algorithm.
- Private SCEDC StationXML snapshots and acquisition receipts remain outside the
  public repository. The re-retrieved bytes matched the already recorded SHA-256
  snapshots; no provider payload or derived coefficient sequence is added to
  public source.
- Predecessor evidence:
  `evidence/reports/2026-08-20-epoch-bound-digital-chain-measurement.{md,json}`.
