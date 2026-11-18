# Bounded assembly of two recorded vertical channels

## Finding

At matched wait limits, early release preserved every ordered count-frame input hash, conditioned output hash, source UTC and validity boundary. The limit itself changed PASC admission. Neither station produced a candidate on either cut. This is a component conformance result on retained development records with authored processing clocks.

## Scope and clocks

Two previously exposed 36 s record-start intervals contributed 189 and 211 original packets at six CI stations. The two selected 100 Hz verticals supplied 38 original packets and 14,734 samples. Processing followed corrected packet end, with a common 60 s UTC offset. The same capture plan, processing instants, finite output bounds and final clock applied to each matched pair. A packet can extend beyond a cut. The pre-origin interval has no adjudicated quiet labels.

The original comparison used packet-driven service. The second provided the union of explicit 250 ms and five-second timer ticks after each selected vertical delivery, up to the final clock. All test arms received those same ticks. No new provider observations or arrival times entered either comparison.

## Sample admission

| Cut | Channel | Wait | Original samples withheld | Valid samples offered | Longest uninterrupted run | Opening tests |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Pre-origin | PASC | 250 ms | 594 | 1,465 | 166 | 0 |
| Pre-origin | PASC | 5 s | 0 | 3,609 | 2,183 | 1,611 |
| Pre-origin | GSC | 250 ms | 254 | 2,457 | 441 | 0 |
| Pre-origin | GSC | 5 s | 254 | 2,457 | 441 | 0 |
| Event | PASC | 250 ms | 669 | 944 | 133 | 0 |
| Event | PASC | 5 s | 0 | 2,322 | 756 | 0 |
| Event | GSC | 250 ms | 426 | 2,266 | 456 | 0 |
| Event | GSC | 5 s | 426 | 2,266 | 456 | 0 |

At five seconds, PASC retained 1,263 additional original samples across the two cuts. GSC still withheld 680. The pre-origin PASC run reached its opening comparison 1,611 times with a peak ratio of 2.767 against the unselected threshold of 4.0. On the event cut, neither channel reached the required 1,000-sample warmup.

## Release timing

Counts below compare coverage release against deadline-only release at the same wait on the same processing clock. Each row covers 150 station windows across both cuts. A complete window can wait behind an older incomplete one.

| Clock service | Configured wait | Windows released earlier | Windows released later | Coverage releases on last contributing packet | Maximum actual coverage-policy wait |
| --- | ---: | ---: | ---: | ---: | ---: |
| Packet-driven | 250 ms | 95 | 0 | 95 | 4.770 s |
| Packet-driven | 5 s | 109 | 0 | 93 | 7.530 s |
| Explicit expiry ticks | 250 ms | 95 | 0 | 95 | 0.250 s |
| Explicit expiry ticks | 5 s | 110 | 0 | 93 | 5.000 s |

The source-index check reconstructed every complete release from disjoint original packet slices covering all 100 indices on one phase. Release never preceded the last contributing packet. Under five-second packet-driven service, 32 of the 34 pre-origin PASC coverage releases coincided with that packet. With explicit ticks every observed wait met its configured limit. These clocks establish ordering and service behavior within the replay. Operational latency and detector selection remain open.

## Reproduction and remaining scope

The [packet-driven run](../../../target/validation/recorded-vertical-bounded-coverage-20261117.json) pins build `3d44417`, original input and executable. The [route-bound repeat](../../../target/validation/recorded-vertical-bounded-coverage-route-repeat-20261117.json) on `b6f5a07` matched both original five-second coverage runs. The [explicit-tick run](../../../target/validation/recorded-vertical-bounded-coverage-clock-ticks-20261117.json) records every authored timer, release, digest and candidate count. [Packet-driven source check](../../../target/validation/recorded-vertical-bounded-coverage-ownership-20261117.json) and [explicit-tick source check](../../../target/validation/recorded-vertical-bounded-coverage-clock-ticks-ownership-20261117.json).

The route-bound replay drivers compare canonical JSON for sample ranges. An earlier in-memory equality check treated Python tuples and decoded JSON arrays as different. The retained numerical values were unchanged by the tooling correction. [Route repeat driver](../../../target/validation/recorded-vertical-bounded-coverage-route-repeat-wire-20261117.py) and [explicit-tick driver](../../../target/validation/recorded-vertical-bounded-coverage-clock-ticks-wire-20261117.py).

For a separate three-component comparison, the [4,805-packet coverage inventory](../../../target/validation/recorded-triplet-coverage-opportunity-20261117.json) counted 109 of 5,419 station windows with all three index sets present before 250 ms and 4,715 before five seconds. Of the latter, 3,389 shared one exact sample phase. These counts precede physical response correction, orientation, health and filter validity. The next test must run the actual physical processor with declared triplets and preserve every exclusion. [ADR-0106](../../decisions/0106-bounded-coverage-for-one-recorded-channel.md).

## Verified regional capture at authored cadence

At `45b9465`, the two registered vertical sources run as opt-in observations of the verified regional station routes. The native worker records count updates before handing the packet to the physical processor. One-channel release uses its own five-second maximum wait and emits complete windows when coverage permits. The candidate producer binds the regional count configuration. The authored loopback emitted a candidate in this lane with zero physical candidates, then a cold successor withheld the old overlapping packet and emitted the two new windows. The existing recorded lane retains its producer and output contract. The native and recorded regional suites passed 62 enabled tests, and strict Clippy passed for eew-backend and eewd.

On the same retained six-station packet plan at authored 1× pacing, both routes delivered all 1,134 original packets. The check matched the exact original waveform digest and source indices for all 501 count frames and verified that each count input observation preceded the physical delivery row for that packet. PASC supplied 17,733 valid count samples, reached 5,717 opening tests and emitted three candidates at the existing unselected threshold of 4.0. GSC supplied 13,949 valid samples and reached a maximum uninterrupted run of 461 samples against its 1,000-sample detector warmup. Its threshold-test count was zero. These candidates have no adjudicated event match or phase assessment. [Capture receipt](../../../target/validation/regional-streaming-registered-vertical-counts-20261118.json) · [Ownership and readiness](../../../target/validation/regional-registered-vertical-readiness-20261118.json)

The 36 original GSC packets had adjacent sample-boundary residuals of zero or ±2 µs. The runtime withheld 2,165 original samples from already closed prefixes on 35 packets and recorded gaps of roughly 60–980 ms in the emitted count path. PASC had no withheld prefixes in its 73 packets. Under the authored record-end schedule, 35 complete GSC windows needed portions of two packets. All 35 exceeded five seconds between the first and last contributing arrivals, with a maximum of 6.16 s. The corresponding PASC maximum was 3.54 s. This archive calculation supplies an engineering comparison limit for a longer bounded count release. [Prefix accounting](../../../target/validation/regional-registered-vertical-prefix-accounting-20261118.json) · [Packet-end coverage model](../../../target/validation/regional-registered-vertical-packet-end-coverage-20261118.json)

Projection processed 1,009 station-motion batches. The independent receiver authenticated all 303 policy cuts and recovered the terminal cut in a fresh session. Stopped replay reproduced 301 grids, 303 cuts, 909 content objects and both ledger commits. The historical run recorded zero decision revisions. The same relay and receiver verified issue and expiry under a separate retained authored control. Sample UTC is historical, loopback scheduling is authored, and processing boundaries use the actual host clocks. [Signed timing](../../../target/validation/regional-streaming-registered-vertical-counts-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-registered-vertical-counts-exact-policy-replay-20261118.json) · [Authored signed control](../../../target/validation/regional-registered-vertical-counts-signed-positive-20261118.json)

## Seven-second bound for long vertical packets

At `db00bd3`, the registered regional single-channel coverage release accepts a seven-second bound. A split-window test completes on the second packet at 6.16 s and releases both ready windows in order. A separate incomplete window closes at its deadline and refuses a late suffix. The normal component configuration retains its five-second ceiling, and the regional entry point refuses a seven-second deadline-only selection and any coverage wait above seven seconds. The 34 assembler tests, 62 enabled regional tests and strict Clippy passed.

The same retained 1,134-packet plan replayed at authored 1× cadence. The source-index check verified 536 count frames. GSC retained all 21,514 original indices, including every one of the 2,165 previously withheld prefix samples. Valid observations rose from 13,949 to 19,264, and its longest unbroken detector run rose from 461 to 4,063 samples. It reached 7,523 opening tests and emitted one candidate at the existing unselected threshold of 4.0. PASC reproduced the ordered numerical frame signatures and its three candidates. These are candidate and readiness observations from retained data. Scientific phase and event matches remain unreviewed. [Five- and seven-second comparison](../../../target/validation/regional-registered-vertical-five-and-seven-second-20261118.json) · [Frame readiness](../../../target/validation/regional-registered-vertical-seven-second-readiness-20261118.json)

The shared seven-second setting raised p95 first-observation-to-processing wait from 5.07 s to 7.08 s at GSC and from 5.07 s to 7.06 s at PASC. GSC's maximum wait on coverage releases was 6.164 s. This interval includes waiting behind an earlier window. The authored replay measures processing wait on one Windows host. [Retained replay](../../../target/validation/regional-streaming-registered-vertical-seven-second-20261118.json)

The independent receiver authenticated all 303 policy cuts. Stopped replay matched 301 grids, 303 cuts, 909 content objects and both ledger commits. The historical input produced zero decision revisions. An independent receiver also authenticated issue and expiry from the retained authored control on the same relay and receiver binaries. [Signed timing](../../../target/validation/regional-streaming-registered-vertical-seven-second-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-registered-vertical-seven-second-exact-policy-replay-20261118.json) · [Authored control](../../../target/validation/regional-registered-vertical-seven-second-signed-positive-20261118.json)

## Per-source assembly bounds

At `82074f9`, the descriptor assigns seven seconds to GSC and the shared five seconds to PASC. The check verified both actual deadline intervals on every retained frame. GSC retained all 21,514 source indices, repeated its 7,523 opening tests and emitted the same candidate. PASC reproduced its five-second configuration identity, all 285 ordered numerical frames and the three candidates. Its p95 first-observation-to-processing wait was 5.06 s, compared with 7.06 s under the shared seven-second setting. The 62 enabled regional tests and strict Clippy passed. [Per-source comparison](../../../target/validation/regional-registered-vertical-per-source-comparison-20261118.json) · [Native readiness](../../../target/validation/regional-registered-vertical-per-source-readiness-20261118.json)

Both routes delivered all 1,134 originals. The independent receiver authenticated all 300 policy cuts, and stopped replay matched 298 grids, 300 cuts, 900 content objects and both ledger commits. The historical replay recorded zero decision revisions. A separate retained authored positive control rechecked issue and expiry on the same transport binaries. [Loopback receipt](../../../target/validation/regional-streaming-registered-vertical-per-source-20261118.json) · [Signed timing](../../../target/validation/regional-streaming-registered-vertical-per-source-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-registered-vertical-per-source-exact-policy-replay-20261118.json) · [Authored control](../../../target/validation/regional-registered-vertical-per-source-signed-positive-20261118.json)

The separate archive-only triplet model places the maximum complete-window assembly span at 7.430 s for GSC and 6.170 s for SPF. The other four stations fall within the existing five-second component bound. This is modeled record-end availability before response, resampling, orientation and pick admission. [Triplet packet-end coverage](../../../target/validation/regional-declared-triplet-packet-end-coverage-20261118.json)
