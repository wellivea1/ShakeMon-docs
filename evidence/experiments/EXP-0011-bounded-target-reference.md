# EXP-0011 — Bounded combined-target Gate-A reference

- Status: registered before implementation or private access
- Owner: project maintainer
- Date registered: 2026-08-25
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, ADR-0035–0041,
  ADR-0047–0051, EXP-0008, EXP-0009, EXP-0010, R3, R15, R19,
  SC-RA-07, SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  implementation entry is registered synthetic/fault-injection and component
  evidence
- Frozen machine registration:
  `EXP-0011-bounded-target-reference-registration.json`, SHA-256
  `08a086b47fd3700e5dfaf676796dc645a66349bde08b9b0413b412655e47f338`,
  16,158 bytes

## Hypothesis

The unchanged production candidate and the independent finalized reference
will agree within every unchanged EXP-0010 natural-waveform limit when the
reference evaluates the same declared detector-input target rather than adding
a permanent transition-band taper.

Specifically, an ObsPy evalresp response inverse composed atomically with an
independently designed fourth-order 0.5–20 Hz Butterworth target and the exact
production-declared, never-fitted residual delay will map the same exact raw
record/source samples to the same target representation. The combined transfer
will remain finite without a water level, prefilter, zero-mean, or time taper.
After the unchanged causal anti-alias FIR, semantic-index selection, and
orientation, every mapped natural channel, canonical axis, and station vector
will meet the frozen EXP-0010 numerical thresholds and every required physical-
review class will be available and acceptable.

A nonfinite transfer or public invariant failure is an invalid engineering
attempt. Missing identity, sample, energy, or review evidence is
`insufficient_evidence`. Any sufficient mapped numerical miss is `fail`.

This hypothesis does not claim that production is physically authoritative,
that the public audit explains EXP-0010, or that passing Gate A selects a
detector or establishes latency, warning, or operational capability.

## Causal information budget

Registration uses only:

- accepted planning and ADR records;
- the completed non-reconstructive EXP-0010 aggregate and reports;
- public PR #103 and its project-authored ADR-0050 fixture; and
- locked ObsPy/SciPy/NumPy source and behavior already present in the public
  development environment.

No provider waveform value, sealed export, reference value, private plot or
path, partial output, detector result, or protected outcome was opened. No new
listing, request, download, object substitution, corpus expansion, or protected
access occurred.

After this registration merges:

1. implementation may use only public code and project-authored synthetic/fault
   fixtures;
2. the exact raw-record/sample plan must remain finalized before amplitude
   access;
3. the finalized reference may use all samples inside one already declared
   uninterrupted segment, but production remains causal and zero-lookahead;
4. no observed private value, agreement metric, correlation, catalog context,
   or plot may alter the transfer, delay, mapping, edge, threshold, or
   exclusion;
5. the public implementation and complete local gate must merge;
6. a separate exact internal binding must then merge; and
7. only one wholly fresh no-clobber exporter and one evaluator invocation may
   access the exact verified development corpus with network disabled.

## Baselines

- Simple baseline: EXP-0010's completed reference, which adds a permanent
  0.25/0.4/22/25 Hz taper and closes at
  `fail_stage_two_numerical_threshold` after all 346,800 mappings and all six
  response grids pass but none of fourteen natural slices passes every limit.
- Public diagnostic baseline: the ADR-0050 low-transition negative control,
  normalized RMSE about `0.1349` with the permanent prefilter and below
  `0.00035` without it across all three registered root families.
- Current candidate/production baseline: unchanged ADR-0041 coverage-watermark
  staging through ADR-0038 response correction, ADR-0039 station-local integer
  resampling, and metadata-derived orientation.
- Candidate reference: ADR-0051 `evalresp-composed-bounded-target/1`.
- Rollback: retain EXP-0005/0008/0009/0010 as separate completed lineages,
  close EXP-0011 honestly, and leave C1 failed.

There is no pass-through, production-coefficient, water-level, prefilter,
zero-mean, time-taper, fitted-lag, interpolated, fractional-grid-shift,
timestamp-relabelled, or degraded-representation candidate.

## Data and splits

- Corpus/version: exact EXP-0008 two-station, five-day, five-interval
  development corpus; receipt SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`.
- Receipt binding: SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`.
- Run configuration: SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`.
- Development split: exact GSC `HN[ZNE]` strong-motion and PASC location-00
  `HH[ZNE]` broadband streams on 2017-010/011/041/046/073.
- Protected holdout: none; the corpus has been observed and cannot become an
  untouched protected set.
- Leakage checks: no new object, station, day, interval, event, label, floor,
  threshold, edge, review class, production algorithm, or old artifact reuse;
  only the pre-registered reference identity changes.
- Reference-label limitations: catalog contexts are not phase truth,
  detectability labels, or morphology labels.

All 33 objects must pass their exact receipt size/hash/placement checks. No
listing, download, substitution, expansion, or protected access is authorized.

## Frozen reference convention

Method identity: `evalresp-composed-bounded-target/1`.

Raw-record/source-sample identity and uninterrupted segment topology are
inherited without change from EXP-0010. For each exact segment:

1. set `nfft = scipy.fft.next_fast_len(2*n)`;
2. compute the complete ObsPy 1.5.0 evalresp response on that real-FFT grid in
   the unchanged station output unit;
3. independently design and evaluate fourth-order 0.5 Hz high-pass and 20 Hz
   low-pass causal digital Butterworth targets with SciPy 1.18.0;
4. multiply the target by the exact production-declared residual-delay phase;
5. set the combined correction to zero at DC and otherwise divide target by
   evalresp without a floor, clip, water level, prefilter, zero-mean, or taper;
6. reject zero/nonfinite response bins or any nonfinite transfer/output;
7. require Nyquist imaginary residue within `1e-12` relative tolerance and
   make that bin exactly real;
8. inverse-transform and retain the first `n` samples;
9. apply the independent SciPy 65-tap Hamming 20 Hz causal anti-alias FIR and
   exact factor-two semantic index selection; and
10. apply unchanged StationXML orientation and compare only unchanged guarded,
    candidate-valid, uniquely mapped samples.

The reference uses neither production coefficients nor production values. Its
future segment context makes it a finalized offline oracle, never a production
runtime or fallback.

## Metrics and slices

### Public cross-language pre-access gate

The actual new evaluator and unchanged actual Rust exporter must pass one
project-authored fixture covering all `0/4`, `2/4`, and `4/6` root families;
impulse, step, passband, low/high transition, and deterministic broadband
signals; exact evalresp/target grids; DC and Nyquist; finite transfer;
transport-boundary state preservation; gap/overlap reset; validity;
anti-alias/decimation; oblique orientation; and exact raw-record/sample mapping.

Retain the old permanent-prefilter low-transition failure as a negative control.
The combined target must pass the same public waveform limits. Response, target,
delay, output-unit, amplitude, packetization, station/input order, mapping,
no-clobber, and artifact-cap mutations must have explicit expected outcomes.
Ruff, strict mypy, focused Rust/Python tests, `cargo xtask ci`, and the expected
nonzero completion command must pass at one exact public tree.

### Mapping coverage

Inherit every EXP-0010 raw-record/source-index mapping count and refusal class.
Every candidate target must map exactly once. Header-only and full-decode
topology must agree; transport-record boundaries must not reset signal state;
no bad target may be discarded because the remainder exceeds the floor.

### Response grids

Freshly recompute all six grids on the corrected immutable 16,385-point fine
and 4,097-point coarse grids. Limits remain:

- engine maximum magnitude difference `<= 1e-6`;
- engine RMS magnitude difference `<= 1e-7`;
- engine absolute mean delay difference `<= 5e-6 s`;
- engine delay-difference spread `<= 5e-6 s`;
- corrected-transfer maximum magnitude error `<= 0.01`;
- corrected-transfer RMS magnitude error `<= 0.005`;
- corrected-transfer absolute mean delay error `<= 0.0005 s`; and
- corrected-transfer delay spread `<= 0.00025 s`.

### Natural channel and canonical comparisons

For all six channels, six canonical axes, and both station-vector outputs:

- at least 30,000 uniquely mapped candidate-valid 50 Hz samples per station;
- finite values and reference RMS above `1e-20`;
- normalized RMSE `<= 0.02`;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- best normalized cross-correlation over `[-2,-1,0,1,2]` at zero.

The edge rule remains
`ceil(0.05 * uninterrupted segment duration) + 60 s` from both ends. Every
interval, reset, component, warning, and exclusion remains visible.

### Physical review

- quiet/noisy: unchanged lowest/highest five-percent-trimmed vector-RMS
  eligible 60-second interval per station outside catalog contexts;
- catalog context: all three predeclared event intervals at both stations;
- morphology: at least one observed impulsive and one emergent example or
  `insufficient_evidence`;
- instrument: both GSC strong motion and PASC broadband required;
- continuity: every reset plus its first recovery interval; and
- review blind to candidate name, with catalog context never promoted to truth.

### Protected slices

None. No protected comparison, tuning, calibration, model selection, or holdout
access is authorized.

## Resource and latency budget

- Hardware/profile: local Windows CPU; retain exact OS/CPU/core/RAM,
  Rust/Python/package, commit, and tree identities.
- Native/target rates: exact 100/50 Hz factor two.
- Private artifacts: total `<= 268,435,456` bytes.
- FFT: exact next-fast length at least twice each finite registered segment;
  arrays bounded by the existing segment/object and artifact caps.
- Execution: one fresh verified-empty no-clobber parent, one exporter and one
  evaluator invocation, atomic outputs, no partial inspection, network off.
- Required fallback: typed contract, response, numeric, identity, topology,
  timing, review, or atomic unavailability.

There is no production latency change. Offline wall time is not warning-time or
live-latency evidence.

## Calibration and uncertainty test

No detector probability, threshold, health weight, picker uncertainty, or
operating point is calibrated. Encoded timing precision and residuals remain
observations, not physical-clock accuracy. The combined transfer is a declared
representation oracle, not a calibrated physical truth. Natural metrics retain
finite denominators and all reference limitations.

## Failure-mode tests

- wrong registration, predecessor, audit, receipt, configuration, Stage-1,
  code, tree, source, lock, package, schema, command, or artifact hash;
- changed FFT length, evalresp output unit/grid, target order/cutoff, residual
  delay, DC, Nyquist, anti-alias, decimation, or orientation;
- zero/nonfinite response bin, nonfinite combined transfer, overflow, invalid
  inverse transform, or insufficient edge interior;
- water level, prefilter, zero-mean, time taper, production coefficient/value,
  fitted shift, interpolation, relabeling, or selected exclusion introduced;
- wrong record owner/index/hash/rate/count/start/precision/residual/allowance;
- missing, duplicate, ambiguous, reused, discontinuous, nonmonotonic, skipped,
  wrong-step, or header/full topology disagreement;
- transport record reset, gap/overlap bridge, future production context,
  packetization/order dependence, partial mutation, overwrite, unbounded state,
  or artifact-cap excess; and
- any private path, payload, sample, StationXML/catalog body, plot, or
  reconstructive derivative entering Git.

## Promote criteria

Promote the public boundary only if every registered fixture, fault, focused
test, Ruff, strict mypy, and complete local gate passes without private access.

C1 may pass only if the later exact-bound fresh attempt passes every lineage,
atomicity, transfer, topology, mapping, response-grid, natural numerical, and
physical-review requirement. Missing evidence is `insufficient_evidence`; a
sufficient numerical miss is `fail`. Gate A alone never selects a detector.

## Continue criteria

Continue only for a specific pre-metric implementation, serialization, or
orchestration defect that does not change the combined transfer, identity,
production science, corpus, intervals, floors, edges, limits, reviews, evidence
class, or claims. Retain invalid attempts. Any public code change requires a
new merge and additive internal binding before another fresh parent.

A different transfer, taper, stabilizer, delay, corpus, provider, degraded
representation, interpolator, protected set, or latency model requires a new
experiment and durable decision.

## Kill criteria

Kill EXP-0011 if it requires:

- private-value- or outcome-selected transfer, topology, shift, or exclusion;
- water level, prefilter, time taper, zero-mean, interpolation, fitted shift,
  timestamp relabeling, or hidden residual;
- production coefficients/values in the reference;
- changed production DSP/timing, floor, edge, threshold, interval, or review;
- new/substituted provider object or protected access;
- reuse or reinterpretation of any EXP-0008/0009/0010 sealed artifact;
- future production samples, silent gap bridging, partial/overwritten output,
  or private publication; or
- latency, warning, or operational relabeling.

When killed, failed, or insufficient, retain all negative evidence and leave C1
failed.

## Provenance and rights

- Code/model/weights: unchanged Rust production plus a project-authored offline
  Python reference; no learned model or weights.
- Public audit: fixture SHA-256
  `4e6555f8d2b819baeffbe7db1cab1d425b6b3465d94ebb9575c5ebc18a830a7c`;
  machine/human report SHA-256 values
  `55ef051494821d610507c30c8fd24d1a1bd947aa10bf94463f6168b29b6f637d`
  and
  `b78a53cba0e1d6578c7c811377fa49ce175f1598d8fcc82ea01a8b5f8c74d116`.
- Public EXP-0011 fixture: SHA-256
  `b6567b0d0c7e0e230ce758cee7b6c1feb7cb0b2ea982862eb5f49020d125ba10`,
  deterministic summary
  `cc827b8b383203f3142d63d206a66f1aded3fbfffb3dc7e3c5a6d3b588d3757c`.
- Public implementation: PR #104, implementation commit
  `43098f5d092457b1f1cb3e19bd407672304b1199`, merged main
  `d62e79f411a5596b35b157578c415d43e5b6ac02`, tree
  `da3dfdf8fc54c9cd62a6fde4e3577d3532d26939`.
- Exact execution binding: SHA-256
  `3882d5e50f64969eb50ffb23f43801045dd00c14b5e53de6bd9a6cb1a0415ad5`,
  16,940 bytes.
- Registration correction 1: SHA-256
  `999154881a155fde430fa93be71df0952857c5c495c1acd66cd295e436306e17`,
  4,429 bytes; durable decision ADR-0052.
- Runtime: Python 3.14, NumPy 2.5.2, SciPy 1.18.0, ObsPy 1.5.0.
- Data/provider terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC
  DOI `10.7909/C3WD3xH1`, CI DOI `10.7914/SN/CI`; exact local reuse only.
- Publication: provider bytes, values, paths, StationXML/catalog bodies, plots,
  and reconstructive derivatives remain private; public project-authored code,
  fixtures, hashes/counts, and reviewed aggregate results only.
- License expression: public project code remains `GPL-3.0-only`; private data
  and external packages retain their terms.
- Patent/FTO: FFT response composition and deterministic filtering are standard
  research methods; no professional FTO conclusion is claimed.

## Results

The public implementation and entry audit are complete without private access.
All eighteen bounded-target comparisons pass the frozen limits across `0/4`,
`2/4`, and `4/6`; the old-prefilter low-transition controls and every deliberate
response/target mutation fail. Actual ObsPy evalresp root-family tests, the
Rust stage hash binding, and the Rust-generated raw-record fixture pass. The
exact public tree passes 1,402 Rust and 226 locked Python tests, 28,107
fuzz-smoke cases, and the complete local gate. Hosted run `32905607499` executes
zero steps and adds no evidence.

The additive exact binding merged at
`692e74f6293623cfb8fa4357bb6246e96881d764`. The first fresh exporter invocation
completed and emitted a sealed 201,274,192-byte artifact with SHA-256
`6db387b1c8d52ce34c9ccbc69609fc79170cf65b391b692dd21256ed2d1fa713`.
The sole evaluator invocation stopped before creating any aggregate,
diagnostic directory, mapping report, or metric with `evalresp did not return
the exact registered FFT grid`. That export is retained but nonreusable. No
EXP-0008/0009/0010 sealed artifact or partial EXP-0011 value was opened.

A public 257-sample counterexample reproduces the defect: the default SciPy
next-fast length is odd 525, ObsPy evalresp ends at 50 Hz, and NumPy's odd RFFT
grid ends at 49.904761904761905 Hz. ADR-0052 and correction 1 retain the original
registration and require the first even next-fast length at or above twice the
segment. No corrected code or private reaccess has occurred.

## Decision

First private attempt invalid before metrics; no scientific verdict. EXP-0010
remains failed, and DSP Gate A/C1 remain failed. Implement and merge the narrow
ADR-0052 correction publicly, merge a new additive exact binding, then use an
entirely new no-clobber parent for another exporter/evaluator attempt. Do not
reuse the sealed first export.
