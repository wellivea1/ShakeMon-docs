# Validation Datasets and Scientific Corpus Plan

_Last substantive review: 2026-08-14._

## 1. Purpose and settled regional roles

This document owns data sources, corpus layers, split policy, labels, rights,
provenance, and readiness for causal DSP, detection, phase picking, source
classification, and later association.

ADR-0030 settles the roles:

| Role | Region/data family | Primary purpose |
|---|---|---|
| Primary scientific corpus | Southern California / SCEDC `CI` | Detection and picking development, calibration, protected selection, sequence and station holdouts |
| Large-event transfer | Japan / NIED and JMA | High amplitude, clipping/saturation, strong motion, surface/borehole, long rupture, and operational comparison |
| Live and low-seismicity transfer | Metropolitan France / EPOS-France and BCSF-RéNaSS | Provider transfer, long quiet exposure, low-SNR events, and anthropogenic negatives |
| European fallback/transfer | Italy and ESM/ORFEUS sources | Rights-compatible regional transfer or fallback |
| Engineering corpus | Project-authored synthetic and fault injection | Controlled timing, state, parser, continuity, and failure invariants only |

The live transport region and the primary scientific corpus are deliberately
different. Do not revert to a France-primary corpus merely because France is an
initial provider.

Operational ShakeAlert and JMA outputs are comparators for timing, revision,
and failure behavior. They are not physical truth and do not replace analyst
phase references or instrumental waveform processing.

This plan does not authorize redistribution. Every exact dataset, archive,
model, and label source requires a versioned terms and provenance record before
use.

## 2. Corpus principles

### 2.1 Continuous evidence before window claims

Event-centered datasets are useful for pretraining and timing comparisons, but
they cannot estimate false candidates per station-hour. Protected evaluation
must include complete chronological exposure with gaps, downtime, maintenance,
noise, uncataloged events, and hard negatives retained.

### 2.2 Evidence populations remain separate

Do not merge primary, Japan transfer, France transfer, or synthetic results into
one performance number. Report each population with its own event, station,
exposure, and uncertainty counts.

### 2.3 Catalogs are incomplete references

Catalog-excluded time is `unmatched exposure`, not verified noise. Analyst picks
have uncertainty and revisions. Preserve original labels and quality rather than
converting every reference into exact binary truth.

### 2.4 Minimum viable corpus first

Build enough data to exercise and compare a valid baseline before collecting
every possible dataset. Add data only when it fills a named evidence gap,
measures a material domain shift, or supplies a required rare-event or negative
class.

## 3. Primary Southern California corpus

### 3.1 Sources and roles

Use separate sources for separate purposes:

- **SCEDC event and phase products** — event identities, origins, magnitudes,
  phase observations, station metadata, and archive joins.
- **SCEDC/EarthScope waveform archive** — continuous miniSEED and exact
  StationXML epochs.
- **SeisBench SCEDC dataset** — pretraining, baseline reproduction, and
  event-window comparisons; not protected continuous exposure by itself.
- **USGS/ShakeAlert public products** — retrospective operational timing and
  revision comparison; not pick or shaking truth.
- **Strong-motion products** — later DSP and ground-motion validation under a
  frozen processing reference.

Pin service endpoints, catalog releases, StationXML snapshots, SeisBench
version, and checksums. Do not silently join labels across origin or metadata
revisions.

### 3.2 Staged station selection

Use a small development pilot first:

- 4–8 three-component stations;
- broadband/high-gain and strong-motion families where available;
- quiet and culturally noisy sites;
- interior and network-edge geometry;
- stable metadata and archive completeness.

Expand the protected primary set, provisionally toward 8–16 stations, only when
measured yield, throughput, and the power calculation in document 11 justify it.
Station count is not a success metric.

### 3.3 Event registry

For a fixed interval preserve:

- event and origin IDs and revisions;
- magnitude, scale, agency, and uncertainty where available;
- location, depth, time, and review state;
- usable P/S observations and original phase codes;
- station geometry and metadata epoch;
- source classification where available;
- event-family or sequence grouping;
- operational comparator products linked separately.

The event registry is a reproducible join plan, not the waveform corpus.

### 3.4 Continuous exposure registry

For each station/time block preserve:

- requested and observed duration;
- exact archive or capture query and checksums;
- gaps, overlaps, excluded time, and reason;
- metadata/response and station-health coverage;
- cataloged events and phases intersecting the block;
- unmatched candidates after evaluation;
- access and split role.

Use inspectable development blocks first. Lock a later chronological protected
block only after the false-pick confidence objective and measured data yield are
known.

## 4. Japan large-event transfer corpus

Use Japanese data for regimes sampled sparsely by the primary corpus:

- large-amplitude P and S arrivals;
- clipping and saturation;
- strong-motion accelerometers;
- paired KiK-net surface/borehole behavior;
- long rupture duration and evolving magnitude;
- retrospective comparison with JMA EEW revisions.

Candidate sources include K-NET, KiK-net, Hi-net, F-net, and JMA catalogs and EEW
history, subject to exact terms.

The observed NIED terms are materially stricter than the CC BY 4.0 sources used
elsewhere, and this is the operative constraint rather than a generic caution:
user registration is mandatory, DOI `10.17598/NIED.0004` must be cited, copies of
resulting publications are requested, ownership remains with NIED, and
**re-distribution, selling, and alteration are strictly prohibited**. No public
real-time or near-real-time streaming path was identified, so Japan cannot serve
as a live transport target. Re-verify these terms at registration; they are
recorded here because a generic "subject to exact terms" understates them.

Constraints:

- keep restricted raw and derived assets outside public export;
- do not assume GPL-3.0-only code relicenses data, labels, or weights;
- assess redistribution of weights trained or tuned on restricted data;
- score Japan as transfer evidence, not primary protected performance;
- do not use JMA output as physical truth.

Start with a curated event list spanning magnitude, distance, sensor class,
clipping, and rupture style. Do not download a national archive before a
specific transfer question is registered.

Japan does not block primary detector selection. Without it, large-event
transfer claims remain `insufficient evidence` and public-candidate promotion in
that regime is blocked.

## 5. France live and low-seismicity transfer corpus

France is valuable for:

- low event rate and long quiet exposure;
- provider and protocol transfer;
- small, low-SNR local events;
- quarry blasts and anthropogenic sources;
- European instrumentation and noise;
- testing generalization of a California-selected candidate.

Use EPOS-France waveforms/StationXML and BCSF-RéNaSS events/phases under exact
terms. Preserve France results separately and do not tune the primary threshold
on its protected transfer block.

Estimate and register an expected unmatched-arrival floor before interpreting
unmatched candidates as false positives.

France transfer does not block primary selection. It blocks claims about
low-seismicity/provider transfer until evidence exists.

## 6. European fallback and transfer data

Italy is the preferred rights-compatible fallback if primary access becomes
unusable. Candidate sources include INSTANCE, INGV/ORFEUS, and ESM/ESM25.

Use European datasets for pretrained candidates, transfer, strong-motion
checks, independent DSP inputs, and named source/site stress cases. Do not add
overlapping event-window datasets merely to increase trace count.

## 7. Synthetic and fault-injection corpus

Project-authored synthetic data is required for:

- analytical filter, response, and resampler comparisons;
- packetization and record-boundary variation;
- gaps, overlaps, duplicates, reorder, clock shifts, and outages;
- component loss, metadata change, reset, and restart;
- clipping/saturation surrogates and numeric extremes;
- simultaneous synthetic events and hypothesis-state tests;
- bounded capacity, overload, rollback, and recovery.

Synthetic evidence proves controlled engineering behavior. It does not establish
real detector recall, false-pick rate, calibration, or warning value.

## 8. Corpus layers and progression

### 8.1 DSP review set

A small development-only set selected by document 10 to validate the consumed
waveform path. It is not a detector benchmark.

It is inspectable and reusable. Gate A debugging does not consume this set or
require a new scientific registration after each engineering failure.

### 8.2 Development corpus

May be inspected and reused for implementation, threshold development, visual
review, and failure discovery. It includes selected primary events and
continuous blocks, representative hard negatives, and relevant transfer
records.

Private storage, provider restrictions, and statistical protection are separate
properties. Use the existing manifest/split role and rights record; do not infer
a holdout from a private path or a development role for an unknown input. An
authorized development input can be reused across engineering runs, with fresh
outputs and retained code/configuration/input identity. Local diagnostic values
may be inspected under the same access/retention boundary; they stay out of Git.

Preserve frozen experiment results unchanged. A prior failed development run
does not require a different method before another developmental check. If
protected outcomes influenced development, that exposure cannot subsequently
support an untouched protected claim. Running a named frozen registration still
requires its exact contract; ADR-0081 does not rewrite it.

### 8.3 Calibration corpus

Used only for probability, uncertainty, quality-class, and operating-threshold
calibration after model architecture and preprocessing are fixed.

### 8.4 Protected primary corpus

Immutable and access logged. Use a chronological future block plus held-out
station and event-family slices. A candidate lineage needs new untouched
evidence after a protected result influences development.

### 8.5 Transfer corpora

Japan, France, and European transfer sets remain separate. They may be completed
before or after primary selection but cannot be used to tune the protected
primary result.

### 8.6 Adjudicated gold subset

A small blinded multi-reviewer subset for label uncertainty and difficult cases.
Cover P/S, high/low SNR, impulsive/emergent onsets, model disagreements, and
unmatched detections. Record onset intervals and phase identity without showing
candidate names.

## 9. Positive, negative, and unmatched examples

### Positive references

Retain enough continuous context for pre-onset adaptation, first causal
detection, P-to-S evolution, coda/overlap, and later refinement. Derived windows
always reference the full segment.

### Hard negatives

Include reviewed blasts/explosions, teleseismic phases, coda and aftershock
overlap, storms/microseism, traffic/industrial noise, maintenance/calibration,
telemetry and instrument disturbances, spikes, timing faults, gaps, overlaps,
clipping, stuck channels, and reviewed sonic booms where available.

### Unmatched exposure

Retain every unmatched candidate with exact exposure and health context. Use
review sampling and catalog cross-checks. Never silently discard candidates or
label all unmatched output false.

## 10. Split and leakage policy

Create one versioned split registry before protected selection. Keep all
derivatives of these entities in one split:

- an event and alternate preprocessing/windows;
- a repeating or closely related event family;
- a quarry or industrial source site;
- a continuous time block;
- a station/site used for held-out-station evaluation;
- duplicate records appearing through multiple archives.

Required primary slices include chronological holdout, held-out station/site,
dense sequence, network edge, low-SNR/emergent, strong-motion when admitted,
degraded-health/continuity, and anthropogenic/source-family slices.

France and Japan are transfer slices, not hidden prerequisites for the primary
protected decision. Random trace splitting is prohibited for protected regional
comparison.

## 11. Label and provenance schema

Every derived example or continuous block retains:

- corpus, schema, and split version;
- raw provider/archive, exact query, and content hash;
- network, station, location, channel, sample rate, and metadata epoch;
- waveform interval and expected/observed exposure;
- units, response, orientation, calibration, and health state;
- event, origin, phase, and source-class identifiers;
- original phase code, broad family, mode, quality, and revision;
- magnitude, scale, agency, geometry, and depth;
- transformations and software/model versions;
- access, exclusion, and adjudication history;
- license, citation, redistribution, and publication state.

Continuous exposure also retains gaps, downtime, detector version, every
candidate, and unmatched review state.

## 12. Data rights, storage, and repository boundary

Do not place bulk provider waveforms or labels in Git.

The repository may contain manifests and exact queries, checksums and external
object IDs, citations and network records, project-authored synthetic fixtures,
scripts/configuration, and permitted aggregate results.

Use external immutable storage with hot/warm/cold retention. Retain high-value
event, failure, and adjudication segments longer than routine exposure. Count
lost or excluded exposure explicitly.

Rights are per asset. Record data, label, model, generated-weight, and
publication terms separately. For non-redistributable sources preserve enough
acquisition information to reproduce access without copying the asset into Git.

## 13. Readiness stages

### 13.1 Development baseline readiness

Before tuning the classical baseline on real data:

1. pin primary catalog, phase, waveform, and StationXML sources;
2. assemble the 4–8 station development pilot;
3. measure development exposure, gaps, metadata coverage, and data quality;
4. establish exact waveform/reference joins;
5. preserve development-only split roles;
6. provide the real-record subset required by DSP Gate A.

A learned model and transfer corpora are not corpus prerequisites for this stage.

### 13.2 Protected primary readiness

Before protected primary comparison:

- terms and citations are recorded;
- acquisition/regeneration are reproducible;
- waveform, metadata, and reference joins are exact;
- catalog revisions and phase mappings are preserved;
- exposure, downtime, and exclusions are measured;
- expected per-stratum counts and confidence limits are registered in document
  11;
- split leakage checks pass;
- protected access is controlled and uninspected;
- unmatched candidates have a review plan and capacity;
- storage and replay throughput are measured;
- corpus manifests can be independently verified;
- DSP Gate B passes for the consumed representation.

### 13.3 Transfer readiness

Transfer sets may be reported as `insufficient evidence` without blocking the
primary decision. They must pass equivalent rights, provenance, split, and
reference checks before supporting cross-region or large-event claims.

## 14. Expansion triggers

Add a dataset or station class only when:

- a required primary stratum is underpowered;
- the false-pick interval is too wide;
- a named domain shift or catastrophic failure lacks evidence;
- a candidate requires a production-intended sensor class;
- a rights-compatible fallback is needed;
- a cross-region or large-event claim is being evaluated.

Trace count alone is not a reason to expand.

## 15. Primary references

- [SCEDC](https://scedc.caltech.edu/)
- [EarthScope data services](https://service.earthscope.org/)
- [SeisBench datasets](https://seisbench.readthedocs.io/en/stable/pages/data/benchmark_datasets.html)
- [ShakeAlert public performance archive](https://earthquake.usgs.gov/data/shakealert/)
- [NIED K-NET and KiK-net](https://www.kyoshin.bosai.go.jp/en/)
- [JMA EEW history](https://www.data.jma.go.jp/eew/data/nc/pub_hist/)
- [EPOS-France](https://seismology.epos-france.fr/)
- [BCSF-RéNaSS](https://renass.unistra.fr/en/about/)
- [INSTANCE](https://doi.org/10.13127/INSTANCE)
- [European Strong-Motion Database](https://esm-db.eu/)
- [Which Picker Fits My Data?](https://doi.org/10.1029/2021JB023499)
