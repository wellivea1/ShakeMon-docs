# EXP-0005 — Coverage-watermark scientific replay and natural-record eligibility

- Status: complete — two invalid Stage-1 harness attempts retained; version-2
  Stage 1 valid; engineering invariants pass; C1 insufficient evidence; no
  ObsPy or Stage-2 output inspected
- Owner: project maintainer
- Date registered: 2026-08-20
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0034,
  ADR-0036, ADR-0038, ADR-0039, ADR-0040, ADR-0041, EXP-0002, EXP-0004,
  DP-3, DP-4, DP-14, R2, SC-RA-07, SC-WN-01, SC-WN-02, SC-WN-03,
  SC-RS-01, SC-RS-09
- Evidence class: registered synthetic/fault injection and component tests;
  exact private execution and any natural comparison are historical scientific
  replay without a latency claim

## Hypothesis

On the exact retained EXP-0002 development slices, a bounded ADR-0041
coverage-watermark runner emits no one-second component window before all
explicit expected streams have proved that window complete or unavailable,
produces identical station-local scientific output under registered input,
station, and sample-packetization permutations, and exposes enough valid common
coverage to evaluate the frozen natural-record comparison without hiding the
multi-second recordization wait.

This experiment may promote the class-4 staging/shared-downstream boundary and
may contribute scientific representation evidence to Gate A. It cannot pass
the ADR-0040 250 ms baseline, establish captured/modeled latency, or close Gate
A unless the frozen real-record classes and comparison criteria also pass.

## Causal information budget

At archive-plan time the runner may validate bounded identities, expected-stream
registrations, limits, and canonical order. At execution time, one complete
normalized record becomes visible only at its decoded end-exclusive UTC and
exact fresh-monotonic offset. The stager may use that record, earlier records,
the predeclared expected-stream registry, exact covering metadata, and prior
state. It may not inspect or query a later record.

For each expected stream, only received records and an explicit later continuity
observation may advance `observed_through`; only exact compatible sample coverage
may advance `contiguous_coverage_through`. A station window is decided after the
minimum expected-stream observation frontier reaches its end. Complete windows
release no earlier than the latest contributing complete-record end. Barrier or
EOF decisions release only when the barrier is causally known. No emitted
window is revised.

Downstream health, correction, resampling, orientation, and coherence receive
the coverage-decided window through the shared Rust production implementation.
They cannot see future records, the complete archive, ObsPy values, plots,
catalog outcomes, or protected data. ObsPy is offline and may run only after the
value-free eligibility stage satisfies its frozen sample floor.

## Baselines

- Simple causal baseline: ADR-0040
  `eew-core/causal-archive-detector-input-replay/1` at 250,000,000 ns, exact
  GSC/PASC result frozen in EXP-0004. It remains the deadline/recordization
  baseline and is not rerun with a longer wait.
- Invalid baseline: EXP-0002 attempt 1 record-start clock and omitted flush;
  retained as defect evidence only.
- Current candidate: ADR-0041
  `eew-core/causal-coverage-watermark-detector-input-replay/1`, explicit
  expected streams, dual frontiers, one-second coverage decisions, shared
  downstream analyzers, and separately reported recordization wait.
- Independent scientific reference, conditional stage only: frozen EXP-0002
  ObsPy 1.5.0/evalresp plus NumPy/SciPy convention. It is never a runtime
  fallback.

## Data and splits

- Corpus/version: unchanged EXP-0002 acquisition receipt
  `ca47ee5bd161d55163a2fb92400b2b43f9aeff6b86dc77657583a43ac5c5cdc0`,
  manifest `0d6cabdd2bae8144139a6958ba66be8a563c7e00595c428575940303786b8cc1`,
  plan `ci-gate-a-smoke-2017-010-011-v1`.
- Development split: exact first 400 admitted record ordinals 0–399 from each
  of `CI.GSC..HN[ZNE]` and `CI.PASC.00.HH[ZNE]`; exact waveform, StationXML,
  response, epoch, and configuration hashes remain frozen in EXP-0002.
- Execution slices: GSC isolated; PASC isolated; GSC+PASC combined in each
  station argument order; forward, reverse, fixed shuffled, equal-release, and
  synthetic equivalent-packetization cases.
- Protected holdout: none defined or accessed.
- Leakage checks: no implementation or private successor execution before this
  registration is committed; eligibility hashes/counts are inspected before
  any ObsPy run; no threshold, stream registry, window duration, frontier rule,
  edge exclusion, or comparison convention changes after the first result.
- Reference-label limitations: the retained slice has catalog context but no
  reviewed pick truth. It may still be insufficient for quiet/noisy and
  impulsive/emergent Gate A classes even if the differential metrics pass.

## Expected-stream registry

The private registry is frozen to the six exact streams above, grouped by
station and instrument. It is supplied before records and derived from exact
configuration plus StationXML geometry, not arrival or suffix inference. Each
station requires one vertical and two independent horizontal contributors.

Every entry retains full stream identity, expected component role, sample rate,
station-local phase and precision, timing-basis identity, metadata snapshot and
epoch, physical dimension, response identity, and group identity. A missing,
ambiguous, duplicate-role, geometry-incompatible, epoch-mismatched, or
unsupported stream is typed unavailable or a pre-execution registration error;
it cannot be silently removed from a denominator.

## Metrics and slices

### Primary engineering invariants

- early window release: exact zero;
- emitted-window revision: exact zero;
- each release UTC equals or follows every contributing record end, with exact
  checked `recordization_wait_nanos` and component-availability spread;
- forward/reverse/fixed-shuffle and combined station-order plan, decision, and
  station-local scientific hashes: exact equality for equivalent inputs;
- equivalent legal packetizations: exact station-local scientific hash and
  validity equality; different recordization/release metrics retained rather
  than normalized away;
- coverage, gap, partial-span, reset, overlap, duplicate, incompatible basis,
  missing stream, EOF, and late-after-decision denominators: all reported;
- prefix invariance: appending later records changes no emitted decision or
  station-local scientific prefix;
- shared-downstream equivalence: a coverage-ready synthetic window produces the
  exact existing analyzer summaries/values and reset behavior, with no duplicate
  DSP implementation;
- hard failures, poison state, pending records/windows, frontier/group/stream
  counts, limit rejections, and final flush: all reported.

### Primary private eligibility and scientific comparison

Stage 1 is value-free. For each station report exact decided, complete,
unavailable, eligible, degraded, ineligible, valid-sample-upper-bound, startup,
reset, gap, edge-excluded, and remaining candidate-valid counts. Continue to
Stage 2 only if each station has at least 30,000 candidate-valid 50 Hz samples
after the already frozen edge rule.

Stage 2 reuses EXP-0002 exactly. For each of six channels and both canonical
station outputs require:

- at least 30,000 exactly timestamp-matched valid 50 Hz samples per station;
- every compared value finite;
- normalized RMSE `<= 0.02` using reference RMS;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- best normalized cross-correlation over integer lags `[-2, 2]` at lag zero.

A reference RMS `<= 1e-20`, insufficient samples, absent required natural class,
or ineligible timestamp join is `insufficient evidence`, never pass. Report all
six response-grid metrics and retain EXP-0001's exact-target limits unchanged.

### Secondary and sentinel metrics

- per stream and station: record duration, release recordization wait, component
  availability spread, and observed/coverage frontier lag minimum, median,
  nearest-rank 95th percentile, and maximum;
- windows decided by complete coverage, explicit barrier, and EOF;
- records held, maximum pending records/windows/slices, release batch size, and
  deterministic wall execution duration;
- ADR-0040 baseline differences in complete/unavailable counts, never labeled
  an accuracy, completion-rate, or latency improvement;
- ObsPy warnings, exclusions, reference preprocessing, compared samples, and
  diagnostic artifact hashes if Stage 2 is eligible.

No confidence interval is invented for deterministic invariants. Sparse
recordization distributions are sentinel observations with all denominators.

### Protected slices

None. Stations, channel families, isolated/combined order, packetization,
quiet/noisy, catalog-context, gap/reset, metadata transition, incomplete EOF,
and every registered fault remain separate development slices.

## Resource and latency budget

- Hardware/profile: local Windows CPU; record OS, logical processors, RAM when
  available, Rust and conditional Python/package versions, and exact commits.
- Component deadline: ADR-0040 baseline remains exactly 250,000,000 ns. The
  coverage-watermark successor receives already decided windows and does not
  relabel or pass that deadline.
- Finite runner bounds: default/hard 10,000/100,000 records, one hour/seven days,
  and 100,000/200,000 window decisions; reuse existing tighter group, stream,
  pending-window, windows-per-record, and slices-per-window caps.
- Private output: value-free eligibility/result schema at most 16 MiB per run,
  absolute atomic no-clobber path outside every Git worktree. Conditional plots
  and sample comparisons remain private and together `<= 256 MiB`.
- Required fallback: typed unavailable/barrier decision or typed run failure.
  No longer deadline, record-start clock, all-history/EOF-only value path,
  one-component fallback, scalar correction, ObsPy runtime, or silent stream
  exclusion may substitute.

Historical release availability is not a receipt clock. Wall execution duration
is diagnostic only. No transport, arrival-to-output, warning-time, throughput,
or operational SLO follows.

## Calibration and uncertainty test

The stager emits no probability. Exact integer frontiers and release waits are
provenance, not clock-accuracy estimates. The conditional differential reports
per-slice distributions and exact excluded denominators; catalog-context
intervals carry no phase-truth label. No detector calibration is performed.

## Failure-mode tests

- empty/duplicate/ambiguous expected registries; missing vertical/horizontal
  role; wrong group, epoch, rate, phase, precision, timing basis, unit, response,
  or geometry;
- non-historical evidence, wrong end arrival, nonzero historical monotonic
  receipt, duplicate capture/record identity, and reverse/overflowed clocks;
- unequal record lengths, split/merged legal packetizations, reverse/fixed
  input permutations, equal release times, and unrelated station interleaving;
- gap before/inside/after window, overlap with equal and conflicting values,
  reset/epoch boundary inside a window, partial final component, stalled/missing
  stream, EOF, and late record after a decision;
- record, span, decision, group, stream, pending-record/window, fanout/slice,
  serialization, and private-output capacity; failure atomicity and recovery;
- prefix append, repeat execution, isolated/combined station scientific hash,
  shared-downstream old-path equivalence, and old ADR-0040 regression;
- result contains no payload, sample array, StationXML body, private path, or
  reconstructive derivative; public archive remains internal-record free.

## Promote criteria

Promote only the coverage-watermark staging and shared-downstream boundary if
every registered class-5/6 invariant passes, the four private value-free runs
complete with zero early release/revision/hard failure/poison, equivalent hashes
match, all unavailable/late/barrier exposure is retained, bounds/no-clobber/
privacy checks pass, and the complete local repository gate passes.

Promote a scientific Gate A contribution only if Stage 1 satisfies the frozen
sample floor and Stage 2 passes every response, channel, canonical, timestamp,
determinism, and natural-review criterion without exclusions selected from
disagreement. Gate A itself remains `insufficient evidence` if any required
real-record class is absent. Neither promotion supplies latency or 250 ms
qualification.

## Continue criteria

Continue when a single implementation/harness defect can be corrected without
changing evidence class, expected streams, frontier/window rules, corpus,
sample floor, edge/reference convention, metric thresholds, or claim boundary.
Retain every invalid or metric-incomplete attempt. A live stall deadline,
partial-record interface, new provider/corpus, degraded representation, or
capture-fitted model requires a separately registered lineage and, when
material, an ADR.

## Kill criteria

Kill or roll back if the candidate needs future-record inspection, arrival-
inferred stream dependencies, a longer post-result deadline, a fabricated
receipt clock, silent barrier/gap bridging, emitted-window revision, unbounded
state/output, a simplified/nonshared DSP path, hidden exclusion, private data in
Git, or latency/operational relabeling.

## Provenance and rights

- Code/model/weights: Rust modular-monolith stager plus shared production
  analyzers; project-authored synthetic fixtures; conditional pinned offline
  ObsPy/NumPy/SciPy reference; no learned model or runtime comparator.
- Data/provider terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC
  dataset DOI `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`; no new live
  request or capture is authorized by this registration. Raw and derived sample
  values remain outside every Git worktree and are not redistributed.
- License expression: public project remains `GPL-3.0-only`; no dependency is
  added by registration. Conditional reference package licenses must be pinned
  before Stage 2 and never enter production runtime.
- Patent/FTO notes: bounded buffering, watermarks, sample slices, deterministic
  sorting, response evaluation, and standard signal processing; no patent,
  FTO, provider-service, or legal-clearance claim.

## Results

The pre-registration statement remains historical: no implementation or private
successor output was inspected before this record was frozen.

Two later Stage-1 attempts are retained in
`../reports/2026-08-22-coverage-watermark-stage-1-attempts.{md,json}`:

1. public `7981750` failed atomically before output because the wrapper did not
   use the canonical empty-location label;
2. public `c99f2e9` wrote all four bounded value-free files, but is invalid
   because it inferred the declared grid phase from the first record and used a
   global EOF that changed the shorter station's denominator in the combined
   slice.

Neither attempt supplies a Stage-1 sample-floor verdict. The reported zero
candidate-valid counts are invalid-harness artifacts and cannot be called pass,
fail, or insufficient evidence. No waveform value, StationXML body, local path,
ObsPy output, or Stage-2 metric was inspected.

Before any successor output, public `9efeed1` freezes result schema `/2`, runner
identity `/2`, replay summary `/4`, an explicit 8,393,000 ns station-local phase
for each exact registered station, station-local EOF, and a separate partial-EOF
denominator. The phase is anchored to accepted ADR-0034/ADR-0039 evidence rather
than selected from EXP-0005 performance. Corpus, expected stream identities,
frontier/window rules, 250 ms baseline, limits, floor, edge/reference convention,
metrics, slices, and claim boundary are unchanged.

The registered successor then ran once for each of the four frozen slices. The
complete value-free result is retained in
`../reports/2026-08-22-coverage-watermark-stage-1.{md,json}`. All four files use
the registered version-2 identities, are below the output cap, and report zero
hard failure, poison, unregistered record, unexpected stream, overload, pending
record/window/slice state, warning capability, or private-content match.

The two combined argument orders have identical schedule, decision, and
deterministic-summary hashes. Each station's complete summary, replay-group
summary, and scientific-output hash are exactly equal between isolated and both
combined runs. GSC retains 83,700 candidate-valid 50 Hz samples after the frozen
edge rule and passes the 30,000-sample eligibility floor. PASC retains 14,300
and is insufficient evidence. The paired Stage-2 authorization condition is
therefore false. No waveform value, ObsPy/evalresp output, response metric,
detector comparison, threshold, or protected slice was inspected.

## Decision

The ADR-0041 coverage-watermark staging/shared-downstream engineering promotion
criteria pass at public candidate `9efeed1`; merge and independent-review state
remain separate from that local evidence verdict. Scientific C1 is
`insufficient evidence`, not fail: the valid PASC Stage-1 denominator is below
the frozen floor, so the registered Stage-2 comparison is prohibited and this
lineage ends without detector or picker selection.

Retain both invalid attempts and all four valid raw value-free successor files.
Do not weaken the floor or edge rule, reinterpret archive recordization as live
latency, or use the GSC-only eligibility result to claim C1. Any broader or
replacement natural corpus requires a separately registered successor lineage.
The next unblocked product milestone is honest console rendering of the existing
detection and pick products with unselected-threshold, no-event-association, and
no-warning-capability scope preserved.
