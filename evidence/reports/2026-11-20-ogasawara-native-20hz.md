# Native 20 Hz Ogasawara station replay — 2026-11-20

The original Ogasawara records reach the registered coverage and station-motion
consumer with an explicit per-record window bound. The available response and
motion contracts withhold physical PGA and PGV on all three acquired triplets.
The experiment uses historical scientific replay with authored complete-record
availability. The archive captures sample times and supplies no measured
delivery latency.
[Prior metadata admission](2026-11-19-ogasawara-stationxml-admission.md) ·
[Registered test scope](../../../target/validation/ogasawara-native-20hz-20261120/plan.json) ·
[Exact expected streams](2026-11-20-ogasawara-expected-streams.json)

## Verified replay and continuous accounting

The original descriptor SHA-256 is
`41f435b9cdaa1ea7211d2fb64c86cf05399b067fe70beed1bb5bd024ec0cfe5f`.
The 12-minute frame of analysis is 2015-05-30 11:22 through 11:34 UTC,
end-exclusive. Every original waveform object and all four StationXML
documents retain their recorded file hashes. The verified session selects the
already admitted provider StationXML profile and pins the exact snapshot and
epoch for all nine acquired waveform channels. Each channel requires the
recorded 20 Hz rate and one registered component role. No PS.OGS original
waveform was available.

| Required triplet | Headers decoded independently | Declared grid phase | Maximum residual | Longest original record, occupied one-second windows |
| --- | ---: | ---: | ---: | ---: |
| JP.JCJ, blank | 317 | 0 ns | 0 ns | 16 |
| IU.MAJO, 00 | 296 | 19,538,000 ns | 2,000 ns | 22 |
| II.ERM, 00 | 32 | 19,538,000 ns | 0 ns | 181 |

ObsPy and a miniSEED2 header walk agree with the original 645 packet identities,
sample counts and timestamps. Every packet has Blockette 1001. Eighteen MAJO
packet starts land 2 microseconds before the modal grid and stay within the
registered 2,001 ns bound. Seven more II.ERM records follow the 66-window
record that first caused the baseline refusal, each above the default 64-window
limit. The exact declaration uses 192 windows per original record and retains
the original packet boundaries. The schema-6 setting accepts 1 through 256, with
64 on omission. It is part of the scientific processing configuration identity.
The expected-stream identity continues to bind the stream roster.
[Independent header audit](../../../target/validation/ogasawara-native-20hz-20261120/registry-evidence.json) ·
[Derived descriptor](../../../target/validation/ogasawara-native-20hz-20261120/bounded-profile-control.json) ·
[Replay setting](../../../guide/historical-replay.md#long-original-records)

The replay at `d1f85bc` refused the first 66-window original packet
under the default bound. The 128-window control refuses a 173-window ERM
packet. The 192-window capacity change at `be29288` admits the
registered archive but exposes a terminal lease defect when seeking through the
data. After an ERM availability gap, the publisher tries to revise an
expired station-motion ID. At `e257576`, the publisher starts a distinct
deterministic ID and revision sequence after expiry and preserves the existing
ID and revision behavior while the lease is active.
[Original occupied-window accounting](../../../target/validation/ogasawara-native-20hz-20261120/original-record-capacity.json) ·
[Default capacity refusal](../../../target/validation/ogasawara-native-20hz-20261120/registered.log) ·
[128-window refusal](../../../target/validation/ogasawara-native-20hz-20261120/final-narrow/rejection.json) ·
[Terminal lease refusal before the fix](../../../target/validation/ogasawara-native-20hz-20261120/capacity-only/rejection.json)

The unchanged named-pipe replay request opens and seeks to the end across
the original 645 records, with no metadata, normalization or capacity
refusals. The runner decides 2,160 station-seconds. It records 2,135
coverage-ready windows and 25 unavailable decisions. The station-motion
consumer receives 2,148 frames, including 13 with partial JCJ coverage.
Complete frames account for 720 windows each at II.ERM and IU.MAJO, and
695 at JP.JCJ.

Every original contributor ends at or before its frame-ready time. Every
published motion window's availability equals the frame-ready instant.
The maximum authored recordization wait is 179.4 s and the maximum
component availability spread is 179.8 s. These values follow from the
archived record boundaries and coverage schedule. The run measures no
production transport or processing latency.

All 2,148 motion windows report unavailable PGA and PGV with
`canonical_input_unavailable`. The station-observation contracts carry the
configured 50 Hz target and requested band. The native records and raw
viewports retain 20 Hz. The nine raw payloads contain the same 128,360
in-window counts as the baseline, and the reviewed source payload is unchanged.
The detector produces zero physical frames, candidates or picks. The
legacy metadata-only descriptor reproduces the baseline payloads.

The repeated daemon run matches every final product envelope. The repeated
complete scientific schedule matches its first SHA-256
`5f93df311f0bebf200bd9fbb6891c77edfcf0457d96ddd71300cf51eebf1f732`.
The 5 ms JCJ phase mismatch produces 317 typed phase barriers and withholds
all JCJ frames. ERM and MAJO each keep their 720 frames and the same
availability and calibration checks. All nine raw viewports remain unchanged.
[Verified replay snapshot](../../../target/validation/ogasawara-native-20hz-20261120/final-registered/snapshot.json) ·
[Complete causal schedule audit](../../../target/validation/ogasawara-native-20hz-20261120/final-timeline-positive.json) ·
[Phase-negative causal audit](../../../target/validation/ogasawara-native-20hz-20261120/final-timeline-phase.json) ·
[Paired verification](../../../target/validation/ogasawara-native-20hz-20261120/final-paired-verification.json)

## Physical response and product eligibility

The production station-observation/2 contract requires a 50 Hz processing basis
and a 0.5–20 Hz passband. The native 20 Hz recordings have a 10 Hz Nyquist
frequency. The rate operator provides an exact 20→20 identity and refuses
20→50 upsampling. The published filter refuses the upper edge at this input
rate. Scalar input velocity remains eligible and matches the previously
checked counts divided by instrument sensitivity for all 128,363 full-record
samples. That scale retains each instrument response.
[Raw and scalar numerical reference](../../../target/validation/ogasawara-stationxml-admission-20261119/comparison.json) ·
[Station observation contract](../../../crates/eew-products/src/ground_motion_v2.rs) ·
[Historical processing selection](../../../crates/eew-backend/src/detection.rs)

A 0.5–5 Hz engineering probe places the high edge at half the native Nyquist.
The existing response designers used their original amplitude, delay, guard
and bounds criteria. Neither produced a valid design for any acquired epoch.

| Triplet | Compensated anchor /5 | Nyquist regularized /6 |
| --- | --- | --- |
| JP.JCJ | No registered full-response candidate | Unsupported 2-zero/5-pole shape |
| IU.MAJO | Decimation on shaped analog stage | Same stage refusal |
| II.ERM | Laplace Hz pole-zero convention | Same convention refusal |

An independent ObsPy 1.5.0 Evalresp evaluation used the exact
StationXML with velocity input. A separate direct complex calculation used
the original digital taps at each stage's own input rate. On each JCJ channel,
full-response magnitude across 0.5–5 Hz was 1.004–1.074 times the declared
scalar sensitivity. Evalresp at the 8 Hz anchor was 1.065641 times the declared
sensitivity. The symmetric digital stages have 1.325195 s of intrinsic group
delay across the band, with all three stage delay and correction fields equal to
zero. Evalresp's phase convention yields 5.1–12.5 ms for the full response in
that band. A future causal clock interpretation needs an explicit reference
for that timing difference. The existing joint equalizer targets seven samples,
0.35 s at 20 Hz.

MAJO's three responses were 1.004–1.046 times scalar sensitivity over the
probe band, with agreement at the 0.05 Hz anchor within one part per million.
The shaped analog stage's decimation declares factor 1, offset 0, 20 Hz input,
and zero delay and correction. The separate 67-tap digital stage declares
1.6305 s correction, close to the directly calculated 1.630114 s median delay.
ERM BH1 reached 1.506–1.696 times scalar sensitivity over the probe band,
compared with 1.036–1.229 for BH2 and 1.020–1.223 for BHZ. These offline transfer
values characterize response handling at the original epochs. No replay used
them to invent waveform values or available motion measurements.
[Original-epoch response design results](../../../target/validation/ogasawara-native-20hz-20261120/response-feasibility.json) ·
[Independent velocity transfer and FIR phase](../../../target/validation/ogasawara-native-20hz-20261120/independent-transfer.json)

A bounded native motion implementation could first test MAJO with an
explicitly supported neutral analog-stage decimation convention. It would
need complex gain and group-delay conformance for the entire causal 20 Hz
response and filter operator, reference checks of sensitivity, FIR phase and
timestamp correction, and an independent causal numerical comparison of the
resulting native PGV and any converted PGA. Include impulse and frequency
fixtures, invalid histories and gap resets, then compare the three original
MAJO channels and arrival prefixes using the original epochs. A distinct
product contract must encode the actual native rate, band, timing and finite
window semantics. Keep the published 50 Hz product available to its current
consumers.

The reviewed catalog source and existing regional eligibility stay in force.
The west North America BA08 model remains out of domain for this deep offshore
Japan event. No Japan model was added and provider services were unused.
[Model scope receipt](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-model-eligibility.json)

## Focused verification

The long-record and lease regression refuses the default and a too-small
explicit bound, accepts the exact window bound, preserves expiry and verifies
recovery and rewind determinism through the normal replay service. The
coverage-watermark suite passed 27 tests. The historical replay suite passed
9 tests, and the selected station-motion and direct-nowcast tests passed. One separate
station-motion test for four previously retained contexts remained ignored.
Strict Clippy passed for the backend and daemon. The local debug daemon
bytes are SHA-256
`ef22dac73c239bea2fc04109aa5b28ac03856496594dcdb4ab5380baac156299`;
the local build uses the default development producer label.
[Long-record and lease test](../../../target/validation/ogasawara-native-20hz-20261120/long-record-recovery-test.log) ·
[Coverage tests](../../../target/validation/ogasawara-native-20hz-20261120/coverage-core-tests.log) ·
[Historical replay tests](../../../target/validation/ogasawara-native-20hz-20261120/historical-backend-tests.log) ·
[Motion tests](../../../target/validation/ogasawara-native-20hz-20261120/final-motion-tests.log) ·
[Direct nowcast test](../../../target/validation/ogasawara-native-20hz-20261120/final-nowcast-test.log) ·
[Strict Clippy](../../../target/validation/ogasawara-native-20hz-20261120/final-clippy.log)

[Declared registry builder](../../../target/validation/ogasawara-native-20hz-20261120/registry.py) ·
[Daemon probe](../../../target/validation/ogasawara-native-20hz-20261120/probe.py) ·
[Causal timeline audit](../../../target/validation/ogasawara-native-20hz-20261120/timeline.rs) ·
[Independent instrument response reference](../../../target/validation/ogasawara-native-20hz-20261120/transfer.py)
