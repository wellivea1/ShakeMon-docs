# Native source support on the retained Southern California day — 2026-11-19

The classified-phase source path needs four distinct station observations
within the existing 30-second lease before it can fit. A point adds the
existing requirements for azimuthal gap below 270° and distance from the
search boundary. The two previously measured 900-second development intervals
exercise different limits. The earlier fit lacks a classified contribution
from the station needed for nominal geometry. The later event has suitable
receiver geometry and nearby detector crossings, but the picker supplies
only one classified P among the four reference stations.
[Prior continuous comparison](2026-11-19-native-development-event-and-unmatched-exposure.md) ·
[Verified station and pick bounds](../../../target/validation/native-aperture-replay-20261119/earlier-and-later-bounds.json)

## Limits in the existing event intervals

- **04:58–05:13 UTC.** At nominal event 37828544, the full six-station
  aperture is 255.76°. All 16 station subsets of four to six receivers that
  meet the gap rule include GSC. The classified-only fit with secondary S
  reached five stations without GSC. Its final fitted gap was 346.41°.
  GSC's first contextual crossing was 23.328 s after the catalog origin and
  refined indeterminate. Its only classified P in that origin's context
  came 111.528 s after the origin. GSC has no retained exact-channel phase
  mark for this event, so both offsets are descriptive.
- **17:08–17:23 UTC.** Event 37829088 has exact-channel P and S references
  at DJJ, GR2, SPF and WSS, with a 169.63° gap at the catalog origin.
  Native crossings arrived 0.200–0.384 s after their nominal P references.
  WSS classified P. DJJ and GR2 met the vertical growth criterion but remained
  indeterminate at measured horizontalities of 0.657 and 0.516 against the
  configured maximum of 0.3. SPF's P assessment declined at rectilinearity
  0.354 against 0.7. The prior matched secondary-S
  run added zero picks for the full later interval. Its upper bound of one
  contemporaneous classified station rules out a classified-only fit.
  [Recorded P criteria](../../../target/validation/native-aperture-replay-20261119/phase-criteria-at-nominal-p.json)

The retained full-day roster overlaps 52 catalog origins, including
12 earthquake origins whose six-receiver nominal gap is below 270°.
The 18 retained, custody-pinned phase files yield four exact-channel reference
stations at only one origin, 37829088. Four other retained Southern California
development days carry three components at just GSC and PASC, below the
four-station minimum irrespective of picking. Additional same-day replay can
test station support and unmatched source formation across original exposure,
with sparse phase references for timing attribution.
[Full-day aperture and reference census](../../../target/validation/native-aperture-replay-20261119/aperture-and-selection.json) ·
[Other retained day coverage](2026-08-24-exp0008-availability-acquisition.md#structural-admission)

## Paired development replay

The selection used catalog metadata and the original StationXML coordinates,
before the additional waveform replay. The highest-magnitude remaining
earthquake with full-roster nominal gap below 270° was 37829048, M1.22,
at a 269.74° gap. The 16:32–16:47 UTC block starts eight minutes before
its origin minute and includes nearby quarry blast 37829056. Neither has
a retained phase file. The nearest disjoint 15-minute UTC quarter hour
with no intersecting catalog context was 16:15–16:30. Fifty quarter-hour
controls met the catalog-context and time-overlap rules on the retained day.
The same interval ran with secondary S off and on. Both treatments excluded
indeterminate picks. The daemon used the original threshold, refinement,
speed model, search and work parameters, and each pair held its selected
records and authored processing clocks fixed. Context spans five seconds
before to 180 seconds after catalog origins and retains their overlap.
[Selection rules and source pins](../../../target/validation/native-aperture-replay-20261119/aperture-and-selection.json) ·
[Event input receipt](../../../target/validation/native-aperture-replay-20261119/event/stage.json) ·
[Background input receipt](../../../target/validation/native-aperture-replay-20261119/quiet/stage.json)

All four replays finalized. Each event arm verified 4,814 original records
and each catalog-unmatched arm verified 4,836. Native station frames and
primary candidates and picks matched across each pair, apart from the
declared detector configuration identity. Secondary S added zero picks in
either interval. The table counts each 900-second sample-time span once.
A characterized sample advanced the native detector and had a characteristic
value available after observation. Crossings use candidate onset sample time
and picks use refined onset sample time.

| Interval and context | Wall seconds | Characterized detector samples | Crossings | P picks | S picks | Indeterminate picks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Event block, catalog context | 242.93 | 72,882 | 63 | 0 | 3 | 6 |
| Event block, catalog-unmatched | 657.07 | 183,982 | 141 | 0 | 4 | 20 |
| Background block, catalog-unmatched | 900.00 | 256,764 | 219 | 1 | 7 | 43 |

The source consumed seven classified observations in the event block and
eight in the background block. In both arms of each interval the upper
bound was two contemporaneous stations, even retaining every eligible P/S
pick for its entire source lease and ignoring other possible refusals.
The fit minimum is four. Both source lanes stayed available and performed
zero fit evaluations, with zero births or revisions. These cuts put the
limit before location search. The evidence supports retaining the current
admission rules and treating 37829088 as the retained exact-reference case
for causal phase assessment. The selected additional coverage measures
classified support and source behavior without resolving the reference gap.
[Paired station and source census](../../../target/validation/native-aperture-replay-20261119/comparison.json) ·
[Event secondary off](../../../target/validation/native-aperture-replay-20261119/event/omitted-release-receipt.json) ·
[Event secondary on](../../../target/validation/native-aperture-replay-20261119/event/enabled-release-receipt.json) ·
[Background secondary off](../../../target/validation/native-aperture-replay-20261119/quiet/omitted-release-receipt.json) ·
[Background secondary on](../../../target/validation/native-aperture-replay-20261119/quiet/enabled-release-receipt.json)

## Reproduction and limits

The optimized native Windows build pins source `0d68959957be97fbfb4242c59306fead2d17ff37`
and tree `bd782e57e1abfab9cda1036d600fe25bc785a961`.
The replay staged original miniSEED through the existing local fixture
adapter, sorted deliveries by their production-normalized record ends and
inserted the existing 100 ms advances. The native normalization was checked
against the separately pinned header reader. The retained SCEDC data are
exposed development inputs under `scedc-aws-direct-grant/2026-08-16`.
The daemon used no provider connection or warning capability.
The clocks support historical scientific replay with authored availability.
Catalog-unmatched exposure includes potential uncataloged arrivals, noise
and coda. The input set and absent exact phase marks limit classification
accuracy and warning-time inference.
The concurrent debug attempts reached the 1,200-second harness timeout.
Their closed prefixes remain pinned. The complete controls use the optimized
binary built from the same source tree, with identical inputs and settings.
All 14 association tests and strict Clippy for the source, station and daemon
packages passed.
[Build receipt](../../../target/validation/native-aperture-replay-20261119/release-build.json) ·
[Debug receipts](../../../target/validation/native-aperture-replay-20261119/debug-attempts.json) ·
[Association checks](../../../target/validation/native-aperture-replay-20261119/association-tests.log) ·
[Strict Clippy](../../../target/validation/native-aperture-replay-20261119/clippy.log) ·
[Selection driver](../../../target/validation/native-aperture-replay-20261119/aperture.py) ·
[Replay driver](../../../target/validation/native-aperture-replay-20261119/replay.py) ·
[Audit driver](../../../target/validation/native-aperture-replay-20261119/audit.py)
