# ADR-0035: Digital filter chains are admitted by measured passband equivalence

- Status: accepted
- Date: 2026-08-19
- Supersedes: nothing. Extends `CausalResponseCorrectionDesign` as built.
- Owning specification: `planning/02` §6.2 (PK), §9.2 (MG); `planning/08` (detector input).
- Evidence: this document freezes the tolerances. The measurement that applies
  them is recorded separately, after the fact, per stream class.

## Context

`CausalResponseCorrectionDesign::for_response` models one shaped stage: the
sensor's poles and zeros. Every other stage must be inert — a gain, an empty
transfer function, or a decimation that does not resample — or the response is
refused as unmodelled.

No real broadband or strong-motion response is shaped that way. A datalogger
applies an anti-alias FIR before it hands over samples, and StationXML records
it as a stage with coefficients, a decimation carrying the filter's group delay,
and the correction the datalogger already applied to the timestamps. Refusing
every such chain means the correction admits no real instrument at all: on the
private SCEDC corpus it refused all three components of both target stations,
so no real three-component frame could ever be produced.

Removing that FIR properly — inverting its magnitude and phase — is instrument
response deconvolution. It is real work, it belongs to Gate A, and it is not
what this decision does.

What this decision does is narrower and checkable: it admits a digital chain
when the chain has been *measured* and the measurement shows it is equivalent to
a pass-through inside the detector's passband, to within tolerances taken from
the project's own error budget. A chain that has not been measured, cannot be
measured, or measures outside tolerance stays unavailable with a structured
reason. The measurement is retained so the admission is evidence, not assumption.

## Decision

Twelve bounded decisions.

| # | Decision | Rule | Why |
|---|---|---|---|
| 1 | Scope | The profile covers the *digital* stages only: FIR, coefficient and decimation stages after the analogue sensor stage. The sensor's poles and zeros are still modelled and removed, not bounded | bounding a stage means leaving it in; the sensor's shape is the thing the correction exists to remove |
| 2 | Cumulative, not per stage | The chain's response is reconstructed as the product of every digital stage's response, each evaluated at its own declared input sample rate, with its own gain and decimation factor | stages compose; a chain of individually flat stages can tilt, and per-stage checking would not see it |
| 3 | Normalization anchor | Magnitude is normalized to the complete instrument sensitivity's own frequency, not to DC | the sensitivity is the number the correction actually applies, so the deviation that matters is the deviation *relative to the point the sensitivity was declared at* |
| 4 | Evaluation band | Deviation is measured across the exact detector passband, from the configured high-pass corner to the configured low-pass corner inclusive | a filter's flatness is meaningless without saying where; the band the detector sees is the only band that matters |
| 5 | Magnitude statistics | Both the maximum and the RMS deviation across the band are computed and retained | the maximum bounds the worst case; the RMS separates a narrow ripple from a tilt across the whole band, and the two failure modes are not equally bad |
| 6 | Magnitude tolerance | Maximum in-band deviation ≤ **2.0%**; RMS in-band deviation ≤ **1.0%** | derived below |
| 7 | Group delay | The chain's group delay is derived from the coefficients across the same band, not read from the metadata | the metadata's `Delay` is a declaration; deriving it is what makes the declaration checkable |
| 8 | Declaration agreement | The derived delay must agree with the stage's declared `Delay` to within the group-delay tolerance, or the chain is refused | a chain whose coefficients disagree with its own metadata is not a chain we understand well enough to admit |
| 9 | Residual delay | Residual = derived delay − declared `Correction`. It is a constant, it is retained in the detector-frame delay lineage, and it is bounded | the datalogger already shifted the timestamps by `Correction`; what remains is a known constant offset, and a known constant is carried, not ignored |
| 10 | Delay tolerances | Residual constant delay ≤ **1.0 ms**; in-band group-delay variation ≤ **0.5 ms** | derived below |
| 11 | Retained evidence | The summary retains: per-stage and cumulative coefficient hashes, the evaluated passband, the evaluation method identity, maximum and RMS magnitude deviation, derived intrinsic delay, declared delay and correction, residual delay, group-delay variation, every threshold applied, and the verdict | an admission that cannot be re-derived from what was retained is an assertion |
| 12 | Fail closed | An incomplete chain, a stage whose coefficients cannot be read, a rate that does not compose, a non-finite evaluation, or any measurement outside tolerance leaves the channel unavailable with a structured reason naming the stage and the quantity | the refusal has to say what was wrong with *this* chain |

## Where the tolerances come from

They are taken from `planning/02`, before any target stream was checked, by one
stated allocation rule: **a single unmodelled term in the instrument chain may
consume at most one tenth of the tightest published budget it contributes to.**
Many terms contribute to each budget — source, path, site, metadata, the
detector itself — so one term taking a tenth is already generous.

### Magnitude: 2.0% maximum, 1.0% RMS

The tightest amplitude-sensitive target is **MG-4**: absolute magnitude bias
≤0.10 at 30 s. Magnitude is logarithmic in amplitude, so a bias of 0.10
magnitude units is an amplitude factor of 10^0.10 = 1.2589, or 25.9%.

One tenth of that budget is 0.01 magnitude units, an amplitude factor of
10^0.01 = 1.0233, or **2.33%**. Rounded down to a clean **2.0%**, applied to the
maximum in-band deviation.

The RMS limit is **half the maximum**, 1.0%. The rule: a deviation that is
systematic across the band consumes the budget at every frequency the detector
looks at, while a narrow ripple consumes it at one. Requiring the RMS to sit
meaningfully below the maximum is what distinguishes them. A chain that is
tilted rather than rippled fails on RMS even when its worst point passes.

### Delay: 1.0 ms residual, 0.5 ms variation

The tightest timing target is **PK-2**: P-pick absolute error, median ≤0.10 s.
An uncorrected instrument delay is a systematic shift of every pick, not noise,
so it enters that budget directly.

One tenth would be 10 ms. That is too loose to be honest about: 10 ms is a
sample at 100 Hz, and a whole sample of unexplained shift is the kind of thing
that should be modelled rather than allowed. The allocation is therefore
tightened by an order of magnitude to **1.0 ms**, 1% of the median target and
0.29% of the P95 target of 0.35 s.

In-band group-delay **variation** is held to **0.5 ms**, half the residual
allowance. A constant delay can be carried in the lineage and subtracted by any
consumer that cares. Variation across the band cannot: it disperses the
waveform, and no single number removes it. Irreducible uncertainty gets a
tighter allowance than a correctable constant.

### On the order of operations

The maximum in-band magnitude deviation of the SCEDC Q330 chain was already
known when these numbers were written: 1.61% at 10 Hz, measured while
diagnosing why no real frame could be produced. That measurement did not set
the tolerance. The tolerance comes from MG-4 by the allocation rule above and
is 2.0%; the two numbers are close enough that this needs saying plainly rather
than being left for a reader to notice. The RMS deviation and the group-delay
figures were **not** measured before this document was written, and if the chain
fails either of them then it fails, and C0 passes only for the stream classes
that do satisfy the profile.

## Consequences

- A response whose digital chain measures inside tolerance is corrected for its
  sensor shape and its sensitivity, with the digital chain left in place and its
  measured effect recorded. The claim is "equivalent to pass-through in band, to
  within stated bounds", and the summary carries the bounds.
- A response whose digital chain measures outside tolerance is unavailable. It
  is not partially corrected, and it is not corrected with a warning.
- The qualification string does not change. This is not instrument response
  removal and does not become it.
- If the measured residual turns out to be material for a stream class the
  project needs, the answer is full inverse correction, which is Gate A work.
