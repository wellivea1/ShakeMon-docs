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
