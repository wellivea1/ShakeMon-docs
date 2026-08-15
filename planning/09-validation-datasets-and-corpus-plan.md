# Validation Datasets and Regional Corpus Plan

_Last substantive review: 2026-08-14._

## 1. Purpose

This document defines the datasets and corpus-construction process for
validating causal waveform processing, station-level detection, P/S picking,
event-source discrimination, and later association in metropolitan France.

The central policy is:

> External benchmark datasets may support pretraining, transfer testing, and
> failure discovery. They cannot substitute for a continuous, region-specific
> France holdout constructed from the same providers, instruments, noise, and
> catalog environment expected in production.

This is a planning document. It does not authorize redistribution of any raw
data and does not claim that every listed dataset is already downloaded or
legally admitted. Each exact dataset/version must receive a provenance and
terms review before use.

## 1.1 Corpus region — settled by ADR-0030

**This decision is now made.**
[`ADR-0030`](../decisions/0030-scientific-corpus-regions.md) selects Southern
California through authenticated EarthScope SeedLink 4 as the primary scientific
corpus region, adopts Japan (NIED/JMA) as an offline large-event and
operational-EEW comparison corpus, retains metropolitan France as a live
transport target and deliberate low-seismicity stress case, and makes
cross-region transfer a first-class reported result. Italy is the recorded
fallback if EarthScope terms or credentials prove unavailable.

The analysis that produced that decision is retained below.

### Background — why the inherited assumption failed

ADR-0026 selected metropolitan France and direct EPOS-France as the initial
**transport and acquisition** development path. Its decision drivers were stream
availability, record-end age, licensing, and transport security. It explicitly
called for "one provider-generic adapter... rather than a region-specific
scientific fork," and it retained Southern California `CI` through authenticated
EarthScope SeedLink 4 as a supported conformance path.

ADR-0026 did **not** decide which region supplies the scientific validation
corpus. This document and document 08 inherited France for that role by
proximity rather than by decision. Given that the stated product goal is
alerting anywhere — subject to sensor density, latency, and distance — and given
the event-rate constraint in
[`11-regional-statistical-power-and-latency-budget.md`](11-regional-statistical-power-and-latency-budget.md)
§2, that inheritance should be examined before the corpus is frozen.

The live transport region and the scientific corpus region **do not have to be
the same place.** The adapter is already provider-generic and multi-provider
transport is already implemented.

### Comparative basis

Approximate published rates and access terms. Verify each before relying on it.

| | Metropolitan France | Southern California | Japan | Italy |
|---|---|---|---|---|
| M≥3.0 / year | 10–15 | ~123 | very high | high |
| M≥4.0 / year | **<1** | ~5–12 (long-term 10–12) | many | several |
| M≥5.0 / year | rare | ~0.7 | frequent | ~1+ |
| Live streaming to this project | proven, plaintext SeedLink 3.1 | **proven, authenticated SeedLink 4 via EarthScope** | not publicly available | open via INGV/ORFEUS |
| Operational EEW to compare against | none | **ShakeAlert** | **JMA EEW, since 2007** | partial/research |
| Labeled ML corpus | build from BCSF-RéNaSS | **SCEDC in SeisBench, millions of manual picks** | JMA unified catalog; no standard SeisBench set | **INSTANCE, ~1.2M traces** |
| Redistribution terms | CC BY 4.0 after embargo | US federal/SCEDC open | **redistribution strictly prohibited** | CC BY |

### What each option actually buys

**Japan** has the largest supply of large events and the most mature operational
EEW, and is the strongest available answer to the large-event evidence gap. Two
hard constraints apply. NIED K-NET/KiK-net publishes archived downloads with
mandatory registration and DOI citation, and states that **re-distribution,
selling, and alteration are strictly prohibited** — materially more restrictive
than EPOS-France CC BY 4.0. No public real-time streaming path was found. Japan
is therefore usable as an **offline large-event and EEW-comparison corpus**, and
is not usable as a live transport target or as the basis of any redistributable
corpus. A model fine-tuned on it inherits an encumbered training-data provenance
that must be recorded under document 09 §8.2.

**Southern California** is the strongest all-round option and the cheapest to
adopt, because this project has already proven authenticated EarthScope SeedLink
4 access to `CI`. It supplies roughly ten times the France M≥3 rate, an
operational EEW system (ShakeAlert) whose event summaries are published through
USGS/NEIC for retrospective comparison, and a very large manually picked corpus
already packaged in SeisBench. It makes live transport, labels, large events, and
an alerting reference available from one region under open terms.

**Italy** is the best open-terms middle option: real-time access through
INGV/ORFEUS, CC BY data, INSTANCE already in SeisBench at ~1.2M traces, and
substantially higher seismicity than France.

**France** remains a legitimate live transport target and a genuine
low-seismicity stress case. It is a poor primary scientific corpus for the
reasons in document 11 §2.

### Recommended structure

Separate the two roles explicitly:

1. **Scientific corpus region** — choose a region with enough events to populate
   the mandatory slices and an operational EEW system to compare against.
   Southern California is the current recommendation on access, terms, event
   rate, and existing proven transport.
2. **Large-event and EEW-comparison corpus** — Japan, offline, under NIED
   registration and no-redistribution terms.
3. **Live transport targets** — France and any other provider, exercising the
   provider-generic adapter and proving the "anywhere" claim.
4. **Transfer evaluation** — because the product goal is alerting anywhere,
   cross-region transfer is a first-class result rather than a footnote. The
   Münchmeyer benchmark reports that models transfer between regions with only
   mild degradation when distance ranges stay similar, and fail from regional to
   teleseismic. Multi-region evaluation therefore serves the stated goal
   directly.

This structure was adopted as ADR-0030. It does not supersede ADR-0026, which
decided a transport path and remains valid.

The preconditions in ADR-0030 §Validation must be satisfied before the corpus is
frozen: EarthScope terms review, NIED registration, SCEDC/SeisBench version
pinning, registered per-stratum expected yield, and confirmation that ShakeAlert
reference data carries usable timing resolution.

## 2. Corpus layers

Use four distinct corpus layers.

### Layer A — primary France scientific corpus

The authoritative regional development and protected test data:

- EPOS-France FR/RA waveform and StationXML data;
- BCSF-RéNaSS reviewed events, phase picks, and event types;
- selected long continuous intervals with complete exposure accounting;
- regional strong-motion and reviewed ground-motion products where admitted.

### Layer B — adjacent European transfer corpus

European datasets with broadly similar local/regional propagation and
instrumentation. Use them for pretraining, method comparison, and transfer
tests, not to determine the final France threshold.

### Layer C — cross-domain stress corpus

Teleseismic, ocean-bottom, volcanic, dense-aftershock, strong-motion,
low-cost, and exotic-noise datasets. Use them to identify unsupported regimes
and catastrophic failures.

### Layer D — synthetic and fault-injection corpus

Registered analytical signals, response/filter fixtures, packetization faults,
concurrent events, gaps, timing shifts, clipping, and state-machine failures.
This layer proves controlled engineering behavior, not real picking accuracy.

## 3. Primary France sources

### 3.1 EPOS-France continuous waveforms and metadata

- [Seismological data portal](https://seismology.epos-france.fr/)
- [Data description](https://seismology.epos-france.fr/type-of-data/)
- [Metadata and quality services](https://seismology.epos-france.fr/metadata/)
- [EIDA services](https://seismology.resif.fr/eida/)
- [WFCatalog builder](https://seismology.resif.fr/wfcatalogue/)

**What it provides**

- continuous broadband, short-period, and accelerometric waveforms;
- sampling rates from 1 to 1000 Hz depending on the instrument;
- miniSEED waveform access;
- StationXML instrument, orientation, response, and epoch metadata;
- FDSN availability data including gaps and overlaps;
- EIDA WFCatalog sample, header-flag, timing-quality, and QC metrics;
- near-real-time SeedLink access for selected streams.

**Why it matters**

This is the most representative source for the selected production region and
providers. It contains the actual station noise, packetization, metadata, and
instrument classes that the project must handle.

**Terms**

EPOS-France describes its seismological data as CC BY 4.0 after any applicable
embargo and requires attribution to the network, data node, service, and DOI
where available. Confirm the exact network epoch and citation before use.

**Limitations**

- a continuous stream is not a labeled dataset;
- archive availability does not reconstruct historical transport latency;
- WFCatalog metrics are useful context but not a substitute for the project's
  causal live health calculations;
- provider data may contain real events absent from the selected catalog.

### 3.2 BCSF-RéNaSS event catalog and manual phases

- [BCSF-RéNaSS description](https://renass.unistra.fr/en/about/)
- [Instrumental seismicity product](https://renass.unistra.fr/instrumental-seismicity-in-mainland-france/)
- [Example earthquake with manual Pg/Sg phases](https://renass.unistra.fr/en/events/fr2025sgiyep/)
- [Example quarry blast](https://renass.unistra.fr/en/events/fr2025rikuao/)

**What it provides**

- reviewed earthquake and anthropogenic-event identities;
- origins, magnitudes, locations, uncertainties, and evaluation state;
- phase tables for many events, including station, phase, time, residual,
  geometry, and manual/automatic mode;
- QuakeML, GeoJSON, and text event products;
- source classes such as earthquake, quarry blast, induced event, explosion,
  and other reviewed categories.

**Why it matters**

It is the best available regional source for analyst-reviewed phase labels and
hard-negative source classes. The same event can be joined to EPOS-France
waveforms and exact StationXML epochs.

**Limitations**

- catalog completeness varies by region, magnitude, time, and network state;
- event solutions and picks can be revised;
- a phase timestamp is an analyst observation, not exact physical truth;
- not every event has equally complete P and S coverage;
- phase labels can include `Pg`, `Pn`, `Sg`, `Sn`, or broader codes that must
  not be silently collapsed in stored reference data.

### 3.3 SI-Hex and the BCSF-RéNaSS reference catalog

- [Instrumental seismicity in mainland France, 1962–2021](https://doi.org/10.25577/fv3f-sq09)

**Use**

- long-term event and source-zone context;
- historical event-family and spatial split design;
- selecting representative regions and magnitude/distance strata;
- identifying catalog-era and network changes.

**Do not use it as**

- a complete waveform-pick corpus;
- a historical latency source;
- proof that quiet intervals contain no uncataloged event.

The product is published under CC BY 4.0. Preserve the exact release and DOI.

### 3.4 RESIF RAP/RLBP mainland France ground-motion dataset

- [Paper DOI](https://doi.org/10.1785/0220190367)
- [PerSCiDO dataset DS270](https://perscido.univ-grenoble-alpes.fr/datasets/DS270)

**Published characteristics**

- more than 6,500 quality-checked records;
- 468 earthquakes;
- 379 stations, including permanent FR and RA stations and temporary networks;
- metropolitan France records from 1996–2016;
- visual verification, manual phase picking, processing, and residual-based
  consistency checking;
- acceleration histories, intensity measures, Fourier spectra, and response
  spectra.

**Best uses**

- end-to-end DSP validation on reviewed real records;
- response, filtering, usable-band, integration, and ground-motion checks;
- a curated phase-timing subset;
- later ground-motion-product validation.

**Limitations**

- it is event selected rather than continuous exposure;
- processed acceleration records are not a replacement for original counts and
  metadata when validating the causal production path;
- historical archive data do not contain captured provider latency;
- access and redistribution terms must be verified for the exact files.

### 3.5 French natural-versus-anthropogenic corpus

- [Hourcade et al. paper](https://doi.org/10.1093/gji/ggac441)
- [Open software release](https://zenodo.org/records/7064191)

The study assembled about 50,000 three-component records from BCSF-RéNaSS
labels in metropolitan France during 2020–2021 and evaluated a spectrogram CNN
for natural/anthropogenic discrimination.

**Best uses**

- reconstructing a France-specific source-classification corpus from the
  original catalog and waveforms;
- identifying quarry-blast and explosion hard negatives;
- testing cross-region and quarry-site leakage;
- comparing a transparent spectral/classical baseline with the published CNN.

**Limitations**

- event discrimination occurs after detection and does not validate onset
  picking;
- the reported accuracy depends on the study split and database composition;
- quarry location, operating schedule, and regional geometry can leak class;
- the code and data rights must be reviewed independently.

### 3.6 PiSDL induced-seismicity dataset

- [PiSDL paper](https://doi.org/10.26443/seismica.v4i2.1579)
- [SeisBench dataset documentation](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)

PiSDL includes induced-seismicity examples, including Vendenheim in France.

**Best uses**

- low-magnitude and induced-event stress testing;
- transfer learning for emergent, lower-SNR regional arrivals;
- testing whether a picker trained on larger conventional events fails on
  induced sequences.

**Limitations**

- it is not representative of all metropolitan France stations;
- dataset construction and pre-processing must be reviewed before comparing
  absolute latency or amplitudes;
- it cannot replace continuous FR/RA negative exposure.

### 3.6a Japanese large-event sources — NIED and JMA

- [K-NET / KiK-net strong-motion networks](https://www.kyoshin.bosai.go.jp/en/)
- [K-NET / KiK-net released-data terms](https://www.kyoshin.bosai.go.jp/en/about_pubdata/)
- [Neural phase picker trained on the JMA unified catalog](https://doi.org/10.1186/s40623-024-02091-8)
- [SegPhase arrival-time picking for Japan's network](https://doi.org/10.1186/s40623-025-02249-y)

**What it provides**

- the densest strong-motion and borehole coverage available anywhere, including
  paired surface/borehole KiK-net sites;
- a very high rate of M≥4 and M≥5 events, which no European region supplies;
- the JMA unified catalog with extensive analyst phase observations;
- published Japanese picker corpora, including a 100 Hz set of about 143,540
  three-component waveforms drawn from NIED, AIST, JMA, Kyoto University, and
  University of Tokyo stations;
- an operational EEW system running since 2007 with a long public record of
  issued warnings and published performance evaluations.

**Why it matters**

It is the only practical route to a statistically meaningful sample of
alert-relevant magnitudes, and the only place where a long history of real
issued early warnings can be compared against the project's own retrospective
output.

**Terms — read before any use**

NIED requires user registration, mandates citation of DOI 10.17598/NIED.0004,
requests copies of resulting papers, and states that **re-distribution, selling,
and alteration are strictly prohibited**. Data ownership remains with NIED.
This is materially more restrictive than EPOS-France CC BY 4.0.

Consequences the project must accept before using it:

- no Japanese waveform or derived corpus may be redistributed, published, or
  included in any public export;
- a model trained or fine-tuned on it carries encumbered training-data
  provenance that must be recorded under §8.2, and its own redistributability
  must be assessed separately rather than assumed;
- results may be reported as aggregate statistics only, subject to the same
  review.

**Limitations**

- no public real-time or near-real-time streaming path was identified, so Japan
  cannot serve as a live transport target for this project;
- Japanese instrument, site, and path characteristics differ substantially from
  European ones, so transfer to any European deployment must be measured rather
  than assumed;
- no standard Japanese dataset is currently packaged as a SeisBench benchmark,
  so corpus construction is more work than INSTANCE or SCEDC;
- JMA EEW comparison is a comparison against another system's output, not
  against physical truth, and inherits that system's own error characteristics.

### 3.6b Southern California — SCEDC and ShakeAlert

- [SCEDC through SeisBench](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)
- [ShakeAlert](https://www.shakealert.org/)

**What it provides**

- roughly 123 M≥3.0 and 5–12 M≥4.0 events per year, about ten times the France
  M≥3 rate;
- millions of manually picked traces already packaged in SeisBench;
- an operational EEW system whose event summaries and parameters are published
  through USGS/NEIC, with waveforms archived at SCEDC;
- **an authenticated EarthScope SeedLink 4 path to `CI` already proven by this
  project** under ADR-0026 as the cross-provider conformance route.

**Why it matters**

It is the only candidate that supplies live transport, analyst labels, adequate
large-event rate, and an operational alerting reference simultaneously, under
open terms, using access this project has already demonstrated.

**Limitations**

- source, path, and site conditions differ from Europe; a France deployment
  would require measured transfer;
- ShakeAlert comparison is a comparison against another system, with its own
  latency and error characteristics;
- credentialed EarthScope access must remain within its terms of use.

### 3.7 European Strong-Motion database and ESM25

- [European Strong-Motion database](https://esm-db.eu/)
- [ESM25 through SeisBench](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)

**Best uses**

- strong-motion sensor and high-amplitude validation;
- manually reviewed versus automatically processed quality slices;
- later PGA/PGV/spectral-acceleration evaluation;
- European transfer tests.

**Limitations**

- strong-motion datasets are event selected;
- automatic processing variants are not analyst truth;
- station/site and record terms must be retained.

## 4. External benchmark datasets

The exact version, download size, and terms must be taken from SeisBench and the
original provider at acquisition time. Approximate sizes below are orientation,
not storage authorization.

| Dataset | Useful content | Primary use | Important limitation |
|---|---|---|---|
| [INSTANCE](https://doi.org/10.13127/INSTANCE) | About 1.2 million three-component Italian traces, roughly 50,000 events and 130,000 noise traces; counts and physical-unit variants | Regional pretraining, P/S comparison, independent DSP input | Event/noise windows, multiple analysts, not France continuous exposure |
| [STEAD](https://github.com/smousavi05/STEAD) | Global local-earthquake and noise traces with P/S labels | Broad pretraining and cross-domain benchmark | Dataset selection differs from live regional priors |
| [ETHZ](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html) | Swiss regional events with detailed phase information | Geographically adjacent transfer and phase-family tests | Smaller and not identical to FR/RA instrumentation/noise |
| [EQSDenoiser](https://seisbench.readthedocs.io/en/stable/pages/documentation/data/waveform_datasets.html) | Event and large noise collections, including impulsive noise; partner networks include European data | Denoising and hard-negative stress testing | Preprocessed/event-oriented; unsuitable as sole onset truth |
| [GEOFON](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html) | Regional and teleseismic analyst picks | Teleseismic rejection and phase-family transfer | Mostly P; emergent teleseismic onsets differ from local France |
| [SCEDC](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html) | Millions of manually picked Southern California traces | Scale, dense sequences, station holdout | Large download; regional/domain mismatch |
| [PNW](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html) | Earthquake, explosion, noise, surface event, thunder-quake, and sonic-boom classes | Exotic hard negatives and source discrimination | North American instruments and noise regime |
| [OBS/PickBlue](https://doi.org/10.1029/2023EA003332) | Manual P/S labels from ocean-bottom seismometer and hydrophone deployments | Future offshore/OBS support | Not applicable to initial land-station model without transfer review |
| [CEED](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html) | Large curated event corpus with manual picks and temporal split | Large-scale transfer and robustness | Size and domain may dominate project resources |
| [CWA](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html) | Strong-motion waveforms and substantial noise collection | Accelerometer and noise-domain stress testing | Taiwan source/path/site regime differs materially |

## 5. France corpus construction

### 5.1 Event registry

For a fixed catalog release and time interval:

1. query BCSF-RéNaSS event products;
2. preserve all origins and revisions used;
3. retain source type and evaluation state;
4. extract manual and automatic phase observations separately;
5. join station/channel metadata by exact epoch;
6. obtain corresponding EPOS-France waveforms with pre- and post-arrival
   context;
7. retain content hashes and acquisition manifests;
8. mark missing waveforms, metadata, and inaccessible channels explicitly.

Do not silently replace a missing FR/RA waveform with another network or a
processed copy.

### 5.2 Continuous exposure registry

Choose representative station-days before looking at detector outcomes.
Stratify selection by:

- FR broadband/high-gain and RA accelerometer channels;
- geography and network interior/border position;
- noise level and cultural environment;
- data continuity and latency class;
- season;
- weekday/weekend and day/night;
- known quarry or industrial proximity;
- station/site health history.

The initial planning target is:

- 12–24 representative three-component stations;
- at least 30 continuous station-days per station for development;
- a separate chronological block totaling at least 90 station-days per major
  station class for protected validation;
- expansion only after storage, rights, and processing throughput are measured.

These are corpus-sizing targets, not scientific pass thresholds. A
`station-day` means one station observed for 24 hours; report lost and excluded
exposure rather than treating it as quiet time.

### 5.2.1 Expected yield and the large-event gap

Compute the expected event and arrival yield of this exposure before freezing
the corpus. Metropolitan France produces roughly 2,500 detected events per year
at a completeness magnitude near Mw 2.5, about 10–15 events of Mw ≥ 3.0 per
year, and **fewer than one event of Mw ≥ 4.0 per year**.

The proposed protected block therefore supports small-event picking and
false-pick-rate estimation well, and supports the alert-relevant magnitude band
not at all. This is not fixable by collecting more France exposure: a decade of
protected data would still yield under ten Mw ≥ 4.0 events nationally.

Plan accordingly rather than discovering it at selection time. Large-event
behavior must come from Layer B and the reviewed strong-motion datasets and be
labeled transfer evidence. See
[`11-regional-statistical-power-and-latency-budget.md`](11-regional-statistical-power-and-latency-budget.md)
§2.

### 5.3 Positive windows

For each reference phase, retain enough context to evaluate:

- pre-onset noise adaptation;
- candidate detection;
- P-to-S evolution;
- coda and overlapping phases;
- post-onset refinement.

Store the full continuous segment reference, not only an extracted centered
window. Derived training windows must point back to the continuous source.

### 5.4 Unmatched and negative exposure

Construct negatives from continuous time, not solely from hand-selected noise
files.

Use at least these categories:

- catalog-excluded quiet intervals;
- unmatched detector candidates retained for review;
- confirmed quarry blasts and explosions;
- teleseismic arrivals;
- event coda and aftershock overlap;
- storms and elevated microseism;
- daytime cultural/traffic noise;
- maintenance, calibration, and instrument disturbances;
- spikes, timing errors, gaps, overlaps, clipping, and stuck channels;
- sonic booms or other reviewed non-earthquake events where available.

Catalog-excluded exposure remains `unmatched`, not guaranteed noise, until
review or corroboration supports a label.

With completeness near Mw 2.5, events below that magnitude are systematically
absent from the catalog while remaining physically present in the waveforms. A
sensitive detector will therefore produce a substantial rate of unmatched
detections that are **real arrivals**. Estimate that rate in advance from the
catalog's own magnitude-frequency distribution and register it as the expected
unmatched-detection floor before the protected comparison. Without the prior
estimate, a well-performing detector and a noisy one are indistinguishable by
the false-positive metric.

### 5.5 Adjudicated gold subset

Create a deliberately small, high-quality subset for label-uncertainty and
failure analysis. A reasonable initial target is hundreds rather than tens of
thousands of picks, distributed across:

- P and S;
- high and low SNR;
- impulsive and emergent onsets;
- broadband and strong-motion sensors;
- natural and anthropogenic events;
- multiple regions and distances;
- algorithm disagreements and unmatched detections.

At least two reviewers should record an onset interval and phase identity
without seeing the model name. Disagreement is a result, not a label-cleaning
failure.

## 6. Split and leakage policy

Create one immutable split registry before model selection.

### 6.1 Required grouping

All derived examples from the following must remain in one split:

- one event;
- one repeating-event family when identified;
- one quarry or industrial source site;
- one continuous recording block;
- one raw waveform copied into multiple units or preprocessing variants.

### 6.2 Required protected slices

Use at least:

- chronological future holdout;
- held-out stations;
- held-out quarry/source sites;
- border and teleseismic slice;
- low-SNR slice;
- strong-motion sensor slice;
- degraded-health and continuity-fault slice.

### 6.3 Training, development, calibration, and test

Keep four logical roles distinct:

1. **training** — model fitting;
2. **development** — architecture and feature choices;
3. **calibration** — probability/interval and decision threshold fitting;
4. **protected test** — final paired comparison.

A model may be retrained after a protected result only by creating a new
candidate lineage and a new untouched test period. Do not recycle the same
holdout indefinitely.

## 7. Label and provenance schema

Every derived example should preserve:

- corpus and schema version;
- raw provider, endpoint, capture or archive identity;
- network, station, location, channel, and metadata epoch;
- waveform start/end, sample rate, units, and calibration state;
- event, origin, and phase identifiers;
- original phase code and broad phase family;
- manual/automatic mode and analyst quality where available;
- source classification and review state;
- event magnitude scale, distance, azimuth, and depth;
- data and label retrieval timestamps;
- checksums of raw/metadata/reference products;
- all transformations and software versions;
- split, exclusion, and access history;
- license, citation, and redistribution status.

For continuous exposure, additionally preserve:

- exact expected and observed duration;
- gaps, overlaps, excluded time, and reason;
- station-health coverage;
- detector run/version;
- all candidates and unmatched detections.

## 8. Data rights and repository boundary

### 8.1 Do not place raw corpora in Git

The repository should contain:

- acquisition manifests;
- immutable identifiers and checksums;
- DOI and network citations;
- scripts and configuration;
- small project-authored synthetic fixtures;
- derived aggregate benchmark results permitted by the source terms.

It should not contain bulk provider waveforms or labels unless the exact terms
and publication policy explicitly permit redistribution.

### 8.2 License is per asset

GPL-3.0-only applies to project-owned code. It does not relicense:

- EPOS-France waveforms;
- BCSF-RéNaSS products;
- third-party benchmark datasets;
- trained weights;
- analyst labels;
- StationXML metadata;
- provider-derived quality metrics.

Record terms for every asset and generated model. A model trained on several
datasets needs an input-data provenance manifest; do not assume the most
permissive source controls the output.

### 8.3 Reproducible acquisition

When raw files cannot be redistributed, publish or retain internally:

- exact query;
- endpoint and service version;
- request and response time;
- HTTP/status result;
- network DOI and citation;
- content checksum;
- expected filename/object identity;
- local immutable storage reference;
- retry/resume behavior;
- any manual access step.

## 9. Recommended first scientific corpus

Subject to provider and storage measurement, the first useful regional corpus
should be:

1. reviewed BCSF-RéNaSS natural and anthropogenic events from a fixed recent
   multi-year interval;
2. all available manual P/S phases on selected FR/RA stations;
3. original EPOS-France waveform and StationXML records for those phases;
4. 12–24 representative stations with development continuous exposure;
5. a later, untouched chronological exposure block;
6. RESIF RAP/RLBP reviewed records for whole-chain DSP and strong-motion checks;
7. INSTANCE or STEAD pretrained PhaseNet weights as the first learned transfer
   candidate;
8. one adjacent European dataset such as ETHZ for geographic transfer;
9. PNW/GEOFON/OBS datasets only as named stress slices, not threshold-setting
   data.

Items 6 and 8, together with ESM/ESM25 and INSTANCE, are the **only** route to
Mw ≥ 4.5 arrival evidence. They are transfer evidence: they may be reported
beside the France protected result, but they may not be presented as France
protected performance and may not set the France operating threshold. France
large-event picking performance remains `insufficient evidence` and is expected
to stay that way for the life of the project.

## 10. Corpus acceptance conditions

The detection/picking experiment must not begin protected tuning until:

- event and phase retrieval is reproducible;
- waveform/metadata joins are exact and audited;
- reference revisions and phase families are preserved;
- continuous exposure and data loss are measured;
- split leakage checks pass;
- source terms and citations are recorded;
- unmatched exposure has a review policy;
- the protected time block has not been inspected for model selection;
- storage and replay throughput are measured;
- the corpus can regenerate its manifest from source records.

## 11. Primary references

- [EPOS-France seismological data portal](https://seismology.epos-france.fr/)
- [EPOS-France data types](https://seismology.epos-france.fr/type-of-data/)
- [EPOS-France metadata and quality services](https://seismology.epos-france.fr/metadata/)
- [BCSF-RéNaSS](https://renass.unistra.fr/en/about/)
- [Instrumental seismicity in mainland France](https://doi.org/10.25577/fv3f-sq09)
- [RESIF RAP/RLBP ground-motion dataset](https://doi.org/10.1785/0220190367)
- [French natural/anthropogenic discrimination](https://doi.org/10.1093/gji/ggac441)
- [PiSDL](https://doi.org/10.26443/seismica.v4i2.1579)
- [SeisBench benchmark datasets](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)
- [Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499)
