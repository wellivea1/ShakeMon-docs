# EXP-0013 — Typed native sensitivity-passband Gate-A reference

- Status: registered after the terminal EXP-0012 unit contradiction and before
  public successor implementation or new private reaccess
- Owner: project maintainer
- Date registered: 2026-08-31
- Related iteration/gates/risks: Iteration 3, Lane S2/S3, DSP Gate A, C1,
  ADR-0038, ADR-0075, ADR-0076, EXP-0012, R3, R15, R19, SC-WN-01,
  SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  future public fixtures are registered synthetic/fault-injection evidence
- Frozen machine registration:
  `EXP-0013-typed-native-passband-registration.json`, SHA-256
  `32af6644bf1484ffdd186118d63f03d3d80457bd67fbdf6225a0a800219e0d11`,
  17,990 bytes

## Hypothesis

For the exact GSC strong-motion vertical and PASC broadband vertical streams in
the existing five-day development receipt, the production typed native-rate
scalar-sensitivity passband path and an independent ObsPy/SciPy reference will
map the same raw record/source samples to the same detector-input
representation within the frozen implementation-equivalence limits while
preserving each stream's actual physical dimension.

GSC must remain acceleration (`M/S**2` to `COUNTS`) and PASC must remain
velocity (`M/S` to `COUNTS`). Both sides will independently decode exact 100 Hz
integer samples, select the same StationXML epoch and sensitivity scalar,
divide counts by that scalar, retain the exact typed unit, and apply
second-order 0.5 Hz high-pass then second-order 20 Hz low-pass causal
Butterworth sections. They will preserve native timestamps, retain state only
within one exact stream/unit/epoch lineage, reset after visible continuity
faults, and expose a 150-sample warmup with zero lookahead.

Both exact streams, both exact unit mappings, every identity/topology/state
invariant, every same-unit numerical limit, and every required review class
must pass. A sufficient same-unit numerical miss is `fail`. Missing identity,
unit, sample count, energy, or review evidence is `insufficient_evidence`. A
public-contract, unit-routing, atomicity, or harness defect before natural
metrics is an invalid engineering attempt, not a scientific verdict.

This hypothesis does not claim acceleration/velocity equivalence, cross-unit
amplitude comparability, response removal, broadband physical accuracy,
detector or picker accuracy, protected-comparison readiness, latency, warning
time, warning capability, or operational qualification.

## Why this is a new experiment

EXP-0012 froze `M/S` for both streams and could not admit the preselected GSC
acceleration channel. Its value-free planner completed, but its sole exporter
refused the GSC basis before serialization. No production artifact, natural
metric, evaluator result, diagnostic, or human review exists. The terminal
attempt is retained at:

```text
evidence/reports/2026-08-31-exp0012-invalid-unit-contract-attempt.{json,md}
```

Changing EXP-0012's unit or narrowing to PASC after access is prohibited. The
successor instead freezes a materially different typed representation under
ADR-0076. It keeps the same preselected population while acknowledging the
canonical unit split already documented by ADR-0038 before EXP-0012. No private
waveform outcome selected this strategy.

The numerical limits remain strict same-representation implementation-
equivalence limits evaluated separately within each unit. They do not compare
acceleration amplitudes with velocity amplitudes or reinterpret any predecessor
result.

## Causal information budget

Registration used only accepted plans and ADRs, the non-reconstructive
EXP-0012 failure report, public source, public fixture behavior, and canonical
unit evidence committed before EXP-0012. After the failed attempt, no private
path, plan body, StationXML body, waveform value, partial output, protected
outcome, plot, or predecessor-derived artifact was opened while EXP-0013 was
selected and registered.

At production time, an output at time `t` may use only:

- the exact raw count and source timestamp at `t`;
- the exact active stream identity and StationXML metadata epoch;
- the stream's registered acceleration or velocity unit;
- the exact sensitivity value, frequency, and `COUNTS` output unit;
- bounded same-stream/same-unit passband state accumulated through `t`; and
- visible continuity, health, and warmup state.

It may not use a future sample, another station or unit, cross-unit shared
state, integration, differentiation, implicit conversion, catalog outcome,
detector outcome, finalized reference, or hidden gap bridge. The offline
reference may process a complete already declared uninterrupted typed segment,
but is never a production fallback.

## Baselines

- Simple baseline: exact admitted native raw counts and timestamps with the
  typed StationXML unit/sensitivity lineage retained but before scaling or
  filtering.
- Terminal predecessor: EXP-0012, which completed its value-free topology plan
  but could not produce a GSC artifact under its incorrect velocity-only unit
  contract.
- Candidate production representation:
  `typed-native-100hz-vertical-scalar-sensitivity-causal-passband/1` through
  the existing typed normalization and causal passband seams.
- Independent reference:
  `obspy-raw-record+stationxml-typed-sensitivity+scipy-native-passband/1`.
- Rollback: retain all components as engineering-only, leave C1 closed, and do
  not tune a natural-data detector if EXP-0013 fails or is insufficient.

## Data and splits

- Corpus/version: exact immutable EXP-0008 development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`;
  receipt binding SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`;
  run-configuration SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`.
- Existing receipt scope: 33 exact objects totaling 325,935,849 bytes. Every
  object must reverify before execution; no listing, download, substitution, or
  expansion is authorized.
- Development split: exact `CI.GSC.--.HNZ` acceleration and
  `CI.PASC.00.HHZ` velocity on 2017-010, 2017-011, 2017-041, 2017-046, and
  2017-073.
- Protected holdout: none. This remains an already observed development corpus.
- Leakage checks: both preexisting instrument/unit classes and all five days
  are required. No station, unit, day, segment, floor, threshold, reset, or
  review exclusion may be selected from disagreement.
- Non-reuse: the EXP-0012 value-free plan and every EXP-0008–0012 derived
  export, aggregate, plot, sealed artifact, partial output, or reconstructive
  result may not be opened, copied, or reused.
- Reference-label limitations: catalog contexts are neither phase truth nor
  proof of detectability or morphology.

## Frozen representation and independent convention

For each exact stream, typed metadata epoch, and uninterrupted segment:

1. order immutable objects by the existing receipt and records by object byte
   order and record ordinal;
2. independently decode each admitted integer count and exact source timestamp
   without cleanup merging or interpolation;
3. split or refuse on any gap, overlap, duplicate, rate change, metadata epoch
   change, unit change, malformed record, or ambiguous ownership;
4. independently parse the sensitivity value/frequency and require GSC
   `M/S**2 → COUNTS` or PASC `M/S → COUNTS` exactly;
5. convert each count to float64 and divide by the exact sensitivity scalar,
   retaining the acceleration or velocity type;
6. independently design second-order 0.5 Hz high-pass and second-order 20 Hz
   low-pass Butterworth SOS sections with SciPy 1.18.0 at 100 Hz;
7. process each uninterrupted typed segment from zero state in high-pass then
   low-pass order and keep phase unshifted;
8. compare only exact source-owned samples after the 150-sample warmup; and
9. preserve exact source/output timestamps, record ownership, metadata,
   sensitivity, unit, coefficients, state/reset, health, and eligibility.

There is no cross-unit numerical comparison or state. GSC is compared only to
the independent GSC acceleration reference and PASC only to the independent
PASC velocity reference.

## Metrics and slices

### Public dual-unit pre-access gate

Before any private reaccess, a distinct project-authored fixture must include
one `M/S**2 → COUNTS` strong-motion vertical and one `M/S → COUNTS` broadband
vertical through actual miniSEED, StationXML, typed normalization, component,
health, causal filter, warmup, contiguous-window, and gap-reset seams.

Exact scalar values must match; SOS coefficients must be within `5e-15`;
filtered samples and final state must be within `5e-13`. Mutations for swapped
or same units, unsupported/missing units, non-`COUNTS` output, implicit
integration/differentiation, cross-unit state, and sensitivity lineage must
fail. Passing is engineering evidence only.

### Identity, topology, time, unit, and state

- every admitted vertical record accounted for;
- every candidate sample mapped exactly once;
- new value-free header plan equals full-decode topology;
- at least 30,000 valid samples per exact stream;
- exact 100 Hz native rate and exact source/output timestamps;
- exact per-stream unit and sensitivity mapping;
- no reset at transport boundaries, but typed reset/refusal on every real
  continuity, epoch, rate, or unit fault;
- exact 150-sample warmup, zero lookahead, and same-stream/unit state only.

### Metadata, scalar, and filter agreement

- exact sensitivity value, frequency, input unit, and `COUNTS` output unit;
- scalar maximum absolute error `1e-15` and relative error `1e-12`;
- SOS maximum absolute error `5e-15`;
- existing frequency magnitude/phase checks within `5e-13`;
- exact validity/reset/unit topology and finite values.

### Natural same-unit output comparison

For each exact stream separately:

- every sample satisfies `abs_error <= 5e-13 + 5e-12 * abs(reference)`;
- reference RMS is at least `1e-20`;
- normalized RMSE is at most `1e-9`;
- RMS and absolute-peak ratios are each in
  `[0.999999999, 1.000000001]`;
- zero-lag Pearson is at least `0.999999999999`; and
- among lags `[-2, -1, 0, 1, 2]`, best lag is exactly zero.

Both unit/instrument streams must pass every limit. No aggregate can conceal a
stream failure.

### Real-record review

Value-independent selection retains:

- lowest/highest 5%-trimmed same-unit reference RMS complete 60-second window
  per station outside catalog contexts;
- all three predeclared event contexts at both stations;
- at least one observed impulsive and emergent local arrival or
  `insufficient_evidence`;
- both acceleration and velocity instrument classes; and
- every reset plus its first post-warmup recovery interval.

Blinded full-resolution aids show raw counts, sensitivity/unit lineage,
typed-scaled values, same-unit filtered/reference/residual traces, timestamps,
warmup/reset, health, eligibility, and limited catalog context. Review cannot
override a sufficient numerical failure.

### Protected slices

None. No protected access is authorized by EXP-0013.

## Resource and latency budget

- Local Windows CPU; Python 3.14.7, NumPy 2.5.2, SciPy 1.18.0, ObsPy 1.5.0.
- Network disabled during planning, export, and evaluation.
- One planner, one exporter, and one evaluator invocation per exact binding.
- New value-free plan at most 16 MiB; plan, production, result, and diagnostics
  combined at most 128 MiB.
- All outputs absolute, outside Git, atomic, and no-clobber. The evaluator's
  fresh parent contains only the completed production export before it starts.
- Zero production lookahead and no captured/modeled latency claim.

## Private-access sequence

1. Merge ADR-0076 and this registration before public successor work or new
   private access.
2. Implement distinct EXP-0013 schemas/commands, public dual-unit fixtures,
   mutation/failure tests, and preserve the EXP-0012 reader.
3. Pass and merge the complete public local gate on one exact tree.
4. Merge one additive internal binding fixing every source, lock, schema,
   command, hash, runtime, cap, and invocation limit.
5. Reverify all 33 objects and create a new value-free typed-unit plan; do not
   open or reuse the EXP-0012 plan.
6. Reserve one fresh empty output parent and run the exporter once offline.
7. Run the independent evaluator once offline.
8. Inspect only complete atomic outputs, complete human review, and retain
   every slice, failure, unavailable class, and verdict.

## Failure-mode tests

Required public controls include registration/hash mutation, exact unit swap,
same-unit substitution, missing/unsupported unit, non-`COUNTS` output, scalar
lineage change, integration/differentiation, cross-unit state sharing,
packetization/order/prefix mutation, gap/overlap/duplicate/epoch/rate/unit
faults, warmup/reset changes, owner/range corruption, sample-floor failure,
NaN/Inf, threshold boundary, missing review class, no-clobber/atomic failure,
fresh-parent violation, and every artifact-cap boundary.

## Promote criteria

Promote DSP Gate A/C1 only if the public dual-unit gate passes, both exact
natural streams independently pass identity, unit, topology, scalar, filter,
state, timing, and same-unit numerical limits, all required review classes are
available and accepted, and no pick-invalidating defect remains. A pass does
not select a detector or authorize protected evaluation.

## Continue criteria

Continue only for a specific pre-metric implementation, serialization, or
orchestration defect that leaves the exact stream/unit map, corpus, days,
representation, thresholds, sample floor, review classes, resources, and
claims unchanged. Any public change requires a new merge and additive binding;
every invalid attempt requires an entirely fresh parent.

A different stream, unit, conversion, band, component, sample rate, corpus,
threshold, exclusion, or consumer requires a new experiment and, where
durable, a new ADR.

## Kill criteria

Kill EXP-0013 on any private- or outcome-selected unit/stream/day/exclusion;
integration, differentiation, unit coercion, or cross-unit amplitude pooling;
response inverse, taper, resampling, interpolation, orientation, fitted shift,
or relabeling; threshold/review relaxation after access; corpus expansion or
protected access; reuse of the EXP-0012 plan or predecessor derived artifacts;
production-to-reference value/unit leakage; future samples, silent gap bridge,
cross-unit state, partial overwrite, cap excess, private publication, or
detector/latency/warning/ground-motion relabeling.

## Provenance and rights

- ADR-0076 SHA-256
  `a0c642a090e3ed7b600f566486a54f7b266e41ee140b58aea8f8d74dc8cd6f12`.
- EXP-0012 machine failure report SHA-256
  `b56979ba2d059b8b3af01a873d8e1fac016648f1f5e9d8db396dd48a1a18ec99`.
- Unit lineage: ADR-0038 and EXP-0001, committed before EXP-0012.
- Data terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC DOI
  `10.7909/C3WD3xH1`, CI DOI `10.7914/SN/CI`; exact local reuse only.
- Public code remains `GPL-3.0-only`; provider data and external packages
  retain their own terms. No professional patent/FTO conclusion is claimed.
- Provider bytes, values, paths, metadata/catalog bodies, and plots remain
  private. Only project-authored code/fixtures and reviewed non-reconstructive
  hashes, counts, failures, and verdicts may enter Git.

## Results

Not run. No public successor implementation, new private access, natural
metric, human review, or C1 result exists at registration time.

## Decision

EXP-0013 is registered before public successor implementation or new private
reaccess. Implement only the frozen dual-unit public prerequisite next. Keep
DSP Gate A/C1 closed and do not tune or select a detector.
