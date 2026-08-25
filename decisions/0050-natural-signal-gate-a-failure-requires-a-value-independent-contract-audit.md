# ADR-0050 — Natural-signal Gate-A failure requires a value-independent contract audit

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, R3, R15, R19,
  ADR-0035–0041, ADR-0047–0049, EXP-0008, EXP-0009, EXP-0010, SC-RA-07,
  SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: no production decision or prior experiment; closes EXP-0010 and
  governs work before any successor private comparison

## Context

EXP-0010 removes the identity and topology ambiguities that stopped its two
predecessors. In one exact-bound fresh offline attempt:

- all 346,800 candidate targets map exactly once by interval, FDSN,
  raw-record SHA-256, and source-sample index;
- header-only and full-decode record topology agree;
- 6,449 transport-record boundaries across 42 uninterrupted segments cause no
  signal-state reset;
- both station sample floors pass with zero missing mappings;
- best lag is zero for every natural channel, canonical axis, and station
  vector; and
- all six response grids pass.

Nevertheless, every one of the 14 registered channel/axis/station natural
comparisons exceeds the frozen normalized-RMSE maximum and misses the frozen
zero-lag-Pearson minimum. PASC HHE/east also exceeds the frozen RMS-ratio band.
The registered verdict is therefore `fail_stage_two_numerical_threshold`, not
`insufficient_evidence`.

The invalidated assumption is that exact sample identity, correct transport-
independent state topology, and frequency-domain response agreement are
sufficient to establish whole-chain natural-waveform equivalence between the
production causal path and the independent ObsPy/SciPy reference. The evidence
does not identify which stage or scientific convention causes the difference,
and it does not establish that either output is physically authoritative.

Changing thresholds, fitting a shift, relabeling time, selecting exclusions,
or retrying the same lineage after observing this result would be outcome
selection. Starting real-data detector tuning would violate the Iteration-3
dependency gate. A bounded decision is required before more implementation or
private scientific access.

## Decision drivers

- Scientific effect: isolate a causal signal-contract contradiction without
  assuming that either implementation is correct.
- Critical-path latency: retain the production zero-lookahead path; offline
  audit timing is not warning latency.
- Reliability/failure containment: keep C1 closed and prohibit silent fallback,
  threshold relaxation, or same-lineage retry.
- Determinism/replay: compare exact intermediate stage identities, validity
  edges, state transitions, and values on project-authored fixtures.
- Licensing/data/patent/FTO: use public project code, project-authored fixtures,
  and already locked dependencies only; no new provider or model rights.
- Security/privacy: do not reopen provider waveforms, sealed Stage-2 artifacts,
  or private plots during the audit.
- Operational cost and staffing: isolate the smallest contradictory stage
  before proposing another full private experiment.
- Migration/compatibility: preserve released production/export/evaluation
  readers and all negative evidence.

## Options considered

### Option A — Relax limits or retry EXP-0010

Lowering the Pearson floor, increasing the NRMSE limit, accepting the observed
RMS ratio, fitting a time/value correction, or rerunning the same lineage would
use the observed development outcome to change acceptance. Rejected.

### Option B — Treat the response-grid and identity passes as sufficient

This would ignore the registered whole-chain natural-waveform gate and allow
real-data detector tuning on an unverified input representation. Rejected.

### Option C — Declare either production or ObsPy/SciPy authoritative

The result establishes disagreement, not physical truth. The production path
is causal and explicitly stateful; the reference uses independently specified
response removal, preprocessing, and decimation. Selecting either without a
stage-level counterexample would be unsupported. Rejected.

### Option D — Audit the complete contract on public fixtures before a new lineage

Use public code and project-authored signals to compare, at exact stage
checkpoints, response-removal initialization and normalization, taper/pre-filter
semantics, causal IIR/FIR state and reset boundaries, validity/edge trimming,
resampling phase/delay, orientation, units, and interval slicing. Preserve every
difference. Only a specific value-independent contradiction or a scientifically
justified independent-reference alternative may motivate a new ADR, public
change, and separately registered experiment. Selected.

## Decision

EXP-0010 is complete at `fail_stage_two_numerical_threshold`. DSP Gate A and C1
remain failed. The same lineage may not be retried or reinterpreted, and its
thresholds, corpus, intervals, edges, response convention, and review classes
may not be revised.

Before any successor private comparison, perform one bounded public-only
natural-signal contract audit. The audit must:

1. use no provider payload, private path, sealed Stage-2 artifact, private plot,
   protected slice, or network access;
2. use project-authored impulse, sinusoid, deterministic broadband, segment-
   boundary, warm-up, gap/overlap, and orientation fixtures covering both
   registered response families;
3. expose exact intermediate values and lineage at response correction,
   passband, resampling, orientation, validity-edge, and segment-state
   boundaries in test-only or offline-reference interfaces;
4. compare production against an independently implemented stage oracle with
   frozen tolerances before seeing any new provider result;
5. distinguish an implementation defect from an intentional causal-versus-
   finalized scientific convention; and
6. produce a machine-readable audit plus human report, including negative and
   unresolved results.

If the audit identifies a production or reference implementation defect, fix it
publicly with regression/fault tests and preserve compatibility. If it instead
supports a different scientific reference convention, accept a successor ADR
that states its causal, latency, licensing, and uncertainty consequences. In
either case, register a new experiment and exact execution binding before any
private waveform access. If the audit isolates no defensible strategy, retain
C1 as failed and record the scientific dependency blocker.

Bounded synthetic detector adapters, UI work, and other dependency-permitted
engineering may continue, but they do not satisfy or bypass C1. Real-data
detector tuning, scientific performance comparison, protected evaluation, and
selection remain prohibited until a future lineage passes C1.

## Consequences

### Positive

- The first complete natural-waveform counterexample is preserved rather than
  tuned away.
- Investigation is restricted to value-independent public evidence.
- A successor experiment will have a stage-specific scientific rationale.
- Production causality and released schema compatibility remain intact during
  diagnosis.

### Negative

- Iteration 3 remains open and real-data detector selection remains blocked.
- A stage-level oracle and additional public fixtures require implementation
  and review before another scientific attempt.
- A complete audit may conclude that the current corpus/reference strategy
  cannot retire Gate A.

### Unknown/residual risk

- The disagreement may span more than one preprocessing stage.
- Public synthetic fixtures may not reproduce all natural-record behavior.
- A scientifically defensible causal reference may still fail the frozen
  natural limits or require a new corpus.
- Independent external review remains unavailable.

## Validation and rollback

- Registered benchmark/gate: the public-only audit contract in this ADR; it is
  an engineering/scientific-diagnostic prerequisite, not a C1 pass.
- Success criterion: every named stage and state boundary is exercised for both
  response families, and each observed difference is either within a frozen
  stage tolerance or isolated to a specific documented contract divergence.
- Failure/rollback trigger: private-data dependence, outcome-selected tolerance,
  inability to isolate a stage, silent production semantic change, or loss of a
  released reader. On trigger, stop without a successor private experiment and
  retain C1 failed.
- Compatibility plan: preserve all schema-7/8/9 readers, production behavior,
  EXP-0008/0009/0010 artifacts, and exact result hashes. Any later production
  change is a new public version with migration and rollback evidence.

## Provenance

- EXP-0010 machine registration SHA-256
  `696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`;
- EXP-0010 correction 1 SHA-256
  `e034cd936c1022fb1f466578e8733c9af9cc28cd3e686f0fad30a5c97d8c82d7`;
- EXP-0010 execution binding SHA-256
  `50cd954ec12c3ceef8375863ffd0427e323fbbbfef9eb6820db07e902de3a9ba`;
- EXP-0010 aggregate SHA-256
  `d798985b8d66da5551ef44231dbea2e2be18746030b2f00403ed595ef8f2703c`;
- EXP-0010 deterministic summary SHA-256
  `8d238738ca19e54f4e8aeb44e85eec528b84a507ed9da32cd6159fafd07ac658`;
- consolidated result
  `evidence/reports/2026-08-25-exp0010-stage-2-evaluation.{md,json}`;
- ADR-0035–0041 and ADR-0047–0049; and
- frozen EXP-0008 Stage-2 criteria SHA-256
  `3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`.
