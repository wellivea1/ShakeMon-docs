# Complete-anchor product invariants and natural gap — 2026-10-06

## Concrete validation gap and source changes

The [admitted-continuity counter](2026-10-06-precision-continuity-development-readiness.md)
cleared the original block's unchanged readiness floor, but existing whole-product
invariance tests selected the legacy response profile. CompleteAnchorV4's earlier
odd-root checks stopped at response correction. This increment adds five
whole-product regressions for the opt-in 0.03 Hz, two-zero/five-pole response.
Production algorithms, defaults, configurations and released formats are unchanged.

The tests reuse the existing authored odd-root/digital-FIR response fixture and
declare three orthogonal channel directions. Streams run for 40–90 seconds so
comparisons reach valid output after the unchanged 3,000-input-sample warmup.
They compare corrected and resampled f64 bits, units, output timestamps and
validity, plus canonical three-axis bits and validity. Non-vacuity controls prove
that the legacy profile refuses this anchor and that uninterrupted state differs
from gap/restart state.

| New regression | Evidence |
| --- | --- |
| Packetization | Four complete/split/irregular plans preserve exact product values/times/masks through the actual coverage-watermark wrapper. |
| Station order/interleaving | Two distinct station signals, both interleaving orders, match isolated product runs exactly. |
| Prefix | A 40-second prefix matches the same portion of a longer run and contains post-warmup valid samples. |
| Gap | Every product stage exposes a reset; the tail matches fresh state and differs from a continuous control. |
| Cold restart | Drop the first pipeline, retain the processing clock, construct a new pipeline, and reproduce fresh values/masks with startup invalidity. |

All five pass. The initial longer fixtures exceeded the existing pending cap
under a one-nanosecond-per-record clock. A logged fixture correction schedules
synthetic complete records by end availability without increasing any bound.
The irregular packetization then exposed the known deadline-only distinction:
a partial record can expire before its remaining samples exist. The test uses
the actual [ADR-0041 coverage-watermark wrapper](../../decisions/0041-coverage-watermark-replay-separates-scientific-completeness-from-recordization-latency.md),
which owns this development path. No deadline is enlarged or declared passed.
These are class-5 authored engineering tests, including when fixture bytes use
the historical archive adapter; they are not natural or observed-latency evidence.

## Retained natural checks

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/complete-anchor-product-qualification-20261006.
Five original SCEDC objects and recorded request/receipt are reused under
scedc-aws-direct-grant/2026-08-16 and their exposed development role. No new
acquisition, protected access, human labelling or redistribution occurs.
Plans precede execution and pin scripts, thirteen source files, eight original
planned inputs, contracts, configurations, exact argv and an exclusive binary
copy. Four serial runs retain 300-second deadlines and the 128 MiB output cap.
Source/input/contract hashes remain unchanged afterward.

The 2017-03-14 17:08–17:23 UTC control reproduces the prior /4 artifact byte for
byte: 100,880,864 bytes. The first 120 seconds export in 13,806,484 bytes.
All 119 fully-inside prefix frames match the longer run exactly after removing
only the declared interval ID. The comparison includes all clocks, lineage,
units, validity and unavailable states and 533,484 f64 values by bits.
Whole-record padding stays outside the comparison; no later input revises the
retained prefix. The original block still retains 34,450 samples under the
unchanged guards and 30,000 floor.

The second context is the original recorded 21:13–21:23 UTC natural-gap window,
selected previously without amplitude-based selection. An independent fixed-
header/Blockette 1001 inventory retains actual times, time-correction flags and
microsecond offsets. Reported phases are 8,393,000/8,394,000 ns; their explicit
8,393,500 ns registration midpoint has 500 ns residuals within the existing
one-microsecond allowance. No raw timestamp or timing tolerance changes.

| Stream | Last pre-gap end UTC | Next start UTC | Header gap |
| --- | --- | --- | --- |
| HHE | 21:17:48.098394 | 21:17:48.968393 | 0.869999 s |
| HHN | 21:17:45.848393 | 21:17:48.968393 | 3.120000 s |
| HHZ | 21:17:46.598393 | 21:17:48.968393 | 2.370000 s |

Gap runs and repeat exit 0 with identical 66,775,457-byte outputs. They retain
406 records, three epochs, 180,918 raw/scalar samples and 607 frames including
whole-record padding. Inside the registered context, 595 frames are available
and four are unavailable, with three proven gap observations and four gap-
affected decisions. The canonical gap stays empty; partial samples and source
slices remain retained without fabricating an axis. Missing state and processing-
basis resets are exposed exactly as recorded, not relabelled as a guessed cause.

ObsPy independently checks every record's raw values, timestamp, rate and scalar
sensitivity. The unchanged NumPy/SciPy reference checks correction, decimation,
independent in-epoch orientation and transfer, clearing reference state on each
declared reset/unavailability. All 180,839 corrected, 90,200 resampled and 89,550
canonical scalar values meet the existing 1e-12 absolute plus 1e-9 relative
tolerance. Maximum absolute differences are 1.1452322939395397e-14,
3.3881317890172014e-21 and 1.2176098616780567e-21. Nine resampling rows retain
record_span_off_input_grid; one correction and corresponding resampling row
retain processing-basis unavailability. The existing invalid CI URI warning
remains the only reference warning.

Independent /4 readiness calculation also matches: six segments, 26,736 valid
upper-bound vectors, 12,086 edge-excluded and 14,650 remaining. This short gap
context alone does not pass the unchanged 30,000 floor; it is a gap diagnostic,
not a substituted exposure block.

The private gap-review.png is rendered with Matplotlib from original record
times/counts, canonical output and retained masks. Automated visual inspection
confirms raw empty gaps, four unavailable windows and a visible post-reset
transient that remains excluded by warmup. NaNs are plot separators only and
never scientific input. This is implementer engineering inspection, not human
phase/adjudication review. No seismic labels are created.

## Scope, integrated candidate and remaining work

Evidence classes: authored component/fault tests and historical natural-record
checking. Source-header times and precision remain visible; physical clock
accuracy, observed arrival, UTC latency and warning opportunity remain
unqualified. Processing clocks and record-end availability are synthetic.
The natural gap cause is unknown. No detector/picker selection, accuracy,
protected trial, operational qualification or protective action follows.
Counts /3 Gate A keeps its existing scope; C1 is not run and Gate B not assessed.
The 93 candidates remain unreviewed.

Parent source: 3dbbc56710e291c85adfa9a5448eb3652b16b305.
Committed source: 828e5c5270c39da5041fcfbf2ffec71f5e887011.
Tested/committed tree: aebcf5860d264dad836310f86f80686459114b23.
Both source changes are test-only; source worktree is clean. No push/merge occurred.

Final cargo xtask ci exits 0: 1,940 nextest tests, one doctest, 385 selected locked
Python tests / one schema-dependent test deselected, 23 immutable-v1 / 30 current-v2
libmseed 3.5.4 cases and 43,785 deterministic parser cases. Formatting, strict
Clippy/Rustdoc, dependency policy, Python lint/types and repository lints pass.
Platform: Windows x86_64 MSVC, Rust 1.97.0, one nextest worker.
Log: target/validation/complete-anchor-product-final-ci-20261006.log; SHA-256
05e5e2d7622e901ce0cdded3cf7ee8a4b62323d09bdc355be0b73608a205408f.

Fresh completion assessment exits 1 as expected: 97 total / 96 required rows,
21 implemented, 29 partial, 46 not implemented, one superseded and zero
invalid/stale. Software completion and operational qualification remain false.
Assessment: target/validation/complete-anchor-product-completion-status-20261006.json;
SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.
Private final-candidate.json binds this final report, the clean committed source
tree, terminal aggregate and assessment, and every listed execution/check artifact.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan.json | d76164bdfe49e0cbede74af427de1aedb3108df727a66ca2d87ba97c256f1759 |
| header-result.json | 99a6a66fffe98db0cd4c794e5b8c644779cb0762a29c9411837bab96b353d875 |
| prefix.json | d11f012e5fee770c33de4bc2564a51c2734fb8292491216a647b138021da9ed4 |
| prefix-result.json | c6f73bfe45a16b2175631f7de5de00fcf0ecd512db2551cfa61347e2de08f175 |
| gap.json / gap-repeat.json | 1915f81ad1ee339749b8aaac71da2e71236096840098ceca99fe7e194615eec6 |
| reference-result.json | 50b719d5064511cc6f187148e2b22e370ce82480738b1575796886a57eb5b755 |
| gap-review.png | a208a2d712e40c8cea254bb5390d844c036b3d62a639f4500ee5b7f2ac627f44 |
| gap-review-result.json | 07449ce444d595fd8196058e1e0995ef8d07f304cde0bd36532e8f0daadfa5cc |

Full physical Gate A remains insufficient evidence. Next audit exact-mode bounded
failure/recovery and retained natural multi-station behavior before a scoped
physical qualification verdict. SC-WN-01/SC-SP-01 remain partial; software
completion is false. Human/adjudicated labels remain an external dependency.
