# ADR-0047 — Independent Gate-A reference uses bounded semantic sample identity

- Status: accepted
- Date: 2026-08-24
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, ADR-0034,
  ADR-0036, ADR-0038, ADR-0039, ADR-0041, EXP-0008, SC-RA-07,
  SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: no accepted production decision. It creates a new independent-
  reference lineage after EXP-0008 exhausted
  `exact-no-shift-no-interpolation/1`; EXP-0008 and its artifacts remain
  immutable.

## Context

EXP-0008 completed under its frozen convention. Stage 1 passed at 75,950 GSC
and 39,650 PASC candidate-valid 50 Hz samples, and all six independent response-
grid comparisons passed. Its natural-record evaluator nevertheless found zero
exact timestamp joins for every channel and canonical axis. No review plot or
required physical-review class could be produced, so natural-record comparison,
physical review, DSP Gate A, and C1 closed at `insufficient_evidence`.

That result is valid. It cannot be retried by changing the join rule in place.
The exact-join assumption is also incompatible with the already accepted timing
model:

- ADR-0036 selects one deterministic component-window timing basis and retains
  every other record slice's signed residual. A nonzero residual is admitted
  only within the sum of both encoded timing quanta plus one nanosecond and
  strictly below half a sample period.
- ADR-0039 decimates semantic native indices `0, 2, 4, ...` and reports them on
  the selected station-local grid. It does not interpolate samples to a UTC-
  zero grid.
- The independent ObsPy trace retains the encoded start time of its own trace
  representative. Exact equality therefore compares two potentially different
  finite-precision representatives after production has deliberately preserved
  the semantic sample identity between them.

The zero joins show that exact equality cannot review this corpus under the
frozen EXP-0008 convention. They do not establish that every mismatch is within
representational precision, that the same semantic samples exist, or that the
values agree. Those are the falsifiable questions for a new lineage.

The project needs a reference convention that can compare the representation
production actually consumes without fitting a waveform shift, hiding a clock
fault, or adding a signal transformation absent from production.

## Decision drivers

- Scientific effect: compare the same indexed physical observations while
  retaining both encoded times and their uncertainty; never turn waveform
  similarity into timing evidence.
- Critical-path latency: change only the offline reference harness and private
  evidence export. Add no production wait, lookahead, interpolation, or signal
  delay.
- Reliability/failure containment: a missing, duplicate, ambiguous, wrong-rate,
  discontinuous, outside-precision, or half-period mapping remains typed and
  cannot silently reduce a denominator.
- Determinism/replay: construct the complete alignment plan with bounded integer
  timing and sample-index metadata before amplitude values can influence it.
- Licensing/data/patent/FTO: reuse only the already authorized private EXP-0008
  development objects; add no provider request, dataset, coefficient, model,
  runtime dependency, or redistribution permission. Standard integer index
  reconciliation creates no new patent conclusion.
- Security/privacy: retain only bounded value-free timing evidence and private
  comparison values outside every Git worktree. No local path, payload, sample,
  or reconstructive derivative enters Git.
- Operational cost and staffing: extend the existing Rust exporter and pinned
  offline Python evaluator instead of creating a second production waveform
  path or general-purpose resampler.
- Migration/compatibility: advance the unreleased private export/evaluation
  identities. Never reinterpret an EXP-0008 sealed artifact or result.

## Options considered

### Option A — Stop with EXP-0008

Retain C1 as `insufficient_evidence` and perform no successor. This is honest
and remains the rollback state. It leaves the known mismatch between the
production timing contract and the independent exact-join convention
unexamined, so it is not selected while a bounded development-only test exists.

### Option B — Repeat exact timestamp equality

Run a new export but retain `exact-no-shift-no-interpolation/1`. EXP-0008 has
already answered that question on the exact corpus: every join is absent.
Repeating it would be a same-lineage retry with no new hypothesis. Rejected.

### Option C — Fit a lag or shift from waveform values

Cross-correlate production and reference values, select the best lag, and align
there. This would use the scientific outcome to define its own comparison,
could hide an actual clock or delay defect, and would make the registered zero-
lag metric circular. Rejected. No correlation, event arrival, plot judgment, or
amplitude may choose an alignment.

### Option D — Interpolate or fractionally resample the reference to production

A fixed sinc, FFT, or polyphase interpolator can evaluate a band-limited
reference at arbitrary production timestamps without fitting a lag. It would
still introduce a waveform transformation, edge behavior, numerical error,
and potentially noncausal support that the production integer decimator does
not consume. The known contradiction does not yet justify that additional
method. Rejected for EXP-0009; a future consumer that truly requires a common
UTC sample grid needs its own production and reference decision, latency, and
validation package.

### Option E — Pair by bounded semantic sample identity

Pair a production output with the independent reference sample having the same
FDSN stream, one-second window ordinal, and native semantic sample index.
Require the independently decoded and production-reported timestamps to agree
within the existing ADR-0036 per-observation precision allowance and remain
strictly less than half a native sample period. Retain both timestamps and the
signed residual. Build and hash this mapping before reading amplitudes. Select
no nearest-looking waveform and perform no interpolation. Selected.

### Option F — Pair by ordinal alone

Ignore timestamps and compare the nth production value with the nth reference
value. This could bridge gaps, resets, duplicated records, or a whole-sample
clock error. Rejected. Semantic identity is necessary but not sufficient; the
precision-bounded time relationship, continuity, and uniqueness must also
hold.

## Decision

Select Option E for a new development-only EXP-0009 lineage.

### 1. Exact mapping identity

1. The reference-alignment identity is
   `metadata-derived-semantic-sample-projection/1`.
2. A production target is identified by exact FDSN stream, component window
   ordinal, and 50 Hz output sample index. At the registered 100-to-50 ratio,
   output index `j` corresponds only to native semantic sample index `2*j` in
   the same one-second window.
3. An independent reference candidate is identified by exact FDSN stream,
   uninterrupted reference segment, component window ordinal, and 100 Hz native
   sample index. Gaps, overlaps, or trace splits do not disappear merely because
   two arrays can be concatenated.
4. Exactly one reference candidate must satisfy the semantic identity. Zero is
   unavailable; more than one is ambiguous. Neither case permits selection by
   timestamp distance or amplitude.

### 2. Precision-bounded time reconciliation

5. For the unique semantic candidate, retain the exact production timestamp,
   independently decoded reference timestamp, and signed
   `reference - production` residual.
6. The exporter provides the value-free `ComponentWindowTimingBasis` and
   `ComponentSliceTimingObservation` fields necessary to identify which source
   contribution owns the semantic sample. The evaluator recomputes the
   ADR-0036 allowance as selected timing quantum plus observed timing quantum
   plus one nanosecond; a serialized allowance that disagrees is invalid.
7. The residual magnitude must not exceed that exact per-observation allowance
   and must be strictly less than half the 10,000,000 ns native sample period.
   Equality at half a period is ambiguous and refused.
8. Within one available production frame, mapped native indices are unique,
   strictly increasing, and differ by exactly two. A reference sample cannot be
   reused by two production targets.
9. Neither timestamp is rewritten. The reference value is compared under a
   paired key that retains both time observations; the result does not claim a
   more accurate latent physical clock than either source encodes.

### 3. Value independence and signal behavior

10. Build, validate, serialize, and hash the complete alignment plan from
    identities, rates, counts, timestamps, precision bases, timing quanta,
    continuity, and fixed ratio before amplitude arrays enter the mapping
    function. Mutating every amplitude while holding metadata fixed must leave
    the alignment-plan hash unchanged.
11. Grid reconciliation performs no interpolation, fractional grid shift,
    timestamp relabeling, sample duplication, or added delay. The existing
    independently applied, production-declared residual signal-delay correction
    remains separate and unchanged.
12. Independent response removal, target filtering, causal anti-alias filtering,
    orientation, edge guard, response-grid comparison, numerical thresholds,
    review classes, and claim limits remain the EXP-0008 values. Only the
    production/reference pairing identity changes.

### 4. Evidence and execution boundary

13. EXP-0009 may reuse the exact locally retained 33-object EXP-0008 development
    receipt after all hashes, sizes, and placements pass. It authorizes no
    listing, download, substitution, interval change, or protected access.
14. Before any private waveform or old Stage-2 value is accessed, the
    registration must merge internally; the public exporter/evaluator must pass
    the complete registered synthetic/fault matrix and local repository gates;
    that implementation must merge; and an additive exact commit/tree/source/
    lock/package/command binding must merge internally.
15. A scientific attempt uses a fresh verified-empty no-clobber parent, one
    exporter invocation, and one atomic evaluator invocation. It never consumes
    or reinterprets an EXP-0008 sealed export.
16. Every candidate target must map exactly once. Any missing, ambiguous,
    duplicate, outside-precision, or discontinuous mapping makes the natural
    comparison `insufficient_evidence`; an implementation/contract violation
    invalidates the attempt. A sufficient mapped comparison that misses a
    frozen numerical limit is `fail`.
17. A C1 pass still requires every synthetic engineering invariant, all six
    response-grid comparisons, all six channel and both canonical station
    comparisons, and every required quiet/noisy, morphology, instrument, and
    continuity review class. It does not select a detector or establish latency.

## Consequences

### Positive

- The independent comparison can test the representation production actually
  consumes without manufacturing a common UTC grid.
- Timing uncertainty remains explicit and auditable per mapped sample rather
  than being discarded by equality failure or hidden by interpolation.
- The alignment is provably independent of waveform agreement.
- No production DSP, timestamp semantics, latency, or public artifact changes.

### Negative

- The offline exporter/evaluator contract grows to carry bounded slice-owner
  timing evidence.
- The comparison cannot detect a physical timing error smaller than the
  admitted source precision; it can only state that limitation.
- A single unmapped candidate keeps the scientific verdict insufficient, even
  if more than 30,000 other samples would otherwise be available.
- The same development corpus has already influenced design and can never be an
  untouched protected holdout.

### Unknown/residual risk

- It is unobserved whether all exact EXP-0008 targets have a unique semantic
  reference candidate within the ADR-0036 allowance.
- ObsPy merge/split semantics may expose a discontinuity or duplicate that the
  first implementation must not smooth over.
- Passing value comparisons would support only the two exact station/instrument
  classes and intervals; regional passband suitability and detector accuracy
  would remain unproved.
- Physical clock truth and live packetization still require captured timing,
  clock-quality evidence, and later prospective review.

## Validation and rollback

- Registered benchmark/gate:
  `evidence/experiments/EXP-0009-metadata-derived-semantic-reference.md` and
  machine registration
  `EXP-0009-metadata-derived-semantic-reference-registration.json`, SHA-256
  `34bea8e8bb074b8976b7a5fab36095ed7dd2f489c108db1b77ea29cb12670f2b`.
- Success criterion: before private access, exact/positive/negative/boundary/
  outside/half-period/rate/duplicate/gap/window-edge/packetization/permutation/
  frame-phase/value-independence/old-identity/atomic-cap synthetic cases pass;
  focused Python tests, Ruff, strict mypy, and `cargo xtask ci` pass. Scientific
  C1 then follows only the separately registered EXP-0009 verdict rule.
- Failure/rollback trigger: amplitude-dependent alignment, an interpolated or
  relabeled sample, hidden residual, nonunique mapping, silent gap bridge,
  changed production science or frozen limit, artifact reuse, private-data
  publication, or unbounded/non-atomic output disables EXP-0009. Retain the
  EXP-0008 `insufficient_evidence` result as the current scientific verdict.
- Compatibility plan: assign new private export/evaluator schemas and method
  identities; retain all EXP-0008 readers, criteria, reports, and private
  artifacts unchanged. A changed alignment rule requires another experiment
  lineage and, if durable, a superseding ADR.

## Provenance

- `planning/02-evaluation-goals.md` evidence classes, deterministic replay,
  statistical rigor, executable gate, and reporting rules;
- `planning/09-validation-datasets-and-corpus-plan.md` development reuse,
  protected leakage, exact joins, rights, and readiness rules;
- `planning/10-independent-streaming-dsp-review-plan.md` time-grid, delay,
  resampling, packetization, reset, and real-record review requirements;
- `planning/11-regional-statistical-power-and-latency-budget.md` development
  versus protected evidence and no-latency-claim boundary;
- ADR-0034, ADR-0036, ADR-0038, ADR-0039, ADR-0040, and ADR-0041;
- `evidence/reports/2026-08-24-exp0008-stage-2-evaluation.{md,json}`;
- public implementation at commit
  `eb39574eeda75d347456482cf38a6c14d3d9bff1`, tree
  `b488fc74c644b1164aa8a71fcac305b4e7033000`;
- the exact EXP-0008 provider inputs remain private under
  `scedc-aws-direct-grant/2026-08-16`, SCEDC dataset DOI
  `10.7909/C3WD3xH1`, and CI network DOI `10.7914/SN/CI`.
