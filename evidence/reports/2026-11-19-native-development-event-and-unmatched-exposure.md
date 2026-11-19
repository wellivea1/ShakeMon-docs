# Native picking and source outcomes across two retained development intervals

## Scope

The Windows daemon built at `c7a939f` has the same source tree as merged
`0c7f079`. It replayed two complete 15-minute sample-time selections from the
same six Southern California stations and 18 retained SCEDC waveform channels on
2017-03-14. Both used the same declared triplets, unselected Baer–Kradolfer
settings, picker criteria, 30-second source-observation window and conditional
`assume_p` policy. The earlier selection starts eight minutes before the origin
minute of the retained event with two exact P channels. The later selection
reuses the previous fixed 17:08–17:23 UTC ingress index. The later run matched
all 26 journal files byte for byte against `2a06f16`.
[Locked comparison plan](../../../target/validation/regional-native-development-comparison-plan-20261119.json) ·
[Earlier replay and original hashes](../../../target/validation/regional-development-earlier-0c7f079-20261119.json) ·
[Later replay](../../../target/validation/regional-development-fixed-0c7f079-20261119.json) ·
[Journal parity](../../../target/validation/regional-development-fixed-parity-0c7f079-20261119.json)

These are previously exposed development archives under
`scedc-aws-direct-grant/2026-08-16`. Original corrected record ends drive an
authored clock with a 100 ms step between deliveries. Samples, channel
identities and metadata epochs retain original provenance. Execution stayed
local and warning capability was disabled. There was no protected access,
provider contact, new acquisition or threshold change. The result is historical
scientific replay with unqualified source UTC and no original packet arrival
clock or measured warning lead.

## Continuous exposure and nominal phase checks

The catalog marks five origins across the two intervals. For accounting, each
origin contributes a fixed context window from five seconds before through
180 seconds after the origin. The census preserves overlapping event IDs and
counts each sample timestamp within the interval once per observed station
frame. Candidate counts use crossing time and pick counts use refined onset
time. Catalog-unmatched exposure can contain unlisted events, noise and coda.
Characterized samples advanced the detector and had a characteristic available
after observation.
[Full source, phase and exposure census](../../../target/validation/regional-native-development-comparison-v2-0c7f079-20261119.json)

| UTC interval and context | Wall seconds | Characterized detector samples | Crossings | P picks | S picks | Indeterminate picks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 04:58–05:13, catalog context | 272.68 | 81,804 | 68 | 4 | 1 | 8 |
| 04:58–05:13, catalog-unmatched | 627.32 | 170,748 | 110 | 0 | 7 | 29 |
| 17:08–17:23, catalog context | 511.29 | 153,384 | 141 | 2 | 5 | 19 |
| 17:08–17:23, catalog-unmatched | 388.71 | 103,280 | 94 | 0 | 5 | 14 |

The daemon normalized all 4,937 earlier records and matched the production
header inventory. The later run reproduced 4,805 deliveries. All 12
exact-channel P/S marks had a covering original record and detector
characteristic at the nominal reference sample. Greedy one-to-one proximity
assignment used the existing `[-1,+5] s` crossing window for P and the same
descriptive window for S. The original provider phase-file origin defines each
mark, with unknown timing uncertainty. Three of the five catalog origins had
no retained exact-channel P or S reference in this roster.

- For `37828544`, both P marks had nearby crossings. GR2 refined a P
  at +0.593393 s. PASC crossed at +0.383393 s, entered the S refinement path
  with earlier onset history and failed its rectilinearity check (0.612177
  against 0.7). Neither S mark had a nearby crossing.
- For `37829088`, all four P marks had nearby crossings. The WSS P came at
  +0.344393 s, two picks were indeterminate, and SPF had no refined pick.
  The WSS S mark matched a crossing that had no refined pick. The nearby DJJ S
  crossing was already assigned to its preceding P mark. GR2 and SPF had no
  nearby S crossing. No exact S reference matched a refined S pick in either
  interval.

## Source admission and geometry

The existing source policy admitted all 94 picks. Seventy indeterminate
native picks were admitted as assumed P. The replay published one conditional
hypothesis birth in each interval and both expired. A separate bound counted
eligible refined P/S pick leases using the source consumer's original age and
expiry rules. It allowed every such pick to remain available until its expiry
and ignored other possible refusals and withdrawals. The resulting upper bounds
were three simultaneous stations in the earlier interval and one in the later
interval. Both were below the unchanged four-station fitting minimum.

For the earlier birth the solver used two classified and two assumed P
observations. A fifth station supplied classified phase evidence for one
revision. Azimuthal gaps were 294.98° and 290.43°, above the existing 270°
geometry boundary. The source published `unknown_tentative` and
exposed no point location. Nominal estimated origins were 10.17 and 9.75 seconds
before the nearest catalog origin, `37828544`, despite fitted residual RMS of
0.142 and 0.127 seconds. The later birth used one classified and three assumed P
observations. Its provisional point was 2.29 km horizontally from the
time-nearest catalog origin, `37829088`, with nominal origin offset +0.529 s.
Neither replay supplied an estimated magnitude. Nearest-origin comparisons are
descriptive and event assignments remain unadjudicated.
[Existing point-geometry publication rule](../../../crates/eew-backend/src/source.rs)

## Onset history and sustained triggers

The sealed replay reconstructed the history routes for all 413 scored
crossings and joined all 12 reference marks to the actual detector sample.
The earlier PASC crossing inherited an indeterminate pick 35.06 seconds
old, within the selected 60-second episode. With the same scored sample
window, covariance and amplitude growth, forcing first-arrival assessment
produced the same rectilinearity refusal, 0.612177 against 0.7. Across both
intervals the forcing control changed 18 S assessments to indeterminate and
produced zero P assessments among the 166 originally subsequent arrivals.
[Observed routes and trigger bounds](../../../target/validation/native-development-onset-history-0c7f079-20261119.json) ·
[Paired first-arrival control](../../../target/validation/native-development-axis-comparison-0c7f079-20261119.json)

All six nominal S arrivals fell inside an active vertical trigger. Five
shared the preceding P-near trigger. In the earlier interval, this trigger
started 10.428 seconds before the PASC S mark and 11.266 seconds before the
GR2 S mark. The independent north and east detectors were also already
triggered above their configured threshold at both marks. In the later
interval, WSS opened its own vertical trigger but rejected refinement
because the AIC minimum reached the scored boundary.
[Per-axis detector states at the marks](../../../target/validation/native-development-axis-mark-states-0c7f079-20261119.json)

The directional control used the same canonical vectors, thresholds, resets,
causal windows and pre-assessment station history. The earlier vector probe
matched all 4,937 deliveries and 5,422 native station frames, with only
private vector diagnostics and corresponding byte totals added. Both arms
reproduced all 413 native phase dispositions, then assessed each independent
north or east proposal using either the vertical or the proposing axis
for AIC. Unmatched counts use the same catalog context masks as the census.
[Vector digest and product parity](../../../target/validation/native-development-earlier-axis-parity-20261119.json)

| UTC interval | Horizontal proposals | S assessments with vertical AIC | S assessments with proposing-axis AIC | Catalog-unmatched S assessments, vertical / proposing axis |
| --- | ---: | ---: | ---: | ---: |
| 04:58–05:13 | 499 | 27 | 30 | 19 / 19 |
| 17:08–17:23 | 552 | 23 | 41 | 11 / 23 |

Neither horizontal detector opened a proposal near the two earlier S
marks. Across both intervals only the previously observed east GR2 proposal
was classified S inside an exact reference proximity window. It refined
at +0.511393 seconds using vertical AIC and +0.371393 seconds using east
AIC. These unselected controls characterize sample-time coverage and extra
proposals. Phase accuracy, false-pick rates and source or alert impact remain
unverified.
[Directional comparison and reproduction](../../../target/validation/native-development-axis-comparison-0c7f079-20261119.json)

## Secondary arrivals during a sustained trigger

The fixed development control required the entire one-second pre-boundary
and half-second post-boundary span to lie inside one continuous native
vertical trigger. It proposed an arrival at the first qualifying change
in horizontal and vertical energy. The horizontal mean-square had to
triple and grow at least twice as much as the vertical mean-square. One
second of debounce separated proposals. The two arms used the existing
crossing-aligned AIC and three-component S assessment. One refined the
vertical signal and one refined the horizontal norm.
[Experiment specification](../../../target/validation/native-held-trigger-control-20261119/plan.json)

Across both complete intervals the Rust control produced 32 proposals.
Three were in catalog-unmatched exposure. An independent Python comparison
matched the order, sample bounds and growth bits of all 32. The vertical
AIC arm supported six S assessments in the earlier interval and one in
the later interval. The horizontal norm arm supported seven in the earlier
interval and zero in the later interval. All supported assessments had
preceding native onset history available. All were in catalog context.
[Offline census](../../../target/validation/native-held-trigger-control-20261119/offline-summary.json) ·
[Independent numerical comparison](../../../target/validation/native-held-trigger-control-20261119/proposal-reference-parity.json)

The opt-in native station mode uses the vertical AIC arm. It publishes a
distinct candidate and S pick after the entire window and keeps the primary
picker's own history. The native daemon at `7611e24` reproduced all 9,742
normalized records, 10,841 station frames, 413 primary candidates and 94
primary picks and published the seven experimental S picks. With the option
omitted, all 26 earlier journal files matched the published baseline byte
for byte. All seven proposals waited 500 ms after the sample boundary.
The two nominal earlier matches were 47.606 ms before the PASC mark and
145.607 ms before the GR2 mark. Authored replay availability was +4.824 s
and +2.874393 s, respectively.
[Exact native comparison](../../../target/validation/native-held-trigger-control-20261119/native-audit-7611e24.json)

The earlier source lane hit the configured 100,000-evaluation per-fit
limit at monotonic 564.848393 s and closed. The station lane kept producing
picks. The combined revision `cd446ad` distinguishes numerical exhaustion
from structural capacity failure. A full single-fit refusal charges the
attempt, withdraws current source products and waits one observation
window. A focused regression checked withdrawal, the exact quiet retry
boundary, and a new fit using only fresh observations. The existing
per-fit, rolling, and deadline bounds apply.
[Focused source tests](../../../target/validation/native-held-trigger-control-20261119/source-recovery-tests.log)

In the matched `cd446ad` replay the same cut emitted `fit_evaluations`,
withdrew the prior heads and resumed 19.998 ms after the planned
monotonic retry at 594.848393 s. The source stayed available through
finalization and admitted all 55 earlier observations. The later interval
admitted all 46. Both intervals reproduced their complete station trace
and all seven additional S picks.
[Integrated replay](../../../target/validation/native-held-trigger-control-20261119/native-audit-cd446ad.json) ·
[Exact recovery and classified-only source control](../../../target/validation/native-held-trigger-control-20261119/source-recovery-and-strict.json)

Excluding indeterminate picks preserved the exact station outputs and
admitted 18 classified observations. The earlier replay formed one tentative
source, revised it twice and expired it. The birth used three P picks
and one secondary S pick across four stations. The final revision used
three P picks and three secondary S picks across five stations with zero
assumed phases. The origin moved from +1.795 s to +0.671 s relative to the
nominal catalog origin. The point geometry was withheld at gaps of
342.80° and 346.41°. The same stations have a 351.54° gap around that
nominal catalog origin using their original StationXML epochs. Magnitude
was unavailable. This is incomplete waveform and reference evidence from
exposed development inputs with authored availability clocks.
[Station geometry check](../../../target/validation/native-held-trigger-control-20261119/strict-station-aperture.json)

[PR #241](https://github.com/wellivea1/seismic-code/pull/241) merged at
`0efb146` with the exact tested tree. The Windows aggregate passed 2,630
Rust and 410 Python tests. GitHub billing refused all 24 hosted jobs before
any steps started. Broader station coverage, protected calibration,
qualified prospective timing and independent live delivery remain open.
[Merge receipt](../../../target/validation/native-held-trigger-control-20261119/pr241-merged-main.json) ·
[Exact aggregate](../../../target/validation/native-held-trigger-control-20261119/combined-ci-cd446ad-execution.json) ·
[Hosted refusal receipt](../../../target/validation/native-held-trigger-control-20261119/pr241-hosted-refusal.json)

## Reproduction

Use the pinned daemon and build receipt, the sealed fixed-index replay driver,
the earlier replay driver and the census driver. The earlier driver rebuilds
the authored capture receipts from original records with the existing fixture
adapter and checks each normalized header against a separate native header
reader. The census verifies journal hashes before counting.
[Build identity](../../../target/validation/regional-development-build-0c7f079-20261119.json) ·
[Fixed replay driver](../../../target/validation/regional-fixed-source-current-replay-20261119.py) ·
[Earlier replay driver](../../../target/validation/regional-native-development-earlier-20261119.py) ·
[Census driver](../../../target/validation/regional-native-development-census-20261119.py)
