# Physical consumed-scope development admission — 2026-10-09

## Verdict and declared representation

Gate A passes within the declared physical development scope below. All five
requirements in planning/10 section 11.1 have applicable numerical, state,
consumption, inspection and exclusion evidence. This establishes readiness for
development diagnosis/evaluation on that representation, not picker accuracy,
Gate B, software completion or operational qualification.

Scope is the retained SCEDC GSC/PASC/DJJ development epochs and configurations:
observed 100 Hz integer samples, exact metadata and physical units, explicit
CompensatedAnchorV5 correction /5 and equalizer /3, 0.5–20 Hz causal target,
50 Hz resampling, metadata-derived canonical Z/N/E, intersected validity and
StationProcessor /5. GSC HN uses acceleration and the 0-zero/4-pole family;
PASC HH uses velocity and 2/4 or 4/6; DJJ HH uses velocity and 2/5. Every
component's actual response, coefficients, sensitivity, epoch and configuration
remain in its pinned frame basis. This assessment uses Windows x86_64 MSVC.
Existing constructors retain legacy correction /3; this is explicit development
admission, not a default profile change or universal response qualification.

The review boundary is preprocessing and its actual station consuming seam.
Unselected classical candidate/pick tests supply causal/state evidence, not
natural-event accuracy, calibrated uncertainty or algorithm selection. The
natural consumer is an explicitly named recording probe that emits no products.
Count /3's [earlier Gate A verdict](2026-10-05-impulsive-source-development-admission.md)
and every earlier physical partial result remain unchanged.

## Gate A requirement audit

| Planning/10 section 11.1 requirement | Authoritative evidence and assessment |
| --- | --- |
| Validated time grid, delay, units, response and reset policy | [Independent /5 numerical reference](2026-10-06-compensated-response-design-and-natural-reference.md), [natural review contexts](2026-10-06-physical-natural-review-contexts.md), exact current producer comparisons, source inspection and delay reconciliation below cover the declared representation. No waveform lag was fitted. |
| Packetization, station-order, prefix, reset and failure atomicity for the consumed path | Twelve direct /5 [whole-product/fault cases](2026-10-06-compensated-product-invariants-and-natural-gap.md), mask/source-time/rate/configuration checks and [failed-frame rollback](2026-10-09-physical-station-frame-rollback.md) cover the upstream composition and station owner. This increment adds complete-product prefix/isolation tests and strengthens packetization under explicit /5. |
| Representative natural-record set inspected | Original DJJ provider onset-i, PASC provider onset-e, GSC/PASC quiet/noisy selections, DJJ gap and GSC/PASC isolation retain original objects, masks and floors. Five figures were visually inspected by the automated implementer; no human, blinded or independent review or new scientific labels is claimed. |
| Unsupported cases explicit | Admission is restricted to the exact declared epochs/configurations and supported representations. Exclusions and unavailable states below remain visible. No broader response family, rate, floating sample, region or live-clock claim follows. |
| No known defect invalidating development picks remains unbounded | Recorded invalid-mask, false precision-reset, source-time extrapolation, omitted configuration/rate state and late-error mutation defects have specific corrections and consequential tests. Reviewed reset, bounded-state, time and transport paths retain explicit refusal, rollback or discard/replay recovery. Picker accuracy and stronger Gate B review remain unproven. |

## Current source and complete-product tests

Candidate: 757ec58e37f3335d9f08a47f53a2428af383a9a8;
tree e5cad316fba622dd01248f711b4cbccd086bd0be.
Only crates/eew-station/tests/adapter.rs changes from the published f7bf96a
candidate. Production calculations, configuration-v4 encoding, processor /5,
released readers, defaults and scientific/protected criteria are unchanged.

All 132 focused detector/station tests and strict package Clippy pass. Two added
tests require actual classical candidates and refined picks:

- Independently construct a shorter source stream and its longer extension
  through correction /5. Every complete emitted FrameOutcome and the prefix
  statistics match exactly, including creation/timing fields and source lineage.
- Feed both stations' actual frames in isolated and both neighbor orders.
  Complete outcomes match the isolated sequence; full shared counters and final
  pending counts match between orders. Candidate lineage must explicitly name
  correction /5.

The existing 50/100/250-sample packetization test now checks every serialized
scientific candidate/pick field for legacy /3 and explicit /5, rather than only
family, onset and polarity. Actual products are validated before comparison.
The only exclusions are candidate creation UTC/monotonic, latency/timing and
raw capture reference, plus pick processing timing: recordization legitimately
changes those transport observations. Refinement wait, source UTC, identity,
configuration, scores, thresholds, conditions, eligibility, uncertainty,
confidence, evidence and all other product fields remain exact. Actual products
retain all excluded observations. Prefix/isolation checks use no exclusions.

Focused log: target/validation/physical-scope-focused-20261009.log;
SHA-256 273e0844d67ef02ee4ab5c6c1e60de50add0faa91e0b800f07815b93fb8ab0d5.

## Numerical, time and delay reconciliation

Frozen independent ObsPy/SciPy/NumPy references cover raw/scalar values, exact
per-record source times, metadata/sensitivity, independent response roots and
augmented QR/SVD FIR coefficients, causal application, resampling and canonical
directions. Original 1e-8 coefficient and 1e-12 absolute + 1e-9 relative array
criteria remain. All nine retained component designs pass. Downstream references
consume actual upstream Rust arrays; these are independent component checks,
not an independent whole-chain physical waveform oracle. Comparisons repeat
bases and records and do not represent unique continuous exposure.

The source grid retains original record phases and finite timestamp precision.
Immediate-window continuity requires unchanged processing basis, all three
upstream continuous states, positive quanta, residual at most the two quanta
plus 1 ns and strictly less than half the smaller native period. Each admitted
residual has an exact receipt; no source UTC is rounded, interpolated or shifted.
Canonical invalid prefixes do not reach detector, covariance, energy, refinement
or pending history. Crossing/decision/onset UTC uses the retained time of its
own sample, including precision-continuous frames; unretained times are refused.

These designs retain seven native samples / 70 ms target equalization delay,
41.407 ms declared instrument correction and 28.593 ms known residual. The
resampler separately reports 320 ms signal group delay and zero lookahead.
The fourth-order high/low-pass target has frequency-dependent phase; no single
total IIR delay is invented. Canonical and pick sample times denote the causal
computation grid, with transformations/delays retained in the parent frame basis.
They are not delay-corrected physical first-motion truth. Processing intervals
use the shared injected monotonic clock; source clock accuracy is unknown and
archive receipt/processing clocks are synthetic. No measured UTC latency or
warning opportunity is established.

## Natural set, current consumption and inspection

Source terms remain scedc-aws-direct-grant/2026-08-16; all data are previously
exposed development data. There is no acquisition, provider contact, protected
access, re-ranking, threshold tuning, redistribution or activation. Original
uncertain provider phases are provenance, not independently established labels.

| Original context | Producer frames | Valid values consumed | Invalid skipped | Input samples remaining after original guards |
| --- | ---: | ---: | ---: | ---: |
| DJJ 2017-03-14 17:08–17:23, provider onset-i | 906 | 43,568 | 1,532 | 34,450 |
| PASC 2017-03-14 05:01–05:16, provider onset-e | 904 | 43,518 | 1,532 | 34,450 |
| GSC 2017-01-10 00:00–00:15, original quiet/noisy | 902 | 43,218 | 1,532 | 34,200 |
| PASC 2017-01-11 00:00–00:15, original quiet/noisy | 901 | 43,318 | 1,532 | 34,300 |
| DJJ original ten-minute natural-gap diagnostic | 607 | 26,786 | 3,064 | 14,650: fails 30,000 floor |
| GSC/PASC original two-minute station isolation | 245 | 8,536 | 3,064 | Diagnostic; does not replace fifteen-minute floors |

The first four original fifteen-minute floors pass unchanged. Consumption counts
include whole-record padding and are distinct from guarded input-readiness
counts or method-specific detector eligibility. The short gap's failed floor,
natural 2.37-second vertical gap, unavailable windows, post-gap warmup and six
first-boundary phase barriers remain. The earlier /3 PASC count exclusion is
preserved; physical /4-/5 availability equality is not a FIR eligibility gain.

The [f7bf96a consumer repeat](2026-10-09-physical-station-frame-rollback.md) supplies
DJJ/gap/isolation consumption. Its implementation is unchanged in this test-only
candidate. The new current-consumer run supplies PASC onset-e and both quiet/noisy
contexts: 4,037,168 exact producer f64 comparisons, no excluded fields, all
consumed digests/counts and independently derived precision receipts pass.
Precision continuations are 52 / 4 / 60; resets remain explicit first-frame and
no-canonical-output outcomes. Each run retains a 300-second deadline, 128 MiB
output cap and before/after source, contract, input, baseline and binary hashes.

Private root: C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-consumed-scope-development-20261009.
Execution-plan SHA-256: 46068ece54a5413ea6ac621fca5615cec64fd3eef9187a3d8a62a4b8130c4927.
Reference-result SHA-256: 77673576467f7d391381a85e9e9fe932b60fe90e64d87310769e9aac14771e92.

Automated implementer inspection covered the retained PASC context, both
six-panel quiet/noisy figures, the five-panel gap view and a new DJJ raw/canonical
/5 context. Original UTC, actual physical units, stage-specific masks and
unavailability remain visible. The new DJJ figure contains 3,000 observed raw
samples and 1,500 canonical vectors around the exact uncertain provider line;
zero canonical vectors there are invalid. No lag adjustment or new phase/pick
label was made. Figure SHA-256: f4c4d01ea190ee3eb9b0f9e4aff39367fded293153ffb1c1beac39ee7cae705b.
The first renderer failed before execution on Windows cp1252 encoding. Two
text-equivalence attempts compared inconsistent newline normalization and failed;
the final byte-decoding comparison proves UTF-8 conversion only, preserving
exact text and CRLF. Failed attempts and the passing renderer/binding remain.
No production, input, coordinate, mask or numerical criterion changed.

## Review risk map and limits

Reviewed mutable state includes per-stream health/correction/resampling owners,
full component/provider/epoch keys, canonical validity intersection, station
detector/covariance/energy/refinement rings, pending arrivals and source-time
retention. Highest-risk boundaries have direct reset, gap, prefix, station-order,
capacity and clock-fault evidence. Upstream hard errors poison composition and
require discard/replay; station errors restore the one affected group's state
and counters. These are different documented recovery contracts. Configuration
identity is admitted before samples and actual rate changes rebuild derived state.

This scope excludes other epochs/configurations, native/target rates, floating
sample paths, unsupported metadata/root families, arbitrary transfer regions,
broader physical/ground-motion accuracy, learned/geodetic tracks and live or
prospective operation. It supplies no human/adjudicated detector labels,
calibration, protected or independent review, complete supported-platform pass,
public-candidate clearance, C1/H2 or warning/protective-action qualification.
SC-WN-01 and SC-SP-01 remain partial. Gate B is not assessed; all existing
93 candidates remain unreviewed. Software completion remains false.

## Final integrated check and next dependency

Final cargo xtask ci exits 0 on the exact candidate, Windows x86_64 MSVC,
Rust 1.97.0, one worker: 1,990 nextest cases, one doctest, 388 selected locked
Python cases / one deselected, 23 immutable-v1/30 current-v2 libmseed cases and
43,785 deterministic parser cases. Strict formatting, Clippy/Rustdoc, dependency
policy, repository lints and Python checks pass. The retained JUnit has 1,990
cases, zero errors/failures; the fresh demo is byte-identical with all original pins.
Log: target/validation/physical-scope-final-ci-20261009.log;
SHA-256 7877a5ba3b251ca5f758d753d4d708e2fd16040550568154ecca8364ab7b6f2f.
JUnit: target/validation/physical-scope-757ec58-junit-20261009.xml;
SHA-256 69e806fce0faeaaaa244301deaaacc40d8a70e3ff623dcd61e0784c91e24eff2.
Private consumed-scope-binding.json verifies current/prior source, contracts,
inputs, eight frozen passing results and ten inspection/reference artifacts;
SHA-256 264039770bcb560835a543b6ff46a607d8cadf70addd92f5d3123ec12df56781.
The source commit is published in [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174).
Earlier frozen outcomes remain unchanged. No merge or visibility change occurred.
The [current hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37936539145) refuses
all 24 jobs before steps, citing account payment/spending-limit failure. It
supplies no executed current-head evidence. Owner billing correction and native/
coverage execution remain required; both repositories stay private and the PR stays draft.

The next bounded scientific integration is a provenance-bound actual physical
classical candidate/pick census on the retained continuous
development contexts with fixed unselected configurations. Human review,
calibration and protected selection remain separate dependencies; preserve Gate B
and frozen protected criteria. Warning and protective action remain disabled.

Fresh completion assessment exits 1 as expected: 97 total / 96 required,
20 implemented / 30 partial / 46 not implemented / one superseded, zero invalid/
stale rows; software_complete=false and operationally_qualified=false. The
full campaign remains active. Documentation link, consistency and diff checks pass.
