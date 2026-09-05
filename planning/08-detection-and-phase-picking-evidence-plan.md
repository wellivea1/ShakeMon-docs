# Causal Detection and Phase-Picking Evidence Plan

_Last substantive review: 2026-08-14._

## 1. Purpose

This document owns station-level detection and P/S picking outputs, candidate
policy, evaluation, and promotion.

The non-negotiable boundary is:

> Synthetic signals, unit tests, and agreement with a DSP library can establish
> implementation correctness. They cannot establish that a detector recognizes
> real seismic arrivals or that a phase pick is accurate.

Protected primary selection therefore requires real continuous Southern
California waveforms, versioned analyst references, explicit unmatched exposure,
and hard negatives. Japan and France are separate transfer populations. Their
absence does not block primary selection, but the corresponding claims remain
unsupported.

Cross-stage clocks and metric definitions come from document 02. Corpus and
rights come from document 09. DSP assurance comes from document 10. Power,
unmatched review, and latency-budget freeze come from document 11.

## 2. Keep the tasks separate

### 2.1 Signal detection

Determine whether new causal evidence is sufficiently inconsistent with the
eligible noise state to create a candidate onset.

A candidate is not a phase pick, event declaration, source estimate, or alert.

### 2.2 Phase identification

Estimate whether a candidate belongs to a broad P family, broad S family, other
seismic phase, cultural/instrumental signal, or indeterminate class. Preserve
the detailed reference phase code even when production output uses a broad
family.

### 2.3 Onset-time picking

Estimate arrival time and calibrated uncertainty or quality. Preserve the first
causal estimate and later refinements; later accuracy must not rewrite early
latency.

### 2.4 Source discrimination

Natural earthquake, blast, induced event, explosion, sonic boom, and other
source classification is downstream evidence. Do not bury a source classifier
inside the first detector and call it phase picking.

## 3. Required output contracts

### 3.1 `DetectionCandidate`

Retain at minimum:

- exact stream, station, provider, metadata epoch, and component identity;
- detector and configuration version;
- first and latest sample times used;
- candidate creation time;
- observation wait, preprocessing, queue, and compute latency;
- score or characteristic value and threshold version;
- station eligibility, health state, and exclusion reasons;
- filter, response, resampling, orientation, and reset lineage;
- gap, overlap, clipping, saturation, warmup, and degraded state;
- raw-capture or archive references.

### 3.2 `PhasePick`

Retain at minimum:

- candidate identity;
- broad phase family and optional detailed phase code;
- onset time and uncertainty or quality;
- probability or score plus calibration version;
- polarity and component evidence when supported;
- algorithm/model and training-data provenance;
- matching, debounce, and threshold version;
- `preliminary`, `refined`, `retracted`, or `expired` state.

The contract must allow an indeterminate result. Forced P/S labels turn
uncertainty into false certainty.

## 4. DSP gate interaction

Document 10 defines the gates:

- **Gate A** passes before real-data detector tuning or scientific interpretation
  of a development benchmark. Engineering implementation and inspection/debugging
  of designated development records may proceed before a pass. Gate A is a
  repeatable development check under document 10 and ADR-0081.
- **Gate B** passes before protected comparison or model selection.

Every representation actually consumed by a candidate must be included. Later
ground-motion-grade processing does not block a picker that does not consume it.

Routine serialization, diagnostic, or reference-tool fixes use focused tests and
a recorded development rerun. They do not require a new experiment or scientific
strategy. Frozen protected comparisons and old experiment verdicts remain intact.

## 5. Baseline and challenger policy

The first material comparison is intentionally small.

### 5.1 Transparent classical baseline

Choose one causal candidate detector through a narrow development-only
comparison among interpretable methods such as recursive STA/LTA, a
FilterPicker-style multi-band change detector, or Baer-Kradolfer.

The selected baseline must:

- update noise state only under explicit eligibility rules;
- expose bands, thresholds, debounce, and reset behavior;
- retain first threshold crossing;
- bound state and work per sample;
- remain deterministic under equivalent chunking;
- create candidates without declaring an event.

Use one transparent onset-refinement path such as bounded AR-AIC or a registered
change-point method. Post-onset samples consumed by refinement are observation
wait.

For S picking, use three-component evidence where available. A reproducible
baseline should combine amplitude evolution, polarization/component evidence,
onset refinement, and an explicit rejection path. A horizontal-energy peak alone
is insufficient.

### 5.2 First learned challenger

Use one SeisBench PhaseNet implementation as the default first learned
challenger if its license, input representation, runtime, and model provenance
fit the project. The choice may change before protected freeze when the corpus
audit demonstrates a stronger reason.

Do not evaluate a catalog of learned models before the baseline and continuous
benchmark exist. A second learned challenger requires a named unresolved failure
or objective.

Multi-station models remain permitted but are not the first requirement.
Evaluate one only after single-station behavior and the association boundary are
understood, or after an ADR establishes why joint picking is simpler.

### 5.3 Causality and production equivalence

For every learned candidate record:

- left and right context;
- stride and overlap;
- window accumulation and batch wait;
- first stable output time;
- postprocessing delay;
- CPU or accelerator execution time;
- missing-component behavior;
- CPU fallback;
- immutable preprocessing, model, and training provenance.

A centered-window result is causal only after future context arrives. Include
that delay in the first-pick clock or use the result as a later refiner.

Research and production runtimes require paired numerical and decision-level
equivalence checks.

## 6. Reference labels and matching

Analyst picks are uncertain observations. Preserve catalog, revision,
event/origin identity, exact station/channel context, detailed phase,
manual/automatic mode, analyst quality/weight, and retrieval time.

Create a small adjudicated subset for difficult, low-SNR, emergent, and model-
disagreement cases. Use onset intervals where reviewers disagree rather than
forcing one exact time.

Freeze before protected evaluation:

- phase-family mapping;
- match windows by phase and quality where needed;
- one-to-one matching and duplicate handling;
- reference exclusion rules;
- treatment of weak or automatic labels;
- unmatched review sampling;
- threshold and calibration access rules.

A catalog-excluded interval is unmatched exposure, not verified noise.

## 7. Evaluation protocol

Run candidates over complete chronological intervals through the production
streaming wrapper. Do not reset around known events, preselect only event
windows, omit quiet periods, or hide gaps and station downtime.

### 7.1 Primary protected population

Southern California primary continuous exposure and analyst references are
mandatory, including held-out station/time slices and relevant dense-sequence,
edge, noisy-site, strong-motion, and low-SNR cases.

### 7.2 Transfer populations

Run Japan large-event and France low-seismicity/provider transfer slices when
ready. If unavailable or underpowered, report `insufficient evidence`; do not
silently replace them or block the primary decision. Cross-region or large-event
claims remain unsupported until the relevant transfer evidence exists.

Synthetic and fault cases support engineering invariants only.

Operational ShakeAlert or JMA products may provide behavior and latency
comparators. They are not phase-timing truth.

## 8. Required metrics

Use the definitions in document 02 and the protected registration in document
11. At minimum report:

| Category | Required outputs |
|---|---|
| Detection | precision, recall, AUPRC, false candidates per station-hour, duplicate rate, unmatched rate |
| Timing | first-causal-pick error distribution, median/P90/P95 tails, observation wait, preprocessing, queue, and compute latency |
| Phase | P/S confusion, indeterminate and retraction rate, quality-stratified error |
| Calibration | reliability, Brier/log score where applicable, interval coverage and sharpness |
| Operations | CPU/GPU, memory, queue depth, throughput, backlog, fallback, and overload behavior |
| Robustness | unseen station/time, low SNR, instrument change, missing components, clipping, degraded health, edge/teleseismic, dense sequence |

Do not report only event-window accuracy or a single tolerance-based F1 score.

Document 11 owns power and latency-budget freeze. Underpowered strata are
predeclared `insufficient evidence`; a candidate exceeding the frozen
observation budget records a latency failure even when timing error is lower.

## 9. Causal and state-machine invariants

### 9.1 Prefix invariance

An output emitted at time `t` cannot change when samples beyond declared right
context are appended. Later refinement is a new revision.

### 9.2 Chunking invariance

Equivalent samples delivered through different records, packet sizes, or replay
chunks produce equivalent outputs within frozen tolerances.

### 9.3 Station and scheduling invariance

Single-station outputs are independent of unrelated-station ordering and worker
scheduling. Shared mutable state and key collisions are forbidden.

### 9.4 Declared spatial coupling

A multi-station algorithm declares and tests exact geometry and membership,
permutation determinism, missing/late/unhealthy neighbors, added observation
wait, bounded degradation, and no dependence on undeclared stations. Its overlap
with association is explicit.

### 9.5 Reset and timestamp semantics

Test gaps, overlaps, rate/metadata/response changes, component loss, session
changes, restart, and overload. Preserve all filter, resampler, model-context,
postprocessing, and clock shifts. Visual peak alignment is not proof of a
correct physical timestamp.

## 10. Implementation and experiment sequence

Independent work proceeds in parallel until it reaches a gate:

1. implement output records, bounded baseline state, and synthetic invariants;
2. build the corpus development pilot from document 09;
3. close DSP Gate A from document 10;
4. tune and run the continuous development baseline;
5. fix state, matching, timing, and corpus defects;
6. close DSP Gate B and freeze one protected registration under document 11;
7. run the protected classical baseline;
8. evaluate one learned challenger with identical inputs, clocks, eligibility,
   and matching;
9. select classical, learned with classical fallback, separately evaluated
   parallel observations, or `insufficient evidence`;
10. run transfer evaluations as data become ready and record unsupported regimes.

Use one experiment registration and one consolidated report for the material
baseline-versus-challenger comparison. Routine commits need no separate report.

## 11. Promotion conditions

The detector/picker subsystem may be marked implemented when:

- the production streaming path is product-reachable;
- DSP Gate B passes for the consumed representation;
- real primary-region continuous data and references were used;
- protected access and splits remained intact;
- exposure, downtime, false picks, duplicates, misses, and unmatched detections
  are reported;
- P/S timing and calibration results include tails and uncertainty;
- observation wait and compute are separate and compared with the frozen budget;
- mandatory primary slices are reported or predeclared `insufficient evidence`;
- causal, overload, and recovery invariants pass;
- the selected algorithm, fallback, and unsupported regimes are documented.

Transfer evidence may remain incomplete, but the corresponding cross-region or
large-event claims remain unavailable. Implementation does not establish event
association, source accuracy, magnitude, shaking, or warning capability.

## 12. Primary references

- [Baer and Kradolfer automatic phase picker](https://doi.org/10.1785/BSSA0770041437)
- [Sleeman and van Eck AR-AIC picker](https://doi.org/10.1016/S0031-9201%2899%2900007-2)
- [Lomax et al. FilterPicker](https://doi.org/10.1785/gssrl.83.3.531)
- [Diehl et al. regional P picking](https://doi.org/10.1111/j.1365-246X.2008.03985.x)
- [Diehl et al. automatic S-wave picker](https://doi.org/10.1785/0120080019)
- [SeisBench](https://github.com/seisbench/seisbench)
- [PhaseNet](https://github.com/AI4EPS/PhaseNet)
- [EQTransformer](https://github.com/smousavi05/EQTransformer)
- [Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499)
- [SCEDC](https://scedc.caltech.edu/)
- [BCSF-RéNaSS](https://renass.unistra.fr/en/about/)
