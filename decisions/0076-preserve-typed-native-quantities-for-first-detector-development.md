# ADR-0076 — Preserve typed native quantities for first detector development

- Status: accepted
- Date: 2026-08-31
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, Lane S2/S3, DSP Gate A, C1,
  ADR-0038, ADR-0075, EXP-0012, EXP-0013, R3, R15, R19, SC-WN-01,
  SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: ADR-0075 for future first-detector development only; ADR-0075
  and EXP-0012 remain immutable evidence of the failed registered unit contract

## Context

ADR-0075 selected exact GSC HNZ and PASC HHZ native-100 Hz vertical streams,
StationXML scalar-sensitivity normalization, and a causal 0.5–20 Hz passband as
the smallest candidate representation for a transparent scale-invariant first
detector. EXP-0012 then froze `M/S` as the required input unit for both streams.
Its public two-station fixture also assigned `M/S` to both synthetic stations.

That contract contradicted canonical evidence already present before
registration. ADR-0038 and EXP-0001 identify GSC HNZ as native acceleration
(`M/S**2`) and PASC HHZ as native velocity (`M/S`). The exact-bound EXP-0012
planner completed without waveform values, but the sole production exporter
correctly refused the first GSC output with `EXP-0012 passband basis changed
from the registration`. It emitted no artifact or natural metric and the
evaluator did not run.

The mismatch is not a reason to relabel acceleration as velocity, silently
integrate it, narrow to PASC, weaken a gate, or correct a frozen experiment
after access. EXP-0012 expressly requires both instrument classes and says a
different unit requires a new experiment. The failure therefore creates a new
decision boundary for the intended detector input.

A scale-invariant onset detector need not pool absolute amplitudes across
physical dimensions. It can consume independently typed station-local series
after a separately frozen dimension-aware normalization, while evaluation
stratifies every result by stream and native quantity. Gate A can validate each
representation against an independent same-unit reference without claiming
that acceleration and velocity are physically interchangeable.

## Decision drivers

- Scientific effect: preserve the actual declared quantity of each instrument
  and prevent an implementation-equivalence gate from implying cross-unit
  physical equivalence.
- Critical-path latency: retain native 100 Hz timing, zero lookahead, and the
  150-sample causal warmup without integration, differentiation, or resampling.
- Reliability/failure containment: refuse an unexpected unit per exact stream,
  retain unit and sensitivity provenance on every frame, and prohibit fallback
  or cross-unit state sharing.
- Determinism/replay: preserve exact raw-record/source-sample identity, typed
  metadata epoch, packetization, reset, prefix, and replay invariants.
- Licensing/data/patent/FTO: reuse only the already authorized immutable SCEDC
  development objects; publish no provider payload or reconstructive artifact.
- Security/privacy: require public dual-unit fixtures before a fresh private
  binding; keep private paths, values, results, and plots outside Git.
- Operational cost and staffing: extend the existing typed normalization and
  passband seams narrowly instead of adding a general unit-conversion system.
- Migration/compatibility: retain the EXP-0012 plan and schema reader as an
  immutable failed lineage; give the successor distinct identities and schemas.

## Options considered

### Option A — Correct EXP-0012 from `M/S` to mixed units

This is the smallest code edit, and the contradiction was knowable before
private access. It is nevertheless prohibited: EXP-0012 froze its unit and
requires a new experiment for a different one. A post-access correction would
erase the distinction between the registered hypothesis and its failure.

### Option B — Narrow the first detector to PASC velocity only

This would satisfy the frozen `M/S` requirement but discard the required
strong-motion instrument class after observing its incompatibility. EXP-0012
states that one stream or instrument family is insufficient and cannot be
generalized. Outcome-selected narrowing is rejected.

### Option C — Integrate GSC acceleration to velocity

A causal integration scheme could create a common nominal velocity dimension,
but would introduce a new low-frequency transfer, initialization, drift,
transient, phase, and validity problem. Its convention and natural suitability
would need a separate scientific design and gate. It is unnecessary for a
scale-invariant first onset detector and is rejected for this milestone.

### Option D — Use filtered raw counts

Raw counts avoid a dimensional mismatch and can feed a scale-invariant
detector. They also discard an admitted sensitivity and unit lineage, make gain
and metadata-epoch changes less explicit, and provide a weaker boundary than
the typed normalization already implemented. Retain as a rollback candidate,
not the selected successor.

### Option E — Preserve and score typed native quantities independently

Keep exact GSC acceleration and PASC velocity after scalar-sensitivity
normalization. Apply the same causal passband independently because it is a
time-domain onset-conditioning stage, not a unit conversion. Carry the exact
unit and sensitivity on every output. Compare production with an independent
same-unit reference per stream. Forbid cross-unit amplitude pooling and require
future detector normalization and metrics to be stratified by unit/instrument.

## Decision

Select Option E and register it as EXP-0013.

The exact development population remains the immutable EXP-0008 receipt and
the same five days. The unit contract is explicit per stream:

```text
CI.GSC.--.HNZ  strong-motion vertical  M/S**2 → COUNTS  native 100 Hz
CI.PASC.00.HHZ broadband vertical      M/S    → COUNTS  native 100 Hz
```

For each exact stream, metadata epoch, and uninterrupted segment:

```text
exact admitted integer source sample
→ require the stream's exact registered StationXML input/output unit pair
→ divide by the exact instrument-sensitivity scalar
→ retain the typed native acceleration or velocity quantity
→ second-order 0.5 Hz causal Butterworth high-pass
→ second-order 20 Hz causal Butterworth low-pass
→ native 100 Hz typed vertical detector input
```

Each stream has independent filter and continuity state. Sections use
direct-form-II-transposed zero state initially and after every visible reset.
Warmup is 150 samples in one uninterrupted state lineage and lookahead is zero.
No integration, differentiation, unit coercion, shared cross-unit state, mean
removal, taper, response inverse, water level, resampling, interpolation,
orientation, fitted shift, timestamp relabeling, fallback, or hidden delay is
permitted.

`response_removed` remains false for both quantities. Neither stream is
broadband ground motion. Passing EXP-0013 would qualify only production versus
independent implementation equivalence for these two exact typed detector
inputs. It would not show that one detector threshold transfers between
acceleration and velocity, that either representation is optimal, or that
absolute amplitudes can be combined.

A future detector candidate may consume both only through an explicitly
dimension-aware, scale-invariant station-local normalization. Detector
selection must report false picks, recall, timing, calibration, observation
wait, and compute separately for acceleration and velocity, as well as any
aggregate. Any absolute-amplitude feature, cross-unit amplitude pooling,
integration, differentiation, other unit, stream, sample rate, or component set
requires another registered boundary.

## Consequences

### Positive

- The implementation can no longer mislabel strong-motion acceleration as
  velocity or silently coerce one physical dimension into another.
- Both preselected instrument families remain required, avoiding post-failure
  narrowing.
- Exact source identity, native timing, bounded causal state, and the existing
  sensitivity provenance are retained.
- The public prerequisite must now represent the real instrument-class unit
  split and reject swapped, missing, or unsupported units before private access.

### Negative

- The first detector boundary contains two physical dimensions and therefore
  needs explicit dimension-aware station-local normalization.
- A common passband does not make acceleration and velocity waveform shapes or
  amplitude statistics equivalent.
- The public exporter/evaluator needs distinct EXP-0013 schemas while retaining
  the failed EXP-0012 reader and evidence.

### Unknown/residual risk

- A detector may still need different bands, features, or observation windows
  by instrument class; EXP-0013 cannot answer that.
- Scalar sensitivity does not correct broadband amplitude or phase for either
  instrument.
- One station per quantity is insufficient for regional transfer, calibration,
  or operational claims.
- Natural records may expose continuity, metadata-epoch, energy, or morphology
  classes absent from public dual-unit fixtures.

## Validation and rollback

- Registered benchmark/gate: EXP-0013 typed native sensitivity-passband Gate A,
  evidence class 4 for a future natural comparison and class 5/6 for public
  synthetic, mutation, and component evidence.
- Public prerequisite: one acceleration and one velocity station must traverse
  actual miniSEED, StationXML, typed scalar normalization, component, health,
  causal passband, warmup, and reset seams. Exact unit mapping and sensitivity
  lineage must pass; swapped units, same-unit substitution, unsupported units,
  implicit conversion, and cross-unit state sharing must fail.
- Success criterion: both exact streams map once; each independently matches
  its same-unit ObsPy/SciPy reference under newly frozen schemas and the
  unchanged strict implementation-equivalence limits; all required review
  classes are present and acceptable; no known pick-invalidating defect remains.
- Failure/rollback trigger: any sufficient numerical miss is `fail`; missing
  identity, unit, energy, exposure, or review evidence is
  `insufficient_evidence`; a forbidden conversion, pooling, exclusion, old-plan
  reuse, private access before binding, partial output, or cap excess kills the
  attempt. Roll back to no selected detector input and keep C1 closed.
- Compatibility plan: preserve EXP-0012 artifacts and readers unchanged. Use
  distinct EXP-0013 registration, plan, production, evaluation, and review-aid
  identities; do not reinterpret the failed EXP-0012 attempt.

## Provenance

- Contradiction report:
  `evidence/reports/2026-08-31-exp0012-invalid-unit-contract-attempt.md` and
  machine companion.
- Pre-existing unit evidence: ADR-0038 and EXP-0001; GSC `0/4` acceleration
  `M/S**2`, PASC velocity `M/S`.
- Failed EXP-0012 public main:
  `378cc1fd8618babf4eb9db01afde96188a397979`, tree
  `15a4b3457069592a7dedb33c975683cb7f30399d`.
- Natural-data lineage remains receipt SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`,
  SCEDC DOI `10.7909/C3WD3xH1`, CI DOI `10.7914/SN/CI`, and
  `scedc-aws-direct-grant/2026-08-16`.
- Public project code remains `GPL-3.0-only`; external data and packages retain
  their own terms. No professional patent/FTO conclusion is claimed.
