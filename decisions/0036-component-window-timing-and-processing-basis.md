# ADR-0036 — Component windows select a precision-bounded timing basis and reject internal processing-basis resets

- Status: accepted
- Date: 2026-08-20
- Decision owners: current implementation lineage; maintainer review remains a
  public-candidate prerequisite
- Related iteration/gates/risks: Iteration 3; C0 real detector-input readiness;
  `SC-RA-07`, `SC-RA-08`, `SC-AD-12`, `SC-RS-01`, `SC-RS-09`
- Supersedes: ADR-0034 decision 3's claim that a unique instrument phase is
  already declared/carried by current inputs; tightens decisions 8-10 without
  changing the one-second coverage-window model

## Context

ADR-0034 correctly replaced transport-record boundary grouping with one-second
coverage windows on an instrument sample grid. Its correction also records the
observed `CI.GSC..HN[ZNE]` phases: 8.300, 8.391, 8.393, and 8.394 ms at 100 Hz.
Those observations invalidated two assumptions in the first implementation:

1. current miniSEED plus StationXML input does not declare one independent,
   immutable instrument-phase identifier; each record supplies a timestamp with
   a format-specific finite precision;
2. deriving a grid independently from every record and retaining the first
   arrival's grid makes the selected window time depend on network order.

The implementation keyed a pending window by ordinal and component group but
stored the first arrival's `SampleGrid`. A later record with the same ordinal
could therefore change the output time by changing arrival order. Worse, the
late check compared phase-dependent start instants: after a window at phase
8.393 ms finalized, another record for the same ordinal at 8.394 ms compared as
"later" and could reopen the finalized window.

A separate inspection found that one channel window may contain several record
slices while only the first record supplied metadata, response, rate, session,
and encoding basis to downstream health and correction. A metadata epoch or
response change inside the second could therefore scale or correct later samples
under the earlier record's basis. That violates the exact-epoch normalization
contract even when sample coverage is complete.

This is class-6 inspection plus class-5 registered synthetic/fault-injection
evidence. It is not a timing-accuracy, warning-time, or scientific-performance
result.

## Decision drivers

- Scientific effect: never assign samples to an unproven time index or apply one
  response across a retained epoch transition.
- Critical-path latency: use bounded integer comparisons during existing window
  emission; add no wait or lookahead.
- Reliability/failure containment: preserve raw slices and emit typed
  unavailable outcomes instead of poisoning later detector-input windows.
- Determinism/replay: window time and overlap ownership must not depend on
  network arrival permutation or record fan-out count.
- Licensing/data/patent/FTO: no new data, model, coefficient, dependency, or
  redistribution boundary.
- Security/privacy: all added evidence is fixed-size identity/timing metadata;
  no sample values enter summaries.
- Operational cost and staffing: bounded vectors already capped by
  `MAX_COMPONENT_RECORDS_PER_WINDOW`; no new unbounded state.
- Migration/compatibility: component and health summary identities must advance;
  no released capture, ledger, message, model, coefficient, or configuration
  format is rewritten.

## Options considered

### Option A — Put each record's exact phase in `WindowKey`

This is simple and exact, but the measured 1-93 microsecond representation
differences would split simultaneous components into separate windows. It
recreates the real-data reachability defect ADR-0034 removed.

### Option B — Keep the first arrival and silently round later records

This accepts the archive but makes output depend on network order, discards the
measurement residual, and permits a coarse timestamp to conceal a real fault.
It also does nothing about metadata/response transitions.

### Option C — Select one deterministic evidence basis, retain every residual,
and reject unproven continuous processing

This preserves measured jitter and source evidence while refusing ambiguity. It
cannot recover a latent phase more accurately than the input represents, so the
selected time remains an evidence reference rather than a claim of clock truth.

### Option D — Require a separately configured instrument-grid artifact

This could provide the strongest stable identity, but no accepted provider or
metadata contract currently supplies such an artifact. Inventing one from the
protected outcome would be circular. A future signed station/timing
configuration may supersede the selection rule after independent validation.

## Decision

Select Option C, with these exact rules:

1. `WindowIndex` remains the one-second ordinal. `finalized_through` stores that
   ordinal plus the selected reported start. Lateness compares ordinals, never
   phase-shifted instants.
2. One causally first record per canonical channel votes for the exact integer
   sample rate. The modal vote wins; a tie selects the lower rate solely as a
   deterministic bounded reference. Any disagreeing record remains rejected for
   continuous materialization, so the tie does not authorize processing.
3. Among those channel-first observations at the selected rate, choose the
   smallest timestamp quantum, then earliest implied window start, then immutable
   capture ID. These are evidence tie-breakers, not an accuracy ranking beyond
   the declared timestamp quantum.
4. For every slice, retain capture ID, source/window indices, count, observed
   window start and phase, timing basis and quantum, raw signed residual,
   permitted residual, and alignment verdict.
5. The permitted residual is the existing conservative boundary allowance:
   selected quantum plus observed quantum plus one nanosecond of duration
   rounding. A nonzero residual is accepted only when its magnitude does not
   exceed that allowance and is strictly less than half the selected sample
   period.
6. A residual at or beyond half a period is sample-index ambiguous even if a
   coarse format could represent it. The assembler rejects it. It does not wrap
   phase or guess an adjacent sample index.
7. Record boundaries inside each channel window are ordered by event time with
   immutable capture ID as the final tie-breaker. Each boundary retains sample,
   metadata snapshot/epoch, response hash, rate, transport session, and encoding
   relations.
8. A gap, rejected timing alignment, metadata epoch/snapshot transition,
   response transition, rate transition, session transition, or encoding
   transition makes the channel unavailable as one continuous DSP interval.
   Raw records and slices remain unchanged and accessible.
9. Snapshot hashes remain part of `ComponentGroupKey`, so records from different
   snapshots cannot be silently combined. Their transition remains visible in
   cross-window continuity.
10. Overlapping slices use deterministic causal/evidence ownership. A later
    slice cannot replace an already owned sample index. An otherwise complete
    overlap is degraded and retained, but does not reset DSP merely because a
    duplicate sample was supplied twice.
11. Waveform health, scalar passband filtering, and response correction inspect
    the component processing contract before materialization. Rejection clears
    any prior causal state and returns a typed unavailable result. It is a data
    outcome, not a structural error and not a detector-pipeline poison event.
12. The component assembler/window schema advances to version 2, waveform-health
    analyzer/channel/window schemas advance to version 2, and the composed
    `eewctl waveform assemble` report advances to version 9.

No rule above claims that the selected phase equals physical clock truth. No
threshold was chosen after viewing a detector or protected scientific outcome.

## Consequences

### Positive

- arrival permutation no longer selects a different window time;
- a finalized ordinal cannot reopen under representational phase jitter;
- raw timing residuals and precision lineage remain machine-readable;
- measured SCEDC jitter is accepted without rounding it away;
- high-rate/coarse-time sample-index ambiguity fails closed;
- no response, rate, session, or encoding transition can be silently processed
  through one representative record;
- unavailable data does not poison later windows.

### Negative

- summaries are larger and their current schema versions change;
- conservative rejection can withhold usable data near a sample-period wrap;
- the selected reference can be offset within the source format's admitted
  uncertainty because current inputs do not expose a unique latent grid;
- downstream code must handle explicit health/correction unavailability.

### Unknown/residual risk

- real providers may expose timing corrections or clock-quality semantics not
  represented by the current three miniSEED precision classes;
- a future signed station-grid configuration may be more stable across long
  outages and format changes;
- the current rule has class-5/6 evidence only and needs captured-latency replay
  plus prospective timing-quality review before any operational claim;
- duplicate-overlap value disagreement is retained and degraded but does not yet
  have a calibrated conflict policy.

## Validation and rollback

- Registered benchmark/gate: C0 component timing and internal processing-basis
  engineering invariants.
- Success criterion: permutation-identical summary bytes; all four recorded GSC
  phases accepted under their declared precision; immediately over-bound and
  half-period-ambiguous cases rejected; ordinal late protection; epoch/response,
  rate, session, encoding, snapshot, and overlap regressions; typed
  non-poisoning health and correction outcomes; full repository gate green.
- Failure/rollback trigger: any order-dependent timing basis, raw residual loss,
  unreported basis transition, incorrect continuous materialization, state leak,
  or downstream hard failure on a registered unavailable case.
- Compatibility plan: retain prior versions in git history and never rewrite an
  immutable evidence artifact. There is no released external reader for the
  in-memory component/health summaries. Any future persisted reader must dispatch
  on the explicit version rather than treating version 1 and 2 as interchangeable.

## Provenance

- ADR-0034 and its retained `CI.GSC..HN[ZNE]` phase table;
- miniSEED 2 fixed-header, Blockette 1001, and miniSEED 3 timestamp precision as
  retained by `eew-ingest::TimingPrecision`;
- `internal/STATUS.md` 2026-08-20 C0 correctness findings;
- exact public implementation commit
  `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` and registered tests in
  `crates/eew-core/src/components.rs`, `waveform_health.rs`,
  `causal_filter.rs`, and `response_correction.rs`;
- `evidence/reports/2026-08-20-component-window-timing-and-processing-basis.md`
  and its machine-readable JSON companion.
