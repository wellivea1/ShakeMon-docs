# ADR-0040 — Causal archive replay uses complete-record availability and an explicit final flush

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0028,
  ADR-0034, ADR-0036, ADR-0039, DP-3, DP-4, DP-14, SC-RA-07,
  SC-WN-01, SC-RS-01, SC-RS-09
- Supersedes: the record-start processing clock and omitted final flush in the
  development-only `gate_a_spike` harness; does not supersede captured replay
  under ADR-0028

## Context

EXP-0002 attempt 1 handed a complete archive record to the detector-input
pipeline while its replay clock was still at that record's start. A record may
contain several seconds of samples, so this exposed future samples relative to
the declared processing clock. The harness also sorted by start time and never
called `DetectorInputPipeline::finish`. Its component counts are therefore not
causal availability, deadline, or latency evidence.

The archive-normalization seam already records the exact end-exclusive instant
as the historical record's synthetic arrival UTC because that is the earliest
instant at which the complete record can exist. It fixes the evidence class to
`historical_scientific_replay` and the absent historical process-monotonic
receipt to zero. The missing boundary is a deterministic execution contract
that maps those end instants to one fresh monotonic clock, delivers no record
early, preserves the existing component deadline, and closes the finite input
explicitly.

This is not captured-latency replay. Archive recordization supplies event-time
availability but contains no provider receipt or network delay. It may reveal
that a multi-second record is intrinsically too late for a 250 ms component
wait, but it cannot measure live transport latency or justify changing that
wait after viewing the result.

## Decision drivers

- Scientific effect: never expose a sample before the complete record carrying
  it can exist, and retain incomplete/reset exposure at EOF.
- Critical-path latency: evaluate the already frozen 250 ms component deadline
  without adding sleep, lookahead, fitted delay, or an outcome-selected wait.
- Reliability/failure containment: reject wrong evidence/arrival semantics,
  overflow, excessive span/count/output, and pipeline failure explicitly.
- Determinism/replay: equivalent input permutations must produce one total
  record order, one schedule hash, and identical value-free frame summaries.
- Licensing/data/patent/FTO: reuse the admitted private archive bytes without
  copying payloads, samples, or reconstructive derivatives into Git.
- Security/privacy: summaries are bounded and value-free; input and output
  allocations have explicit compiled maxima.
- Operational cost and staffing: keep this historical adapter in the Rust
  modular monolith and reuse the production normalization and detector-input
  pipeline.
- Migration/compatibility: add a versioned historical replay identity and
  result schema; do not rewrite capture, canonical-ledger, or prior evidence
  formats.

## Options considered

### Option A — Keep the record-start clock

This keeps the example small and maximizes apparent component completion, but
it exposes samples from the future and invalidates every deadline or causal
claim. Rejected.

### Option B — Advance by ordinal or a fixed per-record increment

A synthetic epsilon prevents a frozen clock, but the selected increment has no
relationship to when a record can exist. Results would depend on packet count
and could hide multi-second recordization. Rejected.

### Option C — Map complete-record end UTC to a fresh monotonic replay clock

Use the earliest record end as UTC origin and monotonic zero, preserve every
checked end-time offset exactly, order equal instants by immutable identity,
deliver at that instant, and flush once at EOF. Selected.

### Option D — Fit provider packetization and transport latency

A capture-fitted model could support modeled-latency replay, but no registered
capture model exists for this archive slice. Inventing one here would change
the evidence class and contaminate Gate A. Deferred.

## Decision

1. The new runner accepts only `NormalizedWaveformRecord` values produced with
   `historical_scientific_replay` evidence, zero historical monotonic receipt,
   and synthetic arrival UTC exactly equal to the record's decoded
   end-exclusive/next-sample instant. Any mismatch is a typed failure before
   detector-input execution.
2. Complete-record availability is that exact end-exclusive UTC instant. The
   runner never uses record start, file enumeration, normalization order, or
   wall time as availability.
3. Ordering identity `eew.archive-replay.order/end-identity-v1` sorts by:
   availability UTC; provider; endpoint; session; canonical source; original
   source; archive ordinal/record sequence; capture record ID. The last field
   makes the order total.
4. Clock identity `eew.archive-replay.clock/end-offset-v1` maps the earliest
   availability UTC to monotonic zero. Each delivery's monotonic instant is the
   exact checked non-negative UTC difference from that origin. The injected
   manual UTC and monotonic domains advance by the same integer duration; they
   are typed separately and are never subtracted across domains.
5. Planning may verify and sort the bounded finite input before execution, but
   the production pipeline receives only the record whose scheduled instant has
   been reached. Future planned records cannot alter an emitted frame.
6. The pipeline configuration, including the EXP-0002 250 ms component
   deadline, is unchanged. Equal-availability records share a clock instant and
   follow the total order. A later record at or beyond an earlier pending
   window's deadline observes the existing `deadline <= now` expiry rule; the
   runner does not coalesce by station or window.
7. After the final scheduled delivery, call `DetectorInputPipeline::finish`
   exactly once at the same last-availability clock instant. A final flush is an
   explicit finite-input boundary, not an additional wait or latency sample.
   Frames emitted by normal delivery and by final flush are counted separately.
8. Runner identity
   `eew-core/causal-archive-detector-input-replay/1` emits value-free schema
   `eew.causal-archive-detector-input-replay.summary/1`. It retains ordering and
   clock identities, limits, record count, origin/last availability, span,
   schedule hash, component deadline, pre-flush/flush frame counts, final clock,
   output-summary hash, final-flush flag, and nested pipeline statistics. It
   contains no provider payload or sample array.
9. Default bounds are 10,000 records, one hour of availability span, and
   100,000 output frames. Compiled hard maxima are 100,000 records, seven days,
   and 200,000 frames. Construction rejects zero limits, an empty plan,
   over-limit input, reverse/overflowed time, and output-capacity overflow.
10. The public diagnostic accepts one or more station pattern/StationXML pairs,
    can execute isolated and combined permutations through this same runner,
    and emits the versioned summary. It does not implement a simplified sample
    path or run ObsPy.
11. All results retain evidence class 4 for scientific reachability only. No
    receipt latency, completion-rate SLO, warning time, detector accuracy,
    provider availability, or operational qualification follows.

No threshold, corpus slice, correction candidate, resampler, detector input,
or component deadline changes.

## Consequences

### Positive

- A detector-input frame cannot consume an archive record before its last
  carried sample exists.
- Multi-second recordization remains visible against the frozen deadline.
- Equal-time and input-permutation behavior becomes deterministic and hashable.
- EOF tails, missing components, and resets cannot disappear because a caller
  forgot to flush.
- The same bounded runner supports isolated and multi-station Gate A checks.

### Negative

- Availability may be several seconds after a window's samples and can produce
  many typed incomplete/late windows at the unchanged 250 ms deadline.
- Holding and sorting a finite normalized slice requires bounded memory before
  execution.
- End-exclusive time is a conservative complete-record boundary, not a
  captured provider emission or receipt timestamp.

### Unknown/residual risk

- Archive packetization may differ from live SeedLink packetization.
- The retained 400-record slices may not include every reset or availability
  pattern needed for Gate A.
- A future modeled-latency adapter requires a separately registered,
  capture-fitted model and new evidence identity.
- This boundary does not resolve the independent ObsPy/evalresp or
  natural-arrival evidence still required by EXP-0002.

## Validation and rollback

- Registered benchmark/gate:
  `evidence/experiments/EXP-0004-causal-archive-availability.md`.
- Success criterion: exact availability and clock mapping; permutation and
  equal-time order identity; explicit 240 ms versus exact-250 ms deadline
  boundary; prefix, incomplete-tail, and final-flush proofs; wrong evidence,
  arrival, clock, limit, and output-cap failures; isolated/combined
  deterministic summaries; no private bytes in Git; complete local gate green.
- Failure/rollback trigger: any delivery before record end, input-order
  dependence, omitted/double flush, silent clock coercion, future-prefix effect,
  unbounded output, raw/sample leakage, or changed 250 ms criterion disables
  the runner and leaves EXP-0002 invalidated.
- Compatibility plan: retain ADR-0028 capture replay and all released readers
  unchanged. Future archive ordering, clock, or summary semantics require new
  identities and compatibility tests; historical reports are never rewritten.

## Provenance

- `planning/01-direction-and-architecture.md` deadline and raw-capture rules;
- `planning/02-evaluation-goals.md` evidence classes, exact clock domains,
  DP-3/4/14, and replay determinism;
- `planning/10-independent-streaming-dsp-review-plan.md` Gate A replay,
  scheduling, prefix, reset, and failure-atomicity invariants;
- ADR-0028 canonical captured replay, including its explicit archive-adapter
  limitation;
- ADR-0034, ADR-0036, and ADR-0039 component timing/grid decisions;
- EXP-0002 invalid attempt 1 and its retained causal-clock/final-flush defects;
- public `archive_ingest` and `DetectorInputPipeline` implementations at exact
  pre-registration head `d8fa9c8804fea0728016de34ebb9475e71ed796b`.
