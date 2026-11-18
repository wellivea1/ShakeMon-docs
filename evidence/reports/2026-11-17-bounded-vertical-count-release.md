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
