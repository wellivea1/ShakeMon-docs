# Independent Streaming DSP Review Plan

_Last substantive review: 2026-08-14._

## 1. Purpose

The causal waveform-conditioning implementation grew rapidly before an
independent whole-chain review. Module-level unit tests and SciPy comparisons
show that several mathematical kernels agree with references. They do not prove
that the complete streaming state machines preserve samples, timestamps,
continuity, metadata epochs, resets, validity, or causal timing correctly.

This review is required before the detector/picker selection gate.

It addresses these currently implemented areas:

- miniSEED admission and exact sample preservation;
- StationXML epoch and response-model resolution;
- scalar calibration and unit derivation;
- causal filtering;
- bounded response correction;
- causal resampling and group-delay accounting;
- component assembly and canonical orientation;
- per-channel health, component coherence, and station/provider aggregation;
- replay, packetization, resets, rollback, and bounded-state behavior.

The review should produce one consolidated technical report and one
machine-readable differential result set. Do not create a separate formal gate
record for each module unless a distinct claim or irreversible boundary needs
one.

## 2. What existing evidence establishes

Existing deterministic tests can establish properties such as:

- a filter kernel matches the expected transfer function for selected inputs;
- a resampler produces expected samples for a registered rate pair;
- a response-correction subset matches a reference implementation;
- an orientation matrix produces the expected basis transform;
- bounded state rejects malformed input;
- rollback and no-clobber rules work for tested failures.

They do not establish:

- that record boundaries do not create phase or amplitude discontinuities;
- that a gap/reset occurs at the correct sample and not one sample early/late;
- that timestamp and group-delay transformations remain correct across the
  entire chain;
- that component windows represent the same physical interval;
- that metadata changes cannot contaminate later state;
- that scheduling and station interleaving cannot alter results;
- that the selected causal passband preserves useful P/S onset evidence;
- that station-health state does not suppress valid low-SNR arrivals;
- that a real provider stream behaves like synthetic fixtures.

## 3. Review principles

### 3.1 Whole chain before individual optimization

Test the complete path:

```text
raw miniSEED bytes
→ decoded counts and timing
→ StationXML epoch/response resolution
→ typed physical representation
→ causal filter or response-corrected representation
→ causal resampling
→ component assembly
→ canonical orientation
→ health/coherence/aggregation
→ exact detector-ready frame
```

A module can be locally correct while the chain is wrong.

### 3.2 Preserve independent implementations

Use at least two independent references where feasible:

- analytical signals and closed-form expectations;
- SciPy signal-processing functions;
- ObsPy waveform, StationXML, response, rotation, and resampling tools;
- EarthScope `evalresp` or equivalent response evaluation;
- USGS `gmprocess` processing logic and selected outputs;
- EPOS-France timeseries processing for operations whose definitions match;
- EIDA WFCatalog and EarthScope MUSTANG metric definitions for quality context.

No one reference is authoritative for every real-time convention. Differences
must be classified as:

- project defect;
- reference defect;
- different but valid convention;
- insufficient evidence.

### 3.3 Real data plus controlled signals

Use both:

- synthetic impulses, steps, sinusoids, sweeps, noise, clipped signals, and
  known vector rotations;
- real FR/RA event and continuous records with exact StationXML;
- reviewed RESIF RAP/RLBP ground-motion records;
- selected glitch, gap, overlap, and metadata-transition intervals.

Synthetic data isolate mathematics. Real records expose state and metadata
assumptions.

## 4. Reference harness

Create a research-only, locked Python environment when implementation begins,
for example under:

```text
research/dsp_reference/
```

Use:

- `uv` and a committed lockfile;
- ObsPy;
- SciPy;
- NumPy;
- project-authored comparison scripts;
- optional `gmprocess` in a separately pinned environment if dependency
  conflicts require isolation.

The Python harness is non-authoritative and must not enter the production
low-latency path.

Each comparison record should contain:

- raw input and metadata hashes;
- Rust and reference commit/environment versions;
- processing parameters;
- exact output time grid;
- units and coordinate frame;
- valid/warmup intervals;
- numerical tolerance and reason;
- difference statistics;
- plots for designated human-review cases;
- pass, fail, or insufficient-evidence verdict.

## 5. Differential test matrix

### 5.1 miniSEED and sample timing

Test:

- miniSEED 2 and 3 admitted encodings;
- exact first/last sample time;
- sample count and rate;
- timing correction and quality fields;
- record sequence, gaps, overlaps, and duplicates;
- records ending exactly on metadata/rate/session boundaries;
- leap-second and high-precision timestamp handling where representable;
- concatenated records versus one continuous reference array.

Reference against pinned `libmseed` and ObsPy where both support the case.

### 5.2 StationXML and units

Test:

- exact metadata epoch selection at boundaries;
- channel/source identity;
- sensor orientation;
- total sensitivity versus stage gains;
- input/output unit continuity;
- missing, conflicting, or unsupported stages;
- accelerometer sensitivity-only cases;
- seismometer cases requiring full response correction;
- coefficient, FIR, poles/zeros, and decimation metadata;
- no reuse of response state across an epoch change.

The USGS `gmprocess` instrument-response decision flow is a useful independent
policy reference: it checks total/stage sensitivity and units and may apply
full deconvolution, sensitivity-only correction, or reject the record depending
on instrument type and metadata consistency.

### 5.3 Causal filters

For every admitted configuration, test:

- impulse and step response;
- sinusoidal steady-state gain and phase;
- frequency sweep response;
- DC and Nyquist-near behavior;
- numerical stability over long streams;
- warmup and reset behavior;
- one-shot array versus arbitrary chunking;
- state rollback after a failed input window;
- timestamp preservation and declared phase delay.

Compare transfer-function behavior to SciPy, but test the Rust streaming state
independently.

### 5.4 Response correction

Test the exact admitted subset and explicit rejection of everything else:

- supported poles/zeros and gain cases;
- stable and near-boundary poles;
- sensitivity anchoring;
- unit conversion;
- high-pass stabilization;
- amplitude and phase across the registered passband;
- long-duration drift;
- clipping and saturation interaction;
- metadata-epoch reset;
- no false `response_removed = true` state for unsupported inputs.

Compare frequency-domain response and selected time series against ObsPy,
`evalresp`, and analytical transfer functions. A different causal realization
may not match zero-phase post-event deconvolution sample-for-sample; compare
against the declared causal transfer function, not an incompatible convention.

### 5.5 Resampling

Test:

- identity rates;
- every supported integer ratio;
- grid anchoring to UTC;
- group-delay value and timestamp compensation policy;
- impulse and sinusoidal amplitude/phase;
- alias rejection;
- whole array versus random chunking;
- rate changes and reset;
- missing samples and discontinuities;
- very long run without grid drift;
- first and last valid output sample.

### 5.6 Component assembly

Test:

- exact Z/N/E families;
- `1/2` rotated horizontal channels;
- unequal start/end samples;
- small and large timing offsets;
- unequal sample rates;
- missing component deadlines;
- late and duplicate records;
- metadata and session mismatch;
- one component dropping and returning;
- bounded pending/group/recent-ID state;
- deterministic behavior under station interleaving.

The assembled frame must represent one exact physical interval. Do not fill a
missing component silently or slide one component to make the arrays align.

### 5.7 Orientation and coordinate transforms

Use synthetic vectors with known azimuth/dip bases. Test:

- identity Z/N/E;
- rotated `1/2` horizontals;
- positive-up versus positive-down conventions;
- handedness and determinant;
- near-singular geometry;
- metadata rounding;
- polarity inversion;
- orthogonality and energy preservation where expected;
- validity-mask intersection;
- no transformation when uncertainty or geometry is unsupported.

Compare with ObsPy rotation functions where conventions align and retain a
project-authored analytical oracle for exact basis cases.

### 5.8 Health and coherence

Test the characteristic function and state transitions rather than expecting
exact equality with an external QA service.

Use controlled signals for:

- integer rail contact;
- repeated/stuck values;
- isolated and adjacent spikes;
- baseline steps;
- flatline and low dynamic range;
- increasing noise;
- component dropout;
- incoherent local disturbance;
- coherent P and S waveforms;
- clipping during a real event;
- clock/timing anomalies;
- common provider or cable outage.

Compare definitions and long-window context with:

- EPOS-France EIDA WFCatalog;
- EarthScope MUSTANG gaps, overlaps, spikes, timing, availability, and latency
  metrics;
- project live observations.

Do not demand equality when window length or metric definitions differ. Use the
external metric as a consistency and failure-discovery source.

## 6. Metamorphic and state-machine tests

These tests are essential because they do not require an exact external output.

### 6.1 Packetization invariance

The same continuous samples and metadata, split into different valid records or
transport frames, must yield equivalent detector-ready output.

### 6.2 Replay-mode invariance

Original-time, accelerated, and step replay must produce the same canonical
scientific observations. Only wall-clock scheduling metrics may differ.

### 6.3 Station-order invariance

Adding or interleaving unrelated stations must not change a station's output.

### 6.4 Restart equivalence

A persisted or intentionally cold restart at a registered boundary must produce
its documented warmup/reset behavior. State must not silently resume when it
was not preserved.

### 6.5 Gap and overlap locality

A gap, overlap, corrupt record, or metadata transition should invalidate only
the documented affected interval and state. It must not poison unrelated
stations or all later data.

### 6.6 Scale and polarity properties

Within the non-clipped supported range:

- multiplying input counts and sensitivity consistently should preserve the
  physical output;
- polarity inversion should invert vector values while preserving health and
  timing semantics where appropriate;
- component permutation plus matching metadata should preserve canonical
  orientation.

### 6.7 Prefix invariance

The detector-ready output up to time `t` must not change when later samples are
appended, except for fields explicitly declared provisional with a bounded
revision interval.

### 6.8 Failure atomicity

Malformed or unsupported input must not partially update hidden state. Retry or
subsequent valid input must behave according to the documented rollback/reset
contract.

## 7. Real-record review corpus

Use a small but diverse whole-chain corpus before attempting detector tuning.
It should contain:

- several reviewed local earthquakes with manual P and S phases;
- several quarry blasts;
- broadband/high-gain and accelerometer records;
- high and low SNR;
- impulsive and emergent onsets;
- different sample rates and response epochs;
- one or more gap/overlap intervals;
- one clipped or near-clipped record if available;
- continuous quiet/cultural-noise intervals;
- a metadata transition or channel replacement;
- stations from different geographic/noise classes.

The RESIF RAP/RLBP dataset supplies high-quality event records. EPOS-France
archive and live captures supply realistic continuity and metadata cases.

## 8. Human code and waveform review

Automated checks are not a substitute for reading the stateful implementation.

### 8.1 Module ownership map

For each major DSP module, record:

- responsible reviewer;
- public API and invariants;
- retained state;
- reset triggers;
- atomicity/rollback behavior;
- timing transformations;
- unsupported cases;
- main tests and evidence.

### 8.2 Review priority

Review stateful boundary code before pure mathematical kernels:

1. replay and arrival-time propagation;
2. metadata epoch and response selection;
3. normalization and continuity state;
4. filter/response/resampler reset and timing;
5. component assembly deadlines and identity;
6. orientation validity and handedness;
7. health/coherence aggregation and suppression policy.

### 8.3 Visual inspection

Generate standard plots for a frozen set of cases:

- raw counts;
- calibrated and corrected representations;
- filter/resampler outputs;
- validity and warmup masks;
- component-aligned traces;
- health/coherence state;
- manual phase labels.

A reviewer should be able to identify one-sample shifts, ringing, drift,
component mismatch, and reset artifacts that summary statistics can hide.

### 8.4 Targeted mutation testing

Use mutation testing or deliberate fault seeding for critical state branches,
not as a vanity percentage. Prioritize:

- omitted reset;
- off-by-one valid interval;
- wrong metadata epoch comparison;
- ignored group delay;
- cross-station key collision;
- partial-state update after error;
- missing component treated as zero;
- health exclusion not released after recovery.

## 9. Acceptance before detector selection

Iteration 3 may remain implemented at the component level, but protected
detector/picker selection should not proceed until:

- the whole causal chain runs on real FR/RA records;
- packetization, replay-mode, station-order, and prefix invariance pass;
- exact time-grid and group-delay accounting are verified;
- real response/metadata cases agree with independent references within
  registered tolerances or have documented convention differences;
- gap, overlap, epoch, session, and restart transitions are reviewed;
- no unexplained amplitude or timing discontinuity remains;
- component assembly and orientation have analytical and real-data checks;
- health/coherence state does not silently delete exposure;
- at least one independent reviewer has read the stateful paths;
- all unresolved assumptions are recorded as risks or explicit unsupported
  cases;
- one consolidated report identifies pass, fail, and insufficient-evidence
  results without converting module test success into picker evidence.

## 10. Primary references

- [ObsPy](https://docs.obspy.org/)
- [SciPy signal processing](https://docs.scipy.org/doc/scipy/reference/signal.html)
- [EarthScope evalresp](https://ds.iris.edu/ds/nodes/dmc/software/downloads/evalresp/)
- [USGS gmprocess](https://ghsc.code-pages.usgs.gov/esi/groundmotion-processing/)
- [gmprocess instrument-response decisions](https://ghsc.code-pages.usgs.gov/esi/groundmotion-processing/contents/manual/instrument_response.html)
- [Automated near-real-time processing at USGS](https://doi.org/10.1785/0220240021)
- [EPOS-France metadata and EIDA quality services](https://seismology.epos-france.fr/metadata/)
- [EPOS-France WFCatalog](https://seismology.resif.fr/wfcatalogue/)
- [EarthScope MUSTANG metrics](https://service.earthscope.org/mustang/metrics/1/)
- [RESIF RAP/RLBP ground-motion dataset](https://doi.org/10.1785/0220190367)
