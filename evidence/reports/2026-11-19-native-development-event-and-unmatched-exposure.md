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

The next bounded science experiment looks for S-phase evidence while a
detector holds an existing trigger. Use both complete intervals and retain
the causal observation wait and proposal counts over catalog-unmatched
exposure. Adjudicated references, protected evaluation, calibration and
prospective timing remain open.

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
