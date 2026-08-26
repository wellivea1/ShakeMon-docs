# Independent Streaming DSP Review Plan

_Last substantive review: 2026-08-24._

## 1. Purpose

The waveform chain has grown from isolated parsers and filters into a stateful
streaming system. Agreement with SciPy, analytical fixtures, and libmseed is
valuable but does not prove that the complete chain handles packet boundaries,
metadata epochs, group delay, component alignment, reset, restart, and station
interleaving correctly on real records.

This plan defines staged, risk-based review. It permits baseline implementation
in parallel while preventing real-data tuning or protected selection from
outrunning assurance.

## 2. Review boundary

The chain under review is:

```text
raw miniSEED and receipt timing
→ decoded digital samples and sample times
→ exact StationXML epoch and response
→ typed physical or explicit unavailable representation
→ causal filter and supported response correction
→ causal resampling and reported delay
→ component assembly and continuity
→ metadata-derived canonical orientation
→ station-health and eligibility observations
→ detector-ready frames
```

Every output retains enough lineage to reconstruct its input record, metadata
epoch, transformation, state reset, validity interval, and timing shift.

## 3. What existing component evidence does and does not establish

It may establish:

- parser bounds and selected miniSEED differential cases;
- exact synthetic filter/resampler coefficients and outputs;
- selected response-transform mathematics;
- analytical orientation and correlation cases;
- bounded state, atomic failure, and serialization behavior.

It does not yet establish:

- whole-chain behavior on representative natural records;
- correct state across arbitrary record boundaries;
- correct reset and recovery around real gaps, overlaps, and epoch changes;
- absence of cross-station or scheduling leakage;
- scientifically appropriate passbands and validity windows;
- correct end-to-end onset timestamps after all delays;
- representative station-health behavior;
- detector suitability or phase-pick accuracy.

## 4. Staged review gates

### 4.1 Gate A — development readiness

Gate A must pass before detector thresholds, features, or architecture are tuned
on real data or a real-data development benchmark is interpreted scientifically.
It does **not** block implementation of record types, bounded state machines, or
synthetic invariants.

Gate A covers only the representation consumed by the first detector/picker:

- decoded values and exact time grid;
- admitted units, sensitivity, and any response path actually used;
- configured causal passband;
- resampler grid, validity, and delay;
- component continuity and reset behavior;
- orientation when the candidate uses canonical three-component evidence;
- categorical eligibility and unavailable states;
- packetization, station interleaving, restart, and prefix invariants;
- a small representative natural-record review set from document 09.

Gate A may exclude unsupported stream classes explicitly. It does not require
finalized ground-motion processing, OBS/DAS support, all response families, or
calibrated numeric health weights.

### 4.2 Gate B — protected-comparison readiness

Gate B must pass before protected detector/picker evaluation or model selection.
It extends Gate A with:

- a risk-selected primary-region real-record set covering quiet/noisy,
  impulsive/emergent, broadband/strong-motion, and continuity edge cases;
- complete end-to-end timestamp and validity reconciliation;
- all consumed state-machine and failure-atomicity invariants;
- independent reference comparison under frozen conventions and tolerances;
- targeted review of high-risk stateful modules;
- fixed or explicitly excluded defects that could alter picks;
- one consolidated report of scope, exclusions, failures, and residual risk.

Gate B establishes readiness to compare detectors. It does not establish that a
detector is accurate.

### 4.3 Later ground-motion and sensor-expansion review

Before PGA, PGV, spectral acceleration, intensity, or new sensor-class claims,
extend review to the additional processing actually consumed:

- strong-motion-grade physical units and clipping;
- broader response families;
- finalized versus causal processing differences;
- site and borehole handling;
- OBS orientation, coupling, and pressure channels;
- DAS strain/strain-rate geometry and common-mode dependencies;
- calibrated station/provider weights.

Do not block detection on this later scope.

## 5. Independent reference stack

Use more than one reference because no implementation is authoritative for the
whole chain.

| Boundary | Independent references |
|---|---|
| miniSEED values and timing | EarthScope libmseed plus project fixtures |
| StationXML response | EarthScope evalresp and ObsPy where conventions match |
| Filters and resampling | analytical signals and SciPy/NumPy offline reference |
| Strong-motion processing | USGS gmprocess for the later ground-motion gate |
| Station quality | MUSTANG/ISPAQ and provider quality products as taxonomies, not exact causal oracles |
| Real records | primary Southern California corpus plus selected transfer records when available |

The production implementation remains independent. Reference tools are offline
comparators, never runtime fallbacks.

Do not require exact sample equality when valid methods use different published
conventions. Freeze the convention, tolerance, and interpretation before the
comparison.

## 6. Reference harness

Build one reproducible harness that can:

1. select exact waveform and StationXML inputs by checksum;
2. run the production chain in original-time, accelerated, step, and arbitrary-
   chunk modes;
3. run independent offline references;
4. align outputs using explicit physical time and reported delay;
5. compare values, validity, resets, health states, and provenance;
6. emit compact machine-readable results and diagnostic plots;
7. retain no provider data in Git.

Reuse production readers and exact capture verification. Do not create a
simplified parallel waveform pipeline merely for tests.

Reference alignment is itself a frozen scientific convention. Exact timestamp
equality is appropriate only when both sides name the same time representation.
When production deliberately reconciles multiple finite-precision encoded
times by semantic sample identity, a separately accepted reference may pair the
same stream/window/sample ordinal only when it retains both timestamps, their
signed residual, the exact representation-precision allowance, continuity, and
one-to-one ownership. Build that plan without waveform amplitudes. Never fit a
lag, relabel a timestamp, bridge a gap, or interpolate silently to make a
comparison exist. ADR-0047 owns the first such development-only convention;
its result cannot rewrite the earlier exact-join lineage.

EXP-0009 showed that an independently decoded whole-object trace may itself be
too coarse an identity: ObsPy/libmseed can coalesce finite-precision adjacent
records under the first record's trace start. ADR-0048 owns the successor
record-aware convention. It pairs only an independently hashed raw record and
source sample index, validates that record's corrected timestamp and precision,
and processes explicit uninterrupted segments without resetting at transport
boundaries. A coalesced trace start cannot stand in for a later record header.
This convention requires the registered public Rust-exporter/Python-evaluator
fixture before any private execution and cannot rewrite EXP-0009's result.

EXP-0010 passes that entry fixture and then completes one exact-bound fresh
offline comparison. All 346,800 targets map once, header/full topology agrees,
transport records do not reset signal state, both station floors pass, best lag
is zero everywhere, and all six response grids pass. Every natural channel,
canonical axis, and station-vector slice still fails the frozen NRMSE and
Pearson limits; PASC HHE/east additionally fails RMS ratio. The result closes
EXP-0010 and C1 at `fail_stage_two_numerical_threshold`.

ADR-0050 therefore adds a public-only prerequisite before any successor private
lineage. Project-authored fixtures must isolate response-correction,
preprocessing, causal filter/FIR state, validity edges, resampling,
orientation, and segmentation at exact intermediate checkpoints for both
registered response families. Do not choose production or the finalized
reference as authoritative, relax a limit, or retry EXP-0010 from this outcome.

Public PR #103 completes that prerequisite for all registered bounded-full root
families. It binds the actual Rust cascade, residual FIR, state/reset, validity,
resampling, and orientation to an independent SciPy fixture. Passband controls
agree. The registered finalized reference's permanent 0.25/0.4/22/25 Hz taper
alone produces a frozen low-transition failure in every family; removing only
that spectral taper makes every control pass. This isolates a value-independent
contract divergence without identifying physical authority or explaining any
private EXP-0010 value.

ADR-0051 and EXP-0011 register the successor before implementation. The new
finalized oracle composes the full ObsPy evalresp inverse atomically with an
independently designed fourth-order 0.5–20 Hz target and the fixed declared
residual delay. It uses no water level, prefilter, zero-mean, time taper,
production coefficient, or production value. Exact raw-record/sample identity,
production DSP, corpus, response grids, natural limits, edges, review classes,
and claims remain unchanged. A public cross-language gate and a later exact
execution binding must merge before one wholly fresh private attempt.

Public PR #104 completes that implementation and entry gate. All eighteen
registered project-authored family/signal comparisons pass, the old-prefilter
and response/target mutation controls fail, and Rust retains exact stage and
record/sample bindings. The next boundary is the separately prepared exact
execution binding; no private value or sealed prior artifact was accessed while
it was authored.

After the first binding merged, the fresh exporter completed but the evaluator
refused before metrics: default SciPy next-fast length can be odd, while ObsPy
evalresp includes the sample-interval Nyquist and NumPy's odd RFFT does not.
ADR-0052/correction 1 require the first even next-fast length. The correction
passes and merges publicly through PR #105, then additive binding 2 merges
before an entirely fresh parent. Its exporter completes, but the evaluator
again refuses before metrics. A public native-length 1–100,000 scan shows that
ObsPy's `linspace` frequency constructor and NumPy's `rfftfreq` can differ by
floating rounding for 344 of 1,197 distinct even fast lengths. ADR-0053 and
correction 2 therefore require one exact NumPy RFFT array supplied directly to
ObsPy's frequency-specific API and the independent target, with no tolerance,
interpolation, or relabeling. Both exports are sealed and nonreusable. The new
correction passes and merges publicly through PR #106. Additive binding 3 must
merge before any further private reaccess.

## 7. Differential test matrix

### 7.1 miniSEED and timing

Test the encodings and timing cases used by the selected corpus, including:

- start, end, and next-sample time;
- sample count and rate;
- timing corrections and quality fields;
- semantic sample identity, encoded timing precision, and every residual used
  by a registered reference-alignment convention;
- record fragmentation, concatenation, gaps, overlaps, duplicates, and late
  delivery;
- malformed and resource-limit cases.

Compare admitted samples and the time grid with libmseed. Unsupported fields
produce typed unavailability, not guessed values.

### 7.2 StationXML, units, and response

Test exact metadata epochs around:

- channel start/end boundaries;
- response, sensitivity, unit, orientation, and location changes;
- missing, duplicated, overlapping, and unsupported stages;
- poles/zeros, coefficient, FIR, gain-only, and decimation cases used by selected
  stations.

Compare response amplitude and phase over the admitted band with evalresp or
ObsPy under the same convention. Preserve original digital samples regardless
of physical-admission outcome.

### 7.3 Causal filters

For every consumed filter compare:

- coefficients and transfer response;
- impulse, step, constant, multi-tone, and near-Nyquist signals;
- split-state versus contiguous execution;
- warmup and valid-from semantics;
- reset after gap, epoch, rate, or explicit reset;
- finite and overflow behavior;
- reported phase or group delay.

### 7.4 Response correction

For each supported subset verify:

- exact stage and unit admission;
- stable causal coefficients;
- amplitude anchor and passband response;
- unsupported-chain rejection;
- zero-lookahead state and warmup;
- no fallback that claims response removal;
- provenance and coefficient hashes.

Inspect representative natural records for plausible amplitude and phase.
Synthetic transfer-function agreement alone is insufficient.

### 7.5 Resampling

Verify:

- anti-alias design and DC gain;
- exact target grid;
- exact value-independent mapping between native semantic indices and the
  target grid, when the registered reference convention requires one;
- identity-rate equality;
- group delay and validity;
- arbitrary chunking;
- restart, gap, and epoch handling;
- no hidden timestamp shift;
- rejection of unsupported ratios.

### 7.6 Component assembly and orientation

Verify:

- full identity grouping;
- deterministic component ordering;
- deadline, missing, duplicate, and late behavior;
- interval, rate, unit, and response compatibility;
- FDSN azimuth/dip convention;
- identity, rotated, oblique, sign, handedness, and near-singular geometry;
- no channel-suffix inference or unrotated fallback;
- intersected validity and exact input lineage.

### 7.7 Health, eligibility, and aggregation

Verify:

- clipping/rail, stuck, spike, timing, gap, and metadata observations;
- warmup, reset, stale, never-observed, and recovery;
- numerical degeneracy in correlation/coherence observations;
- aggregation over explicit identities and declared dependencies;
- missing and excluded exposure retained in denominators;
- no common-mode cause inferred from similarity alone;
- no calibrated numeric weight from synthetic evidence;
- atomic overload and rollback.

## 8. Streaming and state-machine invariants

### 8.1 Packetization invariance

Equivalent samples delivered through different record, frame, or replay chunk
boundaries produce equivalent outputs within frozen tolerances.

### 8.2 Replay-mode invariance

Original-time, accelerated, and step replay produce the same canonical
scientific outputs. Wall-clock metrics may differ; decision content may not.

### 8.3 Station-order and scheduling invariance

Unrelated station ordering, worker scheduling, and provider interleaving cannot
change a single-station output. Declared multi-station algorithms receive their
own permutation and missing-neighbor tests.

### 8.4 Prefix invariance

Appending samples beyond declared causal context cannot change an already
emitted output. Later refinement creates a new revision.

### 8.5 Restart equivalence

A restart from a valid checkpoint or explicit reset produces the same post-
warmup result as a fresh run with the same declared history.

### 8.6 Gap and overlap locality

A continuity fault affects only the declared stream/group and period. It cannot
reset unrelated stations or silently bridge invalid history.

### 8.7 Scale, sign, and basis properties

Where physically valid, test scaling, polarity, component permutation,
rotation, and unit conversion. Do not impose invariants the transformation
should violate.

### 8.8 Failure atomicity

Invalid input, capacity, storage, or numeric failure cannot partially mutate
retained state. A later valid input recovers according to documented policy.

## 9. Real-record review sets

Document 09 owns acquisition, rights, splits, and manifests. This plan owns only
selection criteria for DSP review.

### Gate A set

Use a small development-only set sufficient to expose the complete path:

- at least one quiet and one noisy primary-region station;
- impulsive and emergent local arrivals;
- one broadband and one strong-motion path when both are consumed;
- one gap, overlap, or metadata-transition case.

### Gate B set

Expand by risk, not trace count:

- additional station and instrument classes used by the candidate;
- one dense sequence or coda-overlap case;
- representative low-SNR and network-edge records;
- one transfer-region record family when available;
- high-amplitude/clipped records only when the candidate admits them.

For each record inspect aligned raw counts, physical state, filter/correction,
resampled output and delay, orientation, health/eligibility, and analyst onset
intervals where available. Plots are review artifacts, not product UI.

## 10. Human review strategy

Do not claim that passing tests substitutes for reading stateful code. Do not
also require one reviewer to read every generated line indiscriminately.

Maintain a compact risk map identifying mutable state, resets, time/grid
transforms, cross-stream keys, capacity/rollback paths, external boundaries,
provenance serialization, and product reachability.

Review highest-risk paths first:

1. continuity and reset state;
2. sample timestamps and group delay;
3. response and unit admission;
4. component grouping and orientation;
5. cross-station/provider keying;
6. overload and rollback;
7. health-state recovery.

Use targeted mutation or fault tests for omitted resets, wrong delay, stale
metadata, key collision, partial mutation, and silent fallback. Record unresolved
questions in one consolidated review report, not one report per source file.

## 11. Acceptance

### 11.1 Gate A passes when

- every representation used for real-data tuning has a validated time grid,
  delay, units, response state, and reset policy;
- packetization, station-order, prefix, reset, and failure-atomicity tests pass
  for the consumed path;
- the small real-record set was inspected;
- unsupported cases remain explicit;
- no defect known to invalidate a development pick remains unbounded.

### 11.2 Gate B passes when

- Gate A remains valid on the frozen candidate input representation;
- the risk-selected primary real-record set and relevant transfer checks pass;
- all consumed invariants and differential comparisons pass under frozen
  tolerances;
- high-risk stateful paths receive documented review;
- timestamp and delay accounting is reconciled end to end;
- defects capable of altering protected picks are fixed or affected streams are
  excluded before freeze;
- one consolidated report records scope, exclusions, failures, and residual
  risk.

The result establishes readiness to evaluate a detector. It does not establish
picking accuracy or warning capability.

## 12. Ongoing review

Rerun only the relevant subset when a consumed processing algorithm changes, a
new response/sample-rate/station class is admitted, a timing/reset defect is
fixed, the picker changes its input representation, or a later ground-motion
product requires stronger physical accuracy.

Do not rerun unrelated review work for documentation-only or isolated changes.

## 13. Primary references

- [EarthScope libmseed](https://github.com/EarthScope/libmseed)
- [EarthScope evalresp](https://ds.iris.edu/ds/nodes/dmc/software/downloads/evalresp/)
- [ObsPy response processing](https://docs.obspy.org/tutorial/code_snippets/seismometer_correction_simulation.html)
- [USGS gmprocess](https://ghsc.code-pages.usgs.gov/esi/groundmotion-processing/)
- [EarthScope MUSTANG](https://service.earthscope.org/mustang/)
- [SCEDC](https://scedc.caltech.edu/)
- [EPOS-France metadata and quality](https://seismology.epos-france.fr/metadata/)
