# ADR-0041 — Coverage-watermark replay separates scientific completeness from recordization latency

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0028,
  ADR-0034, ADR-0036, ADR-0040, EXP-0002, EXP-0004, DP-3, DP-4, DP-14,
  R2, SC-RA-07, SC-WN-01, SC-RS-01, SC-RS-09
- Supersedes: none; adds a historical scientific-replay successor while
  retaining ADR-0040 as the unchanged 250 ms complete-record baseline and
  retaining ADR-0028 as the captured-latency boundary

## Context

ADR-0040/EXP-0004 corrected the archive replay clock and final flush without
changing the 250 ms component deadline. The exact first-400-record development
slices then produced zero available GSC frames and 22 available PASC frames.
Observed complete-record durations were approximately 1.84–6.92 seconds for
GSC and 0.49–3.55 seconds for PASC. The frozen EXP-0002 minimum is 30,000
matched valid 50 Hz samples per station; the impossible pre-exclusion upper
bounds from those available frames are zero and 1,100.

This is an honest negative result for complete-record availability under the
250 ms wait. It does not show that the corrected waveform values are unsuitable,
and it does not establish how a live SeedLink provider packetizes or times the
same streams. Archive objects may be repacketized for storage and contain no
captured server receipt. Lengthening the deadline after seeing the counts would
weaken a frozen threshold. Treating a fitted or invented archive clock as live
would change the evidence class.

Gate A still needs a small representative natural-record review of the exact
representation consumed by a detector or picker. A bounded scientific replay
can answer whether complete common-coverage windows produce correct values and
time grids, but it must retain the availability instant at which that coverage
became knowable and must not claim operational latency.

## Decision drivers

- Scientific effect: expose exact common-coverage component windows to the
  existing correction/resampling/orientation chain without future samples or
  record-boundary dependence.
- Critical-path latency: retain and report recordization wait and component
  availability spread; do not turn either into a passed 250 ms or live-latency
  result.
- Reliability/failure containment: expected streams, gaps, resets, missing
  coverage, EOF, capacity, and stalled frontiers must be explicit and bounded.
- Determinism/replay: input/station permutations and equivalent sample
  packetizations must not change station-local scientific output.
- Licensing/data/patent/FTO: reuse the authorized private development slice
  without adding payloads, sample arrays, or reconstructive derivatives to Git.
- Security/privacy: require explicit stream registries and bounded value-free
  summaries; never infer or log private identities beyond registered summaries.
- Operational cost and staffing: implement one Rust modular-monolith staging
  seam and share the existing downstream analyzers rather than create an
  offline Python signal path.
- Migration/compatibility: add identities and readers; do not rewrite capture,
  ledger, archive replay, component-window, or detector-input schemas in place.

## Options considered

### Option A — Increase the component deadline to the observed record duration

A five- to seven-second wait would make more archive windows complete, but it is
chosen after viewing the negative 250 ms result, mixes recordization with
component reorder, and would still provide no live receipt evidence. Rejected.

### Option B — Exclude slow streams or accept a one-component fallback

Gate A may explicitly exclude unsupported stream classes, but the current
candidate consumes canonical three-component evidence and both development
stations would lack the frozen representative comparison. A silent suffix-
selected or scalar fallback would change the representation and hide missing
exposure. Rejected for this successor. A future detector may register and score
a separate degraded representation.

### Option C — Buffer explicit streams to a causal coverage watermark

Ingest each complete historical record no earlier than its ADR-0040 end time.
Maintain bounded per-stream observation and coverage frontiers. Decide a
one-second station window only after every explicitly registered stream has
proved coverage or a typed barrier through the window. Release complete windows
through the production downstream analyzers and retain the exact release time,
recordization wait, and component spread. Selected for historical scientific
replay only.

### Option D — Decode or distribute partial transport records

A bounded partial-record interface could reduce recordization wait only when
the transport and encoding make earlier samples independently available. The
archive does not preserve such framing, and compressed miniSEED cannot be
assumed incrementally decodable. This changes ingestion, capture, protocol,
compatibility, and provider-rights boundaries. Deferred pending a separate ADR
and exact transport evidence.

### Option E — Use captured or capture-fitted modeled latency

Exact ingress capture with server receipt clocks is the correct class-2 path;
a versioned capture-fitted packetization model is the correct class-3 path.
Neither exists for this exact slice. Required before an operational latency or
deadline claim, but not fabricated as part of this class-4 successor.

## Decision

1. Add historical runner identity
   `eew-core/causal-coverage-watermark-detector-input-replay/1`, window identity
   `eew.coverage-watermark-component-window/1`, and value-free result schema
   `eew.causal-coverage-watermark-replay.summary/1`. The identities are additive;
   ADR-0040 readers and results remain unchanged.
2. Input records must satisfy the complete ADR-0040 historical semantics:
   evidence class 4, zero historical monotonic receipt, and synthetic arrival
   exactly equal to decoded end-exclusive UTC. Canonical planning and duplicate
   rejection are reused. No record becomes visible before that end.
3. The caller supplies a bounded expected-stream registry before execution.
   Each entry names full provider/session-independent FDSN stream identity,
   component group, metadata snapshot/epoch, role, sample rate, phase, and
   timing basis. Runtime arrival order or channel suffix cannot create or remove
   an expected dependency.
4. For each expected stream, retain two monotonic event-time frontiers:
   `observed_through`, through which available records prove coverage or an
   explicit continuity/metadata barrier, and `contiguous_coverage_through`,
   through which every exact sample is available on one compatible grid. A
   later record may prove an intervening gap but cannot silently bridge it.
5. A station decision watermark is the minimum `observed_through` of every
   expected stream in that group. Every one-second station-local window at or
   below that watermark is decided exactly once in event-time order:
   - complete compatible coverage emits a coverage-ready component window;
   - a gap, partial span, incompatible rate/unit/response/grid, reset, duplicate
     conflict, or proven missing component emits typed unavailability.
   EOF is an explicit barrier and flushes every retained undecided window once.
6. A coverage-ready window references immutable source records and exact sample
   slices. It retains each contribution's capture identity and complete-record
   availability, the earliest and latest contributing availability, component
   availability spread, window end, release availability, and
   `release_availability - window_end` recordization wait. It contains no copied
   payload in its value-free summary.
7. Release occurs no earlier than the latest complete-record end needed to
   decide the window. The fresh monotonic release clock is the exact checked
   offset from the earliest release availability in the finite plan. A later
   record cannot revise an emitted window; any conflict becomes a later typed
   observation rather than replacement.
8. Refactor the existing Rust detector-input implementation so both the live
   component assembler and this stager feed one shared downstream
   health/correction/resampling/orientation/coherence implementation. The
   successor must not implement a simplified waveform or Python production
   path. Provenance must state that component assembly was coverage-watermark,
   not deadline-finalized.
9. The existing 250 ms `ComponentAssembler` deadline is neither increased nor
   declared passed. ADR-0040 remains the exact baseline. Because the successor
   admits already decided component windows, that deadline is not reapplied or
   relabeled. Recordization wait is reported separately for every decision.
10. Equivalent input and station permutations must produce identical plan,
    window-decision, and scientific hashes. Equivalent legal packetizations of
    the same samples must produce identical station-local scientific output;
    their release/recordization metrics may differ and must remain visible.
11. Default/hard finite-plan limits remain 10,000/100,000 records, one
    hour/seven days, and 100,000/200,000 output decisions. Reuse existing
    component group/stream/window/slice caps where they are tighter. Any
    prospective/live form requires a separately registered idle/stall deadline;
    this finite historical runner cannot stall past EOF.
12. All successor results remain class 4 for scientific suitability only.
    They cannot establish captured or modeled latency, a live completion SLO,
    provider availability, warning time, detector accuracy, or operational
    qualification.

## Consequences

### Positive

- Natural waveform values can be evaluated without exposing a complete record
  early or discarding common coverage because unrelated record boundaries end
  at different times.
- Scientific output and recordization delay become separate, explicit products.
- Gaps, resets, missing streams, and EOF cannot create an indefinite finite-run
  stall or disappear from denominators.
- The live downstream analyzer path remains shared and independently testable.

### Negative

- The class-4 stager may emit a scientifically usable window several seconds
  after its sample interval; it provides no warning-time benefit.
- Explicit expected-stream registries and dual frontiers add bounded state and
  compatibility surface.
- Refactoring the downstream pipeline creates a failure-atomicity and lineage
  risk that requires exact old-path regression tests.
- A successful natural comparison still does not qualify the current complete-
  record live deadline path.

### Unknown/residual risk

- Archive packetization may differ materially from live SeedLink framing.
- The exact private slices may still fail the frozen valid-sample or natural-
  class requirements after startup and edge exclusion.
- It is not yet known whether public live streams can support a useful
  recordization/stall budget or require a partial-record/provider change.
- Overlap conflicts and metadata barriers observed in a broader corpus may
  require an additive reason or schema version.

## Validation and rollback

- Registered benchmark/gate:
  `evidence/experiments/EXP-0005-coverage-watermark-scientific-replay.md`.
- Success criterion: exact no-early-release and frontier arithmetic; explicit
  expected streams; deterministic permutations; sample-packetization scientific
  invariance with differing availability retained; gap/reset/missing/EOF and
  bounds; station isolation; shared-downstream equivalence; private value-free
  execution; complete local gate. Scientific comparison promotes only if its
  separately frozen exposure and numeric criteria pass.
- Failure/rollback trigger: future-sample exposure, arrival-inferred dependency,
  silent barrier bridging, emitted-window revision, input-order scientific
  change, unbounded pending state, hidden recordization wait, payload leakage,
  old-path regression, or any latency/250 ms relabeling disables the successor.
- Compatibility plan: preserve ADR-0028, ADR-0040, component assembly, detector-
  input, capture, ledger, and prior report readers. New frontier/window/result
  semantics require additive versions; immutable evidence is never rewritten.

## Provenance

- `planning/01-direction-and-architecture.md` exact-input and latency rules;
- `planning/02-evaluation-goals.md` evidence classes and clock decomposition;
- `planning/03-iterative-build-plan.md` archive replay and Iteration 3 gates;
- `planning/10-independent-streaming-dsp-review-plan.md` packetization,
  component, prefix, reset, and Gate A requirements;
- ADR-0028 captured replay boundary;
- ADR-0034 coverage-based windows and unchanged deadline meaning;
- ADR-0036 component-window timing and processing basis;
- ADR-0040 complete-record availability baseline;
- EXP-0002 frozen comparison convention and exposure floor;
- EXP-0004 and
  `evidence/reports/2026-08-20-causal-archive-availability.{md,json}` negative
  complete-record result;
- unchanged SCEDC rights/citation lineage recorded by EXP-0002/EXP-0004;
- public pre-registration head
  `6aece2df7fb7d18bfc162f05f785b5862ae98483`.
