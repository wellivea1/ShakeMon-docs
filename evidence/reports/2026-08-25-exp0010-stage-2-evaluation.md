# EXP-0010 Stage-2 evaluation

## Identity

- Date: 2026-08-25
- Gate IDs: DSP Gate A / scientific Gate C1
- Public code: implementation `dac0788973b674c97bb5daba85325c8349dd1720`,
  merged main `d871ea27c05369637ad7cffc93ecdfbd42cd41e5`, tree
  `23d1cd95173a37902ce6e27664d238a67a550405`
- Internal execution-binding merge:
  `cf0616d81e68f0a8861b127effd269c44d7a9e81`, tree
  `8989e441a5315500526d45fb8be53d6cb3aed118`
- Candidate lineage: EXP-0010,
  `raw-record-content-sample-projection/1`
- Evidence class: historical scientific replay without a latency claim
- Machine report: `2026-08-25-exp0010-stage-2-evaluation.json`, SHA-256
  `e0a3033f42496cc6fff4891dc4e9170d6297c7ebebe3205bbad946317384c184`
- Scientific Gate C1: **fail**

## Bound execution

The additive two-file registration and exact execution binding merged before
the attempt. Post-merge preflight verified the public and internal commits and
trees, 24 source/lock/evidence files, the binding hash, all tool/package
versions, and clean worktrees. The exact receipt and Stage-1 authorization each
resolved once, and all 33 registered storage placements resolved under one
corpus root outside every Git worktree. No old EXP-0008 or EXP-0009 Stage-2
artifact was opened, copied, or reused.

One wholly new private parent was created and verified empty. The bound exporter
ran once with Cargo offline, exited 0, and atomically emitted a 201,274,192-byte
production artifact, SHA-256
`6db387b1c8d52ce34c9ccbc69609fc79170cf65b391b692dd21256ed2d1fa713`.
Only its completed-path boundary, size, and hash were inspected before handoff.

The locked evaluator then ran once with `uv --offline`, exited 0, and atomically
emitted a 29,744,890-byte aggregate, SHA-256
`d798985b8d66da5551ef44231dbea2e2be18746030b2f00403ed595ef8f2703c`,
with deterministic summary SHA-256
`8d238738ca19e54f4e8aeb44e85eec528b84a507ed9da32cd6159fafd07ac658`.
Five completed private review aids total 1,531,467 bytes. All private artifacts
total 232,550,549 bytes, below the frozen 268,435,456-byte cap. Network access
was disabled, no partial output was inspected, and aggregate fields were opened
only after atomic completion.

## Primary results

| Metric | Frozen threshold | Estimate | Interval | Exposure | Verdict |
|---|---:|---:|---|---:|---|
| Raw-record/sample targets mapped exactly once | every target | 346,800 / 346,800 | N/A, deterministic | six streams | pass |
| Header-only/full-decode topology | exact equality | equal | N/A, deterministic | 6,479 records | pass |
| Transport boundaries causing signal-state reset | zero | 0 / 6,449 | N/A, deterministic | 42 uninterrupted segments | pass |
| Response grids | all six pass | 6 / 6 pass | N/A, deterministic | six streams × fine/coarse | pass |
| GSC natural comparison | every frozen limit | 0 / 7 channel/axis/station slices pass | N/A, deterministic | 75,950 samples per slice | fail |
| PASC natural comparison | every frozen limit | 0 / 7 channel/axis/station slices pass | N/A, deterministic | 39,650 samples per slice | fail |
| Required physical-review classes | all available and reviewed | five aids written; required classes remain unavailable/unreviewed | unavailable | both station classes | incomplete |

This is a registered full-exposure deterministic comparison, so sampling
confidence intervals are not applicable. The result does not estimate
population performance or operational uncertainty.

## Record/sample alignment

All 346,800 candidate-valid targets have the sole status `mapped`. The
reference traversed 6,479 raw records as 42 uninterrupted signal-processing
segments and observed 6,449 transport-record boundaries without resetting
signal state. Header-only and full-decode topology agree. No amplitude affected
the plan, and no coalesced trace start, interpolation, fractional or fitted
shift, timestamp relabeling, added delay, or outcome-selected exclusion was
used.

This passes the identity/topology prerequisite that EXP-0008 and EXP-0009 could
not satisfy. It does not make the numerical natural-record comparison pass.

## Response-grid result

All six instrument-response comparisons pass their engine and corrected-
transfer limits on the frozen 16,385-point fine and 4,097-point coarse grids,
with zero reference warnings. Across the six streams, the worst fine-grid
engine errors are:

- maximum magnitude: `2.6645352591003757e-15`;
- RMS magnitude: `5.166702858723123e-16`;
- absolute mean delay: `8.008325939374986e-18 s`; and
- delay spread: `3.410605131648481e-13 s`.

The worst fine-grid corrected-transfer errors are:

- maximum magnitude: `0.0004890380641913161`;
- RMS magnitude: `0.00006397127179075403`;
- absolute mean delay: `8.65409908253384e-7 s`; and
- delay spread: `0.00010242592321370263 s`.

## Natural-record result

The frozen limits are normalized RMSE `<= 0.02`, RMS and absolute-peak ratios
in `[0.98, 1.02]` and `[0.95, 1.05]`, zero-lag Pearson `>= 0.995`, and best lag
zero over `[-2,-1,0,1,2]`. Both station sample floors pass, every slice has zero
missing mappings, and every slice selects best lag zero. Nevertheless, every
channel, canonical axis, and station-vector slice fails normalized RMSE and
zero-lag Pearson. PASC HHE/east also fails the RMS-ratio band.

| Station | Scope | Identity | Samples | NRMSE | RMS ratio | Peak ratio | Pearson | Best lag | Verdict |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| GSC | channel | HNE | 75,950 | 0.103131 | 1.008057 | 0.999336 | 0.994757 | 0 | fail |
| GSC | channel | HNN | 75,950 | 0.106168 | 1.006138 | 1.016075 | 0.994417 | 0 | fail |
| GSC | channel | HNZ | 75,950 | 0.144893 | 1.015542 | 1.009977 | 0.989783 | 0 | fail |
| GSC | canonical axis | east | 75,950 | 0.103131 | 1.008057 | 0.999336 | 0.994757 | 0 | fail |
| GSC | canonical axis | north | 75,950 | 0.106168 | 1.006138 | 1.016075 | 0.994417 | 0 | fail |
| GSC | canonical axis | z-up | 75,950 | 0.144893 | 1.015542 | 1.009977 | 0.989783 | 0 | fail |
| GSC | station vector | Z/N/E | 75,950 | 0.116621 | 1.009128 | 0.987911 | 0.993303 | 0 | fail |
| PASC | channel | HHE | 39,650 | 0.224520 | 1.025624 | 1.032008 | 0.975745 | 0 | fail |
| PASC | channel | HHN | 39,650 | 0.129486 | 1.011019 | 1.030056 | 0.991768 | 0 | fail |
| PASC | channel | HHZ | 39,650 | 0.160443 | 1.012744 | 1.019310 | 0.987371 | 0 | fail |
| PASC | canonical axis | east | 39,650 | 0.224520 | 1.025624 | 1.032008 | 0.975745 | 0 | fail |
| PASC | canonical axis | north | 39,650 | 0.129486 | 1.011019 | 1.030056 | 0.991768 | 0 | fail |
| PASC | canonical axis | z-up | 39,650 | 0.160443 | 1.012744 | 1.019310 | 0.987371 | 0 | fail |
| PASC | station vector | Z/N/E | 39,650 | 0.156492 | 1.014222 | 1.042932 | 0.988027 | 0 | fail |

The complete-aggregate precision is retained in the machine report. Rounded
table values are presentation only.

## Registered slices and physical review

- Quiet/noisy: zero eligible matched 60-second windows at both stations.
- Catalog context: two private aids are written and one context is unavailable
  at each station.
- Continuity: one of 12 GSC reset/recovery selections has an aid; the other 11
  are unavailable. All eight PASC reset/recovery selections are unavailable.
- Instrument: private aids exist for both GSC strong motion and PASC broadband,
  but neither class was visually classified.
- Morphology: impulsive and emergent classifications remain unreviewed.
- Protected slices: none were authorized or accessed.

The evaluator's physical-review field remains `pending`. No provider-derived
plot was opened or placed in Git after the terminal numerical failure. Visual
review cannot change the already registered `fail` verdict, and required review
classes are unavailable in any event. Artifact hashes, sizes, selections, and
availability are retained in the machine report without paths or values.

## Comparison with predecessors

EXP-0008 found zero exact timestamp joins. EXP-0009 mapped semantic targets but
placed all of them outside the frozen timestamp-representation allowance.
EXP-0010 resolves both problems: every target maps by immutable raw-record hash
and source-sample index, and processing remains continuous across transport
boundaries. It then exposes a different counterexample: exact identity and
zero best lag are insufficient to make the independent natural waveforms meet
the frozen shape-agreement limits.

This is not evidence that either implementation is physically authoritative.
The response-grid pass narrows but does not identify the cause. A causal-state,
validity-edge, response-removal, preprocessing, or independent-reference
contract difference remains possible; no one explanation is selected from this
result alone.

## Latency, calibration, and uncertainty

This is class-4 historical replay. Offline wall time is not live latency or
warning-time evidence. No detector threshold, picker uncertainty, health
weight, model, operating point, or protected slice was calibrated or selected.
The sample comparison is deterministic over the full registered development
exposure, not a prospective or operational qualification.

## License, provenance, and security

The exact EXP-0008 development receipt was reused under the existing SCEDC/CI
terms. No provider request, object substitution, runtime dependency, production
science, coefficient, threshold, redistribution permission, or protected
boundary changed. Provider payloads, StationXML/catalog bodies, private paths,
per-sample values, raw Stage-2 artifacts, and plots remain outside Git.

## Verdict and next bounded action

Stage 1, raw-record/sample alignment, topology, and all six response grids pass.
Every natural channel, canonical axis, and station-vector comparison fails the
frozen numerical limits. EXP-0010, DSP Gate A, and scientific Gate C1 therefore
close at registered `fail_stage_two_numerical_threshold`. Another same-lineage
retry, threshold revision, fitted shift, old-artifact reuse, or result
reinterpretation is prohibited.

No real-data detector/picker tuning or selection, protected comparison,
latency, warning-time, warning-capability, or operational claim follows. The
next bounded scientific action is a public-code and project-authored-fixture
audit of the production/reference natural-signal contract. It may register a
genuinely new experiment only if it identifies a specific value-independent
contract defect or a scientifically justified independent-reference strategy.
Unrelated bounded engineering may continue where the planning dependency graph
allows, but it cannot substitute for a C1 pass.
