# Physical station precision continuity — 2026-10-06

## Result and scope

The physical StationProcessor /3 carries valid detector/refinement state across
consecutive windows whose reported UTC residual is admitted by their recorded
precision, unchanged exact processing basis and all three upstream continuous
resampling states. Original source times remain unchanged. Candidate crossing,
decision-sample and refined-onset UTC now come from their own source frames,
rather than extrapolation from the first frame's phase.

The previous /2 mask handoff remains intact. This is a bounded engineering fix
to the [56-reset diagnosis](2026-10-06-physical-station-validity-consumption.md),
with retained historical development and authored synthetic/fault evidence.
It establishes no seismic picking accuracy or measured source-clock accuracy.
Full physical/vector Gate A remains **insufficient evidence** pending the
consolidated consumed-scope audit under planning/10 section 11.1. Count /3's
previous scoped Gate A remains unchanged; C1 is not run and Gate B is not assessed.

## Implementation and evidence

The consumer requires immediate semantic window adjacency, unchanged canonical
and per-input response/resampling basis, and explicit continuous upstream state.
Changing sample hashes, window indices and reported phase/precision quanta are
excluded from the processing-basis comparison; configurations, designs, source,
orientation, epochs, response, units, methods and timing semantics are compared.
An upstream first observation/reset interrupts local history even when the UTC
timestamps touch exactly. Missing/repeated windows and basis changes reset it.

For a nonzero residual, both timing quanta must be positive. Its absolute value
must be no greater than previous quantum + current quantum + 1 ns, and strictly
less than half the smaller native input sample period. This uses ADR-0036's
ambiguity boundary and is stricter than the preceding diagnostic's half-target-
period bound. No allowance is fitted or widened. No source timestamp is rounded,
interpolated or shifted; no constant IIR delay is invented/subtracted.

Frame outcomes retain exact previous/current UTC, window indices, signed residual,
quanta, allowance and ambiguity period for each nonzero precision continuation.
Statistics /3 counts those continuations; candidate lineage/configuration identity
names adapter /3. Released station-product schemas/readers, qualified count /3,
raw/capture/ledger formats and frozen producer /1–/5 artifacts remain unchanged.

A fixed source-time array shares the existing refinement/energy ring's retention
and sample indices. Crossing and decision times are captured when the detector
emits; a refined onset uses the retained time of that exact sample. Reset clears
its validity. A crossing outside retained refinement context returns the explicit
UnretainedSourceTime refusal instead of extrapolating an unrecorded timestamp.
Processing timing finalization remains as before; it was already implemented.

| Focused case | Result |
| --- | --- |
| Actual miniSEED 2 Blockette 1001, 8.394/8.396 ms phases | Both +2,000 and −2,000 ns boundaries preserve state, exact valid bits and original crossing/decision source times; allowance 2,001 ns, native period 10 ms. |
| Failure boundaries | Skipped/repeated windows, changed passband basis and cold upstream restart at a touching reported UTC reset state and emit no precision admission. |
| Actual classical candidate and pick path | Thirty original and alternating-phase windows produce the same counts/characteristic bits and phase families; crossing/decision/onset times map to the exact source sample ordinal, with a non-vacuous changed UTC. |
| Numeric boundary and bounded time retention | Zero quanta, excessive residual, exact half-sample ambiguity and coarse-quantum arithmetic refuse admission; ring wrap/reset refuses unretained times. |
| Existing contracts | Mask/suffix UTC, invalid-history recovery, unavailable frames, timing, packetization, station isolation, envelopes and qualified-count checks pass. |

The station package passes 29 checks. The two focused real-export example checks
pass in 21.817/22.638 seconds. Full aggregate omits examples, so these supply that
evidence. Its no-clobber, protected-role/config-hash refusals, producer ownership
and claim limits remain unchanged. No scientific threshold/configuration changes.

An initial unit fixture requested i64::MAX UTC, outside the domain's supported
1970–2100 range. That log remains unchanged (28/29 pass); the corrected fixture
uses the actual maximum supported UTC and the repeat passes 29/29. The first
adapter-only regression run already passed all 17 checks. A compile-time test
field typo was corrected before that run. These are engineering fixture fixes.

## Retained natural repetition

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-station-precision-development-20261006.
Source terms scedc-aws-direct-grant/2026-08-16 and exposed development role remain.
There is no acquisition, provider contact, protected access, redistribution,
human label, seismic classification, warning or operational activation.
The preceding scripts/results remain immutable; new scripts use the existing
exporter and the same bounded configurations, exact argv/inputs and admission
limits. Source, contracts, inputs, binary and scripts are pinned before execution
and verified unchanged after each terminal run. Per-run deadline is 300 seconds;
output ceiling stays 128 MiB. Timing uses the original synthetic upstream
completion clock as a zero-handoff/zero-compute probe, with no latency claim.

| Original context | Frames | Valid vertical values | Invalid skipped | Precision continuations | Remaining resets |
| --- | ---: | ---: | ---: | ---: | --- |
| DJJ original fifteen minutes | 906 | 43,568 | 1,532 | 44 | first_frame=1, no_canonical_output=2 |
| DJJ original ten-minute gap | 607 | 26,786 | 3,064 | 12 | first_frame=2, no_canonical_output=8 |
| GSC/PASC original midnight two minutes | 245 | 8,536 | 3,064 | 0 | first_frame=2, no_canonical_output=6 |

All 56 former DJJ time resets become recorded precision continuations.
Every other reset disposition and exact consumed vertical hash remains unchanged.
All embedded producer fields match through 2,608,879 f64 bit comparisons;
the standalone DJJ producer stays byte-identical (100,881,120 bytes,
SHA-256 a943dde07b90ebf262c0286848983d417d6b41c1330d12da382abd843a0a834a).

| Run | Terminal exit | Local execution seconds | Output bytes | SHA-256 |
| --- | ---: | ---: | ---: | --- |
| djj | 0 | 97.902 | 101,316,905 | bfa408b2a63ab4b414911d46f16ce9611d4ee60c56f29f7c1050641494ec74ba |
| gap | 0 | 160.015 | 67,063,026 | a3b75e40d380758808ab5bf19b495edcb945379eafb8be813d8fcae3cea930a0 |
| multistation | 0 | 116.807 | 26,538,225 | 5eb59e15102d5f7b2c52fe8945032c8e7b126337cc46723f0e18912ff54f731e |
| djj-producer-control | 0 | 87.540 | 100,881,120 | a943dde07b90ebf262c0286848983d417d6b41c1330d12da382abd843a0a834a |

Execution plan SHA-256: 7fdbc7881c426cc75943cfd35b9e7b26476873c18c1507d18a4494aa66154743.
Independent reference result SHA-256: 0cfb5d24f42c3f16360d202b390624279753b16e743ed9dafd12e8db51769882.
Execution durations are local engineering timing, not measured EEW latency.

The independent Python comparison checks every old producer key/type/content
and f64 bit with no exclusions; independently hashes each canonical valid
vertical suffix and checks every consumed count/loss counter. It compares exact
precision receipts against source timestamps, native periods, unchanged bases
and the preceding frozen 56-point diagnosis. Other reset dispositions must match
the old /2 consumer results exactly. The existing metadata-hash byte-to-hex
identity conversion remains lossless and restricted to that declared field.

Original phases, units, epochs, six multi-station first-boundary barriers,
unknown source clock accuracy, masks, guards and floors remain. Counts include
whole-record padding, not replacement continuous exposure. DJJ's original
fifteen-minute block still retains 34,450 vectors after unchanged guards. The
short gap diagnostic still fails its 30,000 floor with 14,650 remaining; it is
not silently promoted. Two-minute GSC/PASC isolation does not substitute for
the earlier fifteen-minute quiet/noisy/onset evidence. Human labels remain absent.

## Integrated candidate and remaining work

Parent source: 12478be9848374058679c2c41bc59a3c7cc84815.
Final source: 736964743bb7f9014ff497d19c0f87e2af25ab46.
Tested/committed tree: 5cf9c95d5a3eeb810fc153c3d1817d707524376b.
The source worktree is clean. All 38 accumulated source commits are published
on codex/steim-initial-difference in [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174);
its remote head matches the tested commit and GitHub reports it mergeable.
Hosted checks are queued/running at publication; no hosted pass is claimed.
Source and evidence repositories retain their existing private visibility;
no merge or raw-corpus publication occurred.

cargo xtask ci exits 0: 1,969 nextest cases, one doctest, 386 selected locked
Python cases / one registered-schema test deselected, 23 immutable-v1/30 current-v2
libmseed 3.5.4 cases and 43,785 deterministic parser cases. Formatting, strict
Clippy/Rustdoc, dependency policy, Python lint/types and repository lints pass.
Platform: Windows x86_64 MSVC, Rust 1.97.0, one test worker.
Log: target/validation/physical-station-precision-final-ci-20261006.log;
SHA-256 d11d518510563a898204a46ba0315f629a77f813ca30bd8a3c183a64e7ef8dc9.

Completion assessment exits 1 as expected: 97 total / 96 required,
21 implemented / 29 partial / 46 not implemented / 1 superseded,
zero invalid/stale rows, software_complete=false, operationally_qualified=false.
Assessment SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.

The final-candidate binding links exact committed source/input/contract hashes,
all terminal natural/reference results, original frozen baselines, focused logs
(including the failed fixture attempt), aggregate, assessment and this report.
These local Windows checks supply no independent, protected, prospective,
supported-platform, warning/opportunity or operational qualification.

Next audit the complete physical /5 consuming scope against planning/10's time,
units/response, state, prefix/packetization/station-order and failure-atomicity
criteria; add only regressions for concrete remaining gaps before declaring a
scoped Gate A. Existing source inspection identifies the physical adapter's
configuration digest as incomplete (it currently binds P thresholds and
polarization span, omitting refinement/S thresholds/bounds); that provenance
boundary needs a regression and versioned correction in the next increment.
SC-WN-01 and SC-SP-01 remain partial; human/adjudicated detector evaluation and
broader physical/live qualification remain separate. All 96 required criteria
remain in the active campaign. Automated protective action stays disabled.
