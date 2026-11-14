# ADR-0104: Explicit Nyquist-regularized degree-five response initializer

- Status: accepted for the component and explicit development station consumer; backend/UI integration open
- Date: 2026-11-14
- Related: ADR-0038, ADR-0090, ADR-0091; SC-WN-01, SC-WN-02
- Scope: one explicitly selected experimental correction component; no change to
  released correction generations or the existing /5 physical station path

## Context and alternatives

Retained exposed development metadata contains a six-zero/eleven-pole analog
response with two origin zeros and four stable non-origin zeros. The remaining
analog poles are stable. Its relative degree is five. The current HP4/LP4 target
supplies only four Nyquist zeros against the Tustin sensor's five degree-fill
zeros. Exact target/Tustin inversion leaves an uncancelled pole at -1. Simply
expanding the cardinality guard or odd-pole pairing cannot produce a bounded
inverse. The remaining sensor zeros and target poles also exceed the existing
five-section capacity. Existing unavailable results are correct and stay frozen.

Changing the fitted target, dropping sensor roots, moving non-origin zeros,
increasing the fitted delay or relaxing numerical/transient guards would change
the scientific boundary. Those options are not selected. Whole-stage backward
Euler changes the initializer more extensively. Direct FIR inversion abandons
the existing stable rational initializer and residual-FIR decomposition.

Open-development feasibility uses the original exact metadata, without waveform
tuning, plus a separately authored synthetic response. It retains the existing
target, seven-sample fit delay, candidate order and limits before execution.
This is component engineering analysis, not protected confirmation or detector
selection. The supplied-source Opus 5.5 Max review confirms the root ledger as
static advice; executed references remain necessary.

## Decision

Add explicit `NyquistRegularizedV6`, correction identity /6 and bounded-design
identity /4. Admit only the six-zero/eleven-pole family with exactly two origin
zeros and four strictly stable non-origin zeros. Do not relabel the previous
families or activate this profile in the existing /5 station representation.
Existing constructors and correction generations retain their original behavior.

For this initializer only, compose
`I(z) = target(z) / Tustin(sensor)(z) * (1 + z^-1) / 2`.
Cancel roots structurally before forming sections: two origin images against
two target +1 zeros; four target -1 zeros and the averager's -1 zero against the
five sensor degree-fill poles. Retain the averager's explicit pole at zero.

The balanced root polynomial has thirteen roots on each side: eleven mapped
sensor-pole zeros and two remaining +1 zeros; eight target poles, four mapped
non-origin sensor-zero poles and the explicit zero pole. Exact common z/z
padding allows existing even-root pairing without changing the transfer or its
delay. Seven sections are a separate hard bound for this path; the existing
five-section constant and old-family bounds remain unchanged. Validate original
conjugate root sets before mapping and require every derived section stable.

Use the existing positive sensitivity-frequency magnitude scale, compensated
normal-system accumulation, Cholesky/pivot refusals and first-passing residual
selection. The averager belongs only to the initializer. It does not enter the
direct analog/complete-digital evidence response, the target, sensitivity
normalization response or reported equalization delay. The residual fit must
account for its phase under the same seven-sample objective.

Keep the 4,097/16,385-point nested grids, tap counts 9/17/33/65, ridge exponents
14/16/18/20/22/24/26, 1% maximum and 0.5% RMS magnitude errors, 0.5 ms mean-delay
error, 0.25 ms spread, original resolution/pivot/gain/L1 limits, 30-second startup
and 262,144-sample impulse horizon/tail/guard checks. There is no new parameter
search or fallback. Every failure remains explicitly unavailable.

The existing metadata-only design-report example supplies an explicit opt-in
flag. It consumes caller-supplied metadata and emits report /2 with the selected
profile identity in successful and refused outcomes. Default report /1 bytes
remain unchanged. No new service or provider table is added.
Physical development configuration/runner/export /6 explicitly selects this
profile using the existing compact layout, admitted continuity and actual
StationProcessor probe/product modes. Older configurations and output bytes stay
unchanged. This is an unselected engineering consumer; historical backend/UI
activation and scientific promotion still require their consuming checks.

## Evidence and limits

The private pre-execution plan/result under
`gr2-response-feasibility-20261114` preserve original metadata, direct response,
root-polynomial algebra and all tried registered candidates. The first passing
SciPy candidate has 33 taps at ridge 2^-26; sampled transient checks pass. The
independent ObsPy/evalresp convention check uses the exact declared 41.407 ms
correction, not a fitted shift, for all three covering channels. No original
file or released negative result is rewritten.

The new project-authored synthetic fixture reuses the unchanged v2 SciPy
reference machinery, target, waveform, streaming and transient conventions.
Its normal-system coefficients must agree with independently augmented QR/SVD
within the existing 1e-8 absolute coefficient criterion. Require Rust agreement,
phase-sensitive frequency comparisons, sample arrays, packetization, reset,
design reuse, root permutation and explicit unsupported/invalid cases. Existing
generations must retain their frozen references and numerical behavior.

The [final component checkpoint](../../target/validation/nyquist-v6-max-natural-consumption-20261114.json)
binds clean commit `c466ecba3666e2ed7b33926017ccc0085407fafc`, tree
`5109f823e7bf44852a73bac87d7af585fd8ac987`. Exact Cargo artifact hashes bind the
private probe to that committed library. All 905 original /5 processing summaries
match the frozen negative after converting only hash encoding; actual /5 and /6
scalar inputs, health and assembly summaries are identical. ObsPy independently
decodes all 916 original records, 271,178 samples, with exact counts and original
nanosecond timestamps; sensitivity normalization is exact.

Independent augmented QR and SVD select the same 33-tap, 2^-26 candidate. Maximum
Rust/QR coefficient difference is 3.856e-9, below the unchanged 1e-8 criterion;
QR/SVD difference is 5.412e-13. Independently paired SOS transfer difference is
6.290e-11 relative complex error. Original frequency and transient guards pass.
Actual corrected arrays agree within 3.977e-16 absolute; consumed-component
resampling and orientation agree within 6.777e-21 and 8.471e-22 respectively,
under the original 1e-12 absolute plus 1e-9 relative limits, without fitted lag.
All 6,323 validity-mask checks and original component grids match. There are 901
canonical frames, of which 871 have valid samples after warmup: 43,518 vectors.
Four partial input spans remain explicitly unavailable to resampling. The
original 8.391/8.393/8.394 ms component phases remain distinct and unshifted.
Reference state starts at actual declared resets; reset-cause correctness is
covered by Rust failure tests, not independently inferred by this comparison.

The new authored draft's normal-equation oracle missed an existing high-frequency
tolerance. Production compensated Cholesky agrees with augmented QR/SVD; the new
fixture therefore uses the stronger QR/SVD oracle. No production arithmetic,
criterion or frozen old fixture changes. The original draft and failed checks
remain preserved. An initial whole-object ObsPy check merged small record timing
offsets; exact original record-by-record decoding resolves that tooling issue
without altering clocks. Two later checker setup failures omitted an existing
mask field and incorrectly assumed one constant phase; their unchanged-input
repeats preserve exact original fields and phases. None is counted as a pass.

The [pre-implementation Max consultation and disposition](../../target/validation/max-nyquist-response-review-disposition-20261114.json)
retain the pre-implementation supplied-source scope, accepted recommendations
and unresolved broader conjugacy/refusal-taxonomy advice. A separate small
initializer helper preserves old arithmetic paths instead of changing the old
odd-pole helper. Focused validation passes 689 core/station tests, seven actual
composition tests and strict core/station/backend Clippy. This evidence does not
constitute a static review of the complete later patch or an independent
scientific review. A [second Max consultation reviews the implemented patch](../../target/validation/max-nyquist-implementation-review-disposition-20261114.json)
at `8c33b41`; all four narrow corrections are incorporated in `c466ecb`: strict
scope wording, exact mixed-root refusal rather than a general stability claim,
both narrow 2/2 admission regressions, and report profile provenance. Seven
profile tests, the active report regression and strict consumer Clippy pass.
Five real CLI cases retain byte-identical default output and five explicit cases
carry report /2/profile /6, including successful design and 2/2 refusal.

The final natural repeat preserves the complete /5 output byte for byte. The
entire earlier /6 export is identical after projecting only the narrowed window
qualification text. No coefficient or runtime arithmetic changes in the review
repairs. The initial aggregate has one unchanged integration-test timeout among
2,327 Rust cases; its isolated repeat passes under the original 60-second limit.
That failure is retained and does not qualify the final candidate. The [final
checkpoint](../../target/validation/nyquist-v6-max-validation-20261114.json) passes
the clean `c466ecb` aggregate: 2,329 Rust tests / 21 opt-in skips and 406 Python
tests / one deselected, exit zero in 1,738.391 seconds. Both dependency graphs,
strict workspace/fuzz Clippy, doctests, Rustdoc and references pass. Fresh hosted
run 505 refuses every job before steps for account billing; its then-pending
readiness is superseded by the later scoped local-evidence fallback below.

Broader root/rate/passband coverage and whole-chain Gate A remain required for
their consuming scope. The retained comparisons establish numerical consumption
only under historical complete-record availability and unknown source-clock
accuracy. A component pass does not establish picking accuracy, calibration,
qualified latency, operational readiness or any warning authority. Existing
historical backend/UI processing is not activated for this new profile.

The [explicit station consumption checkpoint](../../target/validation/nyquist-v6-station-natural-consumption-20261114.json)
at clean `ecf87be` preserves the original /5 output byte for byte and joins all
/6 processing summaries, arrays, masks and grids exactly to the validated
component output. Actual StationProcessor intake hashes 43,518 valid vertical
samples exactly; fixed unselected STA/LTA/Baer consumers preserve /6 candidate
lineage. The existing 128 MiB/count bounds hold. No phase truth, method selection,
new uninterrupted exposure, whole-chain Gate A or backend/UI activation follows.

The later clean-source aggregate passes 2,329 Rust tests and 410 Python tests.
Two fresh native Windows ASan targets pass 100,000 cases each with original bounds,
copied corpora, unchanged source and no artifacts. Hosted run 506 still refuses
all jobs before steps; following the maintainer's local-testing direction, the
existing CI local-evidence fallback supports ordinary development merge #206.
Merged `b9ed765` has exactly the tested `ecf87be` tree. Linux/macOS and remaining
sanitizer/coverage gaps remain explicit; no policy setting or scientific gate changes.
