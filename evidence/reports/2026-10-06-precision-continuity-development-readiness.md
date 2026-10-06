# Admitted precision continuity in development readiness — 2026-10-06

## Defect and bounded correction

The [compact physical export](2026-10-06-compact-physical-continuous-development-export.md)
retained the original DJJ fifteen-minute block, but its readiness calculation
split 899 inside windows at 44 reported phase seams of +/-2,000 ns. It counted
45 comparison segments and 14,900 remaining samples under the unchanged edge
rule, below the 30,000 floor. That negative /3 result remains unchanged.

[ADR-0036](../../decisions/0036-component-window-timing-and-processing-basis.md)
retains raw representational residuals and permits the sum of the selected and
observed timestamp quanta plus one nanosecond of duration rounding, strictly
below half a sample period. [ADR-0039](../../decisions/0039-station-local-integer-resampling-preserves-the-admitted-instrument-phase.md)
explicitly continues the admitted semantic sample sequence across precision-
bounded reported phase changes. Requiring exact reported UTC adjacency in the
readiness counter contradicted that existing continuity contract. The counter
could restart its edge guard while the admitted three-component DSP state
continued without a reset.

Explicit physical development configuration/runner/result /4 retains /3 compact
encoding and the same CompleteAnchorV4 production values. Only readiness
segmentation selects admitted_precision_continuity_v2. It requires consecutive
window ordinals, all three upstream resampling inputs continuous, no reset or
first-observed state, unchanged positive input period and target period, exact
one-second window spans and positive retained timestamp quanta. The absolute
reported seam residual must be no greater than the adjacent quanta plus one
nanosecond and strictly below half the input period. Missing evidence, arithmetic
overflow and unsupported seams split the segment. No tolerance can override an
upstream reset or sample-index ambiguity.

Every sample keeps its original reported timestamp, unit, value, basis, delay
and validity. Segment guards still use the original first-window start and
last-window end, including their reported phases. The formula remains
ceil(0.05 * segment duration) + 60 seconds on both ends; the floor remains
30,000. No timestamp snapping, interpolation, added valid samples, omitted
invalid samples, coefficient/response change or detector threshold adjustment
occurs. /1-/3 and registered/count modes retain exact reported-time segmentation
and existing readers/bytes. The public offline reader adds /4 compact support.
This fixes a development counter under accepted contracts; no new ADR or
protected-evaluation criterion is introduced.

## Checks and exact natural evidence

Two new Rust segmentation regressions pass. Alternating admitted 2-microsecond
phases retain one segment with unchanged guards; degraded eligibility and valid
suffix masks still exclude their samples. Ten authored seam faults exercise
reset, missing continuity, first observation, skipped index, input/target rate
change, absent/overflowing quantum, over-bound residual and invalid span. A
coarse-time half-period ambiguity is also rejected. The legacy eligible-valid-
interior counter regression passes. Five focused exporter tests pass, including
the complete scope/lineage/no-clobber fixture for /1-/4. Ten Python reader tests
pass with strict formatting/lint/types. These are component/synthetic checks.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/precision-continuity-development-20261006.
Reuse is limited to the original 2017-03-14 17:08–17:23 UTC DJJ development block,
five original SCEDC objects and recorded request/receipt under
scedc-aws-direct-grant/2026-08-16. There is no acquisition, protected access,
human labelling or redistribution. Plans pin scripts, source/input/contract
hashes, exact argv and an exclusive binary copy before execution. Thirteen
source files, eight original planned inputs and ADR-0036/0039 remain unchanged
afterward. Three serial runs retain 300-second deadlines and the 128 MiB cap.

The /3 control exits 0 and reproduces all 100,880,804 bytes of the previous
artifact. /4 and its repeat exit 0 with byte-identical 100,880,864-byte outputs.
All 906 reconstructed frames and 4,343,518 compared f64 values match the control
by bits. Shared bases, metadata, raw/scalar records, slices, units, timestamps,
validity, unavailable states, replay clocks and all non-counter readiness
fields remain exact. Five partial-boundary resampling refusals remain explicit.
These comparisons count repeated nested values, not unique continuous exposure.

The previous independent ObsPy/SciPy raw/scalar, correction, resampling,
orientation and transfer evidence applies to these exactly retained arrays and
timestamps; no new scientific filter result is inferred from the counter.
An independent offline calculation follows declared upstream continuity and
precision evidence, then enumerates every original valid sample timestamp inside
the unchanged half-open UTC edge interiors. It reproduces both profiles exactly:

| Profile | Segments | Valid upper bound | Edge excluded | Remaining | 30,000 floor |
| --- | --- | --- | --- | --- | --- |
| /3 exact reported-time | 45 | 43,468 | 28,568 | 14,900 | fail |
| /4 admitted precision continuity | 1 | 43,468 | 9,018 | 34,450 | pass |

The engineering readiness floor now passes for this exact block. Full physical/
vector Gate A remains open pending consumed-path prefix, packetization,
gap/restart and station-order qualification. The existing counts /3 Gate A scope
is unchanged; C1 is not run and Gate B is not assessed. All 93 detector candidates
remain unreviewed; no detector/picker selection or accuracy claim follows.

Evidence class: historical natural-record/component checking. Source-header
times and their precision lineage are preserved. Source-clock accuracy,
observed transport arrival, qualified UTC latency and warning opportunity remain
unqualified; processing clocks and record-end availability remain synthetic.
The phase seams establish no physical clock truth or provider gap cause. No
public-use, operational qualification or protective action is enabled.

## Integrated candidate and artifacts

Parent source: 814b1ed1d3f94056bee35828a832ff3792c30f3f.
Candidate tree: 84da6d5c733a89db288d7f79e019c0ba4d421472.
Committed source: 3dbbc56710e291c85adfa9a5448eb3652b16b305.
Source worktree is clean; no push or merge occurred.

Final cargo xtask ci exits 0: 1,935 nextest tests, one doctest, 385 selected
locked Python tests / one schema-dependent test deselected, 23 immutable-v1 /
30 current-v2 libmseed 3.5.4 cases and 43,785 deterministic parser cases.
Formatting, strict Clippy/Rustdoc, dependency policy, Python lint/types and
repository lints pass. Platform: Windows x86_64 MSVC, Rust 1.97.0, one nextest
worker. Log: target/validation/precision-continuity-final-ci-20261006.log;
SHA-256 746a6357be2760914d0b828e8a4ada7b1ff16bfd9c10d471696927bea25dffd0.

Fresh completion assessment remains 97 total / 96 required rows: 21 implemented,
29 partial, 46 not implemented, one superseded and zero invalid/stale.
software_complete is false; exit 1 is expected for the incomplete roadmap.
Assessment: target/validation/precision-continuity-completion-status-20261006.json;
SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.
Private final-candidate.json binds the terminal aggregate, committed tree,
assessment, canonical report and exact development artifact hashes.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan.json | 233393ab39f8a9997a806b20bc5c45a1c5ba659a8f4b143987274a1d634073bf |
| configuration-v4.json | 0801e643f951599d8ca57c0c4d1f8342840112cc271f8cc882015c28bceb0db9 |
| legacy-v3.json | ac307d7b57e6934be076c6a5c7573351ee7a6de4f5cea886e9075269f286c875 |
| admitted-v4.json | a27da6424e19129729865add00dedc0e6c10df5991f6eb74e5badb5d0e61754a |
| admitted-v4-repeat.json | a27da6424e19129729865add00dedc0e6c10df5991f6eb74e5badb5d0e61754a |
| counter-plan.json | 4490e69700c1555c313f1696117249c08e1a9ea4d6d18fdb589af37f69512d49 |
| counter-result.json | 9726e760dfb74a7ca0f1cef764db45d027fe297ec68b77a4e1dab294854f4c83 |

Next qualify the exact consumed /4 response/resampling/orientation path's prefix,
packetization, gap/restart and station-order behavior against retained natural
records. Keep this floor result separate from full Gate A and from detector/
picker evidence. SC-WN-01/SC-SP-01 remain partial; software completion is false.
