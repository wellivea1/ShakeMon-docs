# EXP-0011 Stage-2 evaluation

## Identity

- Date: 2026-08-25
- Gate IDs: DSP Gate A / scientific Gate C1
- Public code: implementation `7b3e5bfec48a0e7554e7d8d9fd71ec93eb21b9db`,
  merged main `e860e9eaaf28c3cb4beae242614fb2a5fe13e6e2`, tree
  `f3c88c7fe5a5683908db6235a2167ecc6ad5c817`
- Internal execution-binding merge:
  `8e70d099073b98f28c23145b32e71420c9022b27`, tree
  `b933232c14fef1a7bf19caf1b6687a0051bf99c5`
- Candidate lineage: EXP-0011, `evalresp-composed-bounded-target/1`
- Effective FFT identity:
  `scipy.fft.first-even-next-fast-len-at-or-above-twice-native-segment/2`
- Effective evalresp identity:
  `ObsPy-1.5.0-Response.get_evalresp_response_for_frequencies-on-exact-numpy-rfftfreq/2`
- Evidence class: historical scientific replay without a latency claim
- Machine report: `2026-08-25-exp0011-stage-2-evaluation.json`, SHA-256
  `e2f06ed1109dcdc9b146d6ad31901e00c4d70ae6ad97f99083cb02b056c3a1d7`
- Scientific Gate C1: **fail**

## Bound execution

The original registration, both additive corrections, and exact execution
binding 3 merged before this attempt. Post-merge preflight verified the public
and internal commits and trees, 15 bound source files, seven immutable contract
files, the complete tool/package identity, 33 receipt-bound private objects
totalling 325,935,849 bytes, and both earlier sealed nonreusable EXP-0011
attempts. No prior production export was copied or reused.

An initial directory-creation wrapper used an unsupported PowerShell parameter
and stopped before creating a parent, starting a scientific command, or opening
private data. The replacement setup then created one wholly new private parent,
verified it empty and outside every Git worktree, and did not reuse that failed
setup as an experiment attempt.

The bound exporter ran once with Cargo offline, exited 0, and atomically emitted
a fresh 201,274,192-byte production artifact, SHA-256
`6db387b1c8d52ce34c9ccbc69609fc79170cf65b391b692dd21256ed2d1fa713`.
The byte-identical hash is deterministic agreement, not artifact reuse. Only
the completed path boundary, size, and hash were inspected before handoff.

The locked evaluator then ran once with `uv --offline`, all common proxy routes
set to a closed local endpoint, and all console output sealed until terminal
exit. It exited 0 and atomically emitted a 29,746,582-byte aggregate, SHA-256
`015279747e8c636156850665948487f16ade02b5dfd5bd34982c59828f6344df`,
with deterministic summary SHA-256
`caaf0a0c002f0eac2ff38e211d47a279ff231bab1b4361f4079c8c0e2d2ffe71`.
Five completed private review aids total 1,521,783 bytes. Registered scientific
artifacts total 232,542,557 bytes; including the two sealed console logs, the
retained attempt totals 232,543,336 bytes, below the frozen 268,435,456-byte
cap. No partial result, mapping row, waveform value, plot, or diagnostic was
opened before terminal completion.

## Primary results

| Metric | Frozen threshold | Estimate | Interval | Exposure | Verdict |
|---|---:|---:|---|---:|---|
| Raw-record/sample targets mapped exactly once | every target | 346,800 / 346,800 | N/A, deterministic | six streams | pass |
| Header-only/full-decode topology | exact equality | equal | N/A, deterministic | 6,479 records | pass |
| Transport boundaries causing signal-state reset | zero | 0 / 6,449 | N/A, deterministic | 42 uninterrupted segments | pass |
| Combined-target processor calls | one per segment | 42 / 42 | N/A, deterministic | 2,713,048 native samples | pass |
| Response grids | all six pass | 6 / 6 pass | N/A, deterministic | six streams × fine/coarse | pass |
| GSC natural comparison | every frozen limit | 0 / 7 channel/axis/station slices pass | N/A, deterministic | 75,950 samples per slice | fail |
| PASC natural comparison | every frozen limit | 0 / 7 channel/axis/station slices pass | N/A, deterministic | 39,650 samples per slice | fail |
| Required physical-review classes | all available and reviewed | five aids written; required classes remain unavailable/unreviewed | unavailable | both station classes | incomplete |

This is a registered full-exposure deterministic comparison, so sampling
confidence intervals are not applicable. The result does not estimate
population performance or operational uncertainty.

## Record/sample and reference-processing invariants

All 346,800 candidate-valid targets have the sole status `mapped`. The
reference traversed 6,479 raw records as 42 uninterrupted signal-processing
segments and observed 6,449 transport-record boundaries without resetting
signal state. Header-only and full-decode topology agree. No amplitude affected
the plan, and no coalesced trace start, interpolation, fractional or fitted
shift, timestamp relabeling, added delay, or outcome-selected exclusion was
used.

The bounded target ran exactly once for each segment. Its FFT lengths are even
and range from 98 to 183,708. One NumPy RFFT frequency array is supplied
unchanged to ObsPy's frequency-specific evalresp API and the separately
designed fourth-order 0.5–20 Hz Butterworth target. There is no frequency
tolerance, interpolation, relabeling, water level, prefilter taper, mean
removal, time taper, production coefficient, production value, or production
runtime fallback.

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
| GSC | channel | HNE | 75,950 | 0.103116 | 1.008057 | 0.999324 | 0.994758 | 0 | fail |
| GSC | channel | HNN | 75,950 | 0.106172 | 1.006137 | 1.016089 | 0.994417 | 0 | fail |
| GSC | channel | HNZ | 75,950 | 0.144889 | 1.015541 | 1.009981 | 0.989783 | 0 | fail |
| GSC | canonical axis | east | 75,950 | 0.103116 | 1.008057 | 0.999324 | 0.994758 | 0 | fail |
| GSC | canonical axis | north | 75,950 | 0.106172 | 1.006137 | 1.016089 | 0.994417 | 0 | fail |
| GSC | canonical axis | z-up | 75,950 | 0.144889 | 1.015541 | 1.009981 | 0.989783 | 0 | fail |
| GSC | station vector | Z/N/E | 75,950 | 0.116618 | 1.009128 | 0.987898 | 0.993303 | 0 | fail |
| PASC | channel | HHE | 39,650 | 0.224346 | 1.025574 | 1.031962 | 0.975781 | 0 | fail |
| PASC | channel | HHN | 39,650 | 0.129388 | 1.011001 | 1.029865 | 0.991780 | 0 | fail |
| PASC | channel | HHZ | 39,650 | 0.159821 | 1.012579 | 1.018989 | 0.987465 | 0 | fail |
| PASC | canonical axis | east | 39,650 | 0.224346 | 1.025574 | 1.031962 | 0.975781 | 0 | fail |
| PASC | canonical axis | north | 39,650 | 0.129388 | 1.011001 | 1.029865 | 0.991780 | 0 | fail |
| PASC | canonical axis | z-up | 39,650 | 0.159821 | 1.012579 | 1.018989 | 0.987465 | 0 | fail |
| PASC | station vector | Z/N/E | 39,650 | 0.156334 | 1.014186 | 1.042753 | 0.988050 | 0 | fail |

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

## Comparison with EXP-0010

Both lineages use the same production artifact identity, corpus, 14 registered
natural slices, thresholds, response grids, and raw-record/sample mapping. The
bounded target changes the independent finalized reference only. All 14 slices
fail in both experiments. Across paired slices, the maximum absolute metric
deltas are 0.000622083 NRMSE, 0.000165374 RMS ratio, 0.000321044 peak ratio, and
0.0000942473 Pearson. These are descriptive same-exposure deltas, not an
accuracy, physical-authority, calibration, or model-selection claim.

EXP-0011 therefore provides a counterexample to the hypothesis that the
value-independent target mismatch isolated by ADR-0050 was sufficient to close
the frozen natural-record gap. The result does not prove which production or
reference contract is physically authoritative, and it does not authorize a
third interpretation or threshold change.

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
per-sample or reconstructive values, raw Stage-2 artifacts, console logs, and
plots remain outside Git.

## Verdict and next bounded action

Stage 1, raw-record/sample alignment, topology, exact-frequency reference
execution, and all six response grids pass. Every natural channel, canonical
axis, and station-vector comparison fails the frozen numerical limits.
EXP-0011, DSP Gate A, and scientific Gate C1 therefore close at registered
`fail_stage_two_numerical_threshold`. Another same-lineage retry, threshold
revision, fitted shift, alternate target interpretation, old-artifact reuse, or
result reinterpretation is prohibited.

No real-data detector/picker tuning or selection, protected comparison,
latency, warning-time, warning-capability, or operational claim follows. The
next bounded action is to record this terminal result consistently, keep the
C1-dependent detector lane closed, and resume the earliest dependency-permitted
engineering row in the software-completion matrix. Any future scientific
successor requires a genuinely new pre-registered strategy and cannot be chosen
from this protected outcome.
