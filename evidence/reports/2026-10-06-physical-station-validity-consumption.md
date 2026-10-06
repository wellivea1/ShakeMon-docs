# Physical station validity consumption — 2026-10-06

## Result and correction to the prior inspection

The physical StationProcessor now consumes only the canonical validity
intersection. Entirely invalid frames do not feed detector, covariance, energy
or refinement state; an invalid interval clears existing history and pending
candidates. A partial valid suffix starts at its actual source-grid time.
Two consequential regressions and retained natural consumption checks pass.
Full physical/vector Gate A remains **insufficient evidence** because the
consumer still resets at admitted timestamp-precision jitter, diagnosed below.

The [previous inspection](2026-10-06-compensated-product-invariants-and-natural-gap.md)
incorrectly said candidate timing was absent. build_candidate initializes None,
but observe finalizes candidates with Some(StationProcessingTiming) before
returning them. This already existed in parent d221dd0 and is verified by the
existing lineage/timing test. This increment does not fix or change that
finalization. The previous frozen report/binding remains intact; this report
corrects the source interpretation and current STATUS/matrix/cursor.

## Consequential defect and implementation

The new authored end-to-end test drives real miniSEED admission, metadata,
correction /5, resampling and orientation into an interchangeable recording
detector probe. It fails on the parent: the first entirely invalid canonical
frame reaches the detector and emits the probe's candidate. This is class-5
engineering evidence of invalid consumption, not a measured seismic false pick.
The failed log is physical-station-validity-before-fix-20261006.log under
target/validation; it remains unchanged.

The Rust fix applies the same valid-suffix rule already used by the qualified
count adapter. It checks the mask/count and exact integer target-grid offset,
skips the invalid prefix, and initializes sample zero at that suffix's UTC.
No resampler or frequency-dependent IIR delay is subtracted or fitted.
An invalid prefix after valid history or an entirely invalid frame clears
detector, refinement, covariance, energy, arrival history and pending candidates.
An entirely invalid startup frame creates no detector state. Existing canonical
unavailability remains distinct. A contradictory mask/grid is refused.

Processor identity becomes eew-station/frame-to-pick/2 and statistics /2 records
invalid values skipped and frames with no valid canonical samples. Observed
sample counts mean values actually consumed. Candidate pipeline lineage and
configuration identity name the new adapter generation. Neutral station-product
schemas/readers /1–/3, qualified count /3, all raw/capture/ledger formats and
earlier immutable results remain unchanged. No scientific threshold changes.

| Regression | Evidence |
| --- | --- |
| Startup and partial suffix | Wholly invalid frames emit no products and consume zero values; exact valid vertical bits match upstream masks. First sample/crossing/latest UTC equals the actual first valid target-grid point. Finalized processing timing validates. |
| Recovery | Both a wholly invalid interval and a partial invalid prefix discard an actually pending candidate and restart detector history. Consumed bits, all candidate fields except deliberately different reset provenance, pending count and picks match a cold valid-suffix control. |

Existing station candidate/pick, timing, packetization, station isolation,
envelope and qualified-count checks remain. The initial focused package run
passes 23 cases; the final regression subset passes three cases including the
existing unavailable-frame check. Full aggregate evidence follows below.

Two logged test-fixture corrections keep the recovery comparison non-vacuous:
the original default refinement wait completed its candidate inside one frame,
so the authored fixture declares a three-second wait; the recovered candidate
correctly names invalid_canonical_samples while a cold owner names first_frame,
so that exact expected provenance difference is retained. Neither changes
production parameters, inputs, masks, clock comparisons or scientific criteria.

## Bounded retained natural consumption check

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-station-validity-development-20261006.
Reuse remains under scedc-aws-direct-grant/2026-08-16 and the recorded exposed
development role. There is no provider contact, acquisition, protected access,
redistribution, human label, seismic classification or operational activation.
Plans precede execution and pin source, contracts, original inputs, configurations,
binary, scripts and exact argv; hashes remain unchanged before/after all runs.

The new event-rich-physical-station-input-development-check mode reuses the
existing exporter and its real coverage-watermark production execution. A
development-only dependency joins eew-station to this example; the production
eew-core dependency graph remains unchanged. The mode retains original request,
receipt, role, no-clobber, phase, object/record, two-interval and 128 MiB limits.
It wraps the exact /5 export with real StationProcessor /2 consumption diagnostics.
Its recording probe emits no candidates/picks and learns no noise state.
An independent Python check hashes actual canonical valid vertical suffixes,
verifies every frame's consumption count and all invalid/loss counters, and
compares every original producer field/type/content and f64 bit with no exclusions.
This validates the mask handoff, not seismic detection or picking accuracy.

Both existing /5 export and new-mode authored checks pass under profile ci in
22.110/23.458 seconds, below the unchanged 60-second limit. New-mode checks
cover positive validity/non-vacuity, protected-role refusal, configuration hash
refusal, no-clobber and retained product ownership/claim limits. The configured
full aggregate omits examples; these focused checks provide its example evidence.

| Original context | Frames incl. padding | Valid vertical values consumed | Invalid values skipped | No-valid frames |
| --- | ---: | ---: | ---: | ---: |
| DJJ 2017-03-14 17:08–17:23 | 906 | 43,568 | 1,532 | 30 |
| DJJ retained 21:13–21:23 gap | 607 | 26,786 | 3,064 | 60 |
| GSC/PASC original midnight two minutes | 245 | 8,536 | 3,064 | 60 |

GSC contributes 4,218 valid vectors and PASC 4,318. The natural checks retain
original phases, metadata epochs, six first-boundary barriers, masks, source
times, units, guards and floors. Counts include whole-record padding and are
not substituted exposure. The original DJJ block still retains 34,450 after
unchanged guards; the short gap diagnostic still fails with 14,650 versus
30,000. The two-minute isolation context does not replace fifteen-minute exposure.

Three new check runs exit 0 in 119.058/127.284/115.145 seconds and remain below
128 MiB. Embedded /5 producers match their exact frozen baselines through
2,608,879 f64 bit comparisons and every other field, including clocks. The
standalone producer control exits 0 in 87.187 seconds and remains byte-identical:
100,881,120 bytes, SHA-256 a943dde07b90ebf262c0286848983d417d6b41c1330d12da382abd843a0a834a.
These are local engineering execution durations, not EEW latency measurements.
Prior independent producer numerical/transfer evidence remains bound unchanged.

The first offline wrapper failed because consumer group diagnostics serialize
the metadata snapshot hash as 32 bytes, while the existing producer uses hex.
A fresh v2 wrapper verifies the exact byte length/range and converts that one
field losslessly before comparing its identity. The failed plan/script/log
remains; producer comparisons, all other fields, bit criteria, clocks, context,
masks, bounds and floors remain unchanged. No production rewrite is needed.

## Remaining consumer precision defect

Actual reset dispositions include 44 timestamp discontinuities in the original
DJJ block and 12 in its gap context; GSC/PASC has none. The independent precision
diagnostic reproduces all 56. Every discrepant boundary has consecutive windows,
the same target rate, positive recorded quanta, full valid suffix and upstream
continuous resampling state. Every delta is within previous quantum + current
quantum + 1 ns and less than half a target sample. No timestamp is changed and
no allowance is fitted or widened. The station consumer compares reported UTC
exactly, while its producer already retains admitted integer continuity.

These extra resets can discard detector/refinement history. The recording probe
does not measure that effect on real picks. Full physical Gate A cannot pass
for this handoff yet. Next add a regression and versioned precision-aware
continuity at the physical station consumer, preserving real gaps, source times,
rate/metadata changes and all prior evidence. Human/adjudicated detector labels
remain a separate external dependency; protected selection remains behind Gate B.

## Final candidate, checks and evidence boundary

Parent source: d221dd02db81fbc15b330124149fadd3f5cf4b17.
Final source commit: 12478be9848374058679c2c41bc59a3c7cc84815.
Tested/committed tree: d23bf41276e46da25de9d6df7f0f808addb76fc0.
Source is clean after commit; no push/merge occurs. The final binding verifies
the exact source/input/contract hashes used by natural runs, unchanged retained
results, terminal executions/references, failed attempts, report and checks.

cargo xtask ci exits 0: 1,964 nextest cases, one doctest, 386 selected locked
Python cases / one registered-schema test deselected, 23 immutable-v1/30 current-v2
libmseed 3.5.4 cases and 43,785 deterministic parser cases. Formatting, strict
Clippy/Rustdoc, dependency policy, Python lint/types and repository lints pass.
Windows x86_64 MSVC / Rust 1.97.0, one nextest worker. Log:
target/validation/physical-station-validity-final-ci-20261006.log; SHA-256
d0890f448d29b08c3ee0e4935d6bc2c30c5202a39b939db365ba757b24b6a907.

Fresh completion assessment exits 1 as expected: 97 total / 96 required,
21 implemented, 29 partial, 46 not implemented, one superseded and zero invalid/stale;
software complete and operationally qualified remain false.
Assessment: target/validation/physical-station-validity-completion-status-20261006.json;
SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.
Private final-candidate.json owns the final source/tree, report, terminal
aggregate/assessment and all execution/reference/diagnostic artifacts.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan.json | 3bdc89b3b2416a94027e972d34a44f7375137652f30412ead66373938f7b1f35 |
| djj-consumer.json | 2a01791d31f0d12a9a68cae01e73118d41ee7ba44f286ab88a075f67f3f6087d |
| gap-consumer.json | f222a52ac5a060e91c89a56329eed2ba2ab6f9185d35b8a8a4445d900a2f4911 |
| multistation-consumer.json | 6ee39207c963a82bdf19130506072a6dca0e451c220aed321f3e3fc2e3a80722 |
| reference-plan-v2.json | 9af40eb952f300a31c1c19c75d9f06f80e9d1501ca7b076af259f540bed7a5c6 |
| reference-result-v2.json | 39b5977efd01e47210b6717fd70945a476822920e1e8725bd519973ce92d1d8c |
| precision-plan.json | 069e8662692909c28f9cbe3f080c1c1e855982cf7b9cc8916d5b49f0a5401526 |
| precision-result.json | 148a1e6ed1a52d9aa7b4c5e3b0ef05f71e0d2e68e82e3d825e623e65d83719cd |

Evidence is authored component/fault checking and historical scientific replay
of exposed development inputs. Source-header time/precision remains visible;
source clock accuracy is unknown. Processing/record-end availability is synthetic;
the consumer probe uses upstream preprocessing completion with zero synthetic
handoff/compute time. No observed UTC/latency, warning opportunity, human/blinded
or independent review, seismic accuracy, protected selection, operational
qualification or protective action is established. Scoped count /3 Gate A
remains unchanged; C1 is not run, Gate B is not assessed, and all 93 candidates
remain unreviewed. The full 96-criterion campaign remains active.
