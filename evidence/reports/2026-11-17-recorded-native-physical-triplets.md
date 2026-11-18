# Native physical triplets and GR2 station motion

## Six-station replay

The same 4,805 original packets from 18 channels and their StationXML epochs entered the normal recorded daemon twice. The /5 working processor used a five-second maximum in both runs. One run released on the deadline. The other could release when the three declared channels each tiled the whole window on their own native grids. All six stations retained the same response, resampling, orientation, health and detector configuration. Source identifiers set membership and StationXML supplied the axes. [Selection contract](../../decisions/0107-declared-native-physical-triplets.md).

Processing followed corrected packet-end order on the exposed 900 s development archive, with a common 60 s UTC offset, 4,722 explicit expiry ticks and one declared final clock. Source order, sample intervals and original packet identities were preserved. The independent index check joined all 5,419 station windows to the original sample grids. Of 1,621,314 source samples, 52,222 belonged to already closed windows. Their withheld prefixes and the surviving source slices accounted for every original index.

| Station | Complete triplet indices before expiry | Available canonical frames | Frames offering valid samples | Valid 50 Hz samples | Candidates | Picks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| DJJ | 897 | 897 | 864 | 43,168 | 5 | 1 |
| GR2 | 898 | 0 | 0 | 0 | 0 | 0 |
| GSC | 520 | 520 | 0 | 0 | 0 | 0 |
| PASC | 897 | 897 | 867 | 43,318 | 20 | 3 |
| SPF | 604 | 604 | 55 | 2,686 | 0 | 0 |
| WSS | 899 | 899 | 869 | 43,418 | 6 | 1 |

The original packets provided complete triplet indices in 4,715 windows. In 4,246, each channel also kept one native phase across its contributing slices. Coverage release closed 4,236 windows earlier and none later. All matched windows agreed on source ownership, stage dispositions, canonical f64 bits where available, masks, offered samples and reset reasons. The maximum observed wait was five seconds.

The two runs produced the same 31 candidate identities and five pick identities, onsets and phase assessments. Twenty-nine candidates and all five picks completed on an earlier authored processing tick. The five pick differences ranged from 1.28 s to 4.54 s. Four picks were indeterminate and one was S. These phase assignments provide insufficient support for the current native source rule. The comparison ran the station processor with source fitting disabled. These are replay service differences under the specified clocks. There is no measured field latency, calibrated phase accuracy or protected detector comparison.

The separate cold-start event-centered cut contained 211 packets and 236 windows. Of 180 complete triplet-index opportunities, 147 produced canonical frames and 11 offered 454 valid samples. Neither release rule reached a candidate or pick on this short initialization. The full replay provides its own continuous prehistory. [Full recorded comparison](../../../target/validation/recorded-native-triplet-full-20261117.json), [event cut](../../../target/validation/recorded-native-triplet-event-first-20261117.json) and [independent source-window and native-product join](../../../target/validation/recorded-native-triplet-physical-source-join-20261117.json).

## Explicit GR2 response and motion

The default compensated-anchor /5 rejected the GR2 degree-five response. A second run explicitly selected the independently checked Nyquist-regularized /6 profile for GR2 alone. Its three-source input included the three leading intersecting records used by the original component reference, for 916 packets. This input convention differs from the 4,805-packet record-start selection above.

Across all 905 common reference windows, the recorded /6 consumer matched 2,713 per-channel correction identities, scalar and corrected hashes, and warmup masks. All 901 available canonical arrays matched bit for bit, along with every validity mask. One additional trailing recorded window had two components and produced no canonical frame. The detector received 43,518 valid samples, emitted two unselected candidates and emitted no pick. [Recorded profile comparison](../../../target/validation/recorded-native-triplet-gr2-response-20261117.json) and [frozen component reference check](../../../target/validation/recorded-native-triplet-gr2-reference-20261117.json).

A motion observer configured for /5 initially withheld /6 input at its profile check. With the recorded observer explicitly bound to /6, it published 860 native PGV and 859 FIR-converted PGA windows, followed by one expiry. The 50 Hz, 0.5–20 Hz basis, amplitude health, validity, causal history and delay gates still apply. Eleven amplitude-excluded windows account for the difference between 43,518 detector-valid and 42,968 amplitude-admitted samples. One otherwise usable window had insufficient FIR history.

An independent calculation used the previously verified GR2 canonical vectors and original sample UTC. It recomputed Z, N, E, simultaneous horizontal and three-component peaks, the 33-tap causal derivative, its coefficient identity and 320 ms delay, warmup and support intervals. All 8,595 peak values fell inside the forward rounding bound. Maximum absolute differences were 1.70 × 10⁻²¹ m/s for PGV and 1.63 × 10⁻¹⁹ m/s² for PGA. The historical default, independent review, prospective evidence and operational qualification retain their existing scope. [Motion receipt](../../../target/validation/recorded-native-triplet-gr2-motion-20261117.json) and [independent native/FIR check](../../../target/validation/recorded-native-triplet-gr2-motion-reference-20261117.json).

## Reproduction

The component comparisons use original private development bytes and metadata with authored local transport and clocks. The public source commits are `9aa0ce9` for declared triplets, `dde45ca` for per-station response and `a25cb8c` for profile-bound motion. The event and full /5 receipts retain the executable, driver and descriptor identities. The /6 numerical and motion receipts bind the earlier independent GR2 component output. Source-clock qualification remains unknown and warning capability is false. [Full replay driver](../../../target/validation/recorded-native-triplet-full-20261117.py), [source-index join](../../../target/validation/recorded-native-triplet-physical-source-join-clock-20261117.py) and [motion reference method](../../../target/validation/recorded-native-triplet-gr2-motion-reference-20261117.py).

## Source consumer on the six-station archive

The old common-producer check refused a candidate on a 630-packet prefix. The station-scoped publisher at `31c2447` checks the origin station, detector configuration, response generation and candidate/pick linkage. On all 4,805 packets and 31 segments it reproduced the station-only physical results, 31 candidates and five pick products. The configured phase policy excluded four indeterminate picks and admitted one S observation. No source hypothesis was born. At `5ee5671` the combined GR2 /6 consumer also reproduced the 907 original motion envelopes and two detector products on 916 packets. [Original refusal](../../../target/validation/recorded-native-source-authority-baseline-20261117.json), [six-station source result](../../../target/validation/recorded-native-source-authority-scoped-20261117.json) and [GR2 source and motion result](../../../target/validation/recorded-native-source-gr2-v6-composition-20261117.json).

## Verified regional sockets

At `8029422`, one finite SeedLink v4 connection served 68 original CI.GR2 and 96 original CI.WSS miniSEED2 packets from the previously exposed archive. These 40,278 source samples intersect the first 65 seconds of the original session, including boundary packets. The workers used pinned StationXML, declared source identifiers and a two-second maximum wait. GR2 selected /6 and WSS selected /5. Host receipt and processing clocks were measured on Windows. The loopback transmission schedule was authored. Historical source-clock accuracy is unknown. These runs provide component evidence. [Socket result](../../../target/validation/verified-socket-physical-triplets-paired-20261117.json).

The recorded daemon read the same verified captures at each station's measured assembly admission, timer and finalization cuts. Every input disposition, component slice, window identity, release reason, physical stage, available canonical-vector digest, validity mask, offered sample count and reset agreed. All 138 pairs of PGA/PGV measurements agreed, including unavailable reasons, valid grid intervals, peaks and conversion history. The comparison reads sealed segment output followed by finalization. Reading finalization first in an earlier check misplaced the last two GR2 motion windows. [Measured cuts](../../../target/validation/verified-socket-physical-triplets-measured-cuts-20261117.jsonl) and [comparison method](../../../target/validation/verified-socket-physical-triplets-pair-20261117.py).

| Station | Verified packets | Windows | Complete coverage | Deadline | Final flush | Canonical frames | Detector-valid samples |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GR2 | 68 | 71 | 60 | 9 | 2 | 63 | 1,568 |
| WSS | 96 | 67 | 51 | 16 | 0 | 64 | 1,618 |

Both motion histories expired. The grid projector emitted 118 window products and two expiry products with zero supported PGA/PGV cells. Six receiver epochs registered, with zero picks or source births. Only three of 71 GR2 windows matched both the canonical digest and mask under the earlier five-second reference schedule. A socket deadline closed an early window with one channel that had three channels under the reference schedule. Subsequent filter history differed. The prior independent numerical result remains specific to its recorded history.

Idle service closed 21 windows. The processing call started between 1.592 ms and 12.183 s after the respective deadlines. The longest observed processing batches were 13.382 s at GR2 and 12.420 s at WSS. These durations cover the scientific pipeline in an unoptimized build. The expensive stage and optimized performance remain unmeasured. [Service and processing clocks](../../../target/validation/verified-socket-physical-triplets-measured-cuts-20261117.jsonl).

### Pressure and cold restart

Two bursts served the same 164 originals with a four-input station queue. With immediate finite shutdown the daemon verified all 164 captures. The journal confirmed 49 scientific deliveries and 106 queue refusals. Nine captures had unknown station outcomes at the drain deadline. Both station summaries and motion closure remained unconfirmed. With time to drain before the final packet, the journal identified each receipt exactly once across 47 scientific deliveries, 107 queue refusals and ten stale-generation inputs. Both motion histories closed. The schedules and counts belong to these executions. [Abrupt shutdown](../../../target/validation/verified-socket-physical-triplets-abrupt-pressure-20261117.json) and [drained burst](../../../target/validation/verified-socket-physical-triplets-pressure-20261117.json).

A fresh process reopened the abrupt run's pinned checkpoint, verified 164 originals and found zero confirmed native frontiers and two unknown instrument tails. It withheld all nine unresolved originals and a repeat probe, then admitted 24 later packets and processed 11 windows at each station. The first recovery run stopped immediately after the last probe and again reached the drain deadline. In the completed repeat, the server waited for pending native windows to close before sending that probe. Both motion histories closed. The authored restart regression separately restored one confirmed frontier, withheld old samples and rejected a changed response generation before reserving the new run. [Retained cold restart](../../../target/validation/verified-socket-physical-triplets-cold-recovery-20261117.json) and [authored restart check](../../../target/validation/shadow-boundary-socket-frozen-daemon-restart-20261117.log).
