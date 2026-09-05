# Independent Streaming DSP Review Plan

_Development workflow reviewed: 2026-09-05; numerical/streaming requirements retained._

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

It also permits inspection and diagnosis on the designated development set.
Gate A is a repeatable development-readiness check, not a protected trial. Use
normal engineering corrections and retain versioned results under ADR-0081.
Private storage alone introduces no holdout or independent-review requirement.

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

Reuse the existing production exporter and offline references. One harness must
select exact waveform/metadata inputs, execute the real production path, compare
independent values/times/validity/reset state, and retain compact results plus
useful diagnostics. Test recordization, replay speed, station order and reset
boundaries. Do not introduce a simplified production pipeline for the test.

Bind samples to source identity, original record/sample ownership, metadata
epoch, processing convention, time grid and declared delay. Where finite
timestamp precision differs, retain both timestamps and the exact allowance.
A coalesced trace start cannot substitute for a later record header. Never fit
a lag, bridge a gap, interpolate, or alter identity silently to obtain agreement.

Gate A development runs are inspectable and repeatable under documents 03/09.
Version inputs, code, configuration and comparison conventions. Inspect
intermediate development values to diagnose disagreements. Preserve the
unsuccessful result, correct a demonstrated defect, add a focused regression,
and repeat. No new scientific strategy or execution-binding merge is required
for a wrapper, serializer, diagnostic budget or reference-tool correction.

Keep metric computation/results separate from optional rendering where possible.
Check resource requirements before a larger run. Missing required review or
diagnostic evidence prevents that run from passing, but does not prohibit
another development attempt. Freeze thresholds and exclusions for protected
comparisons; do not weaken them after outcomes or recast earlier failures.

Historical lineage details remain in their canonical reports and ADRs 0047–0053
and 0075–0080. Their exact registered outcomes remain unchanged. The current
count-domain representation retains ADR-0080's frozen zero-state path;
ADR-0082 owns the versioned first-sample development conditioning. Current
workflow is owned by ADR-0081. Running an old named registration still requires
its full contract.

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

Development inspection may be performed by the implementer. Record who inspected
what; do not label it independent review. Human/blinded/independent review
required by Gate B, a named registration, or deployment remains mandatory for
that claim. An automated judgment cannot be presented as a human review.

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
