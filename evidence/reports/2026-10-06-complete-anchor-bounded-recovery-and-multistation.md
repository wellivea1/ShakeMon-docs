# Complete-anchor bounded recovery and natural multi-station checks — 2026-10-06

## Concrete gap and implementation

The [prior whole-product check](2026-10-06-complete-anchor-product-invariants-and-natural-gap.md)
left exact-mode bounded failure/recovery and retained natural station isolation
open. This increment exercises those paths without changing scientific
algorithms, production bounds, deadlines, response admission, or warmup.

Seven new CompleteAnchorV4 product cases reuse the existing authored 0.03 Hz,
two-zero/five-pole plus digital-FIR fixture. Streams reach valid output after
3,000 input samples; comparisons include corrected/resampled/canonical bits,
units, source/output times, validity and explicit unavailable states.

| Case | Required behavior |
| --- | --- |
| Duplicate during running state | Actual duplicate disposition, no poisoning, unchanged later values/masks. |
| Unseen late interval | Actual late dispositions after closure; the missing interval remains a discontinuity and later recovered values/masks remain unchanged. |
| Assembly group capacity | The second station is refused after the first has valid output. |
| Health stream capacity | Partial second-station insertion rolls back to three tracked streams. |
| Correction stream capacity | Partial second-station insertion rolls back to three tracked streams. |
| Resampling stream capacity | Partial second-station insertion rolls back to three tracked streams. |
| Coherence group capacity | One tracked group remains after the second valid station exceeds capacity. |

Each hard case proves the exact typed error, one hard failure, poisoning of
ingest/advance/finish, and frozen statistics after attempted reuse. The owner is
discarded. Replaying retained input with the original declared bounded fixture
configuration reproduces fresh values/masks and valid post-warmup output.
This follows the existing composition's fail-closed/discard-and-replay contract;
upstream partial advancement is not exposed as a resumable checkpoint.

The physical development exporter previously always selected ordinal station
order. Its optional final declared run ID now reuses the configuration's exact
isolated/combined run list through the same production pipeline. Unknown IDs
fail before payload admission/output. Omission preserves the original run and
released /1–/4 layouts. Five authored exporter cases check the two isolated
runs, both combined orders and undeclared refusal. Existing generation/claim,
lineage, ownership, tampering, protected-role and no-clobber checks remain.

Engineering fixture corrections are retained in validation logs: use the typed
pipeline error inside the existing boxed helper, and require an exposed reset
after an entirely absent interval rather than inventing a pending empty frame
in deadline mode. Strict Clippy's matches form is applied. The first grouped
capacity case passed focused default-profile testing in 64.825 seconds but
exceeded CI's unchanged 60-second limit. That known-failed aggregate was stopped.
The grouped exporter check took 407.572 seconds under the default profile.
Both groups are split into individually bounded cases with their assertions
preserved; no timeout or production limit is increased.
The existing four-generation compatibility group also exceeds CI's limit;
splitting it by generation retains every original assertion. Five capacity and
five run-selection cases pass under profile ci (10.311–20.233 seconds for the
nontrivial cases; undeclared refusal 0.430 seconds). All four compatibility
generations pass separately (32.167/32.186/21.040/20.887 seconds). These are
engineering runtimes, not scientific latency measurements.

## Retained natural context and integrity

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/complete-anchor-recovery-multistation-development-20261006.
The original EXP-0008 request declares GSC/PASC as development on the selected
day; the original acquisition receipt binds all objects. Reuse remains under
scedc-aws-direct-grant/2026-08-16. No provider contact, new acquisition, protected
access, human labels or redistribution occurs. Original/frozen results remain
unchanged. Plans pin source, contracts, original inputs, configuration, copied
binary and argv; each serial run retains a 300-second deadline and 128 MiB cap.

The natural comparison uses 2017-01-10 00:00–00:02 UTC, the first 120 seconds of
the original first GSC/PASC development interval, selected for bounded engineering
diagnosis without amplitude/phase-label selection. Both stations keep their
original 8,393,000 ns phase configuration. This short context does not replace
the original fifteen-minute exposure floor or establish a readiness verdict.

Independent header inventory finds six ordinal-zero records at 8,300,000 ns,
all with Blockette 1001, followed by finer reported phases. The private header
helper initially assumed every selected record met the original phase allowance;
that assertion fails and is retained. Its explicit interior/midpoint diagnostics
are also retained but are not the comparison input. The first exporter run
exits 0: phase-mismatch barriers and unavailable windows are runtime dispositions,
not process refusal. The private runner's incorrect refusal expectation is
logged and repaired in version 2. The original context and phase remain intact.

The combined plan contains 174 records; six phase-mismatch barriers account for
the omitted ordinal-zero inputs and 168 records enter component assembly.
The retained header inventory, immutable objects, plan and frontier/barrier
summaries keep this boundary visible. No raw time is altered and no precision
allowance is relaxed. Barrier cause is a declared grid mismatch, not a claim
about the physical cause or accuracy of the provider clock.

| Declared run | Output bytes | SHA-256 |
| --- | ---: | --- |
| GSC isolated | 12,963,838 | 824972ae87dfe38ddc00b89eaeaed2af7496e86bf2545bccdbc149e1a5de9151 |
| PASC isolated | 13,465,694 | 1d8871282440e8f243cfc70552a5d501ce4786abf325a0e8e763cd47e3e9f760 |
| GSC then PASC, retained midnight-negative.json control | 26,422,464 | 5fc0494c9faba823103ec7900ca9edfed1f56c5cb195c3a974a1a6b18e74c8d7 |
| PASC then GSC | 26,422,464 | 1b87745d39906eff55c51f9451dd08977eb3ec5bd7787eca93a22deb4e65f681 |

Every natural run exits 0. Each station's expanded frames match its isolated
run under both combined orders: all keys/types, source/output sample times,
lineage, units, bases, continuity, eligibility, validity and unavailable states,
including 2,234,728 f64 comparisons by bits. Original exported records match
without exclusions. Only the eight enumerated injected processing/observation
clock fields are excluded from frame comparison; all remain in the artifacts.
The comparison count includes repeated runs, bases and records; it is not unique
continuous exposure.

GSC retains 124 frames, nine unavailable, acceleration units and 4,218 valid
canonical samples. PASC retains 121 frames, four unavailable, velocity units
and 4,318 valid canonical samples. Counts include whole-record padding. The
states and positive validity make the isolation comparison non-vacuous.

ObsPy independently decodes all 168 retained owners / 71,277 raw and scalar
samples, verifies exact values/times/native rates and sensitivity division by
bits. Directions are independently read at actual in-epoch source times;
NumPy solve checks all 34,800 available canonical scalar values against the
existing 1e-12 absolute plus 1e-9 relative tolerance. Maximum absolute orientation
difference is 1.0408340855860843e-17. The only reader warning is the existing
invalid network URI "CI". Corrected/resampled filters for these two natural
stations are not independently validated by this check.

A separate extension of the unchanged DJJ NumPy/SciPy filter reference retains
the same array, rational-transfer, FIR-coefficient and transfer criteria. Two
logged helper corrections use the actual typed unit and retain PASC's stable
non-origin inverse poles. The reference then fails the existing FIR-coefficient
criterion for FDSN:CI_GSC__H_N_N: maximum difference 2.2290646578548845e-08 versus
1e-08 allowed, 33 taps, ridge 2^-24, Gram condition number 46,688,544.4220469.
Rational-transfer maximum difference is 3.679508410783275e-13. The pinned
filter-reference-plan-v4.json and coefficient diagnostic retain both coefficient
vectors. No threshold is relaxed. Full natural corrected/resampled comparison
does not complete; the result requires reference/design numerical diagnosis,
not an inferred production defect or a passed physical gate.

Two private Matplotlib figures include the original selected raw records,
canonical axes and masks, including the first-boundary input. Implementer
automated visual inspection confirms visible unavailable regions and excluded
startup transients; no onset, P/S, quiet/noisy or event labels are authored.
The render helper's canonical validity field lookup was repaired in version 2
after numerical assertions had completed. Original plan/log and criteria remain.

## Candidate, evidence class and remaining work

Authored fault/product cases are class-5 engineering evidence. Natural checks
are historical scientific replay without observed latency. Source-header UTC
and declared precision remain visible; physical clock accuracy is unknown.
Processing/availability clocks are synthetic. No warning, detector/picker
accuracy, protected comparison, human/independent review or operational
qualification is established. Scoped count /3 Gate A is unchanged; C1 is not
run, Gate B not assessed, and all 93 review candidates remain unreviewed.

Source commits are 03ff697656c89242722f2871edfa4882000e2674 (behavior and cases)
and f9ce6f1340f47bea2fbdc3404a6dae2c21d8cb1b (bounded test split).
Final source tree: 7b29775268e7f421fb5145459ad7b903e9b51b9a. The natural-run
source pins differ only in the two test modules; the event-rich production
prefix matches exactly after newline normalization. Other pinned source and
contracts remain unchanged. The private final-candidate binding retains both
the natural production source base and final tested tree.

| Private result/plan | SHA-256 |
| --- | --- |
| execution-plan-v2.json | d51253336d09b643ab94fda040ce6a76aa099d27cef8baf738a63ded1f99e821 |
| header-result-v2.json | 1ba41341628c1f2a5fd5f7eeddade4da4741a918091d5268e097a25ef4aa3e0a |
| comparison-plan.json | 4ddbaa4661d6965eabefe95729d893baaffc755bf3ad9a0727a206ac44dfc8f6 |
| comparison-result.json | d02c1b4a954c1b917da37d4ec4d1d509b9d4b0e0104f416a7d3ff104520a6b3e |
| natural-check-plan-v2.json | 5b482882e4debe2bf5d97794269222b6357c3bbb8f0edd13924789dbae1641b8 |
| natural-check-result-v2.json | 72cfb1e81fcf4eba2d6d3a72b051df90739cca8706e6e6ccccb7f5a42343192a |
| filter-reference-plan-v4.json | 811c078267e78bebe1ffa17d611c807dd2ec0568f3f92b42b9a655c64d9d63e8 |
| filter-reference-coefficient-diagnostic.json | 562fc2a417b1603a034c211e842c3d65eda53b646fbf97113a31e3322e300c00 |

Final cargo xtask ci exits 0 on the committed tree: 1,947 nextest tests, one
doctest, 385 selected locked Python tests / one schema-dependent test deselected,
23 immutable-v1 and 30 current-v2 libmseed 3.5.4 cases, and 43,785 deterministic
parser cases. Formatting, strict Clippy/Rustdoc, dependency policy, Python
lint/types and repository lints pass. Platform: Windows x86_64 MSVC, Rust 1.97.0,
one nextest worker. Log: target/validation/complete-anchor-recovery-final-ci-v2-20261006.log;
SHA-256 95171d7ba7888a9361ac660d9a27dfb69896eb57fde36a9eab8dac49b8a3aab4.
The configured nextest aggregate omits example targets; the separate focused
--all-targets profile-ci runs provide the affected exporter/generation evidence.
The interrupted known-failed first aggregate is retained and is not a pass.

Fresh completion assessment exits 1 as expected: 97 total / 96 required, 21
implemented, 29 partial, 46 not implemented, one superseded and zero invalid/stale.
Software completion and operational qualification remain false. Assessment:
target/validation/complete-anchor-recovery-completion-status-20261006.json;
SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.
Private final-candidate.json binds the final report, clean committed source,
terminal aggregate/assessment, test-only split and all execution/check artifacts.

Full physical Gate A remains insufficient evidence. Next diagnose the exact
GSC FIR coefficient discrepancy under the existing criterion, complete the
GSC/PASC correction/resampling reference and required natural slices before a scoped
physical verdict. SC-WN-01/SC-SP-01 remain partial; the campaign remains active.
