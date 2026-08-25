# EXP-0010 — Raw-record content and source-sample Gate-A reference

- Status: complete — `fail_stage_two_numerical_threshold`
- Owner: project maintainer
- Date registered: 2026-08-25
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, ADR-0036,
  ADR-0038, ADR-0039, ADR-0041, ADR-0047, ADR-0048, EXP-0008,
  EXP-0009, SC-RA-07, SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01,
  SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  implementation entry is registered synthetic/fault-injection and component
  evidence
- Frozen machine registration:
  `EXP-0010-raw-record-sample-reference-registration.json`, SHA-256
  `696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`
- Required additive pre-access correction:
  `EXP-0010-raw-record-sample-reference-registration-correction-1.json`,
  SHA-256
  `e034cd936c1022fb1f466578e8733c9af9cc28cd3e686f0fad30a5c97d8c82d7`
  (ADR-0049). The original registration remains immutable; the correction
  restores only its claimed-unchanged response-grid cardinalities from
  `20001/5001` to the frozen `16385/4097` values.
- Exact pre-access execution binding:
  `EXP-0010-raw-record-sample-reference-execution-binding.json`, SHA-256
  `50cd954ec12c3ceef8375863ffd0427e323fbbbfef9eb6820db07e902de3a9ba`,
  17,223 bytes.
- Consolidated result:
  `../reports/2026-08-25-exp0010-stage-2-evaluation.{md,json}`. Machine and
  human SHA-256 values are respectively
  `e0a3033f42496cc6fff4891dc4e9170d6297c7ebebe3205bbad946317384c184`
  and `796150e73c6d6efd007377e2a21394cb71a8206a64cd94a305a47c6ed057349c`.

## Hypothesis

The unchanged EXP-0008/0009 production candidate and exact development corpus
consume the same raw miniSEED record samples that an independent record-aware
ObsPy/SciPy reference processes. Every candidate-valid 50 Hz production target
can therefore be paired one-to-one with the independently decoded 100 Hz sample
having the same interval, FDSN stream, raw-record SHA-256, and source sample
index. The independent record timestamp will reproduce the exported owner
timing observation and its already accepted ADR-0036 residual even when a
whole-object ObsPy trace has coalesced several record headers under its first
start time.

If that value-independent mapping is complete, the unchanged response, natural
channel/canonical, and physical-review criteria can issue an honest C1 result
for the exact GSC strong-motion and PASC broadband development classes.
Missing, duplicate, owner-disagreeing, malformed, discontinuous, or
outside-precision identity is `insufficient_evidence`; a sufficient mapped
numerical threshold miss is `fail`.

This experiment does not revise EXP-0008 or EXP-0009, change production DSP,
select a detector/picker, inspect a protected holdout, measure live latency, or
establish warning or operational capability.

## Causal information budget

Design and registration use only:

- public source/tests at commit
  `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`, tree
  `65dbe28d650d688647d6a69a2c720951fab55ea4`;
- accepted planning and ADR records;
- the non-reconstructive completed EXP-0009 aggregate report;
- the existing project-authored miniSEED differential fixture; and
- the in-memory two-record header mutation frozen in ADR-0048 and the machine
  registration.

No EXP-0008/0009 private waveform amplitude, sealed export, reference value,
plot, path, partial output, detector result, or protected outcome was reopened
or used. No provider listing, request, download, substitution, or expansion was
made.

After this registration merges:

1. implementation may use only public project-authored synthetic/fault data;
2. the reference planner may read raw bytes and independently decode headers,
   but it must hash and finalize all record/sample topology before full decode
   exposes amplitude arrays;
3. the actual Rust exporter and Python evaluator must pass the registered public
   end-to-end fixture and complete local gates;
4. public implementation must merge before an additive exact internal binding;
5. only then may one fresh attempt re-open the verified original corpus objects;
6. one exporter and one evaluator invocation operate in a new no-clobber parent
   with network disabled; and
7. no observed waveform agreement, catalog context, cross-correlation, plot, or
   detector output may alter identity, topology, timing, edge, or exclusion.

## Baselines

- Simple baseline: EXP-0009's coalesced-trace semantic-window reference, all
  346,800 targets outside its frozen 2,001 ns allowance, C1
  `insufficient_evidence`.
- Current candidate/production baseline: unchanged ADR-0041 coverage-watermark
  staging through the shared ADR-0038 correction, ADR-0039 station-local integer
  resampling, and metadata-derived orientation path.
- Candidate reference: ADR-0048 raw-record content/source-sample projection,
  followed by the unchanged pinned ObsPy/SciPy signal processing.
- Rollback: retain EXP-0005/0008/0009 as separate insufficient lineages and
  leave both stream classes scientifically unselected.

There is no fitted-lag, timestamp-nearest, interpolation, per-record-reset,
ordinal-only, pass-through, or degraded-representation execution baseline.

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
- Protected holdout: none; this observed development corpus can never become an
  untouched protected set.
- Leakage checks: no new object, station, day, interval, event, label, edge,
  floor, threshold, response convention, or review class; no old artifact reuse;
  mapping finalized before amplitude access.
- Reference-label limitations: catalog contexts are not reviewed phase truth,
  detectability labels, or morphology labels.

All 33 objects must pass the exact receipt size/hash/placement checks. No
listing, download, substitution, expansion, or protected access is authorized.

## Frozen reference convention

Method identity: `raw-record-content-sample-projection/1`.

For each candidate output sample `j`:

1. native semantic index is exactly `2*j` in the same one-second window;
2. exactly one exported input slice must own that native index;
3. the owner key is exact interval, FDSN, raw-record SHA-256
   `capture_record_id`, and computed source sample index;
4. the header-only independent record walker must find that key exactly once;
5. the independently decoded record start/rate/count/precision must reproduce
   the exported owner observation and ADR-0036 residual arithmetic exactly;
6. the full decode must reproduce the header-only record and segment topology;
7. the processed reference value must retain a one-to-one mapping to that owner
   key; and
8. all targets and reference uses must be unique, monotonic inside each frame,
   and complete.

The coalesced trace start is reported only as a diagnostic. It cannot define
sample identity, timing allowance, or admission. No timestamp or waveform is
changed.

## Metrics and slices

### Public cross-language pre-access gate

Run the actual Rust exporter and actual Python evaluator over one
project-authored fixture containing:

- two stations, two intervals, and three components per station;
- different station and interval phases;
- a nonzero valid-from/warm-up suffix;
- left/right interval-boundary record overlap;
- exact and +93,000 ns record-boundary cases;
- gap, overlap/duplicate, wrong-owner, wrong-index, wrong-hash, wrong-rate,
  malformed-record, and topology-mutation faults;
- equivalent packetization and station/input permutations;
- amplitude mutation with identical identity-plan hash; and
- atomic no-clobber and output-cap refusal.

Retain exact Rust JSON, every expected record/sample owner, header-only/full
topology hashes, complete Python aggregate JSON, and deterministic hashes. Ruff,
strict mypy, focused Rust/Python tests, `cargo xtask ci`, and the expected
nonzero completion command must pass at one exact public tree.

### Mapping coverage

Report for every interval/station/channel/canonical output:

- candidate targets and exact owner mappings;
- missing, duplicate-record, ambiguous-owner, reused-reference, wrong-hash,
  wrong-source-index, wrong-rate/count/precision, discontinuous, gap, overlap,
  topology-mismatch, outside-precision, and half-period counts;
- exact raw-record and mapping-plan identities/hashes;
- independently decoded versus exported owner start/precision/residual equality;
- coalesced-trace diagnostic residual separately;
- native-index step and uniqueness; and
- explicit zero counts for fitted shifts, interpolation, relabeling,
  per-record signal resets, outcome-selected exclusions, and value-dependent
  decisions.

Every target must map exactly once. No bad target may be discarded because the
remaining count exceeds the floor.

### Response grids

Freshly recompute all six EXP-0008/0009 response grids with the unchanged
limits and the exact inherited `16385`-point fine / `4097`-point coarse grids:

- engine maximum magnitude difference `<= 1e-6`;
- engine RMS magnitude difference `<= 1e-7`;
- engine absolute mean group-delay difference `<= 5e-6 s`;
- engine group-delay-difference spread `<= 5e-6 s`;
- corrected-transfer maximum magnitude error `<= 0.01`;
- corrected-transfer RMS magnitude error `<= 0.005`;
- corrected-transfer absolute mean delay error `<= 0.0005 s`; and
- corrected-transfer delay spread `<= 0.00025 s`.

### Natural channel and canonical comparisons

For all six channels and both canonical three-component station outputs retain:

- at least 30,000 mapped candidate-valid 50 Hz samples per station;
- finite values and reference RMS above `1e-20`;
- normalized RMSE `<= 0.02`;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- best normalized cross-correlation over `[-2,-1,0,1,2]` at zero.

The edge rule remains
`ceil(0.05 * uninterrupted segment duration) + 60 s` from both ends. Every
interval, reset, component, warning, and exclusion remains visible.

### Physical-review classes

- Quiet/noisy: unchanged lowest/highest five-percent-trimmed vector-RMS eligible
  60-second interval per station outside catalog contexts.
- Catalog context: all three predeclared event intervals at both stations.
- Morphology: at least one observed impulsive and one emergent example or
  `insufficient_evidence`.
- Instrument: GSC strong motion and PASC broadband separately; both required.
- Continuity: every reset plus its first recovery interval.
- Context: all intervals, components, unavailability, and exclusions.

Review remains blind to candidate name. Catalog context is not phase truth.
Plots remain private review artifacts.

### Protected slices

None. No protected comparison, tuning, calibration, model selection, or
holdout access is authorized.

## Resource and latency budget

- Hardware/profile: local Windows CPU; retain exact OS/CPU/core/RAM,
  Rust/Python/package, commit, and tree identities.
- Native/target rates: exact 100/50 Hz factor two.
- Private artifacts: total `<= 268,435,456` bytes.
- Record topology: bounded by receipt objects, 512-byte exact-corpus records,
  existing record/sample caps, and a finite identity table; no silent
  truncation.
- Execution: one fresh verified-empty no-clobber parent, one exporter and one
  evaluator invocation, atomic outputs, no partial inspection, network disabled.
- Required fallback: typed identity/topology/timing unavailability or atomic
  failure.

No production latency changes. Historical recordization remains class 4 and
cannot support a warning-time or live-latency claim.

## Calibration and uncertainty test

No detector probability, threshold, health weight, or pick uncertainty is
calibrated. Encoded timing precision and residuals remain observations, not a
physical-clock accuracy estimate. Natural metrics retain finite denominators
and reference limitations.

## Failure-mode tests

- wrong registration, predecessor, receipt, configuration, Stage-1, code, tree,
  source, lock, package, schema, command, or artifact hash;
- wrong object/interval/FDSN/raw-record hash/source index/owner/rate/count/start/
  precision/residual/allowance;
- missing, duplicate, ambiguous, reused, nonmonotonic, skipped, or wrong-step
  sample identity;
- whole-trace anchor used as record time, per-record filter reset, header/full
  topology disagreement, gap/overlap/duplicate silently bridged;
- amplitude, correlation, catalog arrival, detector output, or plot affecting
  topology or mapping;
- interpolation, fractional shift, timestamp relabeling, hidden residual,
  selected exclusion, or changed edge/floor/threshold;
- packetization, input/station order, future-prefix, old-artifact reuse,
  non-finite output, partial mutation, overwrite, unbounded state, or cap excess;
  and
- any private path, payload, sample, StationXML/catalog body, plot, or
  reconstructive derivative entering Git.

## Promote criteria

Promote the public boundary only if every registered cross-language fixture,
focused test, Ruff, strict mypy, and complete local gate passes at one exact tree
without private access.

C1 may pass only if the later exact-bound fresh attempt:

1. passes every lineage, preflight, atomicity, determinism, and topology check;
2. maps every target uniquely by raw-record/sample identity;
3. freshly passes all six response grids;
4. passes every channel/canonical natural limit with frozen floors and edges;
5. supplies and physically reviews every required class; and
6. leaves no known pick-invalidating defect unbounded.

Missing identity, count, energy, or review evidence is `insufficient_evidence`.
A sufficient mapped numerical miss is `fail`. Neither selects a detector.

## Continue criteria

Continue only for a specific implementation, serialization, or orchestration
defect that does not change the raw-record/sample identity, production science,
corpus, intervals, floors, edges, response convention, limits, review classes,
evidence class, or claim boundary. Retain invalid attempts. A code change
requires a merged public version and additive internal binding before another
fresh parent.

A new corpus, provider, degraded representation, topology/owner algorithm,
interpolator, fractional shift, protected set, or latency model requires a new
experiment and, where durable, another ADR.

## Kill criteria

Kill EXP-0010 if it requires:

- value/correlation/plot-selected identity or topology;
- interpolation, fitted shift, timestamp relabeling, hidden residual, or
  per-record signal reset;
- changed production timing/DSP, floor, edge, threshold, interval, or review
  class;
- exclusion of an identity/topology failure after outcome inspection;
- a new/substituted provider object or protected access;
- reopening/reinterpreting any EXP-0008/0009 sealed artifact;
- future samples, silent gap bridging, unbounded/overwritten output, or private
  publication; or
- latency, warning, or operational relabeling.

When killed or insufficient, retain all predecessor negative evidence and leave
C1 unpassed.

## Provenance and rights

- Code/model/weights: Rust production path plus project-authored offline Python
  reference; no learned model or weights.
- Data/provider terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC DOI
  `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`; exact local reuse only.
- Publication: provider bytes, values, paths, StationXML/catalog bodies, plots,
  and reconstructive derivatives stay private. Public code, project-authored
  fixtures, hashes/counts, and reviewed aggregate results only.
- License expression: public project code remains `GPL-3.0-only`; private data
  and external packages retain their own terms.
- Patent/FTO: content hashing and integer source-sample identity are standard
  research methods; no professional FTO conclusion is claimed.

## Results

Public PR #102 merged the registered implementation at main
`d871ea27c05369637ad7cffc93ecdfbd42cd41e5`, tree
`23d1cd95173a37902ce6e27664d238a67a550405`. Its public cross-language fixture,
complete local Rust gate, and locked Python gate pass. Hosted run 32892572917
executed zero repository steps and supplies no evidence.

After the exact binding merged internally at
`cf0616d81e68f0a8861b127effd269c44d7a9e81`, one fresh no-clobber exporter and
one offline evaluator completed with network disabled and no partial inspection.
The 201,274,192-byte production export has SHA-256
`6db387b1c8d52ce34c9ccbc69609fc79170cf65b391b692dd21256ed2d1fa713`.
The 29,744,890-byte aggregate has SHA-256
`d798985b8d66da5551ef44231dbea2e2be18746030b2f00403ed595ef8f2703c`
and deterministic summary SHA-256
`8d238738ca19e54f4e8aeb44e85eec528b84a507ed9da32cd6159fafd07ac658`.

All 346,800 targets map exactly once across 6,479 records and 42 uninterrupted
segments. Header-only and full-decode topology agree; 6,449 transport boundaries
cause zero signal-state resets. All six response grids pass. GSC retains 75,950
and PASC 39,650 mapped samples per channel/axis, both above the 30,000 floor,
with zero missing mappings and best lag zero everywhere.

Nevertheless, every channel, canonical axis, and station-vector comparison
misses the frozen normalized-RMSE and zero-lag-Pearson limits. PASC HHE/east
also misses the RMS-ratio band. The numerical verdict is `fail`. Five private
review aids were completed, but quiet/noisy has zero eligible windows, one of
three catalog contexts per station is unavailable, 19 of 20 continuity slices
are unavailable, and morphology remains unreviewed. Physical review cannot
change the terminal numerical failure and remains `pending`. See the
consolidated reports for every registered slice and exact metric.

## Decision

EXP-0010, DSP Gate A, and scientific Gate C1 close at registered
`fail_stage_two_numerical_threshold`. No same-lineage retry, threshold revision,
fitted shift, result reinterpretation, detector/picker selection, or warning
claim is authorized. Audit the production/reference natural-signal contract
using public code and project-authored fixtures only. Register a genuinely new
experiment before any future private comparison and only when a specific
value-independent defect or scientifically justified new reference strategy is
identified.
