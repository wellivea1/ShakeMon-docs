# ADR-0039: Station-local integer resampling preserves the admitted instrument phase

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0034,
  ADR-0036, ADR-0038, SC-RA-07, SC-RA-08, SC-WN-01, SC-WN-02,
  SC-RS-01, SC-RS-09
- Supersedes: the Unix-epoch-zero input/output grid assumption of the version-1
  causal integer resampler; the released synthetic behavior remains readable

## Context

The version-1 resampler was validated only on synthetic records whose first
sample landed exactly on Unix-epoch UTC grid zero. It refuses an input window
unless its start is divisible by the input sample period, then selects output
samples whose UTC nanoseconds are divisible by the target period.

ADR-0034 later measured and accepted the opposite real condition: a digitizer
free-runs at an instrument phase, and all three components of one instrument
share that phase. The exact retained 100 Hz GSC/PASC observations include
8.300, 8.391, 8.393, and 8.394 ms past the UTC second. None is divisible by the
10 ms input period or the 20 ms target period. ADR-0036 preserves each selected
window timing basis and every representational residual rather than silently
rounding it to UTC zero.

The first EXP-0002 private replay made the contradiction product-reachable.
Under the frozen 250 ms diagnostic, GSC emitted 2,741 frames and PASC 1,214,
with zero available. Most expired incomplete, but every complete window that
reached resampling was refused as `RecordStartOffInputGrid`. A diagnostic at
the existing five-second ceiling retained 2,605 complete GSC windows and 1,160
complete PASC windows; all still produced zero available frames. One complete
window per station was independently unavailable at correction because of an
internal processing-basis reset, while the remainder reached the same off-grid
resampling predicate.

Those counts are diagnostic, not a Gate A verdict. The legacy harness handed a
whole record to the pipeline at its start time and did not perform the
registered final flush, so its component-wait counts cannot support causal
latency or exposure claims. The resampling contradiction does not depend on
that clock: the rejected complete windows retain exact phase-valued starts, and
the version-1 predicate rejects every such start by construction.

An exact integer decimator cannot produce a Unix-zero output sample from an
input grid that contains no Unix-zero sample. Doing so requires interpolation
or a false timestamp. A decision is required before corrected real records can
reach station-local orientation and detector input.

## Decision drivers

- Scientific effect: preserve the sample values and time evidence actually
  observed; never relabel a phase-shifted sample as a UTC-zero sample.
- Critical-path latency: keep the existing zero-lookahead FIR and 16-target-
  sample group delay; do not add fractional-delay interpolation before a
  detector has shown it needs cross-station waveform alignment.
- Reliability/failure containment: timing ambiguity, missing semantic windows,
  upstream resets, rate/basis changes, and invalid spans remain explicit and
  clear only the affected stream.
- Determinism/replay: decimation phase follows the semantic one-second window
  index and selected timing basis, never packet boundaries or arrival order.
- Licensing/data/patent/FTO: no dependency, provider, model, coefficient,
  redistribution, or patent boundary changes.
- Security/privacy: no new unbounded state or provider sample data enters a
  summary; phase and timing residual fields are fixed size.
- Operational cost and staffing: retain one integer-decimation implementation
  and the existing SciPy reference rather than add an unneeded general-purpose
  rational resampler.
- Migration/compatibility: advance every changed resampling/nesting schema;
  retain prior schema identities and history without relabeling old output.

## Options considered

### Option A — Keep rejecting nonzero instrument phase

This preserves the version-1 synthetic contract but rejects every exact real
target observed so far. It leaves the production detector-input path unable to
consume admitted real data and contradicts ADR-0034. Rejected.

### Option B — Select the nearest UTC-zero sample or change only its timestamp

No sample on the admitted grid generally lands at UTC zero. Nearest-sample
selection introduces a phase error of up to half an input sample; changing only
the timestamp fabricates alignment. Either can shift a future pick without a
visible filter or uncertainty term. Rejected.

### Option C — Add a causal fractional-delay/rational resampler to UTC zero

This can create a common cross-station grid, but it requires a new interpolation
filter, phase-error and transient bounds, additional delay, a wider ratio/state
contract, and representative scientific evidence. The first detector is
station local and does not need sample-by-sample cross-station alignment.
Deferred until a declared consumer justifies it.

### Option D — Preserve the selected station-local instrument phase

Decimate the semantic sample sequence by the exact integer factor, with sample
zero of every one-second component window defining the retained phase. Output
timestamps inherit the selected component-window timing basis and its precision
evidence. Selected.

## Decision

1. The version-2 integer resampler accepts an arbitrary finite UTC phase when
   the component window has an exact positive integer input rate, its declared
   span equals its sample count times the input period, and the target rate
   divides the input rate exactly.
2. The decimation phase is semantic, not wall-clock modulo: for a one-second
   component window, select input indices `0, factor, 2*factor, ...`. Since the
   target rate divides the input rate, every window contains a whole number of
   target samples and begins on the same semantic decimation position.
3. Each output timestamp is the selected window start plus the selected input
   index times the exact input period. The first output therefore preserves the
   window's admitted instrument phase. No output says it is Unix-zero aligned.
4. The basis retains window index, selected input and output phase, input/output
   periods, timing precision basis and quantum, and the upstream timing-basis
   identity. Output timestamp semantics become
   `selected_component_window_phase_at_causal_computation_with_reported_signal_group_delay`.
5. Across windows, filter and validity state continue only when the upstream
   correction says the sample sequence is continuous, the exact correction and
   resampling designs/bases are unchanged, and the semantic window index is the
   immediately following index. A precision-bounded change in selected reported
   phase is retained but is not by itself a sample-state reset.
6. A skipped/repeated window index, upstream gap/overlap or processing reset,
   response/rate/configuration change, invalid span, or sample-index ambiguity
   clears only that stream and remains typed. The resampler does not independently
   override an upstream rejected timing alignment.
7. Identity-rate output remains a bit-exact copy with zero filter delay and the
   admitted phase. Integer downsampling retains the existing Hamming FIR,
   cutoff, zero lookahead, group delay, validity, bounds, and atomic rollback.
8. Canonical orientation requires all three inputs to agree on target rate,
   output extent, and the selected station-local output phase. It does not
   align unrelated stations.
9. Cross-station waveform sampling on one common UTC grid remains unsupported.
   Pick/event timestamps can still be compared as UTC observations with their
   retained precision and signal-delay lineage. Any future sample-level spatial
   model needs the deferred registered fractional-resampling boundary.
10. Advance the resampling identity and its design/channel/window/statistics
    schemas, then advance orientation, coherence, detector-input, and CLI
    schemas that embed the changed basis. Prior artifacts remain historical.

No numeric health weight, detector threshold, passband, response candidate,
or scientific target changes.

## Consequences

### Positive

- Exact real GSC/PASC windows can reach resampling without a fabricated UTC
  phase or new interpolation error.
- The existing FIR values and delay remain independently testable against the
  pinned SciPy reference.
- Representational microsecond phase changes stay visible while continuous
  sample state follows the already accepted upstream timing contract.
- Station-local orientation receives simultaneous component values on their
  shared physical grid.

### Negative

- Separate stations generally do not share sample instants after resampling.
- Downstream consumers must read the declared phase instead of assuming UTC
  modulo arithmetic.
- Several nested summary schemas advance, and old/new output cannot be treated
  as interchangeable.

### Unknown/residual risk

- The selected reported phase is bounded by source timestamp precision but is
  not certified physical clock truth.
- Real gaps, long outages, metadata changes, and phase changes beyond the
  retained smoke slice still require representative replay.
- The separate recordization/deadline and replay-clock contradiction exposed by
  EXP-0002 is not solved here and remains a DSP Gate A blocker.
- A future multi-station waveform consumer may require registered fractional
  resampling, measured added delay, and a new schema.

## Validation and rollback

- Registered benchmark/gate:
  `evidence/experiments/EXP-0003-phase-preserving-integer-resampling.md`;
  synthetic phase/timing/state/fault cases; the pinned SciPy 1.18 resampling
  fixture; exact private complete-window diagnostic; and `cargo xtask ci`.
- Success criterion: nonzero registered phases produce the same numeric output
  as a phase-zero reference with exactly phase-shifted timestamps; state and
  validity remain invariant across accepted precision jitter; skipped/ambiguous
  indices and basis faults reset or refuse; no complete exact private window is
  rejected solely for Unix-zero misalignment; every configured local gate
  passes.
- Failure/rollback trigger: a fabricated UTC-zero timestamp, output-value change
  beyond the frozen SciPy tolerances, hidden phase residual, cross-stream state
  leak, missing reset, unbounded state, or regression. Roll back version 2 and
  keep nonzero-phase streams explicitly unavailable.
- Compatibility plan: retain version-1 readers/identities in history and never
  rewrite an immutable capture or result. Persisted consumers dispatch on the
  explicit schema and resampling identity.

## Provenance

- ADR-0034 instrument-phase observations and coverage-window decision;
- ADR-0036 precision-bounded timing-basis and reset contract;
- `evidence/experiments/EXP-0002-corrected-waveform-obspy-gate-a.md`, attempt 1;
- exact private acquisition receipt/hash lineage named in EXP-0002; raw payloads
  remain outside every Git worktree under `scedc-aws-direct-grant/2026-08-16`;
- existing causal-resampling implementation and
  `evidence/reports/2026-08-14-causal-resampling.md`;
- SciPy 1.18 `firwin`, `lfilter`, and `freqz` offline reference. No Python
  reference enters production.
