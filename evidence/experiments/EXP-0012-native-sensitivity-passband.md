# EXP-0012 — Native sensitivity-passband Gate-A reference

- Status: terminal `insufficient_evidence`; frozen velocity-only unit contract
  cannot admit the required GSC acceleration stream
- Owner: project maintainer
- Date registered: 2026-08-31
- Related iteration/gates/risks: Iteration 3, Lane S1/S2, DSP Gate A, C1,
  ADR-0075, EXP-0005, EXP-0008–0011, R3, R15, R19, SC-RA-07,
  SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  the completed public entry contract is registered synthetic/fault-injection
  and component evidence
- Frozen machine registration:
  `EXP-0012-native-sensitivity-passband-registration.json`, SHA-256
  `1b9540bfeebc9e95e2ceae7e6fbd3a15dd6f901378a6579034884585df42caf5`,
  16,339 bytes

## Hypothesis

For the exact GSC strong-motion vertical and PASC broadband vertical streams in
the existing five-day development receipt, the production native-rate scalar-
sensitivity passband path and an independent ObsPy/SciPy reference will map the
same exact raw record/source samples to the same detector-input representation
within the frozen implementation-equivalence limits.

Specifically, both sides will independently decode the exact 100 Hz integer
samples, select the same StationXML epoch and instrument-sensitivity scalar,
divide counts by that scalar, and apply second-order 0.5 Hz high-pass then
second-order 20 Hz low-pass causal Butterworth sections. They will preserve
native timestamps, retain state across transport records, reset visibly after
continuity faults, and expose a 150-sample warmup with zero lookahead.

Both exact streams, every mapping and topology invariant, every numerical
limit, and every required real-record review class must pass. A sufficient
numerical miss is `fail`. Missing identity, sample count, energy, or review
evidence is `insufficient_evidence`. A public-contract, atomicity, or harness
defect before natural metrics is an invalid engineering attempt, not a
scientific verdict.

This hypothesis does not claim full instrument-response removal, broadband
physical velocity, detector or picker accuracy, protected-comparison readiness,
latency, warning time, warning capability, or operational qualification.

## Why this is a new strategy

The predecessor outcomes are retained rather than reinterpreted:

- EXP-0005 ended at `insufficient_evidence` because PASC did not meet the
  paired Stage-2 sample floor.
- EXP-0008 passed response grids but its frozen reference produced no exact
  natural timestamp joins.
- EXP-0009 made timing precision explicit, but all 346,800 targets were
  outside its registered allowance.
- EXP-0010 fixed record/source-sample identity and passed all mappings and
  response grids, but every full-path natural slice failed normalized RMSE and
  Pearson limits.
- EXP-0011 changed the finalized reference target and produced almost the same
  natural failures, disproving that target mismatch as a sufficient cause.

Those lineages all attempted to qualify the same full three-component path:
response inverse, resampling, and metadata-derived orientation. EXP-0012 does
not select another reference interpretation for that path. It removes all
three transforms from the first detector's consumed representation and narrows
the first Gate-A scope to native-rate vertical data. The terminal lineages
remain failed or insufficient for every claim they tested.

The new natural thresholds are much stricter same-representation
implementation-equivalence limits. They do not weaken the predecessor
`0.02` normalized-RMSE or `0.995` Pearson limits or cause the predecessor
artifacts to pass under a new name.

## Causal information budget

Registration used only:

- accepted planning, ADR, experiment, and non-reconstructive terminal reports;
- aggregate counts, hashes, and verdicts already committed internally;
- public source and the project-authored NumPy/SciPy fixtures merged by public
  PR #147; and
- locked package behavior already present in the public development environment.

No provider waveform value, private path, StationXML or catalog body, sealed
export, reconstructive aggregate, plot, partial output, detector result, or
protected outcome was opened while this strategy was selected and registered.
No new listing, hash verification, request, download, substitution, corpus
expansion, or protected access occurred.

At production output time, the path may use only the current and prior samples
in the same declared uninterrupted stream state. The sample at time `t` may use:

- the exact raw count and timestamp at `t`;
- the exact active stream identity and StationXML metadata epoch;
- the exact instrument-sensitivity value, frequency, and units;
- bounded high-pass and low-pass state accumulated through `t`; and
- visible continuity, health, and warmup state.

It may not use future samples, another station or component, a finalized
reference, catalog context, detector outcome, or hidden gap bridge. The offline
reference may process a complete already declared uninterrupted segment, but
that is a class-4 evaluator and never a production runtime or fallback.

## Baselines

- Simple baseline: exact admitted native raw counts and timestamps before
  sensitivity scaling or filtering. This establishes record/source-sample
  identity but is not the proposed detector input.
- Current failed scientific baseline: EXP-0011
  `evalresp-composed-bounded-target/1`, which mapped all 346,800 samples and
  passed six response grids but failed all fourteen full-path natural slices.
- Candidate production representation:
  `native-100hz-vertical-scalar-sensitivity-causal-passband/1` through the
  existing Rust `CausalPassbandAnalyzer` path.
- Independent reference:
  `obspy-raw-record+stationxml-sensitivity+scipy-native-passband/1`.
- Rollback: retain the component as engineering-only, leave C1 failed, and do
  not tune a real detector when EXP-0012 fails or is insufficient.

## Data and splits

- Corpus/version: exact immutable EXP-0008 development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`;
  receipt binding SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`;
  run-configuration SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`.
- Existing receipt scope: 33 exact objects totaling 325,935,849 bytes. Every
  object must reverify before execution even though only the registered
  vertical streams and their required metadata/catalog inputs may be decoded.
- Development split: exact `CI.GSC.--.HNZ` and `CI.PASC.00.HHZ` streams on
  2017-010, 2017-011, 2017-041, 2017-046, and 2017-073.
- Protected holdout: none. This is an already observed development corpus and
  cannot become protected retroactively.
- Leakage checks: the vertical-only choice is frozen from the intended first
  detector information budget, not a new natural outcome. Both preexisting
  instrument families and all five days are required. No station, day,
  interval, segment, floor, threshold, reset, or review exclusion may be
  selected from disagreement.
- Non-reuse: immutable raw provider objects may be reverified and reread only
  through the exact post-registration sequence. No EXP-0008/0009/0010/0011
  derived export, aggregate, plot, sealed artifact, or reconstructive output
  may be opened, copied, or reused.
- Reference-label limitations: catalog contexts are neither phase truth nor
  proof of detectability or morphology.

No provider listing, request, download, object substitution, corpus expansion,
or protected access is authorized.

## Frozen representation and independent convention

For each exact stream, metadata epoch, and uninterrupted segment:

1. order immutable provider objects by the existing receipt and records by
   object byte order and record ordinal;
2. independently decode each admitted integer raw count and exact source-sample
   timestamp without cleanup merging or interpolation;
3. split or refuse on any gap, overlap, duplicate, rate change, metadata epoch
   change, malformed record, or ambiguous ownership;
4. independently parse the StationXML instrument-sensitivity value, anchor
   frequency, `M/S` input unit, and `COUNTS` output unit;
5. convert each count to float64 and divide by the exact sensitivity scalar;
6. design one second-order 0.5 Hz high-pass and one second-order 20 Hz low-pass
   Butterworth section with SciPy 1.18.0 at native 100 Hz;
7. apply the high-pass then low-pass with SciPy `sosfilt`, zero state at segment
   start, and no mean removal or taper;
8. preserve native source timestamps and declare no constant group-delay
   correction; the causal filter's frequency-dependent phase remains part of
   the representation; and
9. compare every finite sample after the first 150 samples of each uninterrupted
   state lineage. There is no trailing edge or future context.

Production follows the same mathematical representation through its own
miniSEED, StationXML, component, health, and causal-filter implementations.
The reference uses no production coefficient or value.

The output's nominal unit follows the StationXML sensitivity scalar, but both
sides must retain `response_removed = false`. It is not a full physical
correction, ground-motion representation, or amplitude-calibrated authority.

## Metrics and slices

### Public cross-language pre-access gate

The merged project-authored fixture
`eew.scipy-sensitivity-passband-contract/1` covers:

- integer miniSEED admission and exact scalar values;
- StationXML sensitivity value, frequency, and units;
- actual component assembly and waveform-health seams;
- independently generated SciPy SOS coefficients;
- two contiguous one-second windows and preserved state;
- a 150-sample warmup and validity transition; and
- a skipped-window gap with explicit zero-state reset.

Its exact JSON SHA-256 is
`81fa86db65c7681192ccd8b1ea5e06a322e46ed58e43bb0e6f2af940cadd2927`.
Public source commit `c5e8e12d471db11502c5e8c480abab2d3c63a1be`,
merged main `dbfba1c0b32ec2ba2e6a8161f5aae5378b2a0ec6`, and tree
`d64ab9ef48fc16d9f77065313fd3c6406a1f29ff` pass the complete local gate.
Hosted run `33356701379` executed zero steps in all 24 jobs and adds no evidence.

Before a private binding, the exact natural exporter/evaluator must add
project-authored fault coverage for wrong stream/rate/unit/sensitivity/epoch,
record and packet boundaries, gap/overlap/duplicate, warmup, reset, no-clobber,
artifact cap, and output mutation. The full public gate must pass and merge on
one exact commit and tree.

### Identity, topology, time, and state

- every admitted registered vertical record is accounted for;
- every candidate source sample maps exactly once;
- header-only and full-decode topology agree exactly;
- each stream retains at least 30,000 post-warmup valid samples;
- sample rate is exactly 100 Hz;
- source and output timestamps are exactly equal;
- transport-record boundaries cause zero signal-state resets;
- gaps, overlaps, duplicates, rate/epoch changes, and malformed records produce
  a typed split, reset, or refusal and never a silent bridge;
- lookahead is exactly zero and warmup is exactly 150 samples; and
- packetization, stream order, prefix, replay, restart, reset, and failure
  atomicity produce the registered equivalent result.

### Metadata, scalar, and filter agreement

- sensitivity value, anchor frequency, and units match exactly;
- every scalar-normalized sample is finite and agrees with absolute error
  `<= 1e-15` or relative error `<= 1e-12`;
- SOS coefficient maximum absolute error is `<= 5e-15`;
- the existing public reference-response grid retains magnitude and phase
  maximum absolute error `<= 5e-13`; and
- validity and reset topology agree exactly.

### Natural output comparison

For every mapped post-warmup sample in both exact streams:

- samplewise absolute error is
  `<= 5e-13 + 5e-12 * abs(reference)`;
- finite values and reference RMS above `1e-20` are required;
- normalized RMSE is `<= 1e-9`;
- production/reference RMS ratio is in
  `[0.999999999, 1.000000001]`;
- absolute-peak ratio is in
  `[0.999999999, 1.000000001]`;
- zero-lag Pearson correlation is `>= 0.999999999999`; and
- best normalized cross-correlation over `[-2,-1,0,1,2]` is at zero.

Both streams must pass every limit. A pass from one station or instrument
family is insufficient and cannot authorize outcome-selected narrowing.

### Real-record review

- Quiet/noisy: lowest and highest five-percent-trimmed independent-reference
  output-RMS eligible 60-second interval per station outside every registered
  catalog context.
- Catalog context: all three predeclared EXP-0008 event intervals at both
  stations.
- Morphology: at least one observed impulsive and one observed emergent local
  arrival, or `insufficient_evidence`.
- Instrument: both GSC strong-motion vertical and PASC broadband vertical.
- Continuity: every vertical-stream reset plus its first post-warmup recovery
  interval.
- Review content: aligned raw counts, sensitivity and explicit not-response-
  removed state, scalar values, filtered values and residual, native time,
  warmup/reset, health/eligibility, and catalog context without truth promotion.
- Selection is blind to production/reference disagreement and review is blind
  to candidate name. Review cannot override a sufficient numerical failure.

### Protected slices

None. No protected comparison, detector tuning, calibration, model selection,
or holdout access is authorized.

## Resource and latency budget

- Hardware/profile: local Windows CPU; bind exact OS/CPU/core/RAM,
  Rust/Python/package, commit, tree, lock, and source identities before execution.
- Private artifacts: combined total `<= 134,217,728` bytes.
- State: bounded per stream and per admitted record; no whole-corpus production
  state or unbounded queue.
- Execution: one exact exporter and one exact evaluator invocation in one fresh
  verified-empty no-clobber parent outside every Git worktree; atomic outputs;
  no partial inspection; network disabled.
- Required fallback: typed unavailable, split/reset, insufficient evidence, or
  atomic failure. No alternate stream, day, rate, unit, transform, or threshold.

The experiment measures no provider delivery, queue, captured latency, modeled
latency, or warning opportunity. Offline execution time is not an EEW latency
claim. A later detector must separately report observation wait and compute.

## Protected/private access sequence

The order is mandatory:

1. merge ADR-0075 and this frozen registration;
2. implement the exact natural exporter, evaluator, mutations, and fault tests
   using public code and project-authored fixtures only;
3. pass and merge the complete public local gate on one exact commit/tree;
4. merge one additive internal binding for the registration, ADR, public
   source/tree, source files, locks, packages, schemas, commands, caps, and
   invocation limits;
5. reverify the existing receipt and all 33 immutable objects without listing,
   downloading, substituting, or expanding the corpus;
6. construct and hash a value-free record/source-sample and uninterrupted-
   segment plan for only the two registered vertical streams;
7. reserve a fresh verified-empty no-clobber output parent outside Git;
8. invoke the bound production exporter once with network disabled;
9. invoke the bound independent evaluator once with network disabled; and
10. inspect only complete atomic outputs, generate the frozen private review
    aids, and publish one non-reconstructive aggregate with every slice,
    unavailability, and verdict.

No later step may be moved before an earlier merged boundary.

## Calibration and uncertainty test

No detector probability, threshold, picker uncertainty, health weight, model,
or operating point is calibrated. The sample comparison is deterministic.
Sensitivity metadata and timestamp precision are declared representations, not
proof of physical amplitude or clock truth. Real-record morphology remains a
review observation, not a fitted label.

## Failure-mode tests

- wrong registration, ADR, public source/tree, fixture, generator, receipt,
  binding, source, lock, package, schema, command, or cap identity;
- wrong stream, station, location, channel, day, object, record ordinal, source
  sample, start time, rate, sample count, encoding, or metadata epoch;
- missing, duplicate, ambiguous, reordered, discontinuous, overlapping,
  malformed, nonmonotonic, or header/full-topology-disagreeing input;
- wrong sensitivity value/frequency/unit, zero/nonfinite sensitivity, missing
  response state, or any claim that scalar normalization removed full response;
- changed filter family/order/cutoff/section order, initial state, warmup,
  lookahead, output time, packetization behavior, or reset reason;
- nonfinite scalar, coefficient, state, or output; overflow; capacity rejection;
  partial mutation; unrelated-stream reset; or failed recovery;
- mean removal, taper, response inverse, water level, resampling, interpolation,
  orientation, fitted shift, relabeling, component fallback, or hidden delay;
- altered sample floor, threshold, tolerance, review selection, or exclusion;
- old derived/sealed-artifact access, new provider access, corpus expansion,
  partial output inspection, overwrite, artifact-cap excess, or network use; and
- any private path, payload, value, StationXML/catalog body, plot, or
  reconstructive derivative entering Git.

## Promote criteria

Promote the public harness boundary only if every synthetic/fault fixture,
mutation, focused Rust/Python test, Ruff, strict mypy, and complete local gate
passes without private access.

DSP Gate A/C1 passes only if the later exact-bound fresh attempt passes every
lineage, receipt, atomicity, identity, topology, time, metadata, scalar, filter,
state, reset, natural numerical, and required real-record review criterion for
both exact streams. Missing evidence is `insufficient_evidence`; a sufficient
numerical miss is `fail`. The pass applies only to this exact detector-input
representation and never selects a detector or threshold.

## Continue criteria

Continue only for a specific pre-metric implementation, serialization, or
orchestration defect that does not alter the representation, corpus, streams,
days, sample floor, metrics, tolerances, review selection, resources, evidence
class, or claims. Retain invalid attempts. Any public code change requires a
new merge and additive binding before another wholly fresh parent.

A different channel, station, day, sample rate, unit, sensitivity convention,
filter, warmup, component set, transform, corpus, provider, threshold,
exclusion, protected set, or latency model requires a new experiment and,
where durable, a new ADR.

## Kill criteria

Kill EXP-0012 if it requires:

- private-value- or outcome-selected stream, day, segment, threshold,
  tolerance, reset, review, or exclusion;
- response inverse, water level, prefilter, taper, resampling, interpolation,
  orientation, fitted shift, timestamp relabeling, or hidden delay;
- threshold, sample-floor, tolerance, or review-class relaxation after access;
- a new/substituted provider object, corpus expansion, or protected access;
- production coefficients/values in the reference;
- reuse or opening of any predecessor derived/sealed artifact;
- future production samples, silent gap bridging, partial/overwritten output,
  cap excess, private publication, or network use during execution; or
- detector, picker, latency, warning, or operational relabeling.

When killed, failed, or insufficient, retain all negative evidence and leave
C1 and detector tuning closed.

## Provenance and rights

- Durable decision: ADR-0075, SHA-256
  `d46bd9bac022d408b7bc0d99ac24c1b0c2e74158065a5432219e48b9a2dbc186`.
- Public code: Rust production path plus a project-authored offline Python
  fixture/reference; no learned model or weights.
- Public implementation: PR #147, source commit
  `c5e8e12d471db11502c5e8c480abab2d3c63a1be`, merged main
  `dbfba1c0b32ec2ba2e6a8161f5aae5378b2a0ec6`, tree
  `d64ab9ef48fc16d9f77065313fd3c6406a1f29ff`.
- Natural harness: public PRs #148–#150, culminating in merged main
  `378cc1fd8618babf4eb9db01afde96188a397979`, tree
  `15a4b3457069592a7dedb33c975683cb7f30399d`.
- Exact pre-access binding:
  `EXP-0012-native-sensitivity-passband-execution-binding.json`, SHA-256
  `4c933cd97b8e3e27c88456d4176ba8171cc64e294b5534ea69a6613c9c87e0c5`,
  17,815 bytes; it fixes the merged source and locks, schemas, commands,
  hashes, one-invocation limits, fresh-parent rules, no-network execution, and
  the 128 MiB combined cap.
- Terminal attempt report:
  `../reports/2026-08-31-exp0012-invalid-unit-contract-attempt.json`, SHA-256
  `b56979ba2d059b8b3af01a873d8e1fac016648f1f5e9d8db396dd48a1a18ec99`.
- Fixture/generator SHA-256 values:
  `81fa86db65c7681192ccd8b1ea5e06a322e46ed58e43bb0e6f2af940cadd2927`
  and
  `7e0dd8e4933e48586f2cac06eb47cd1a83d1c619bc65e9a05e0705ff2139444b`.
- Locked reference runtime: Python 3.14.7, NumPy 2.5.2, SciPy 1.18.0,
  ObsPy 1.5.0.
- Data/provider terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC
  DOI `10.7909/C3WD3xH1`, CI DOI `10.7914/SN/CI`; exact local reuse only.
- Publication: provider bytes, values, paths, StationXML/catalog bodies, plots,
  and reconstructive derivatives remain private; public project-authored code,
  fixtures, hashes/counts, and reviewed non-reconstructive aggregates only.
- License expression: public project code remains `GPL-3.0-only`; private data
  and external packages retain their terms.
- Patent/FTO: record identity, scalar normalization, and causal Butterworth
  filtering are standard research methods; no professional FTO conclusion.

## Results

The public entry contract and natural harness are complete without private
access. The actual Rust path matches exact scalar values, SciPy coefficients,
streamed outputs, final state, warmup validity, and gap reset under the frozen
public tolerances. The value-free planner, compact production export,
independent evaluator, review-aid selection, no-clobber behavior, artifact cap,
and mutation/failure controls are covered by project-authored fixtures. The
exact source tree passes 1,757 Rust tests, 256 locked Python tests with one
external-XSD test deselected, 22 libmseed cases, 43,785 deterministic fuzz-smoke
cases over 199 corpus files, and every configured local aggregate gate. Hosted
CI executed no repository steps and supplies no evidence.

After the exact binding merged, the value-free planner ran once, reverified the
receipt, and completed with 2,134 rows and both registered streams. The sole
production exporter then refused the first GSC passband basis before
serialization because EXP-0012 requires metres per second while the
preselected GSC HNZ stream is canonically typed acceleration (`M/S**2`). The
fresh result parent remained empty; the evaluator and human review did not run.
No natural metric or C1 result exists.

## Decision

EXP-0012 closes at terminal `insufficient_evidence`. Its frozen representation
cannot admit both required streams, and changing the unit or narrowing to PASC
after access is prohibited. DSP Gate A/C1 remain closed. ADR-0076 and EXP-0013
register the distinct typed acceleration/velocity successor before public
implementation or new private reaccess. Do not retry or reinterpret EXP-0012,
open its private plan, or tune/select a detector from this result.
