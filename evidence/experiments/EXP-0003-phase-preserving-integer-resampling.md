# EXP-0003 — Phase-preserving causal integer resampling

- Status: completed — candidate promoted for the registered component scope
- Owner: project maintainer
- Date registered: 2026-08-20
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0034,
  ADR-0036, ADR-0039, SC-RA-07, SC-RA-08, SC-WN-01, SC-WN-02,
  SC-RS-01, SC-RS-09
- Evidence class: registered synthetic/fault injection and component tests;
  historical scientific replay without a latency claim for the private
  complete-window confirmation

## Hypothesis

For an exact integer input/target-rate ratio, causal FIR downsampling on the
selected component-window phase produces the same values as the existing
phase-zero SciPy reference while shifting only the reported UTC sample grid by
the admitted phase. It retains state across upstream-accepted timing-precision
jitter, resets on semantic discontinuity, and stops exact complete GSC/PASC
windows from failing solely because their instrument phase is not Unix zero.

## Causal information budget

At input sample `n`, production may use samples through `n`, bounded FIR state
from earlier samples on the same exact continuous stream, the current component
window's selected timing basis/index, and unchanged correction/resampling
configuration. It has zero lookahead and cannot use a future window to infer or
smooth phase.

The selected reported phase comes only from ADR-0036's causal evidence basis.
The resampler may not round it to UTC zero, estimate clock drift, use another
station, or reinterpret a rejected upstream timing observation.

## Baselines

- Simple baseline: identity-rate bit-exact copy on the admitted phase.
- Current production baseline: version-1 Unix-zero integer decimator, which
  explicitly refuses every observed exact GSC/PASC complete window as off grid.
- Candidate: ADR-0039 semantic-index decimation retaining the selected
  station-local phase and all existing FIR/value/delay behavior.
- Independent reference: NumPy 2.5.2/SciPy 1.18.0 `firwin`, `lfilter`, and
  index selection, offline only.

## Data and splits

- Synthetic development: the existing 100-to-50 Hz 257-sample fixture plus
  phase-shifted copies at `0`, `8,300,000`, `8,391,000`, `8,393,000`, and
  `8,394,000` ns; consecutive one-second windows; registered continuity,
  jitter, gap, rate/basis, capacity, and permutation faults.
- Private confirmation: only complete windows reachable in the exact EXP-0002
  first-400-record GSC/PASC 2017-010 slices under the diagnostic five-second
  deadline. This diagnostic does not replace EXP-0002's frozen 250 ms result or
  support a latency claim.
- Protected holdout: none accessed or defined.
- Leakage checks: phases and tolerances were frozen from ADR-0034 and the prior
  synthetic reference before implementation. No phase or error bound may be
  added after private output is viewed.
- Reference-label limitations: no event, pick, or catalog label is used. Private
  values confirm reachability/state only, not natural-waveform suitability.

## Metrics and slices

### Primary

- FIR coefficient maximum absolute error `<= 5e-14`;
- filtered input-rate output maximum absolute error `<= 2e-12`;
- selected downsampled output maximum absolute error `<= 2e-12`;
- frequency-response magnitude maximum absolute error `<= 3e-12`;
- frequency-response phase maximum absolute error `<= 5e-11 rad`;
- phase-zero output remains byte-for-byte compatible in value bits;
- each nonzero phase changes only timestamps/basis fields, with the first output
  at the exact selected window start and exactly 50 outputs for a complete
  100-sample 100-to-50 Hz window;
- two consecutive upstream-continuous windows produce the same value sequence
  as one contiguous SciPy run despite an accepted 1 microsecond reported-phase
  change, with no resampler state reset;
- skipped/repeated semantic window, upstream reset, design/basis/rate change,
  invalid span, and unavailable correction remain explicit and clear only the
  affected stream;
- no complete exact private window is unavailable solely through
  `RecordStartOffInputGrid`; and
- `cargo xtask ci` passes with zero skipped tests.

Deterministic engineering values have no statistical confidence interval.

### Secondary

- output phase, timing-precision basis/quantum, semantic window index, validity,
  group delay, input/output hashes, state resets, derivations/reuses, and all
  unavailable reasons;
- isolated versus unrelated-station interleaving equality;
- exact private counts by station, available/invalid/startup/reset state, and
  design/value hashes, reported without provider sample arrays.

### Protected slices

None. Report every registered phase separately, identity/downsampling,
continuous/jitter/reset, capacity/failure, GSC/PASC, and all unavailable cases.

## Resource and latency budget

- Hardware/profile: local Windows CPU; record exact Rust/Python/package versions.
- Maximum queue/batch wait: unchanged; this component adds no wait or lookahead.
- Memory/CPU/GPU budget: unchanged 65-tap FIR and existing stream/sample caps;
  only fixed-size phase/window evidence may be added; CPU only.
- Required fallback: typed unavailable output with original and corrected
  representations retained. No nearest-sample, UTC relabeling, interpolation,
  Python, or identity fallback may claim target-grid resampling.

The 16-target-sample FIR delay remains explicit. This experiment does not
measure recordization, transport, queue, compute, arrival-to-output, warning
time, throughput, or memory.

## Calibration and uncertainty test

There is no probability calibration. The selected UTC phase carries the exact
upstream timing precision/quantum and residual evidence. A precision-bounded
phase change is not erased or claimed to be physical clock drift.

## Failure-mode tests

- arbitrary legal positive/negative UTC phase around the epoch;
- invalid sample count/span, arithmetic overflow, non-finite input/output;
- upstream rejected timing, gap, overlap, metadata/response/rate/session/
  encoding/configuration reset;
- skipped and repeated semantic window indices;
- input/target rates, identity, unsupported ratios, factor/tap/sample/stream
  capacities;
- split/contiguous, arbitrary chunks, repeat serialization, station
  interleaving, prefix, reset/recovery, and atomic rollback; and
- orientation disagreement when three phase-valued outputs do not share one
  declared station-local target grid.

## Promote criteria

Promote the version-2 station-local resampler only if every primary synthetic
and fault slice passes, the phase-zero behavior does not regress, private
complete windows no longer fail solely on Unix-zero phase, all schemas and
claim strings are migrated, and the complete local gate passes.

This promotion does not close EXP-0002, DSP Gate A, or C0. The archive replay
clock, recordization/component deadline, natural-record comparison, and ObsPy
reference remain separate work.

## Continue criteria

Continue under the same registered contract for a specific implementation
defect, independent-reference disagreement, or missing fixed-size timing field.
A requirement for fractional interpolation, common cross-station sample grid,
new filter, added delay, or changed error bound requires a successor ADR and
experiment.

## Kill criteria

Kill version 2 and retain nonzero-phase streams as unavailable if phase
preservation requires fabricated timestamps, future samples, unbounded state,
value changes outside the frozen reference tolerances, hidden phase residual,
silent reset/fallback, or weakening an upstream timing rejection.

## Provenance and rights

- Code/model/weights: Rust production implementation and project-authored
  NumPy/SciPy fixtures; no learned model or weights.
- Data/provider terms: exact EXP-0002 hashes under
  `scedc-aws-direct-grant/2026-08-16`; no payload or sample array enters Git.
- License expression: public code remains `GPL-3.0-only`; NumPy/SciPy remain
  offline reference dependencies only.
- Patent/FTO notes: standard causal FIR integer downsampling; no patent/FTO or
  legal-clearance claim.

## Results

Public commit `38aa05b157ed3aba6c61e3644aa9cf70d0b0a570` implements
`eew-core/causal-hamming-integer-decimator/2`. It selects semantic sample
indices rather than Unix-zero modulo positions, retains the selected window
index, input/output phase, timing precision/quantum and basis identity, and
advances every embedding schema named by ADR-0039. Orientation requires all
three inputs to agree on the declared station-local grid; coherence continuity
now follows semantic window indices while retaining observed and nominal span.

The pinned NumPy 2.5.2/SciPy 1.18.0 version-2 fixture passes every frozen
numeric limit. Phase-zero output value bits equal the immutable version-1
output. Each registered nonzero phase produces the phase-zero numeric sequence
with exact shifted timestamps. Two miniSEED 2 Blockette 1001 windows whose
reported phases change from 8.393 to 8.394 ms retain continuous correction and
resampling state with zero resampler resets. Skipped and repeated semantic
indices, wrong span, upstream unavailability/gap, unsupported configuration,
and overload remain explicit and isolated.

Validation commit `d8fa9c8804fea0728016de34ebb9475e71ed796b` adds the
registered orientation-boundary fault proof that phase and timing-precision
mismatches remain distinct typed grid identities rather than being silently
combined.

The exact five-second private reachability diagnostic produced 1,819 available
of 2,735 GSC frames and 1,156 available of 1,211 PASC frames, versus zero for
both under version 1. Both runs had zero hard failures and did not poison the
pipeline. No frame was refused through `RecordStartOffInputGrid`; remaining
typed unavailability includes incomplete component sets, correction-basis
resets, and partial window spans.

Those private counts are historical reachability only. The unchanged legacy
harness still exposes a whole record at record start and omits the registered
final flush, so they are not completion rates, causal latency, or a valid
EXP-0002 result. No natural waveform, detector, or warning improvement is
claimed.

The final Rust 1.97.0 local gate passed at exact head
`d8fa9c8804fea0728016de34ebb9475e71ed796b` with 876/876 tests and zero
skipped plus
formatting, warning-denied Clippy, fuzz-crate checks, doctests, Rustdoc, the
22-case official-libmseed verifier, both dependency-policy graphs, 23,417
deterministic fuzz-smoke executions, spelling, Actions lint, and TOML format.
Exact commands, hashes, slices, and limitations are in
`../reports/2026-08-20-phase-preserving-integer-resampling.md` and `.json`.

## Decision

Promote version 2 for the registered station-local integer-resampling component
scope. The kill criteria did not trigger. This promotion closes only ADR-0039
and EXP-0003; it does not close EXP-0002, DSP Gate A, or C0.

Register the causal archive-availability clock/final-flush successor before
rerunning EXP-0002 at 250 ms or viewing any ObsPy/natural-record comparison.
