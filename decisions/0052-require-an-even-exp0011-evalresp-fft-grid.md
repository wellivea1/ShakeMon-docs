# ADR-0052 — Require an even EXP-0011 evalresp/FFT grid

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, R19,
  ADR-0038, ADR-0048–0051, EXP-0010, EXP-0011, SC-RS-01, SC-RS-09
- Supersedes: only EXP-0011's original default-next-fast FFT-length identity;
  no production behavior, combined-transfer equation, threshold, corpus, slice,
  result, or other registered field is superseded.

## Context

The first exact-bound EXP-0011 attempt used the merged registration, public
implementation, and execution binding in their required order. The unchanged
production exporter ran once and completed. The evaluator then ran once and
failed before producing an aggregate, diagnostic directory, mapping report, or
scientific metric with the typed error `evalresp did not return the exact
registered FFT grid`. The fresh production export is sealed and nonreusable.
No partial value or prior sealed artifact was inspected.

The contradiction is reproducible without provider data. For a project-authored
257-sample trace, SciPy 1.18.0 returns the odd default next-fast length `525` for
`next_fast_len(2 * 257)`. NumPy's real-FFT grid for an odd length ends at
`49.904761904761905 Hz`. ObsPy 1.5.0
`Response.get_evalresp_response(0.01, 525, ...)` constructs `floor(525 / 2) + 1`
points from zero through the 50 Hz Nyquist of the sample interval, so its last
frequency is exactly `50 Hz`. Those are different grids and cannot be composed
bin by bin.

The original registration also requires Nyquist reality validation. An odd FFT
has no Nyquist bin. The intended combination of exact evalresp grid, exact RFFT
grid, and a checked Nyquist therefore requires an even transform length. The
public entry tests exercised actual evalresp only at an even fast length and a
fake response supplied the correct odd RFFT grid, so they did not expose this
cross-API inconsistency.

This is a value-independent pre-metric implementation/registration defect. No
private segment length, waveform value, metric, plot, or outcome was used to
identify or resolve it.

## Decision drivers

- Scientific effect: evaluate the full response, target, and waveform spectrum
  at identical physical frequencies without interpolation or bin relabeling.
- Critical-path latency: finalized offline evidence only; production is
  unchanged.
- Reliability/failure containment: retain strict exact-grid equality and refuse
  any runtime disagreement.
- Determinism/replay: freeze a versioned algorithm that always yields an even
  SciPy fast length at least twice the segment length.
- Licensing/data/patent/FTO: no dependency, provider, coefficient, license, or
  method-right change.
- Security/privacy: the contradiction and correction use public synthetic
  evidence only; another private access requires a public merge and new exact
  binding.
- Operational cost and staffing: some finalized transforms may pad to the next
  fast length; the existing object/artifact caps remain sufficient.
- Migration/compatibility: preserve the original registration and failed
  attempt, add a mandatory correction reader, and preserve every earlier reader.

## Options considered

### Option A — Accept ObsPy's odd-length grid as the waveform FFT grid

This would label the last odd RFFT bin as 50 Hz even though its actual frequency
is lower and would silently compose different bins. Rejected.

### Option B — Use `get_evalresp_response_for_frequencies`

Supplying NumPy's RFFT frequencies directly would make odd transforms possible,
but it changes the specifically registered ObsPy method identity. It also drops
the registered Nyquist check on odd lengths. Rejected for this lineage; it would
require a different registered oracle.

### Option C — Select the first even SciPy next-fast length

Start at twice the segment sample count. Call `scipy.fft.next_fast_len` with its
default mode. If the returned length is odd, restart at that length plus one and
repeat until the first even result. Use that one length for NumPy RFFT/IRFFT,
ObsPy evalresp, and SciPy target evaluation. Retain exact array equality and the
Nyquist reality check. Selected.

### Option D — Stop EXP-0011

This remains the rollback if the corrected public contract does not pass. It is
not required while a narrow, pre-metric, public-reproducible correction exists.

## Decision

The effective EXP-0011 FFT identity is
`scipy.fft.first-even-next-fast-len-at-or-above-twice-native-segment/2`.
For positive segment length `n`:

1. set `minimum = 2 * n` with checked bounded arithmetic;
2. compute `candidate = scipy.fft.next_fast_len(minimum)`;
3. while `candidate` is odd, set `minimum = candidate + 1` with checked
   arithmetic and recompute `candidate`;
4. require `candidate >= 2 * n` and even;
5. use that exact `candidate` for NumPy RFFT/IRFFT and ObsPy
   `Response.get_evalresp_response`; and
6. require the returned evalresp grid to equal NumPy's RFFT grid exactly before
   evaluating or applying the combined transfer.

The original registration remains immutable. Correction 1 is a required second
hash-bound input. No water level, prefilter, taper, mean removal, interpolation,
frequency relabeling, fitted shift, production coefficient/value, threshold,
edge, corpus, review class, or claim changes.

## Consequences

### Positive

- Evalresp, target, and waveform spectra have one exact frequency grid.
- Every accepted transform has the registered Nyquist bin and reality check.
- The typed refusal remains in place if either dependency changes behavior.

### Negative

- A segment whose default next-fast result is odd receives slightly more zero
  padding than the original implementation.
- EXP-0011 now has two mandatory registration inputs and needs another public
  merge plus additive execution binding.
- The first production export and evaluator invocation remain retained but
  cannot be reused.

### Unknown/residual risk

- Natural-record values and metrics under the corrected oracle remain
  unobserved.
- A different cross-library inconsistency may still fail the next attempt before
  metrics.
- Padding can change finalized finite-segment edge behavior; the frozen edge
  exclusion and public comparisons must catch material disagreement.

## Validation and rollback

- Registered benchmark/gate: EXP-0011 original registration plus correction 1,
  public odd/even length property tests, actual ObsPy root-family tests, Rust
  lineage fixtures, and the complete local gate.
- Success criterion: every chosen FFT is even and at least twice the segment;
  actual evalresp and RFFT grids are exactly equal; all public comparisons and
  mutation/refusal controls pass; original registration alone is rejected.
- Failure/rollback trigger: any grid interpolation/relabeling, changed transfer
  equation, threshold/corpus/slice change, private access before new merge and
  binding, or another outcome-selected change.
- Compatibility plan: retain the original registration, invalid attempt, public
  schema readers, and all EXP-0008/0009/0010 evidence. Rollback is the terminal
  EXP-0010 failure with C1 closed.

## Provenance

- EXP-0011 registration SHA-256
  `08a086b47fd3700e5dfaf676796dc645a66349bde08b9b0413b412655e47f338`;
- first execution binding SHA-256
  `3882d5e50f64969eb50ffb23f43801045dd00c14b5e53de6bd9a6cb1a0415ad5`;
- public implementation merge `d62e79f411a5596b35b157578c415d43e5b6ac02`,
  tree `da3dfdf8fc54c9cd62a6fde4e3577d3532d26939`;
- project-authored 257-sample public counterexample using Python 3.14.5,
  NumPy 2.5.2, SciPy 1.18.0, and ObsPy 1.5.0;
- local ObsPy 1.5.0 `Response.get_evalresp_response` source and NumPy RFFT
  frequency semantics; and
- ADR-0038, ADR-0048–0051, EXP-0010, and EXP-0011.
