# ADR-0053 — Supply the exact EXP-0011 RFFT grid to evalresp

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, R19,
  ADR-0038, ADR-0048–0052, EXP-0010, EXP-0011, SC-RS-01, SC-RS-09
- Supersedes: only ADR-0052's use of
  `Response.get_evalresp_response` and its returned-grid exact-equality check;
  the even FFT rule and every production, response, target, threshold, corpus,
  slice, edge, review, resource, and claim boundary remain in force.

## Context

The first post-ADR-0052 attempt followed the required order: public correction
PR #105 and additive execution binding 2 merged; the receipt, Stage-1 result,
33 objects, sources, locks, registrations, and an entirely new empty parent were
reverified; the exporter ran once and generated a new sealed artifact; and the
corrected evaluator ran once offline. It again refused before an aggregate,
diagnostic directory, mapping report, or scientific metric with
`evalresp did not return the exact registered FFT grid`. The new export is
sealed and nonreusable. The earlier export was not copied, opened, or reused.
No private waveform value or segment length was inspected.

The remaining contradiction is reproducible with only public library behavior
and project-authored lengths. ObsPy 1.5.0
`Response.get_evalresp_response(t_samp, nfft, ...)` constructs its frequency
array with `numpy.linspace(0, 1 / (2 * t_samp), floor(nfft / 2) + 1)`. NumPy
2.5.2 `numpy.fft.rfftfreq(nfft, t_samp)` constructs the real-FFT array by a
different floating-point operation order. Even when `nfft` is even and both
arrays represent the same rational frequencies, their binary values need not
be identical.

An exhaustive public scan of native lengths 1 through 100,000 produced 1,197
distinct even next-fast lengths; 344 yielded non-identical arrays. The first
counterexample is native length 7 and `nfft=14`: six bins differ, beginning at
`7.142857142857143 Hz` from ObsPy's `linspace` versus
`7.142857142857142 Hz` from `rfftfreq`. Its maximum difference is
`7.105427357601002e-15 Hz`; the maximum in the scan is
`1.4210854715202004e-14 Hz`. This diagnosis uses no provider value, private
length, protected slice, or outcome metric.

The exact-array refusal did its job: it prevented response values computed at
one array from being silently labeled as another. The correction must now make
the libraries consume one array by construction, without tolerance,
interpolation, or frequency relabeling.

## Decision drivers

- Scientific effect: evaluate the full response, target, and waveform spectrum
  at the exact same floating-point frequencies.
- Critical-path latency: finalized offline evidence only; production is
  unchanged.
- Reliability/failure containment: eliminate an avoidable cross-constructor
  comparison while retaining strict shape, finite-value, DC, and Nyquist
  refusals.
- Determinism/replay: construct one versioned NumPy RFFT array once and pass it
  unchanged to every frequency-domain consumer.
- Licensing/data/patent/FTO: no dependency, provider, coefficient, license,
  patent-method, or distribution change.
- Security/privacy: the contradiction and selection use public synthetic
  evidence only; another private access requires a public merge and new exact
  binding.
- Operational cost and staffing: the direct-frequency ObsPy API reaches the
  same evalresp implementation with no material resource-bound change.
- Migration/compatibility: preserve the original registration, both invalid
  attempts, correction 1, all public fixture readers, and every predecessor.

## Options considered

### Option A — Accept a numeric tolerance between the returned arrays

The observed differences are tiny, but a tolerance would authorize two arrays
and require a new threshold whose future behavior depends on length and library
implementation. It would also apply response values computed at the ObsPy array
while labeling them with the NumPy array. Rejected.

### Option B — Use ObsPy's `linspace` array for every calculation

The target could use that array, but the waveform transform is still defined by
NumPy's RFFT bin semantics. Treating a separately constructed array as the FFT
grid would preserve the representational ambiguity. Rejected.

### Option C — Pass NumPy's exact RFFT frequencies directly to evalresp

Construct `numpy.fft.rfftfreq` once, pass that exact array to
`Response.get_evalresp_response_for_frequencies`, and use the same array for the
independent target. Require the returned response vector to have the exact
shape and valid finite non-DC values. Retain correction 1's even-length and
Nyquist rules. Selected.

### Option D — Stop EXP-0011

This remains the rollback if the direct-frequency contract does not pass its
public gate. It is not required while a narrow public pre-metric correction is
available.

## Decision

The effective evalresp identity is
`ObsPy-1.5.0-Response.get_evalresp_response_for_frequencies-on-exact-numpy-rfftfreq/2`.
For each positive native segment length:

1. select the first even default SciPy next-fast length under ADR-0052;
2. construct exactly one `numpy.fft.rfftfreq(nfft, sample_interval)` float64
   array;
3. pass that exact array, without a copy or value change, to
   `Response.get_evalresp_response_for_frequencies`;
4. require a one-dimensional complex response with the same length;
5. use that same frequency array to evaluate the independent target and fixed
   delay;
6. retain DC zeroing, finite non-DC response/transfer checks, the Nyquist
   imaginary tolerance and exact-real assignment, one RFFT/IRFFT, and the
   unchanged causal anti-alias stage; and
7. refuse any shape, finite-value, unit, rate, resource, or runtime-version
   mismatch.

There is no frequency tolerance, interpolation, relabeling, fitted shift,
water level, prefilter, taper, mean removal, production coefficient/value,
threshold, edge, corpus, review-class, or claim change. The original
registration and correction 1 remain immutable mandatory inputs. Correction 2
is a third mandatory hash-bound input.

## Consequences

### Positive

- Evalresp, target, and waveform processing consume one exact array by
  construction.
- Floating-point constructor order can no longer cause this typed refusal.
- Every accepted transform still has the registered even length and Nyquist
  check.

### Negative

- EXP-0011 now has three mandatory registration inputs.
- The effective ObsPy method identity changes and requires public schema/fixture
  v3 plus preserved v1/v2 readers.
- A third public merge and additive execution binding are required before any
  further private attempt.

### Unknown/residual risk

- Natural-record values and metrics under the exact-frequency oracle remain
  unobserved.
- Another independent contract inconsistency may still fail before metrics.
- Direct evaluation at RFFT frequencies can differ by floating roundoff from the
  previous `linspace` call; public comparison and mutation controls must bound
  any effect without changing their frozen limits.

## Validation and rollback

- Registered benchmark/gate: EXP-0011 registration plus corrections 1 and 2;
  exhaustive public frequency-constructor tests; actual ObsPy direct-frequency
  tests for all root families and representative even lengths; immutable v1/v2
  fixture reproduction; corrected v3 audit; Rust lineage checks; and the
  complete local gate.
- Success criterion: the exact NumPy RFFT array is passed unchanged to ObsPy and
  target evaluation; response shape and all refusal controls pass; all public
  comparisons and mutations retain their frozen verdicts; prior input sets are
  rejected.
- Failure/rollback trigger: any tolerance, interpolation, frequency relabeling,
  transfer/threshold/corpus/slice change, private access before the new public
  merge and binding, or another outcome-selected change.
- Compatibility plan: retain the original registration, corrections 1 and 2,
  both invalid attempts, all public schema readers, and all predecessor
  evidence. Rollback is the terminal EXP-0010 failure with C1 closed.

## Provenance

- EXP-0011 registration SHA-256
  `08a086b47fd3700e5dfaf676796dc645a66349bde08b9b0413b412655e47f338`;
- correction 1 SHA-256
  `999154881a155fde430fa93be71df0952857c5c495c1acd66cd295e436306e17`;
- execution binding 2 SHA-256
  `215b3ac3185c2772a5984fb10e2caa0969ebed4ee40dc5077956c59ef39bfdcc`;
- public correction merge `7d8eb48bad28e07d78ce0e8579a846bd6a3e76f3`, tree
  `51dc419a1995cfaf376dc8f59a808d1c2c1c0b6d`;
- correction 2 SHA-256
  `2adc3deb7770f9cd0e820527933d292474acfb138fd582eb8935f08400e5c09e`,
  6,079 bytes;
- project-authored native-length 1–100,000 scan using Python 3.14.5, NumPy
  2.5.2, SciPy 1.18.0, and ObsPy 1.5.0; and
- local ObsPy 1.5.0 `response.py` direct-frequency implementation, ADR-0038,
  ADR-0048–0052, EXP-0010, and EXP-0011.
