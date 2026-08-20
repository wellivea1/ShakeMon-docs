# EXP-0004 — Causal archive availability, deadline, and final-flush execution

- Status: completed — registered execution boundary passed; Gate A remains
  insufficient evidence
- Owner: project maintainer
- Date registered: 2026-08-20
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0040,
  EXP-0002, DP-3, DP-4, DP-14, SC-RA-07, SC-WN-01, SC-RS-01,
  SC-RS-09
- Evidence class: registered synthetic/fault injection and component tests;
  exact private execution is historical scientific replay without a latency
  claim

## Hypothesis

At the unchanged 250 ms component deadline, the ADR-0040 runner delivers every
historical archive record exactly at its complete-record end, produces the same
schedule and value-free detector-input summaries for every registered input
permutation, and performs one explicit final flush without exposing a future
sample or suppressing incomplete-tail evidence.

This experiment promotes only the archive execution boundary. It may resume
EXP-0002, but cannot close DSP Gate A, establish a useful completion rate, or
justify changing the component deadline.

## Causal information budget

The execution planner may inspect the complete bounded development slice only
to verify identities, bounds, and construct a total schedule. The production
`DetectorInputPipeline` receives one normalized record no earlier than its
decoded end-exclusive/next-sample UTC. Its injected monotonic time is exactly
that end's offset from the earliest end in the plan. At each call, the pipeline
may use only the delivered record, prior state, the exact covering StationXML
epoch, frozen configuration, and the current clock.

Records later in the plan cannot be passed to or queried by the pipeline.
`finish` sees no new record and runs once after the last delivery at the same
clock instant. Offline planning and hashing are not processing latency. No
transport receipt, network delay, future waveform sample, ObsPy output, or
protected outcome is available.

## Baselines

- Simple/invalid baseline: retained EXP-0002 attempt 1, which sorted by record
  start, advanced to record start, and omitted `finish`. It is defect evidence,
  not a candidate.
- Current candidate: ADR-0040
  `eew-core/causal-archive-detector-input-replay/1`, complete-record-end order,
  exact end-offset clock, frozen 250 ms component deadline, and one final flush.
- Captured replay baseline: ADR-0028 remains separate and is not executed or
  relabeled by this experiment.

## Data and splits

- Synthetic development fixtures: project-authored miniSEED 3 records and
  StationXML covering exact/equal end times, 240 ms and 250 ms component
  availability separation, permutations, multiple stations, incomplete EOF,
  wrong provenance, and resource faults.
- Private development corpus/version: unchanged EXP-0002 acquisition receipt
  `ca47ee5bd161d55163a2fb92400b2b43f9aeff6b86dc77657583a43ac5c5cdc0`,
  manifest `0d6cabdd2bae8144139a6958ba66be8a563c7e00595c428575940303786b8cc1`,
  plan `ci-gate-a-smoke-2017-010-011-v1`.
- Private split: exact first 400 admitted record ordinals 0–399 from each of
  `CI.GSC..HN[ZNE]` and `CI.PASC.00.HH[ZNE]`, with the exact waveform and
  StationXML hashes frozen in EXP-0002. No additional record may replace a
  failure.
- Execution slices: GSC isolated; PASC isolated; GSC+PASC combined with GSC
  arguments first; the same combined input with PASC arguments first.
- Protected holdout: none defined or accessed.
- Leakage checks: no private execution before this registration is committed;
  no deadline, record count, availability rule, ordering field, bound, or
  promote criterion changes after the first successor result. The old
  five-second reachability diagnostic is not a baseline for the 250 ms result.
- Reference-label limitations: this is a replay-boundary experiment. Catalog
  context supplies no receipt time, phase label, or noise truth.

## Metrics and slices

### Primary

- early deliveries: exact zero;
- each scheduled UTC equals decoded end-exclusive UTC, and each monotonic value
  equals the exact non-negative offset from the earliest end;
- canonical schedule hash and ordered entry summaries: exact equality across
  forward, reverse, fixed shuffled, and equal-time permutations;
- detector-input value-free frame-summary hash and pipeline statistics: exact
  equality across equivalent permutations and the two combined-station argument
  orders;
- 240 ms component separation arrives before expiry while exact 250 ms
  separation observes the existing `deadline <= now` expiry boundary;
- final flush calls: exactly one; final clock advance: zero; pre-flush and flush
  frame counts reported separately;
- incomplete EOF tail: explicitly emitted unavailable, never omitted or called
  quiet exposure;
- prefix invariance: appending later scheduled records does not alter already
  emitted frame summaries;
- hard failures, poison state, rejected plans, record count, availability span,
  output count, and every unavailable/late reason with denominators.

### Secondary

- equal-availability group and maximum group size;
- earliest/latest availability and observed recordization spans by channel;
- available/unavailable frames for GSC and PASC, reported only as historical
  reachability/availability under this archive packetization;
- schedule/output hash repeatability and local execution duration, with no
  throughput or latency claim.

### Protected slices

None. GSC/PASC, isolated/combined, equal-time order, incomplete tail, deadline
boundary, wrong semantics, and every registered limit fault are separate
development slices.

## Resource and latency budget

- Hardware/profile: local Windows CPU path; record OS, CPU, logical cores, RAM
  when available, Rust version, and exact public commit.
- Maximum queue/batch wait: unchanged 250,000,000 ns component deadline.
- Default/hard runner bounds: 10,000/100,000 input records; one hour/seven days
  availability span; 100,000/200,000 output frames.
- Existing pipeline bounds: EXP-0002 configuration
  `512/2048/64/32/128/512`, default health, 0.5–20 Hz correction at 100 Hz,
  50 Hz causal resampling, bounded orientation, coherence `2/32/32/4096`.
- Private output: value-free schema only, at most 16 MiB per execution and
  stored outside every Git worktree. Raw payloads, sample arrays, and
  reconstructive derivatives are forbidden.
- Required fallback: typed rejection before a result or typed unavailable
  detector-input frame. No record-start clock, five-second wait, scalar,
  pass-through, or ObsPy fallback may be substituted.

Historical event-time replay provides no transport or warning latency. Wall
execution duration is diagnostic only.

## Calibration and uncertainty test

There is no probability to calibrate. Retain exact integer clock values and
declare end-exclusive availability conservative: it is the earliest complete-
record event-time boundary, not a measured provider emission or receipt. Report
all incomplete/late denominators and do not infer live completion probability.

## Failure-mode tests

- empty input; zero or over-hard limits; input-count, span, and output-frame
  capacity; time arithmetic overflow;
- non-historical evidence, nonzero historical monotonic receipt, and synthetic
  arrival not equal to decoded end;
- reverse and fixed permutations; equal availability with source, ordinal, and
  capture-ID tie-breaks; duplicate identity/record input;
- 240 ms before-deadline and exact-250 ms expiry behavior, a later skipped
  availability interval, and an incomplete final component set;
- final flush once, no clock advance during flush, repeat execution, isolated
  versus combined stations, and future-prefix invariance;
- pipeline hard failure or output-cap rejection discards the owned runner state
  and returns no partial promoted result;
- result serialization contains no raw payload, sample array, private path, or
  reconstructive value; public Git status and archive remain payload-free.

## Promote criteria

Promote the ADR-0040 execution boundary only if every registered class-5/6
invariant passes, all four exact private executions complete at 250 ms with
zero early delivery and one final flush, equivalent schedules/output summaries
are identical, all hard failures/unavailability are retained, no pipeline is
poisoned, no private data enters Git, and the complete local repository gate
passes.

Private available-frame count may be zero without failing this boundary: if
recordization makes the frozen 250 ms deadline infeasible, report that negative
result and resume EXP-0002 only to the extent the causal input supports. Do not
weaken the deadline after seeing counts.

## Continue criteria

Continue when an implementation or harness defect has one causal explanation
and can be fixed without changing availability, order, clock, deadline, slice,
or thresholds. Retain every invalid attempt. A latency model, different
deadline, partial-record streaming adapter, or new corpus requires a separately
registered lineage and, when material, an ADR.

## Kill criteria

Kill or roll back if the runner needs record-start exposure, future samples,
an outcome-selected delay/deadline, non-deterministic ordering, silent EOF
omission, unbounded state/output, payload/sample serialization, suppressed
unavailability, or relabeling as captured/modeled latency evidence.

## Provenance and rights

- Code/model/weights: Rust production archive normalization and detector-input
  pipeline; no learned model, Python runtime, or runtime comparator.
- Data/provider terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC
  dataset DOI `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`; private raw
  and derived samples remain outside every Git worktree and are not
  redistributed.
- License expression: public project remains `GPL-3.0-only`; no dependency is
  added.
- Patent/FTO notes: deterministic sorting and virtual-clock replay; no patent,
  FTO, provider-service, or legal-clearance claim.

## Results

Public implementation commit
`a6ca449f30fcde636e640973aa93d9c4ab3b8ebd` and duplicate-identity/
permutation hardening commit
`6aece2df7fb7d18bfc162f05f785b5862ae98483` implement the registered
runner and version-3 private wrapper. The exact final public tree passes
`cargo xtask ci`: 882/882 nextest tests, zero skipped, the 22-case official-
libmseed comparison, both dependency-policy graphs, 23,417 deterministic
fuzz-smoke executions, and every configured formatting, compile, lint,
doctest, Rustdoc, spelling, Actions, and TOML check.

The four registered private executions completed at the unchanged
250,000,000 ns deadline. GSC isolated admitted 1,200 records and emitted 2,742
frames: zero available, 2,742 unavailable, 2,741 before the final flush and
one from it. PASC isolated admitted 1,200 records and emitted 1,217 frames: 22
available, 1,195 unavailable, 1,214 before the final flush and three from it.
Both had zero hard failures and an unpoisoned pipeline. GSC recorded 21 late
records; PASC recorded 190. These are historical archive-packetization results,
not live completion probabilities.

The two combined executions each admitted 2,400 records, emitted 3,959 frames
(22 available and 3,937 unavailable), performed one final flush, and had zero
hard failures and no poison. Reversing the station argument order preserved the
exact canonical schedule hash, global frame-summary hash, pipeline statistics,
and both station-local scientific hashes. Each station-local scientific hash
also exactly matched its isolated execution. Registered reverse/fixed-shuffle,
equal-time, 240 ms versus exact-250 ms, incomplete-tail, prefix, provenance,
duplicate, count/span/output-cap, and no-clobber/private-output cases pass.

The earlier version-2 private wrapper executions are retained outside Git as
`metric_incomplete_not_promoted`: they established no per-instrument scientific
identity and are not substituted for the four version-3 results.

The frozen EXP-0002 natural comparison requires at least 30,000 matched valid
50 Hz samples per station. Even the impossible best-case upper bound from this
execution is zero for GSC and 1,100 for PASC (22 one-second frames times 50
samples), before validity and edge exclusions. Running ObsPy cannot satisfy the
registered exposure floor, so no ObsPy or natural-waveform comparison was run.
The paired human/machine report is
`../reports/2026-08-20-causal-archive-availability.md` and `.json`.

## Decision

Promote ADR-0040's bounded causal archive execution boundary for the registered
class-4/5/6 scope. Do not promote the observed availability counts, EXP-0002,
DSP Gate A, C0, latency, detector accuracy, or operational readiness. The
record-end schedule, end-offset clock, 250 ms deadline, limits, and final-flush
contract remain unchanged.

The negative exposure result invalidates the planning assumption that these
complete archive records can provide enough three-component 250 ms exposure
for EXP-0002. Before changing recordization, supported-stream treatment, or the
deadline, register a successor decision/experiment comparing causal semantics
such as per-channel watermarks or legally permitted partial-record/transport
capture. Do not weaken 250 ms after observing this result.
