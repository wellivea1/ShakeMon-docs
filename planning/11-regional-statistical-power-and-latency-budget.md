# Regional Statistical Power and Latency Budget

_Last substantive review: 2026-08-14._

## 1. Purpose

This is the active registration contract for protected detector/picker
comparison. It owns four questions that should not be duplicated in the corpus
or algorithm plans:

1. which regional population supports each claim;
2. whether the protected evidence is large enough for the intended decision;
3. how much observation and processing time the scientific chain may spend;
4. how unmatched exposure and deliberate multi-station coupling are reviewed.

Document 09 owns data acquisition, rights, and splits. Document 08 owns
candidate outputs, metrics, and promotion. Document 02 owns clock and metric
definitions.

These protected power/access requirements do not gate provider documentation,
ordinary acquisition, or inspection of the Gate A development set. Reuse
development data under document 09 and ADR-0081; retain every protected freeze,
continuous-exposure requirement, latency definition, and promotion criterion
below for the claim it governs.

## 2. Regional evidence roles

| Population | Role | May support | May not support |
|---|---|---|---|
| Southern California | Primary protected scientific corpus | Detector/picker selection, calibration, primary continuous false-pick rate, station/time/sequence holdouts | Universal or Japan/France performance |
| Japan | Large-event transfer and operational comparison | High amplitude, clipping/saturation, strong motion, surface/borehole, long-rupture behavior | Primary California calibration or public redistribution |
| Metropolitan France | Live/provider and low-seismicity transfer | Long quiet exposure, provider transfer, low-SNR events, anthropogenic negatives | Alert-relevant large-event performance or primary threshold setting |
| Italy/European sources | Fallback and transfer | Rights-compatible transfer, independent DSP and strong-motion checks | Primary performance unless promoted by ADR |
| Synthetic/fault injection | Engineering invariants | Timing, reset, bounds, parser, continuity, and concurrent-state behavior | Real recall, false-pick rate, calibration, or warning value |

Results remain separate. A dashboard may show all populations, but one aggregate
metric cannot erase different priors, labels, terms, or sensor geometry.

Transfer evidence does not block primary model selection when unavailable. It
blocks only the regional, large-event, or public-candidate claims it was meant to
support.

## 3. Statistical-power registration

Before protected primary comparison:

1. pin the exact primary catalogs, stations, intervals, eligibility rules, and
   split registry;
2. compute expected event, phase, station-hour, source-class, magnitude,
   distance, SNR, and sensor-class counts;
3. define the confidence interval or decision precision required for each
   material metric;
4. predeclare underpowered strata `insufficient evidence`;
5. size continuous exposure from the false-pick-rate objective;
6. size manual review from expected unmatched-candidate volume;
7. freeze the calculation before protected outcomes are inspected.

Do not report percentages for one or two rare events without exact counts and
intervals. Catastrophic large-event outcomes remain sentinel metrics even when
formal power is insufficient.

### 3.1 Development estimate versus protected freeze

During development, use a provisional count/yield estimate to choose stations,
block lengths, and storage. It may change as the corpus builder exposes actual
data availability.

The protected power calculation freezes only after:

- the primary development pipeline runs end to end;
- candidate output volume is measured;
- catalog/reference joins are verified;
- review capacity is known;
- DSP Gate B is near closure.

Do not freeze arbitrary sample counts before measuring the data path.

### 3.2 Expansion rule

Expand stations, years, or datasets only when the calculation shows:

- a material primary stratum is underpowered;
- the false-pick interval is too wide;
- a named domain shift lacks evidence;
- a catastrophic failure class is absent;
- a fallback region must replace an unavailable source.

Do not expand solely to maximize trace count.

## 4. Latency budget

Compute speed alone is not an EEW latency claim. A method can execute in
milliseconds after waiting seconds for enough waveform context.

### 4.1 Provisional development budget

Before real-data detector tuning, define a provisional end-to-end warning
objective for representative source zones, magnitudes, target sites, and shaking
thresholds. Use it to reject obviously unsuitable observation windows or model
contexts.

This development budget may be refined before protected freeze when measured
transport and corpus geometry replace assumptions.

### 4.2 Protected frozen budget

Before protected comparison, register:

1. target source zones and magnitude bands;
2. target sites and shaking thresholds;
3. sensor geometry and plausible first evidence;
4. upstream transport and recordization distribution;
5. local reorder, normalization, and filter accumulation;
6. detector/picker observation wait, queue, and compute;
7. association, source, magnitude, and shaking allowance;
8. policy, publication, distribution, and device allowance;
9. resulting warning opportunity and blind-zone estimate.

Use the clocks in document 02. At minimum separate:

```text
source-to-sensor travel
provider transport and recordization
local reorder and normalization
filter/model observation accumulation
detector/picker queue and compute
association/source/magnitude/shaking compute
policy and publication
distribution and device render/audio
```

### 4.3 Budget policy

- Compare all protected candidates against the same frozen budget.
- Exceeding a registered observation or latency allowance is a failure for that
  role even when timing error is lower.
- A later refiner may remain useful when it is too slow for the first alert.
- Selection may favor a slightly less accurate candidate when registered utility
  shows that preserved lead time matters more.
- When no useful warning opportunity exists, report the physical limitation
  instead of hiding it.

ShakeAlert and JMA histories may provide realistic comparators. Their first
message is not an oracle for the earliest possible decision, and their source
solution is not ground truth.

## 5. Expected unmatched exposure

Continuous data includes uncataloged local arrivals, distant phases, blasts,
industrial signals, and instrument artifacts.

Before protected comparison:

- estimate catalog completeness and the plausible sub-completeness arrival floor
  where defensible;
- estimate teleseismic and reviewed anthropogenic contributions where data exist;
- register a manual or adjudication sampling plan;
- retain all unmatched candidates with exact exposure and health context.

The unmatched rate is not automatically the false-positive rate. Report:

- confirmed false candidates;
- confirmed or likely uncataloged seismic arrivals;
- unresolved candidates;
- review sampling fraction and uncertainty.

## 6. Deliberate multi-station processing

Accidental cross-station state is forbidden. Declared bounded spatial coupling
is permitted.

A multi-station detector or picker must declare and test:

- exact station set, geometry, and membership updates;
- deterministic output under station permutation;
- missing, late, stale, or unhealthy neighbors;
- added observation wait;
- bounded memory and work;
- metadata and response changes;
- fallback or explicit unavailable state;
- no dependence on undeclared stations;
- its boundary with downstream association.

Do not mandate a multi-station model merely because published results are
promising. Evaluate one only after a specific baseline failure or utility target
justifies the coupling and latency.

## 7. One protected-comparison registration

Produce one compact registration containing:

- exact primary corpus and split versions;
- regional evidence roles;
- expected and minimum counts per material primary stratum;
- continuous station-hour target and downtime handling;
- matching and label policy;
- unmatched-review plan;
- frozen latency budget and warning-opportunity assumptions;
- primary metrics, confidence intervals, and decision/utility rule;
- predeclared `insufficient evidence` strata;
- candidate identities and production input representation;
- protected-access controls.

Do not create separate registrations for implementation commits or each
transfer dataset.

## 8. Decision outputs

The final report distinguishes:

- primary protected result;
- Japan large-event transfer result or `insufficient evidence`;
- France low-seismicity/provider transfer result or `insufficient evidence`;
- European fallback/transfer result where used;
- engineering-only synthetic result;
- latency-budget verdict;
- statistical-power limitations;
- operational-comparator differences;
- unsupported regimes.

Selection may be classical, learned with a classical fallback, parallel
observations with a separately tested policy, or `insufficient evidence`.

## 9. Primary references

- [SCEDC](https://scedc.caltech.edu/)
- [ShakeAlert technical papers](https://www.shakealert.org/research/technical-papers/)
- [JMA EEW history](https://www.data.jma.go.jp/eew/data/nc/pub_hist/)
- [BCSF-RéNaSS instrumental seismicity](https://renass.unistra.fr/instrumental-seismicity-in-mainland-france/)
- [Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499)
- [EEW effectiveness across Europe](https://doi.org/10.1038/s41467-021-27807-2)
- [Physical warning-time limits in Japan](https://doi.org/10.1029/2019JB017718)
