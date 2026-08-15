# Regional Statistical Power and Latency Budget

_Last substantive review: 2026-08-14._

## 1. Purpose

Documents 08, 09, and 10 define what evidence detection and picking require and
how to construct it without leakage. They are sound. This document addresses
four questions they leave open, each of which can invalidate a correctly
executed plan:

1. whether metropolitan France produces enough events to populate the mandatory
   slices at all;
2. whether the no-cross-stream-leakage invariant excludes the model class best
   suited to this region;
3. whether the latency the picker is permitted to spend is bounded by anything
   other than measurement;
4. how much unmatched exposure to expect before the detector is run.

These are scoping realities. Discovering them at selection time wastes a corpus;
discovering them at Phase K wastes the program.

## 2. The regional event budget

### 2.1 Observed rates

Published characteristics of metropolitan France seismicity:

- roughly 2,500 earthquakes detected per year, rising above 5,000 in some years
  as the network densified — the increase is instrumental, not tectonic;
- instrumental-period completeness magnitude of about **Mw 2.5**;
- approximately **10–15 events of Mw ≥ 3.0 per year**;
- **slightly fewer than one event of Mw ≥ 4.0 per year**;
- more than 50,000 events over the whole instrumental period.

Confirm these against the exact BCSF-RéNaSS and SI-Hex releases selected in
[`09-validation-datasets-and-corpus-plan.md`](09-validation-datasets-and-corpus-plan.md)
before relying on them. They are orientation for planning, not a frozen input.

### 2.2 What this does to the mandatory slices

Document 08 §9 requires stratification by magnitude and source distance. At the
rates above, a protected chronological block of the size proposed in document 09
§5.2 — 90 station-days per major station class — is expected to contain:

- a workable number of Mw 1–2.5 arrivals at nearby stations;
- a small number of Mw 3+ events nationally;
- **zero or one** event of Mw ≥ 4.0;
- **almost certainly zero** events in the magnitude band where an early-warning
  system would have any reason to issue an alert.

Picking evidence is therefore abundant and large-event evidence is
approximately unobtainable from a France protected holdout, at any corpus size
the project can realistically build. Ten years of protected exposure would yield
under ten Mw ≥ 4.0 events nationally, and only a subset would be well recorded
on the selected stations.

### 2.3 Required response

**Superseded in part by ADR-0030.** The France large-event gap is no longer a
permanent boundary for the project, because
[`ADR-0030`](../decisions/0030-scientific-corpus-regions.md) moves the primary
scientific corpus to Southern California and adopts Japan as an offline
large-event corpus. The gap remains permanent **for France specifically**, which
ADR-0030 retains as a live transport target and low-seismicity stress case.

Everything below therefore still applies to any France-derived result, and the
required separation of evidence classes applies unchanged across all three
regions.

Do not treat this as a corpus-sizing problem to be solved by collecting more
data. Treat it as a permanent evidence boundary and state it explicitly.

**Before freezing the corpus,** compute and register an expected event and
arrival yield per stratum from the selected catalog release and station set —
not after observing detector outcomes. Any stratum whose expected count cannot
support the planned confidence interval must be declared `insufficient
evidence` in advance rather than reported as a point estimate.

**Separate two evidence classes and never merge them:**

| Class | Source | What it can support |
|---|---|---|
| France protected | FR/RA continuous exposure, BCSF-RéNaSS labels | Detection and picking performance in the operating regime, false picks per station-hour, small-event recall |
| Large-event transfer | RESIF RAP/RLBP, ESM/ESM25, INSTANCE, adjacent European datasets | Behavior on Mw ≥ 4.5 arrivals, clipping, saturation, strong-motion response |

Large-event transfer evidence is **transfer evidence**. It may be reported
alongside the France result. It may not be presented as France protected
performance, and it may not be used to set the France operating threshold.

**Report the aggregate honestly.** A picker validated overwhelmingly on Mw < 3
arrivals at short distance has an unknown relationship to Mw 5 performance. The
correct statement is that large-event picking behavior in France is
`insufficient evidence` and will remain so, not that it is expected to be
similar.

### 2.4 Consequence for the learned challenger

A learned model fine-tuned on France data will be fitted almost entirely to
small, close, low-SNR arrivals. This is a legitimate operating regime — it is
the regime the detector will spend its life in — but it means the fine-tuning
set carries a magnitude prior that does not match the alert-relevant band.

Record this as a known distribution shift. Prefer a model whose pretrained
weights already saw a broad magnitude range (INSTANCE, STEAD) and evaluate
whether France fine-tuning improves small-event performance while degrading
large-event transfer performance. Report both directions.

## 3. The multi-station invariant conflict

### 3.1 The conflict

Document 08 §11.5 requires:

> State from one stream, station, event, or provider must not affect another
> unless a later network-level algorithm consumes an explicit observation.

As an engineering invariant against accidental coupling — shared mutable state,
key collisions, scheduling artifacts — this is correct and must be kept.

As written, however, it prohibits **deliberate** multi-station picking. The
strongest current model class for exactly this project's regime is
station-coupled. Phase Neural Operator (PhaseNO, Sun et al. 2023) performs joint
picking over a network's spatiotemporal wavefield and reports more true
positives, fewer false negatives, and fewer false positives than single-station
models at almost all SNR levels, with the smallest mean absolute error for both
P and S. Its advantage is largest **on low-SNR waveforms**, because it recovers
picks by using coherent signal at neighboring stations.

France's catalog is dominated by events near or below Mc 2.5. Low SNR is not an
edge case here; it is the normal case. The invariant as drafted would exclude
the model family with the clearest published advantage in the project's
dominant regime, on engineering grounds rather than evidence.

### 3.2 Required change

Re-express §11.5 to separate two distinct properties:

**Forbidden — accidental coupling.** No shared mutable state, no cross-station
key collision, no dependence on worker scheduling, arrival interleaving, or
station ordering. This applies to every algorithm without exception, including
multi-station ones.

**Permitted — declared spatial coupling.** An algorithm may consume observations
from multiple stations if it declares, and is tested for:

- the exact station set and network geometry it consumes;
- deterministic output under station-set permutation;
- deterministic output when a declared neighbor is absent, late, or unhealthy;
- bounded degradation to a single-station path when neighbors are unavailable;
- the additional observation wait introduced by waiting for neighbors;
- explicit behavior when a neighbor's metadata epoch or health state changes;
- no dependence on a station outside the declared set.

The distinction is whether coupling is **declared and tested** or **incidental
and unexamined**. Document 08 §11.3 interleaving invariance stays exactly as
written for single-station algorithms and becomes a permutation-determinism
requirement for multi-station ones.

### 3.3 Sequencing

This does not change the first challenger. PhaseNet through SeisBench remains
the correct first learned comparison: single-station, simpler to isolate,
strongest single-station published performance in the Münchmeyer benchmark.

It changes what happens next. Document 08 §5.1 names EQTransformer, DKPN, or a
region-specific model as later challengers. **PhaseNO or an equivalent
multi-station model should be named there as well**, with the specific stated
reason that low-SNR recall is the project's binding constraint and multi-station
context is the published route to improving it. Deciding this now prevents the
architecture from hardening around a single-station assumption that would later
be expensive to unwind.

Note the interaction with association: a multi-station picker overlaps
functionally with the associator planned as item 5. Record the boundary
deliberately rather than letting two components both claim network-level
reasoning.

## 4. The latency budget is not free

### 4.1 What the current plan measures

Document 08 §8.2 correctly requires observation wait, queue, preprocessing,
inference, and postprocessing latency to be measured separately, and §5.2
correctly refuses to relabel a centered-window result as zero-latency. This is
the right instrumentation.

It is not a budget. Nothing in the current plan states how much latency the
picker is **allowed** to consume, so any measured value can be reported as a
result rather than a failure.

### 4.2 Why the region constrains it

Early-warning lead time in a moderate-seismicity region is short, and the blind
zone can be comparable to the area experiencing damaging shaking. This was
studied for the French Pyrenees under the SISPyr project (Auclair et al.),
which evaluated blind zones as a function of magnitude for a system using the
first two seconds of P at the first three triggered stations, and found that
moderate-seismicity settings translate into materially shorter lead times than
high-seismicity ones and require rethinking how a warning is used. A
Europe-wide assessment reports that for Mw 5 events no sites benefit from long
lead times; that study covers high-hazard Euro-Mediterranean regions rather
than France directly, so treat it as directional, not as a France result.

The consequence is concrete: seconds spent in observation wait are subtracted
directly from an already small lead time, and in the worst case move the useful
warning radius entirely inside the blind zone.

### 4.3 Required addition

Before the picker selection gate, derive and register a **target latency
budget** from an explicit early-warning objective, rather than reporting
whatever the implementation achieves:

1. state the target magnitude band and source zones the system would serve;
2. compute the blind-zone radius as a function of assumed alert latency for
   those zones, using the project's own station geometry;
3. state the lead time available at representative target sites;
4. allocate that budget across observation wait, network transport, association,
   source estimation, and alerting;
5. derive the maximum observation wait the picker may consume;
6. register it before the protected comparison.

A picker that exceeds the budget is not disqualified automatically, but the
result must be reported as a **latency failure against the registered budget**,
not as a neutral measurement. A picker that is more accurate because it waits
longer may be the wrong choice even when it wins on timing-error metrics —
document 08 §12 Phase 5 should be able to select a less accurate, faster
algorithm on this basis, and cannot currently express that.

This exercise may also conclude that no useful lead time exists for parts of the
target area. That is a legitimate and valuable finding, it should be recorded
rather than avoided, and it belongs in the record **now** rather than after the
scientific chain is built. It does not stop the project: a system that cannot
warn before shaking can still deliver rapid post-event characterization,
automated response triggering, and instrumental intensity — outcomes the
existing R0 boundary already permits and which do not depend on beating the
S-wave to the site.

## 5. Expected unmatched exposure

Document 09 §5.4 and document 08 §7.2 correctly refuse to call catalog-excluded
time `noise`. One quantitative consequence should be stated in advance.

With completeness at about Mw 2.5, events below that magnitude are
systematically absent from the reference catalog while remaining physically
present in the waveforms. A sensitive detector will therefore produce a
substantial rate of unmatched detections that are **real arrivals**, not false
positives, and this rate is predictable before the detector runs.

Before the protected comparison:

- estimate the expected sub-completeness event rate over the corpus footprint
  from the catalog's own magnitude-frequency distribution;
- register that estimate as the expected unmatched-detection floor;
- size the manual review capacity for unmatched detections against it.

A measured unmatched rate near the predicted floor is evidence the detector is
working. A rate far above it indicates genuine false positives or a station
artifact. Without the prior estimate, the two are indistinguishable, and the
project will be unable to tell a good detector from a noisy one using the
false-positive metric it plans to rely on.

## 6. Baseline calibration note

The Münchmeyer benchmark compared six deep-learning models against a classical
Baer-Kradolfer picker across eight datasets and three tasks. PhaseNet performed
best overall, closely followed by EQTransformer and GPD, and the deep-learning
models outperformed the classical picker substantially. It also found that
models transfer between regions with only mild degradation **when distance
ranges stay similar**, while regional-to-teleseismic transfer fails.

Two implications for document 08:

- The classical baseline in §4.1 should be understood as a transparent floor, a
  fallback path, and an interpretability reference — not as a serious contender
  expected to win. Document 08 already declines to treat Baer-Kradolfer as the
  only serious non-ML baseline, which is consistent; this simply sets the
  expectation for the result.
- The transfer evidence supports document 09's use of INSTANCE and ETHZ for
  regional transfer, and independently supports its decision to confine GEOFON
  and teleseismic data to named stress slices rather than threshold-setting
  data. That choice is well founded and should not be relaxed.

## 7. Additions required in other documents

| Document | Section | Change |
|---|---|---|
| 08 | §5.1 | Name a multi-station model as an explicit later challenger with the low-SNR rationale |
| 08 | §8.2 | Report latency against a registered budget, not as a neutral measurement |
| 08 | §9 | Require a pre-registered expected count per stratum; declare underpowered strata in advance |
| 08 | §11.5 | Split accidental coupling (forbidden) from declared spatial coupling (permitted, tested) |
| 08 | §12 | Allow Phase 5 selection to prefer a faster, less accurate algorithm on budget grounds |
| 09 | §5.2 | State the expected event yield of the proposed exposure and the large-event gap |
| 09 | §9 | Mark large-event evidence as transfer-only and unobtainable from France protected data |

## 8. Primary references

- [Instrumental seismicity in mainland France](https://renass.unistra.fr/instrumental-seismicity-in-mainland-france/)
- [A decade of seismicity in metropolitan France (2010–2019), CEA/LDG](https://www.bsgf.fr/articles/bsgf/full_html/2021/01/bsgf200045/bsgf200045.html)
- [Processes and deformation rates generating seismicity in metropolitan France](https://www.bsgf.fr/articles/bsgf/full_html/2020/01/bsgf190089/bsgf190089.html)
- [Sun et al., Phase Neural Operator for multi-station picking](https://doi.org/10.1029/2023GL106434)
- [Evaluating PhaseNO on local seismic networks](https://arxiv.org/abs/2510.15281)
- [Münchmeyer et al., Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499)
- [Auclair et al., EEW feasibility for areas of moderate seismicity: the Pyrenees](https://doi.org/10.1007/s00024-014-0957-x)
- [SISPyr Pyrenean early-warning feasibility record](https://brgm.hal.science/hal-01087439/document)
- [Investigating the potential effectiveness of EEW across Europe](https://doi.org/10.1038/s41467-021-27807-2)
- [State of the art and future of EEW in the European region](https://doi.org/10.1007/s10518-016-9922-7)
