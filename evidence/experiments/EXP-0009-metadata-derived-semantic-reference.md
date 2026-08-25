# EXP-0009 — Metadata-derived semantic production-grid reference

- Status: complete — `insufficient_evidence` under the frozen semantic-sample
  precision rule; no same-lineage retry authorized
- Owner: project maintainer
- Date registered: 2026-08-24
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, ADR-0036,
  ADR-0038, ADR-0039, ADR-0041, ADR-0047, EXP-0008, SC-RA-07,
  SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  implementation entry is registered synthetic/fault-injection and component
  evidence
- Frozen machine registration:
  `EXP-0009-metadata-derived-semantic-reference-registration.json`, SHA-256
  `34bea8e8bb074b8976b7a5fab36095ed7dd2f489c108db1b77ea29cb12670f2b`

## Hypothesis

The exact unchanged EXP-0008 production candidate and development corpus pair
the same native observations that the independent ObsPy/SciPy path processes,
but expose different finite-precision timestamp representatives. Every
candidate-valid 50 Hz production target can therefore be paired one-to-one with
the independent 100 Hz reference sample having the same stream, one-second
window ordinal, and native semantic sample index, while its signed timestamp
residual remains inside the already accepted ADR-0036 per-observation precision
allowance and strictly below half a native sample period.

If that value-independent mapping is complete, the unchanged response, channel,
canonical, and physical-review criteria can supply a valid DSP Gate-A result for
the exact GSC strong-motion and PASC broadband classes. Missing, ambiguous,
duplicate, discontinuous, or outside-precision mappings remain
`insufficient_evidence`; a mapped numerical threshold miss is `fail`.

This experiment does not revise EXP-0008, select a detector or picker, inspect a
protected holdout, measure live latency, establish warning time, or qualify an
operational stream.

## Why this is a new lineage

EXP-0008 completed under `exact-no-shift-no-interpolation/1`. Its Stage 1 and
all six response grids pass, but every channel and canonical axis has zero exact
timestamp joins, so every required review class is unavailable and C1 is
`insufficient_evidence`. That is the registered result, not a harness defect.

EXP-0009 changes one material scientific convention: comparison pairing follows
bounded semantic sample identity and retains both encoded timestamps instead of
requiring their integer nanoseconds to be equal. ADR-0047 accepts that new
boundary before implementation or private reaccess. The corpus, production DSP,
sample floor, edge rule, response convention, numerical limits, review plan,
evidence class, and claim limits remain unchanged.

No EXP-0008 private production artifact, reference value, or plot may be opened,
reinterpreted, copied, or used by this lineage. A fresh export is mandatory.

## Causal information budget

Before this registration, design used only:

- public source and synthetic tests at commit
  `eb39574eeda75d347456482cf38a6c14d3d9bff1`, tree
  `b488fc74c644b1164aa8a71fcac305b4e7033000`;
- accepted ADRs and planning records;
- the committed non-reconstructive EXP-0008 Stage-2 reports, including the
  zero-join counts and aggregate response-grid verdicts; and
- the exact public hashes, counts, schemas, package identities, and claim limits
  already published in those records.

No private waveform amplitude, old Stage-2 production/reference value, old
plot, detector output, uncommitted private artifact, or protected outcome was
accessed after the EXP-0008 result and before this freeze. No new provider
request was made.

After this registration merges:

1. implementation may use only project-authored synthetic/fault fixtures;
2. the alignment-plan builder receives only identities, exact integer rates,
   counts, window/output indices, timestamps, timing precision/quanta,
   continuity, and the fixed 2:1 ratio before it receives amplitude arrays;
3. public implementation must pass its focused gates and the complete local
   repository gate, then merge;
4. an additive internal binding must freeze the exact public commit/tree,
   source and lock hashes, packages, commands, schemas, artifact limits, and
   fresh no-clobber paths before private access;
5. only then may one fresh exporter/evaluator attempt re-open the locally
   verified EXP-0008 input objects; and
6. no later sample, waveform agreement, cross-correlation, catalog arrival,
   detector result, or plot judgment may alter a mapping.

The reference remains an offline comparator. Its existing response-removal edge
context does not become causal latency evidence. The semantic pairing itself
adds no lookahead or signal delay.

## Baselines

- Simple baseline: EXP-0008 exact timestamp equality, zero matches for all six
  channels and all six canonical axes, natural comparison and C1
  `insufficient_evidence`.
- Current production baseline: unchanged ADR-0041 coverage-watermark staging
  through the shared ADR-0038 correction, ADR-0039 station-local integer
  resampling, and metadata-derived orientation path.
- Candidate reference: the unchanged pinned ObsPy/SciPy reference processing
  followed by ADR-0047 value-independent semantic sample pairing.
- Rollback: retain EXP-0008 as the current result and leave both stream classes
  scientifically unselected.

There is no waveform-interpolation, fitted-lag, ordinal-only, pass-through, or
degraded-representation baseline authorized for execution.

## Data and splits

- Corpus/version: exact EXP-0008 two-station, five-day, five-interval
  development corpus; receipt SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`.
- Receipt binding: SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`.
- Run configuration: SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`.
- Development split: the exact GSC `HN[ZNE]` strong-motion and PASC location-00
  `HH[ZNE]` broadband streams on 2017-010/011/041/046/073.
- Protected holdout: none. This already observed corpus can never become an
  untouched protected set.
- Leakage checks: no new key, day, event, interval, station, component, label,
  edge, threshold, or exclusion; no provider network access; no old private
  Stage-2 artifact reuse; mapping plan finalized before amplitude access.
- Reference-label limitations: the three catalog events provide context only,
  not reviewed phase truth, detectability, or morphology labels.

All 33 local objects must pass exact receipt placement, size, and SHA-256 checks
before any scientific command. No listing, download, partial manifest,
substitution, expansion, or protected access is authorized.

## Frozen alignment convention

Method identity:
`metadata-derived-semantic-sample-projection/1`.

For one exact FDSN stream and production frame:

1. target output sample `j` is identified by the frame's exact one-second
   window ordinal and output index;
2. the only admissible native reference index is `2*j` in that same window;
3. exactly one uninterrupted independently decoded reference segment must own
   that semantic index;
4. retain exact production and reference timestamps and signed
   `reference - production` residual;
5. recompute the allowed residual as selected timing quantum plus observed
   timing quantum plus one nanosecond from the value-free ADR-0036 timing
   evidence;
6. require the residual magnitude not exceed that bound and remain strictly
   below 5,000,000 ns;
7. require mapped native indices to be unique, strictly increasing, and step by
   two inside a frame; and
8. retain the complete value-free alignment plan and deterministic hash before
   applying it to values.

There is no nearest-waveform selection. Zero semantic candidates are missing;
multiple candidates are ambiguous. Both are reported. Neither timestamp is
relabelled, and no value is interpolated or fractionally shifted for grid
alignment.

The existing production-declared residual signal delay is still applied by the
unchanged independent reference method. It is a separate response-processing
quantity and cannot absorb a grid residual.

## Metrics and slices

### Synthetic pre-access engineering gate

Before private reaccess, require deterministic tests for:

- exact mappings;
- positive and negative within-precision residuals;
- the exact allowed boundary and one nanosecond beyond it;
- half-period ambiguity;
- wrong native/output rate or ratio;
- duplicate reference ownership;
- gap and discontinuous-segment locality;
- first/last samples and one-second window boundaries;
- record packetization and input permutation;
- frame-scoped phase and precision changes;
- amplitude mutation with an unchanged alignment-plan hash;
- immutable EXP-0008 exact-join identities; and
- bounded atomic no-clobber output and artifact-cap refusal.

Focused Rust/Python tests, Ruff, strict mypy, `cargo xtask ci`, and the expected
nonzero `cargo xtask completion-status --json` must all run. Passing this gate
authorizes only the bound private experiment; it does not predict its result.

### Alignment coverage

Report for every station, interval, channel, and canonical axis:

- candidate targets;
- unique mapped, missing, ambiguous, duplicate, discontinuous, wrong-rate,
  outside-precision, and half-period counts;
- selected and observed timing precision bases/quanta;
- signed residual minimum/maximum and absolute maximum;
- allowed-residual minimum/maximum;
- native-index step/uniqueness verdict;
- alignment-plan identity and deterministic hash; and
- explicit zero counts for fitted shifts, interpolation, timestamp relabeling,
  outcome-selected exclusions, and value-dependent decisions.

Every candidate target must map exactly once. No missing or bad mapping may be
discarded merely because the remaining count exceeds the sample floor.

### Response grids

Retain the complete EXP-0008 fine/coarse response comparison:

- engine maximum magnitude difference `<= 1e-6`;
- engine RMS magnitude difference `<= 1e-7`;
- engine absolute mean group-delay difference `<= 5e-6 s`;
- engine group-delay-difference spread `<= 5e-6 s`;
- corrected-transfer maximum magnitude error `<= 0.01`;
- corrected-transfer RMS magnitude error `<= 0.005`;
- corrected-transfer absolute mean delay error `<= 0.0005 s`; and
- corrected-transfer delay spread `<= 0.00025 s`.

The six EXP-0008 passes are predecessor evidence, not substituted results. The
fresh bound evaluator must recompute and report all six.

### Natural channel and canonical comparisons

For all six channels and both three-component canonical station outputs retain:

- at least 30,000 mapped candidate-valid 50 Hz samples per station;
- finite values;
- reference RMS above `1e-20`;
- normalized RMSE `<= 0.02`;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- best normalized cross-correlation over lags `[-2, -1, 0, 1, 2]` at zero.

The edge rule remains
`ceil(0.05 * uninterrupted segment duration) + 60 s` from both ends. No bad
interval, reset, component, warning, or exclusion may disappear in an
aggregate.

### Physical-review classes

- Quiet/noisy: unchanged lowest/highest five-percent-trimmed vector-RMS eligible
  60-second interval per station, outside catalog contexts.
- Catalog context: all three predeclared EXP-0008 event intervals at both
  stations.
- Morphology: at least one observed impulsive and one observed emergent example,
  or `insufficient_evidence`.
- Instrument: GSC strong motion and PASC broadband separately; both required.
- Continuity: every reset plus its first recovery interval.
- Context: all registered intervals, components, unavailable reasons, and
  exclusions.

Review remains blind to candidate name. Catalog context is not phase truth.
Plots are private review artifacts, not product UI or publication material.

### Protected slices

None. No protected comparison, threshold tuning, model selection, calibration,
or holdout access is authorized.

## Resource and latency budget

- Hardware/profile: local Windows CPU; retain exact OS, processor, cores, RAM,
  Rust, Python, package, commit, and tree identities.
- Native/target rates: exact 100/50 Hz integer ratio 2.
- Private artifacts: total `<= 268,435,456` bytes.
- Execution: one fresh verified-empty no-clobber parent; one exporter and one
  evaluator invocation per exact binding; atomic outputs; no partial inspection.
- Network: disabled during scientific execution.
- State: retain every existing production bound plus a finite alignment-plan and
  output cap; no silent truncation.
- Required fallback: typed missing/ambiguous/outside-precision/discontinuous
  mapping or atomic failure.

There is no production latency change. Archive recordization remains class-4
historical availability and cannot pass the ADR-0040 250 ms path or support a
warning-time claim. Offline wall time is diagnostic only.

## Calibration and uncertainty test

No detector probability, pick uncertainty, health weight, or operating
threshold is calibrated. Timing residuals are retained observations bounded by
source representation precision, not estimates of physical clock error.

Natural metrics retain finite sample counts and reference limitations. The
catalog supplies no phase-truth uncertainty. A broad timing quantum cannot be
reported as zero uncertainty merely because semantic mapping succeeds.

## Failure-mode tests

- wrong registration, predecessor, receipt, configuration, Stage-1, code, tree,
  source, lock, package, schema, command, or artifact hash;
- text/integer timestamp drift, wrong FDSN/group/window/output/native index,
  rate, ratio, phase, timing basis, quantum, residual, or allowance;
- missing, duplicate, ambiguous, reused, nonmonotonic, skipped, or wrong-step
  native sample;
- gap, overlap, reset, trace split, interval edge, reference taper edge, or
  missing component silently bridged;
- amplitude, cross-correlation, event arrival, detector output, or plot result
  influencing the alignment plan;
- interpolation, fractional grid shift, timestamp relabeling, hidden residual,
  selected exclusion, or altered edge/floor/threshold;
- future record exposure, station-order difference, packetization difference,
  prefix change, old-artifact reuse, non-finite output, unbounded allocation,
  partial mutation, overwrite, or artifact-cap excess; and
- private path, payload, sample, StationXML/catalog body, plot, or reconstructive
  derivative entering either Git worktree.

## Promote criteria

Promote the public alignment/export/evaluator boundary only if every synthetic
case, focused Rust/Python test, Ruff, strict mypy, and complete local repository
gate passes at one exact tree without private data access.

DSP Gate A / C1 may pass only if the subsequent exact-bound fresh attempt:

1. passes every preflight, lineage, atomicity, and determinism invariant;
2. uniquely maps every candidate target under ADR-0047;
3. freshly passes all six response grids;
4. passes every channel and canonical natural-record limit with the frozen
   sample floor and edges;
5. supplies and physically reviews every required class; and
6. leaves no known pick-invalidating defect unbounded.

Missing mapping, energy, count, or review evidence is `insufficient_evidence`.
A sufficient mapped numerical threshold miss is `fail`. Neither verdict alone
selects a detector or picker.

## Continue criteria

Continue within this lineage only for a specific implementation, serialization,
or orchestration defect that can be corrected without changing alignment
identity, production science, corpus, interval, sample floor, edge, response
convention, numerical limit, review class, evidence class, or claim boundary.
Retain every invalid attempt. After a code change, merge a new public version
and additive internal execution binding before a fresh no-clobber parent.

An alternate alignment algorithm, interpolator, fractional grid shift, corpus,
provider, degraded representation, protected set, or latency model requires a
new registration and, where durable, a new ADR.

## Kill criteria

Kill EXP-0009 if it requires:

- waveform-value or correlation-selected alignment;
- interpolation, fractional grid shifting, timestamp relabeling, or a hidden
  residual;
- a changed floor, edge, interval, threshold, review class, or excluded bad
  slice;
- a new or substituted provider object;
- reopening or reinterpreting an EXP-0008 sealed artifact;
- protected outcome access;
- a future sample, silent gap bridge, unbounded or overwritten output;
- provider payload, private value, plot, or reconstructive derivative in Git;
  or
- captured-latency, warning-time, warning-capability, or operational relabeling.

When killed or insufficient, retain EXP-0008 and EXP-0009 as separate negative
evidence and leave C1 unpassed.

## Provenance and rights

- Code/model/weights: Rust production path plus project-authored offline Python
  reference; no learned model or weights.
- Data/provider terms: unchanged `scedc-aws-direct-grant/2026-08-16`, SCEDC
  dataset DOI `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`; local reuse
  only under the exact receipt.
- Publication: provider waveform, StationXML, catalog, values, plots, paths, and
  reconstructive derivatives remain private. Only code, synthetic fixtures,
  non-reconstructive hashes/counts, and aggregate results may enter their
  reviewed repositories.
- License expression: project-authored public code remains `GPL-3.0-only`;
  private data and external packages retain their own terms.
- Patent/FTO: standard exact integer sample-index reconciliation is used for
  research; this is not professional patent or freedom-to-operate clearance.

## Results

Initial public implementation merged through PR #99 at public main commit
`92eccf351b014752cdf861c30bc362092b0d4789`, tree
`548ed1516efa7f5e58a45ce5661160e470c335c4`, and received the path-free initial
execution binding, SHA-256
`da45e31dceaa68e7d175f15d5c132d972b92ccaebd3819232579155289bce867`,
before private reaccess.

That exact-bound attempt is invalid engineering evidence, not a scientific
result. The exporter completed once and emitted one sealed 201,462,788-byte
private artifact, SHA-256
`901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`.
One wrapper precheck failed before starting an evaluator process. The corrected
wrapper then invoked the bound evaluator exactly once; it rejected the semantic
target set for one GSC stream before any metric, aggregate, diagnostic, or
reference-amplitude decode. No private value or partial output was inspected.
The retained reports are
`../reports/2026-08-24-exp0009-invalid-semantic-target-set-attempt.{md,json}`.

Public inspection found that semantic extraction used a stale configured
station when selecting candidate timestamps. The bounded correction audit also
found that targets included invalid warm-up values rather than the production
denominator's frozen valid suffix. Public PR #100 fixes both without changing
the corpus, alignment identity, native-index rule, production science, packages,
floor, edge, response convention, numerical limits, review classes, exclusions,
or claims. Exact implementation commit
`fdb547b0084495989f8332b2cc5f5223c7bef864`, merged public main
`6c5d663d939edc496e641828f83bf1c276d218be`, and tree
`673f220f9fee791c284cdaa5e8c2feab63511cf9` pass 24 focused EXP-0009 tests,
all 193 Python tests, Ruff, strict mypy, and `cargo xtask ci` with 1,400 Rust
tests and 28,107 deterministic fuzz-smoke cases. Hosted PR/main runs
`32794667051` and `32794731213` executed zero steps in all 12 jobs; they are
runner billing-refusal evidence, not code results.

The additive path-free replacement binding is
`EXP-0009-metadata-derived-semantic-reference-target-set-correction-binding.json`,
SHA-256 `2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24`,
14,372 bytes. It retains the invalid attempt, forbids reuse of its sealed
artifact, and freezes the corrected public commit/tree, every relevant source
and lock hash, package versions, unchanged Stage-1/criteria lineage, exact
commands, one-invocation limits, new-parent order, artifact cap, and claim
boundary. It merged internally at
`e772cad67c3ec5306c7862c4dfce6531bae88740` before corrected private
reaccess.

The complete corrected preflight then passed, but the first native-output
wrapper stopped on Cargo's normal stderr progress line under PowerShell's
terminating error preference. No exporter-binary start was observed and the
distinct parent remained completely empty. This is retained in
`../reports/2026-08-24-exp0009-invalid-exporter-stderr-wrapper-attempt.{md,json}`
as a pre-exporter orchestration failure. Machine/human SHA-256 values are
`1dffdeb646149ac558d94477df7cb57bbdc6b15575cdebfdb63f0dd91a78df3d`
and `bd5826b0416b34c76cbaa5d8d3f064ea22f2b6a6842cc42d44348354bebe7e60`.
The exact bound argv and binding are unchanged; a different verified-empty
parent is required for the fresh command.

That fresh-parent exporter then completed once and emitted another sealed
201,462,788-byte production artifact with the same SHA-256. The bound evaluator
ran once but stopped before metrics with `reference amplitude decode disagrees
with header-only plan`. It emitted no aggregate or diagnostic, and the operator
inspected no private value, plot, or partial output. The retained reports are
`../reports/2026-08-25-exp0009-invalid-reference-topology-attempt.{md,json}`;
their machine/human SHA-256 values are
`0ef6638d5ac10d719e8804d152dc6b5460d289a55cdfbfc764cd2bb655079330`
and `db4049e08b19c8439a412144d69a5f6567f0372660d61a8dec2746a3cb420554`.

Public inspection found that ObsPy cleanup merging made trace topology depend
on decoded overlap-array equality, while the registered plan must be fixed from
headers before amplitudes. Public PR #101 removes cleanup merging, preserves and
orders immutable header segments, and leaves overlaps distinct so they produce
the registered ambiguous-mapping verdict. Exact implementation commit
`fa9ee892bfa63bdc61375126a85bb5d53f08955c`, merged public main
`cf37a1df5f55a22473aa1a5d52aec181ed0141c0`, and tree
`65dbe28d650d688647d6a69a2c720951fab55ea4` pass 25 focused EXP-0009 tests,
all 194 Python tests, Ruff, strict mypy, and `cargo xtask ci` with 1,400 Rust
tests and 28,107 deterministic fuzz-smoke cases. Hosted PR/main runs
`32879202504` and `32879279973` executed zero steps in all 12 jobs and remain
billing-refusal evidence only.

The next additive path-free binding is
`EXP-0009-metadata-derived-semantic-reference-topology-correction-binding.json`,
SHA-256 `98a9826d2ebb965913537d12aadab80c3aca14cb3583c8f688b3c8031c75f302`,
15,676 bytes. It retains both invalid attempts and the wrapper miss, forbids
sealed-artifact reuse, and freezes the exact corrected public tree, sources,
locks, packages, unchanged criteria, commands, invocation limits, new-parent
order, artifact cap, and claim boundary. It merged internally at
`7ea3fab8a8318893157dda54790721a87e03dbc0` before fresh private reaccess.

The exact-bound exporter and evaluator then completed once each with network
disabled. The production export is 201,462,788 bytes, SHA-256
`901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`.
The aggregate is 28,738,391 bytes, SHA-256
`867c633da6e6283da801e84167b194f77bfbf4762487fb7419a852dd795db9cf`,
with deterministic summary SHA-256
`4af07a2883189a01d04843fce6f8ad77f6af34d39d798a281cfc6e705bc07880`.
The combined 230,201,179 bytes remain under the frozen cap.

All six response-grid comparisons pass. All 346,800 semantic targets instead
have status `outside_representational_precision`: every signed residual is
-93,000 ns against a 2,001 ns allowance. No natural-record comparison is
admissible for any channel, canonical axis, or station aggregate. Quiet/noisy
has zero eligible windows; all six catalog-context and all 20 reset/recovery
selections are unavailable; neither instrument nor morphology class can be
physically reviewed. No fitted shift, interpolation, relabeling, amplitude-
dependent plan, or outcome-selected exclusion was used.

The consolidated reports are
`../reports/2026-08-25-exp0009-stage-2-evaluation.{md,json}`. Machine/human
SHA-256 values are
`bd83a2c6d1ec56a42d66ebb58f8b5dd0b6277e726d90f6c4c78111639239a805`
and `5b30bcf39d403bf4daef7fc018e873afdae99e1a8843495685b75d530bdfb979`.

## Decision

EXP-0009 is complete at preregistered `insufficient_evidence`. Stage 1 remains
`pass` and every response grid passes, but the semantic mapping prerequisite,
natural comparison, physical review, DSP Gate A, and scientific Gate C1 do not.
The constant out-of-allowance residual is a valid counterexample under this
lineage, not an implementation defect to patch after viewing.

Another EXP-0009 retry is prohibited. A changed allowance, timestamp/decoder
interpretation, corpus, provider, or reference method requires a genuinely new
registration and, where durable, a new ADR. No detector/picker selection,
protected comparison, latency, warning-time, warning-capability, or operational
claim follows.
