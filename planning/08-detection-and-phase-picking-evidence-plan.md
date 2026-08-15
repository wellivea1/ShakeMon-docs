# Causal Detection and Phase-Picking Evidence Plan

_Last substantive review: 2026-08-14._

## 1. Purpose

This document defines the evidence required before the project may select or
promote a station-level earthquake detector or P/S phase picker.

The immediate conclusion is non-negotiable:

> Synthetic waveforms, unit tests, and agreement with a signal-processing
> library are necessary engineering evidence, but they cannot establish that a
> detector recognizes real seismic arrivals or that a phase pick is accurate.

The deterministic signal-processing work completed in Iteration 3 has reached
its first genuinely statistical boundary. Detection and picking must now be
validated against real continuous waveforms, analyst-reviewed phase labels,
uncatalogued exposure, and hard negatives from the selected region.

This document supplements:

- [`02-evaluation-goals.md`](02-evaluation-goals.md);
- [`03-iterative-build-plan.md`](03-iterative-build-plan.md);
- [`09-validation-datasets-and-corpus-plan.md`](09-validation-datasets-and-corpus-plan.md);
- [`10-independent-streaming-dsp-review-plan.md`](10-independent-streaming-dsp-review-plan.md);
- [`11-regional-statistical-power-and-latency-budget.md`](11-regional-statistical-power-and-latency-budget.md).

It is a planning contract, not a benchmark result or a new gate record. The
implementation should produce one registered experiment and one consolidated
benchmark report per material model-selection comparison rather than a formal
record for every small code milestone.

## 2. Separate the tasks

The project must not use the word `picker` to hide four distinct tasks.

### 2.1 Signal detection

Determine whether new waveform evidence is sufficiently inconsistent with the
current noise model to create a candidate onset.

A detector may be intentionally sensitive. Its output is not yet a phase pick,
an event declaration, or an alert.

### 2.2 Phase identification

Estimate whether the candidate is P, S, another seismic phase, cultural or
instrumental noise, or indeterminate.

For metropolitan France, the reference catalog may distinguish phase families
such as `Pg`, `Pn`, `P`, `Sg`, and `Sn`. The initial production interface may
map these to broad `P` and `S` families, but the original phase code must remain
in the evidence record.

### 2.3 Onset-time picking

Estimate the arrival time and an uncertainty interval. A point timestamp
without a quality or uncertainty representation is insufficient.

### 2.4 Event-source discrimination

Determine whether an associated signal is likely to be a natural earthquake,
quarry blast, induced event, explosion, sonic boom, or another source class.
This is downstream evidence and must not be conflated with P/S picking.

The BCSF-RéNaSS catalog is useful because analysts classify natural and
anthropogenic events and expose manually reviewed phases for many events. The
French discrimination work by Hourcade et al. is a useful later classifier and
hard-negative reference, not a substitute for onset labels.

## 3. Required output contract

The production scientific core should expose distinct records rather than one
mutable `Pick` object.

### 3.1 Detection candidate

A `DetectionCandidate` should include at least:

- exact stream and station identity;
- detector and configuration version;
- candidate creation time;
- first sample time used;
- latest sample time used;
- observation wait;
- processing and queue latency;
- score or characteristic-function value;
- station-health state and exclusion reasons;
- causal filter/resampler/response lineage;
- reset, gap, clipping, saturation, and warmup state;
- raw-capture references.

### 3.2 Phase pick

A `PhasePick` should include at least:

- candidate identity;
- broad phase family and optional detailed phase code;
- onset timestamp;
- calibrated uncertainty or quality class;
- probability or score with its calibration version;
- polarity when supported;
- component evidence used;
- algorithm/model version and training-data provenance;
- threshold and debounce version;
- explicit `preliminary`, `refined`, `retracted`, or `expired` state.

A later refinement must not erase the first causal pick. Both timestamps are
needed to evaluate early-warning latency and final timing accuracy.

## 4. Recommended baseline family

No single classical algorithm should be assumed correct. The first comparison
should nevertheless be small and interpretable.

### 4.1 Fast classical candidate detector

Implement one causal, adaptive candidate detector selected through a narrow
comparison among:

- recursive STA/LTA or a closely related energy-ratio detector;
- FilterPicker-style multi-band change detection;
- Baer-Kradolfer as a well-known comparator.

The selected detector must:

- update the noise model only under explicit eligibility rules;
- expose every filter band and threshold;
- bound state and work per sample;
- retain the first threshold-crossing time;
- reset visibly after gaps, metadata/rate changes, or invalid state;
- emit candidates without declaring a P or S phase.

The Baer-Kradolfer method remains a valuable classical benchmark, but its
performance depends strongly on tuning and signal-to-noise ratio. It should not
be treated as the only serious non-ML baseline.

### 4.2 Onset refinement

Compare at least one transparent onset refinement method:

- AR-AIC over a bounded post-candidate interval;
- a FilterPicker-style uncertainty estimate;
- another registered change-point method with an explicit causal window.

AR-AIC can improve onset consistency, but it normally needs samples after the
true onset. That accumulation is observation wait and must be reported
separately from compute time.

### 4.3 S-wave identification and picking

S-wave picking should use three-component evidence where available. The Diehl
et al. method is a strong reproducible reference because it combines:

- an STA/LTA stage;
- polarization attributes;
- AR-AIC refinement;
- an automatic timing-error and quality assessment.

The implementation may simplify or reimplement this method cleanly, but it
must preserve the central lesson: an S picker needs amplitude, polarization,
phase consistency, and an explicit rejection path. An S timestamp inferred
from a single horizontal energy peak is not an adequate baseline.

### 4.4 Event/source discrimination

Do not insert a quarry-blast classifier into the first detector. First establish
that the system can detect and pick arrivals. Then evaluate a separate
classifier using:

- BCSF-RéNaSS analyst event types;
- the French natural-versus-anthropogenic corpus described by Hourcade et al.;
- quarry-site, time-of-day, spectrum, and network-geometry leakage controls.

A classifier that memorizes quarry locations or blast schedules may obtain high
accuracy while failing to learn a transferable signal property. Report both a
random-like comparison and a grouped quarry/site/time holdout.

## 5. Learned challenger policy

The first learned challenger should be one model, not a catalog of models.

### 5.1 Initial recommendation

Use a SeisBench implementation of PhaseNet as the first challenger unless the
registered corpus audit shows a stronger reason to choose another model.
PhaseNet is recommended because:

- it has strong published P/S picking performance across several regional
  datasets;
- models and dataset interfaces are available through SeisBench;
- its output is naturally expressed as P/S/noise probability curves;
- it is materially simpler to isolate than an end-to-end event model.

EQTransformer, DKPN, or a region-specific model may become a later challenger
when the PhaseNet comparison leaves a defined unresolved question.

**A multi-station model should be named now as an expected later challenger.**
France's catalog is dominated by events near or below completeness magnitude, so
low-SNR recall is the project's binding constraint rather than an edge case.
Phase Neural Operator (PhaseNO) and equivalent station-coupled models are the
published route to improving exactly that: joint picking over the network
wavefield reports more true positives, fewer false negatives, and fewer false
positives than single-station models at almost all SNR levels, with the largest
advantage on low-SNR waveforms. Naming it now prevents the streaming
architecture from hardening around a single-station assumption that would later
be expensive to unwind. Its evaluation requires the declared-coupling contract
in §11.5.

### 5.2 Windowed does not mean causal

A model that consumes a waveform window can use future samples relative to the
reported pick. Production eligibility therefore requires an empirical and
architectural causality audit.

For each model, record:

- left context;
- right context;
- model stride;
- batch wait;
- window accumulation;
- overlap and stitching policy;
- first time a stable probability can be emitted;
- any postprocessing delay;
- CPU and accelerator execution time.

If a model requires future context, either:

1. include that delay honestly in the first-pick clock; or
2. use the model only as a later phase refiner/classifier.

Do not relabel a centered-window result as a zero-latency real-time pick.

### 5.3 Production-equivalence requirement

A selected model must have:

- immutable model and preprocessing provenance;
- a reproducible training or fine-tuning environment;
- a stable production inference interface;
- paired numerical checks between research and production runtimes;
- a CPU fallback;
- bounded batch delay and memory use;
- explicit behavior when a component is missing or ineligible.

## 6. Reference labels are uncertain observations

Analyst picks are the best available regional reference, but they are not exact
physical truth.

Preserve for every reference pick:

- source catalog and version;
- event and origin identity;
- network, station, location, and channel context;
- detailed phase code;
- manual or automatic mode;
- analyst quality/weight when available;
- residual and origin solution used;
- retrieval timestamp and content hash;
- any later catalog revision.

The BCSF-RéNaSS event pages expose examples with manually reviewed `Pg` and
`Sg` picks, residuals, and station geometry. This is suitable for a regional
reference corpus, but the exact analyst uncertainty is not always encoded.
The project should therefore create a small adjudicated subset in which at
least two reviewers record:

- preferred onset;
- acceptable onset interval;
- phase family;
- visibility or confidence;
- disagreement reason.

Use this subset to estimate label spread and to test whether the model is more
consistent than a single catalog timestamp without pretending the catalog is
wrong whenever the model disagrees.

## 7. Continuous-stream evaluation

Event-centered windows are permitted for training and debugging. They are not
sufficient for the selection gate.

### 7.1 Evaluation stream

The authoritative comparison must replay continuous, chronologically ordered
waveforms through the same production normalization, state, queue, reset, and
picker path used by live operation.

It must include:

- cataloged earthquake intervals;
- cataloged quarry blasts and other anthropogenic events;
- teleseismic and border-region arrivals;
- long quiet intervals;
- storms and elevated microseism;
- daytime cultural noise;
- glitches, gaps, overlaps, restarts, and metadata changes;
- clipped or saturated strong events where available;
- codas and overlapping event sequences.

### 7.2 Do not call uncataloged exposure `noise`

A continuous interval with no matching catalog event is `unmatched exposure`,
not proven noise. It may contain:

- uncataloged local events;
- distant arrivals;
- quarry blasts below review thresholds;
- cultural or industrial signals;
- station faults.

The benchmark must preserve unmatched detections for review and hard-negative
mining. A model should not be penalized as a false positive solely because a
catalog is incomplete.

### 7.3 Matching policy

Register before protected evaluation:

- time tolerance by phase and quality;
- station/source identity matching;
- handling of multiple nearby reference picks;
- duplicate-pick policy;
- retraction and refinement semantics;
- unknown or unreviewed detections;
- exclusion criteria;
- bootstrap or confidence-interval method.

Report exact and broad-phase matching separately when the catalog provides
`Pg/Pn/P/Sg/Sn` distinctions.

## 8. Required metrics

No single accuracy percentage is acceptable.

### 8.1 Detection metrics

Report:

- precision and recall;
- precision-recall curve and AUPRC;
- false candidates per station-hour;
- false promoted picks per station-hour;
- event-level and station-level detection recall;
- time from true onset to first candidate;
- time from true onset to first accepted pick;
- unmatched detections per station-hour;
- duplicate and retracted-pick rates.

ROC-AUC may be included, but it is not the principal metric because positive
arrivals are rare in continuous operation.

### 8.2 Timing metrics

For P and S separately, report:

- signed bias;
- median absolute error;
- mean absolute error;
- P90 and P95 absolute error;
- gross-error tails at registered thresholds;
- arrival-to-output delay;
- observation wait;
- queue, preprocessing, inference, and postprocessing latency;
- first-pick versus refined-pick accuracy.

### 8.3 Calibration metrics

When the algorithm emits probabilities or intervals, report:

- reliability diagrams;
- Brier score for phase-class probabilities;
- negative log likelihood where defined;
- interval coverage and sharpness;
- expected calibration error only as a supplemental summary;
- calibration drift by station class and time period.

A very wide uncertainty interval may obtain good coverage while being useless.
Coverage and sharpness must be shown together.

### 8.2.1 Latency is measured against a registered budget

Measurement alone is insufficient. Before the selection gate, derive and
register a target latency budget from an explicit early-warning objective, as
specified in
[`11-regional-statistical-power-and-latency-budget.md`](11-regional-statistical-power-and-latency-budget.md)
§4. Seconds of observation wait subtract directly from an already short
moderate-seismicity lead time.

A picker exceeding the budget is not automatically disqualified, but the result
must be reported as a **latency failure against the registered budget**, not as
a neutral measurement.

### 8.4 Resource metrics

Report at the registered reference load:

- CPU and accelerator utilization;
- memory and model footprint;
- maximum bounded queue depth;
- P50/P95/P99 processing latency;
- throughput and backlog under replay acceleration;
- degradation and fallback behavior.

## 9. Mandatory slices

At minimum, stratify results by:

- P versus S;
- detailed phase family where available;
- FR broadband/high-gain versus RA strong-motion channels;
- sample rate;
- magnitude and source distance;
- SNR and onset impulsiveness;
- station and station class;
- natural versus anthropogenic event;
- daytime versus nighttime;
- season or noise regime;
- complete versus missing components;
- healthy versus degraded station state;
- network interior versus border/one-sided geometry;
- cataloged versus unmatched exposure;
- seen versus held-out station;
- seen versus held-out time period.

A strong average may hide a detector that fails on the exact low-SNR or
strong-motion streams needed by the warning system.

### 9.1 Register expected counts per stratum first

Compute the expected event and arrival yield for every stratum from the selected
catalog release and station set **before freezing the corpus**, never after
observing detector outcomes. Metropolitan France produces fewer than one
Mw ≥ 4.0 event per year, so the upper magnitude strata will be empty or
single-sample at any corpus size this project can build.

Any stratum whose expected count cannot support the planned confidence interval
must be declared `insufficient evidence` in advance rather than reported as a
point estimate. See
[`11-regional-statistical-power-and-latency-budget.md`](11-regional-statistical-power-and-latency-budget.md)
§2 for the rates and the required separation between France protected evidence
and large-event transfer evidence.

## 10. Leakage controls

Random trace splitting is prohibited for the protected regional comparison.

Group samples so that the following cannot cross train and protected test sets:

- all traces from one earthquake;
- repeated or closely related event families when identified;
- one quarry/site and its repeated blasts;
- one continuous time block;
- waveform copies generated by different preprocessing;
- neighboring windows from the same continuous record.

Use at least:

1. a chronological holdout;
2. a held-out-station or held-out-station-class slice;
3. a grouped quarry/source-family holdout;
4. a border/teleseismic stress slice.

Threshold selection and calibration may use the development set only. Protected
outcomes must not be used to change the threshold and then be rescored as if
untouched.

## 11. Causal and state-machine conformance tests

A statistically accurate model is still unsuitable if the streaming wrapper is
wrong.

Every candidate must pass:

### 11.1 Prefix invariance

For an output emitted at time `t`, appending samples after the declared maximum
right context must not change that already emitted output.

### 11.2 Chunking invariance

The same sample sequence delivered as different miniSEED records, packet sizes,
or replay chunks must produce equivalent canonical picks within registered
numerical tolerances.

### 11.3 Interleaving invariance

Interleaving unrelated stations or changing worker scheduling must not alter a
station's result.

### 11.4 Reset semantics

Test gaps, overlaps, rate changes, response/metadata epoch changes, component
loss, session changes, process restart, and state overload. The first post-reset
pick must identify its warmup and reset state.

### 11.5 No undeclared cross-stream coupling

Distinguish accidental coupling from declared spatial coupling. See
[`11-regional-statistical-power-and-latency-budget.md`](11-regional-statistical-power-and-latency-budget.md)
§3 for why this distinction matters for model selection.

**Forbidden for every algorithm without exception.** Shared mutable state,
cross-station key collision, and any dependence on worker scheduling, arrival
interleaving, or station ordering. State from one stream, station, event, or
provider must never affect another by accident.

**Permitted for an algorithm that declares it.** A multi-station algorithm may
consume observations from several stations if it declares, and is tested for:

- the exact station set and network geometry consumed;
- deterministic output under station-set permutation;
- deterministic output when a declared neighbor is absent, late, or unhealthy;
- bounded degradation to a single-station path when neighbors are unavailable;
- the additional observation wait introduced by waiting for neighbors;
- explicit behavior when a neighbor's metadata epoch or health state changes;
- no dependence on any station outside the declared set.

Section 11.3 interleaving invariance applies unchanged to single-station
algorithms and becomes a permutation-determinism requirement for multi-station
ones. A multi-station picker also overlaps functionally with the associator
planned as a later item; record that boundary deliberately rather than letting
two components both claim network-level reasoning.

### 11.6 Timestamp accounting

Record filter and resampler group delay, inference context, postprocessing
shift, and clock transformations. A visually aligned peak is not proof that the
reported physical onset time is correct.

## 12. Experiment sequence

Use this order.

### Phase 0 — whole-chain DSP review

Complete the independent streaming review in
[`10-independent-streaming-dsp-review-plan.md`](10-independent-streaming-dsp-review-plan.md).
Do not debug a picker against an unreviewed continuity chain.

### Phase 1 — corpus builder

Build the France reference and continuous-exposure corpus described in
[`09-validation-datasets-and-corpus-plan.md`](09-validation-datasets-and-corpus-plan.md).
Freeze identities, labels, splits, exclusions, and provenance.

### Phase 2 — classical baseline

Implement the minimal causal candidate detector, onset refiner, and
three-component S-picking path. Tune only on the development corpus.

### Phase 3 — continuous regional benchmark

Run the baseline on the protected chronological and station/source holdouts.
Publish all required slices and unmatched detections.

### Phase 4 — learned challenger

Only after the baseline and corpus are stable, evaluate one learned challenger
with identical production inputs, eligibility rules, clocks, and matching.

### Phase 5 — selection

Select among:

- classical only;
- learned only with classical fallback;
- parallel classical and learned observations;
- no selection because evidence is insufficient.

Do not create an ensemble merely because two implementations exist. The fusion
rule requires its own registered comparison.

Selection is not decided by timing-error metrics alone. A slower algorithm that
wins on pick accuracy may still be the wrong choice if it exceeds the registered
latency budget, because its accuracy is purchased with lead time the region does
not have. Phase 5 may therefore select a **faster, less accurate** algorithm on
explicit budget grounds, provided the trade is recorded with both results.

## 13. Minimum promotion conditions

The detector/picker subsystem may be called implemented when:

- the production streaming path exists and passes engineering invariants;
- real France waveforms and analyst labels were used;
- continuous exposure was evaluated with station-hour accounting;
- the protected split remained untouched during tuning;
- false picks per station-hour and unmatched detections are reported;
- P and S timing distributions and tails are reported;
- causal observation wait and compute latency are separated;
- uncertainty or quality output has a calibration result;
- all mandatory slices are present or explicitly `insufficient evidence`;
- state-machine and chunking/prefix invariants pass;
- the selected algorithm and fallback policy are documented;
- no event, location, magnitude, ground-motion, or alert claim is inferred from
  station picks alone.

Public-candidate qualification requires later association, source,
ground-motion, alert-policy, prospective, and independent-review evidence.

## 14. Primary references

- [Baer and Kradolfer, automatic phase picker](https://doi.org/10.1785/BSSA0770041437)
- [Sleeman and van Eck, robust online AR-AIC P picker](https://doi.org/10.1016/S0031-9201%2899%2900007-2)
- [Lomax et al., FilterPicker](https://doi.org/10.1785/gssrl.83.3.531)
- [Diehl et al., consistent regional P picking](https://doi.org/10.1111/j.1365-246X.2008.03985.x)
- [Diehl et al., automatic S-wave picker](https://doi.org/10.1785/0120080019)
- [Diehl S-picker supplementary documentation](https://www.seismosoc.org/Publications/BSSA_html/bssa_99-3/2008019-esupp/index.html)
- [SeisBench](https://github.com/seisbench/seisbench)
- [PhaseNet](https://github.com/AI4EPS/PhaseNet)
- [EQTransformer](https://github.com/smousavi05/EQTransformer)
- [Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499)
- [Hourcade et al., French natural/anthropogenic discrimination](https://doi.org/10.1093/gji/ggac441)
- [Associated French discrimination software](https://zenodo.org/records/7064191)
- [BCSF-RéNaSS](https://renass.unistra.fr/en/about/)
