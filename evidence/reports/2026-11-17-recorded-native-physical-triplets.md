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

On the identical integration tree at `348b66a`, WSS socket standby recovery revalidated all three channels in the new session, preserved one closed frontier and withheld an unconfirmed original before admitting three later packets. A separate recorded GR2 /6 run used 43 original packets and an authored colocated site. An independent receiver verified all 35 signed policy snapshots against their original journal bodies, including test issue, update and expiry. A fresh receiver recovered the terminal history with a distinct session nonce. [WSS socket standby](../../../target/validation/regional-physical-standby-retained-wss-20261117.json) and [GR2 signed receiver](../../../target/validation/retained-gr2-original-motion-signed-policy-all-cuts-20261117.json).

## Cold response design

In a production release build of `8029422`, the longest observed physical processing batches were 2.172 s at GR2 and 2.237 s at WSS on a new loopback run. The real assembly cuts differed from the debug run. The release run offered 1,218 GR2 and 1,618 WSS samples, with all 138 windows reproduced at its own measured cuts. [Optimized socket result](../../../target/validation/verified-socket-physical-triplets-release-20261117.json).

To isolate cost, separate processes read the fixed original captures at the debug run's measured assembly cuts. The stage-timing build measured health, response correction, resampling, orientation and coherence. Across two runs per station, deriving the three responses took 2.084–2.272 s for GR2 and 1.960–2.086 s for WSS. Each station derived three designs and reused them on subsequent windows. Health, resampling, orientation and coherence together took less than 32 ms per station over each entire cut. This diagnostic build used the same pipeline and a private timing-only patch. The normal release executable was retained independently. [Stage observations](../../../target/validation/verified-socket-fixed-cut-release-stages-20261117.json) and [timing patch](../../../target/validation/verified-socket-stage-timing-20261117.patch).

At `ca78587` the response design accumulates one normal-matrix entry per signed tap difference and expands it into the existing matrix before solving. Each frequency contributes to 129 signed diagonals across the 65-by-65 matrix. This reduces the Gram summations from 17,309,825 to 528,513 terms per design. Each diagonal keeps the original frequency order and its own compensation residual. The authored regression compared every cell and residual in both accumulation modes. All 39 response-correction tests passed, including SciPy streaming, augmented QR, /6 SVD and failure checks. [Matrix regression](../../../target/validation/shadow-boundary-gram-signed-lag-integrity-20261117.log) and [response conformance](../../../target/validation/shadow-boundary-gram-existing-response-conformance-20261117.log).

| Station | Median original process wall time | Median revised process wall time | Original three-design time, two runs | Revised three-design time, two runs |
| --- | ---: | ---: | ---: | ---: |
| GR2 | 3.242 s | 2.784 s | 2.084–2.272 s | 1.652–1.706 s |
| WSS | 3.029 s | 2.774 s | 1.960–2.086 s | 1.515–1.524 s |

Whole-process medians use three paired trials per station with alternating executable order. They include verified input, scientific processing, output serialization and storage. Across all 12 runs, the normalized input sequences, complete frame observations and ordered native products excluding producer build metadata matched the frozen reference. Concurrent work used the same Windows host. These figures describe the two fixed cuts. The revised normal release socket also matched replay on all 138 windows at its own measured cuts, with maximum observed batch durations of 2.060 s at GR2 and 1.835 s at WSS. Cold startup and idle service remain material costs. [Paired release timings and digests](../../../target/validation/verified-socket-signed-diagonal-paired-20261117.json), [revised stage observations](../../../target/validation/verified-socket-fixed-cut-gram-release-stages-20261117.json) and [revised socket run](../../../target/validation/verified-socket-physical-triplets-gram-20261117.json).

## Six-station socket capacity

The optimized daemon at `ca78587` attempted the same 65-second source cut on six stations over one pooled connection, using GR2 /6 and five /5 instruments. All 18 receiver epochs registered. The run failed on the native journal's 64 MiB byte ceiling. Capture read-back verified 227 of the planned 357 originals. The ordered journal retained 226 station deliveries and 252 frame observations across all six stations. One verified capture had no journaled station-delivery outcome. The 130 remaining planned inputs have no verified capture in this run. Motion closure was unconfirmed. [Capacity result](../../../target/validation/verified-socket-six-station-journal-capacity-20261117.json).

The journal retained 725 records and 66,482,230 bytes. Detailed frame and motion payloads repeat the calibrated input, orientation and health summaries. Ordinary segment rotation also enforces an aggregate byte ceiling. An offline check compressed each complete original JSONL row with zlib level 1 and compared its bounded decoded bytes, including the original newline. All 725 rows round-tripped. Their compressed payloads occupied 15,507,048 bytes before framing. This checks the retained prefix. A production writer, bounded reader, interruption recovery and complete six-station repeat are still needed. [Prefix measurement](../../../target/validation/verified-socket-six-station-journal-capacity-20261117.py).

## Six-station compressed journal

At `21b53aa`, the same six-station, 357-packet plan completed over one verified socket. All 227 wire-payload hashes from the earlier refused run matched the corresponding prefix. The daemon read back all 357 captures and the journal identifies one station delivery for each. All 18 receiver epochs registered. The native journal held 113,874,668 bytes of original JSONL data events in 27,256,010 compressed event bytes. Its 32 sealed data files and terminal record occupied 27,278,513 bytes within the original 64 MiB ceiling. A separate Python gzip reader verified all stored and decoded lengths, hashes, seals and ordinals. An initial pacing observer on Windows held a temporary file without rename sharing and the writer refused promotion. The corrected observer permits rename, uses temporary rows only to pace the loopback peer and verifies scientific results exclusively from sealed files. [Format decision](../../decisions/0108-bounded-compressed-regional-journal.md), [retained result](../../../target/validation/verified-socket-six-station-gzip-20261117.json) and [driver](../../../target/validation/verified-socket-six-station-gzip-20261117.py).

| Station | Windows and motion observations | Valid detector samples |
| --- | ---: | ---: |
| DJJ | 72 | 718 |
| GR2 | 71 | 1,618 |
| GSC | 77 | 0 |
| PASC | 69 | 1,368 |
| SPF | 76 | 0 |
| WSS | 67 | 1,618 |

Recorded replay consumed the exact verified captures at the measured admission, idle and finalization cuts for each station. All 432 windows, original sample slices, reported physical stages, available canonical-vector hashes, masks, reset reasons and paired PGA/PGV measurements agreed. Of 124,073 original source samples, 5,322 samples were offered to the 50 Hz detector after processing. Source processing observed two picks with zero births. The grid projector emitted 500 window products and two expiry products with zero supported cells. All motion histories closed. Sample UTC comes from the historical archive and receipt and processing UTC are unqualified host observations. This is finite component evidence.

A new process reopened the middle /3 checkpoint. It verified all 357 predecessor captures, restored six native frontiers and identified six unknown instrument tails. Six known-old probes were late, and all 18 tail probes and a repeat were withheld. All 54 subsequent originals were admitted with fresh signal history and motion closed. A separate four-slot station-queue burst accounted for all 357 originals across 266 station deliveries, 43 queue refusals and 48 stale-generation inputs. The final packet followed the drain. Motion closed in this case. [Six-station recovery](../../../target/validation/verified-socket-six-station-gzip-cold-20261117.json) and [six-station burst](../../../target/validation/verified-socket-six-station-gzip-burst-20261117.json).

The combined read-ahead build at `1fcb0d4` reached four pending captures out of four, with all 357 verified station deliveries and zero queue drops. Its 432 windows and motion measurements agreed with replay at that run's own assembly cuts. The authored burst pacing yielded 6,440 valid samples. The difference between the two socket runs belongs to their observed processing schedules. [Combined integration result](../../../target/validation/regional-compressed-verified-intake-six-station-20261117.json).

## Signed GR2 reception and authored source exercise

At `1fcb0d4`, 43 original GR2 records produced 35 policy cuts at a private authored site on its recorded schedule. The separate pinned-key receiver verified all 35, adopted issue, update and expiry revisions and reconstructed the final history on restart. Complete frame decoding to authenticated adoption within the receiver process took 3.329 ms at the median and 7.857 ms at the nearest-rank 95th percentile. Sender and receiver UTC were unqualified. The interval excludes the recorded science and policy processing. [Receipt and clock boundaries](../../../target/validation/regional-signed-shadow-receiver-timing-20261117.json).

At local preview `5ba72d8`, an authored six-station loopback with an authored UTC anchor and actual elapsed monotonic time registered 18 epochs. Its 450 raw records produced six original picks, one source birth, three source revisions, six arrival revisions and four withdrawals on loss. The exercise covers source lifecycle behavior for those inputs. Its counts carry no catalog accuracy or prospective alert qualification. [Focused execution](../../../target/validation/regional-source-availability-authored-six-station-20261117.log).

## Host-clock policy and acknowledged decisions

At clean producer `425479a`, the normal daemon sampled its host clock for grid admission, private target evaluation and decision submission. On 66 newly authored miniSEED 3 records, 23 grid batches yielded 26 original cuts and 21 supported nominal-site evaluations. The ledger acknowledged two issues, 19 updates, one expiry and one cancellation. The fixture waited for the actual expiry cut before sending its final triplet. On 68 original historical GR2 miniSEED 2 records with original StationXML, 35 grid batches yielded 37 original cuts. All site scores were unavailable and the ledger issued zero decisions. Both runs closed, with zero refused or unprocessed policy batches. Earlier runs at different measured cuts have separate receipts. [Original cuts and independent verification](../../../target/validation/regional-host-observed-policy-custody-425479a-20261117.json).

For each grid the independent reader compared the nominal-site reference and retained parent payload with its original ordered grid journal row, checked the selected cell value and measured clock order, and verified the policy, target and evidence digests. Every published head matched its original ledger commit and durable acknowledgement. Each active revision fit the original evaluation's UTC and monotonic bounds. SHA-256 identifies these bytes. Source clock accuracy, host UTC synchronization, policy calibration, continuous runtime and operational warning qualification remain open. [Producer contract](../../../guide/reference/development-regional-ingress.md#private-observed-motion-policy).

At integrated `6ef1383`, a separately running relay and pinned-key receiver authenticated the first 12 authored cuts while the producer was running. A fresh receiver session recovered the exact terminal cut 26. A second comparison presented each of the 26 original authored cuts on a staged schedule and verified all actions. The same relay and receiver authenticated all 37 original GR2 cuts from `425479a` with zero decisions. With original cut 2 withheld, the receiver adopted only cut 1. Restoring the exact missing bytes and starting a fresh session allowed adoption of cut 3. [Active producer and recovery](../../../target/validation/regional-signed-active-host-composed-20261117.json), [staged authored comparison](../../../target/validation/regional-signed-all-authored-host-composed-20261117.json), [staged GR2 comparison](../../../target/validation/regional-signed-all-gr2-host-frozen-20261117.json), [missing predecessor](../../../target/validation/regional-signed-gap-recovery-composed-20261117.json).

At `562c295`, eleven advancing authored cuts were timed during a concurrent aggregate on the same Windows host. Grid offer to evaluation took a median 0.550 ms on the producer monotonic clock. Evaluation to decision stamp took a median 16.660 ms on ten advancing decision cuts. Complete decoded frame to authenticated adoption took a median 1.819 ms on the receiver monotonic clock. The ten cross-process decision-stamp to adoption differences had a median of 49.507 ms on unqualified host UTC. The receiver also retained the producer's confirmed final disposition. At `1c58bac` a relay restart under the same declaration preserved order: the receiver adopted cut 3, refused cut 2 from the restarted relay and recovered at cut 4 under a fresh challenge. [Per-cut timing](../../../target/validation/regional-signed-active-host-clock-boundaries-20261117.json), [final disposition](../../../target/validation/regional-signed-active-final-disposition-20261117.json), [restart regression](../../../target/validation/regional-signed-declaration-restart-order-20261117.json).

## Bounded primary journal rollover

At `6ef1383`, 448 KiB gzip segment files on the original 357-packet plan exhausted the 63-file directory after 276 verified captures. Exactly 275 captured events and 274 station deliveries were in the sealed prefix. The terminal reported three discarded queued events and an unknown suffix. The corrected independent reader counted 276 original `.eewc` objects and 276 manifests. Its first engineering receipt used the wrong raw-file suffix. [Corrected refusal](../../../target/validation/regional-primary-journal-63-file-refusal-verified-20261117.json).

At `b572b43`, the same six stations, 448 KiB limit and 357 original packets crossed the first directory boundary with two selected epochs. The 84 sealed data files, first epoch manifest and terminal occupied 27,244,687 bytes. The original 64 MiB stored ceiling and 256 MiB decoded ceiling applied across both directories. Independent read-back matched all 357 original capture payloads in wire order and all 357 station deliveries, comprising 124,073 samples. The actual processing cuts produced 432 native windows, 6,490 valid samples and 432 motion observations. All station queues reported zero drops and motion closed. [Receipt](../../../target/validation/regional-primary-journal-epoch-rollover-20261117.json) and [format decision](../../decisions/0109-bounded-primary-journal-epochs.md).

A cold successor consumed a pinned /4 checkpoint taken in the second directory. A first harness attempt changed the localhost port and the daemon correctly refused the changed delivery identity during preflight. Using the registered endpoint, the daemon verified all 357 original raw records and identified 68 outside the checkpoint prefix. Six station frontiers were restored. The 79 new records comprised six late prefix probes, 18 uncertain-tail probes and one repeat withheld, and 54 later admitted. There were zero queue drops and the successor's /3 journal and station motion closed. In a separate fresh run the harness reserved the successor directory before handoff. The writer preserved its marker and the first manifest. It retained 278 capture events and 277 station deliveries from 280 verified raw records, reported four discarded queued events and marked the station-motion outcome unconfirmed. The separate grid writer confirmed its own terminal. [Cold successor](../../../target/validation/regional-primary-journal-epoch-cold-20261117.json) and [occupied directory](../../../target/validation/regional-primary-journal-epoch-collision-20261117.json).

The ordinary selection omitted optional scientific frame diagnostics on the same 357-packet plan at `b572b43`. The two runs used identical original packet order and each retained 432 active station motion observations and zero station queue drops. The ordinary run required 18,135,735 primary journal bytes, 74,778,606 decoded event bytes and 58 files. With detailed frame diagnostics its earlier counterpart required 27,244,687 primary journal bytes, 113,556,211 decoded event bytes and 84 files. The observations had their own actual processing schedules. At integrated `0fdbf56` the combined six-station run admitted all 228 policy batches and a separate receiver authenticated all 230 original cuts, including the final upstream closure. Historical sample ages produced zero decisions. [Ordinary-path comparison](../../../target/validation/regional-primary-journal-ordinary-footprint-20261117.json) and [combined signed result](../../../target/validation/regional-primary-epochs-observed-policy-e2e-20261117.json).

### Independent replay of the measured policy rule

A standalone reader recomputed the nominal-site PGA score, source membership, maximum data age, hysteresis, lease limits and action sequence on the two original `425479a` runs. On 26 authored cuts it reconstructed all 23 actions and the exact monotonic deadlines of all 21 active revisions. On 37 GR2 cuts it reconstructed zero actions. For the authored active revisions, the elapsed unqualified UTC from the newest contributing valid 50 Hz sample to submission ranged from 4.556 to 22.267 seconds, with median 13.202 seconds. The input generator intentionally produced recent past sample times. This measures the age of the canonical grid sample. The original sensor clock and end-to-end field warning time remain unqualified. Cut /1 supplies the original command stamp for submitted actions. For its unchanged cuts the independent check used the evaluation clock because the later eligibility-check reading was unavailable. [Per-cut reference and boundaries](../../../target/validation/regional-observed-policy-independent-rule-replay-20261117.json).

At local `e1c3824`, cut /2 retains the producer's actual decision-check reading after evidence storage. A changed cut includes the producer's reading after it observed the durable acknowledgement. An unchanged cut records an explicit null acknowledgement. The reader preserves complete /1 histories with their original timing limits and rejects mixed-version chains, backwards service order and changed revisions whose stored submission stamps differ.

The independent rule replay reproduced all 26 authored cuts with the measured clocks, including the three no-submit outcomes and all 23 revisions. It reproduced all 35 no-submit cuts on a separate run of 68 original GR2 records. Check-to-observed-acknowledgement on the 23 changed cuts ranged from 13.235 to 18.458 ms, median 15.359 ms. The interval includes storage, polling and scheduling. With the second acknowledgement name occupied in a fresh run, the ledger wrote an issue at sequence 3. The immutable cuts retained the acknowledged head at sequence 2 and advertised neither the unacknowledged issue nor a terminal result. All 66 authored inputs were read back and station motion closed. The separate live relay/receiver authenticated the advancing producer prefix and a fresh session recovered terminal cut 26. [Independent service replay and failed acknowledgement](../../../target/validation/regional-policy-measured-service-replay-20261117.json) and [actual separate receiver](../../../target/validation/regional-signed-active-service-clocks-20261117.json).

Two fresh Windows writers independently repeated each `e1c3824` history from its sealed direct-motion grid journal, original site/profile bytes and original producer startup, evaluation and decision-check stamps. Each writer regenerated the nominal-site references and evaluations from the original grid envelopes. It checked the action against the separate scalar reference and used the production decision owner and storage code to create new control and ledger files in an empty local directory. For the 26-cut authored history every one of the 25 commits and 25 control files matched the original byte for byte. For the 35-cut GR2 history both commits and both control files matched. All 61 reference and evaluation digests matched on each repetition. The receipt pins the library artifacts, compiler, original producer identity, reference and local repeat program. This covers the direct-grid-to-decision boundary of DP-14 on the pinned Windows platform. Raw transport to canonical decision and the other release paths remain open. [Canonical ledger repeats](../../../target/validation/regional-canonical-policy-ledger-repeat-20261117.json).

## Ordinary raw-to-motion replay and decision lineage

On November 18, `7d1708c` retained the original assembly-start reading for successful working inputs, published advances and the finish. Earlier ordinary journals stored the station-worker start time and omitted the actual assembly-start field unless detailed frame diagnostics were selected. The change carries the core's existing reading through the production path. The normal recorded daemon can now use those exact cuts while the original ordinary journal omits bulky intermediate frames.

The authored run re-read 66 original miniSEED 3 captures and reproduced all 66 input dispositions and all 22 active station motion windows. The historical GR2 run re-read 68 miniSEED 2 originals, used six recorded advances and reproduced all 68 dispositions and 71 active motion windows. Finite-window PGA and PGV, quality, channel and metadata references, resampled-value hashes, model/configuration identities and conversion coefficients matched. Zero complete station-motion envelopes matched. In both runs five payload fields differed: original session start UTC, availability UTC, motion processing start, motion processing completion, and timing inside the input-frame summary. The envelope's publication times also follow the recorded execution. [Authored raw replay](../../../target/validation/regional-ordinary-assembly-authored-20261118.json) and [GR2 raw replay](../../../target/validation/regional-ordinary-assembly-gr2-20261118.json).

The independent reader verified each original capture chunk and manifest, transport payload, miniSEED identity, arrival stamps and retained StationXML. Re-running the production decoder on the same inputs reproduced each complete normalization summary. For the authored records an independent reader decoded 6,600 integers and reproduced every record’s sample-bit digest. For each contributing station product the reader checked the digest of the exact original JSON payload, traced its named component slices to the half-open sample indices of their original captures, and compared available motion coefficient hashes with the little-endian IEEE-754 coefficients in the pinned Rust source. All 21 active authored policy revisions linked back to their contributing motion windows. The 22 authored windows had 66 explicit current-window slices. GR2's 71 windows had 266 such slices and its aged data produced no active decisions. Immediate-window membership and prior recursive filter history have distinct scopes. [Exact per-decision paths and original identities](../../../target/validation/regional-observed-original-waveform-lineage-20261118.json).

### Restoring original clocks and rebuilding the decision history

At `7d1708c` a separate clock-conditioning check restored the original session UTC and three measured clock pairs to the raw-replayed physical station product: frame completion, motion start and motion completion. It recomputed waits, durations, availability, the envelope's creation and effective times and its fixed lease expiry. All 22 authored and 71 GR2 active motion payloads and complete envelopes then matched the original journal bytes. This result uses specifically retained host observations. The ordinary unconditioned replay above produced zero complete envelope matches. [Per-window clock inputs and byte identities](../../../target/validation/regional-restored-motion-clocks-20261118.json).

At `61e4450` emitted grid rows also bind the original native input-lease check and a digest of the ordered batch of typed station-motion envelopes. The actual projector reran on the regenerated station envelopes using the original lease check and its published evaluation and completion clock readings. The comparison matched the bytes of each complete grid-product batch and exercised withdrawal at finite station closure. Recomputed grids fed the original policy at its original evaluation and service clocks. The independent scalar rule agreed with the selected actions. Two fresh downstream writers reproduced every original reference and evaluation digest, canonical ledger commit, registration and acknowledgement.

| Original station run | Raw records | Active / expired station envelopes | Reproduced grid updates | Policy cuts | Ledger commits / control files |
| --- | ---: | ---: | ---: | ---: | ---: |
| Authored XF.REG01 | 66 | 22 / 1 | 23 | 26 | 25 / 25 |
| Historical CI.GR2 | 68 | 71 / 1 | 34 | 36 | 2 / 2 |

The authored history includes two issues, 19 updates, one expiry and one cancellation. The aged GR2 inputs yielded zero decisions. Separate staged receiver sessions authenticated all 26 and 36 original cuts and their terminal dispositions. During actual authored production a receiver also authenticated cuts 1–12, then a fresh session recovered terminal cut 26. Transport nonces and signatures belong to their observed sessions. This reconstructs an experimental one-site observed-motion decision on a pinned platform, conditioned on original recording and timing evidence. Prospective warning, multi-station source reconstruction and cross-platform timing remain open. [Clock-conditioned chain](../../../target/validation/regional-raw-grid-policy-canonical-chain-20261118.json), [live receiver](../../../target/validation/regional-raw-grid-signed-active-20261118.json), [all authored cuts](../../../target/validation/regional-all-raw-grid-signed-authored-20261118.json), [all GR2 cuts](../../../target/validation/regional-all-raw-grid-signed-gr2-20261118.json).

### Six-station reconstruction from the original concurrent run

Two starts at `f5bf167` ended before the first waveform record or complete checkpoint. Both journals contained the header and first station. The second daemon reported a closed checkpoint channel. A threaded regression reproduced the failure by waiting through the periodic write interval between station registrations. At `58fdb9c` both journal writers defer periodic publication until the declared initial roster is present. An explicit confirmation still rejects an incomplete roster. Both writers passed the regression, checkpoint recovery tests and strict eewd Clippy. [Failed starts and before-fix regression](../../../target/validation/regional-checkpoint-partial-roster-before-20261118.json), [post-fix writer tests](../../../target/validation/shadow-boundary-checkpoint-roster-boundaries-20261118.log), [daemon tests](../../../target/validation/shadow-boundary-checkpoint-roster-daemon-20261118.log).

The corrected daemon consumed 357 previously retained originals from DJJ, GR2, GSC, PASC, SPF and WSS at local playback sockets. It read back every original and delivered 124,073 source samples. The station owners produced 432 active windows with 4,372 valid samples on this run's assembly schedule, followed by six expired envelopes. The compressed primary journal used 80 segments and 27,166,369 stored bytes. Station-by-station replay of those raw objects and pinned StationXML reproduced the admission dispositions and scientific content of every active window. [Captured run](../../../target/validation/regional-six-original-grid-rollover-20261118.json), [six independent station comparisons](../../../target/validation/regional-six-original-grid-paired-stations-20261118.json).

With original session and stage clocks restored, replay reconstructed the station envelopes and their original dispatch order. Two fresh downstream executions reproduced all 251 grid batches and all 253 site references and evaluations, including the final upstream closure. Both regenerated ledgers matched the two original commits, registration and acknowledgement byte for byte. These aged historical records produced zero policy actions. Independent staged reception authenticated all 253 original cuts. The first staging harness sampled the transcript before the receiver's final write and observed normal process exit on its next check. Rereading the completed transcript resolved that observation race on the unchanged producer files. [Two complete reconstructions](../../../target/validation/regional-six-raw-policy-chain-20261118.json), [authenticated receipt](../../../target/validation/regional-six-original-grid-all-signed-20261118.json).

This is finite component evidence on Windows. Reproduction depends on the original host session, processing and admission clocks, the concurrent station batch order, and the acknowledged end of input. The source sample clock and host UTC accuracy remain unqualified. The authored issue and revision cases above supply complementary lifecycle coverage.

## Historical waveform stream at 1× on 18 November

The retained SCEDC CI.GR2 waveform and StationXML supported two clock tests. Both ran on this Windows host without provider contact. All alert decisions used a private colocated site and engineering thresholds. The experimental warning capability stayed disabled.

- A loopback SeedLink v4 peer sent 68 original three-component miniSEED records, 20,399 samples total, over 67.20 s. The peer used differences between record-end times to schedule each send. The regional daemon read back and processed all 68, with zero queue drops or refused normalizations. Its host clock remained in 2026 and the waveform sample times remained in March 2017. The policy produced zero decision revisions. Maximum measured station queue residence was 11.90 s on this run.
- In the historical-clock drill, the recorded-series daemon received one of 43 packet descriptors per release over 41.51 s, then received the terminal clock at 46.51 s. The test derives each historical availability time from the original record end plus a modeled 60 s. The two repeats each issued once, updated six times and expired once. A separate receiver authenticated all 31 policy snapshots from the first journal and recovered its last state in a new signed session.
- In the repeat, the first issue had replay offset 32.58 s and was observed in the sealed output at 60.16 s elapsed. The final expiry had replay offset 46.51 s and was observed at 73.00 s elapsed. This difference includes local processing, journal publication and polling, with other tests using the same host. It does not measure original provider latency or warning lead time.
- A separate fresh authored waveform control exercised the host-clock path with the producer still running. An independent receiver authenticated 12 successive snapshots, including issue, update and expiry, then reconnected at the final snapshot. The full producer history also included cancellation.

Run `python replay_gr2.py` in the private corpus directory `historical-stream-drill-20261118`. The launcher checks the daemon and schedule hashes, opens a new output directory, prints decisions with both clocks, and verifies the resulting counts. The dated private receipt links the original capture, host journal, signed receiver transcripts and repeat timeline. [Drill receipt](../../../target/validation/historical-stream-drill-20261118/receipt.json)

## Six-station event and lead-in at 1×

A private Windows loopback run on `4887690` sent original SCEDC waveforms for catalog event 37829080. The input covers a 120 s lead-in with no other event in the retained catalog and 90 s after the origin. Both routes sent at 1× using differences between corrected record-end timestamps. The archive supplies original sample times and no recorded provider arrivals. The run kept the historical sample UTC, original metadata, current host clock and existing experimental policy configuration. [Pinned input](../../../target/validation/regional-streaming-six-station-inputs-20261118.json)

| Boundary | Observed on this host |
| --- | --- |
| Current host ingress | 1,134 packets sent, verified and delivered across 18 channels and six stations. Zero station queue drops or resets. Sender schedule lag p95 0.64 ms. |
| Capture to native station processing | Monotonic p50 49.3 ms, p95 16.26 s and maximum 24.05 s. Station-queue residence p95 16.21 s. |
| Direct-motion projection | The 16-batch pending queue filled at approximately T+32.7 s in the lead-in. The worker processed 48 batches, refused 878 and left 16 previously accepted batches unprocessed. |
| Policy and signed observation | The policy still recorded 47 evaluations from admitted grids and ended in `upstream_lost`, with zero decision revisions. An independent receiver authenticated all 49 cuts and a fresh session recovered the final cut. Grid admission to evaluation p95 2.90 ms. Evaluation to decision check p95 27.33 ms. Receiver verification p95 2.79 ms. |

The active receiver reached its observation deadline while waiting for its higher update ceiling. Exact cut digests show that it had received every cut the producer published, and the terminal receiver exited successfully. The source worker recorded zero native picks or births. Capture and processing timings use the producer's monotonic clock. Comparisons from producer decision checks to receiver receipt use unqualified same-host UTC and include relay and delivery time. Other checks were active on this host. The experiment leaves performance, source accuracy, originally observed arrival times and warning lead time unqualified. [Loopback receipt](../../../target/validation/regional-streaming-six-station-loopback-20261118.json) · [Signed timing](../../../target/validation/regional-streaming-six-station-signed-timing-20261118.json)

Repeat from the pinned checkout with the [loopback launcher](../../../target/validation/regional-streaming-six-station-loopback-20261118.py), the exact commit, daemon binary, receiver binary and a fresh output receipt path. The [timing check](../../../target/validation/regional-streaming-six-station-signed-timing-20261118.py) takes the drill directory, commit, loopback receipt and a fresh timing receipt path.

## Bounded projection repeat

The repeat used the same 1,134 original packets, 120 s catalog-quiet lead-in, 90 s post-origin interval, and pinned policy configuration. At `e219675`, collection in the projection worker still filled the 16-slot station queue after 23 processed batches. At `99e141a`, the separate collector kept receiving during projection, then filled its one completed-cut slot after 52 batches. Both runs retained every raw packet and authenticated their respective 7 and 8 policy cuts. [First repeat](../../../target/validation/regional-streaming-six-station-cadenced-20261118.json) · [Detached collector repeat](../../../target/validation/regional-streaming-six-station-detached-cadence-20261118.json)

At `833727c`, the projector encodes each original station batch once, uses those bytes for the ordered cut digest, and can queue three completed cuts under the existing 16 MiB payload and two-second input-age bounds. The descriptor selected a 500 ms collection interval. The projector consumed and journaled all 952 original station batches with zero refusals. The largest cut held 13 inputs. The oldest input at the measured projection check was 1.301 s. Raw verification and station delivery both reached 1,134. Station queue residence remained 12.38 s at p95 and 23.45 s at maximum. Host load varied across these engineering runs. [Retained-waveform receipt](../../../target/validation/regional-streaming-six-station-projection-cut-20261118.json)

The independent observer authenticated all 279 original cuts in order and recovered the final cut in a fresh session. The active receiver reached its configured observation deadline while waiting for additional updates. The producer completed upstream closure with zero decision revisions and zero native picks. The stopped replay matched 277 grid batches, 279 policy cuts, 837 content objects and both ledger commits using original host service clocks. An independent receiver authenticated the issue and expiry decisions of a separate fresh authored waveform control on the same revision. [Signed timing](../../../target/validation/regional-streaming-six-station-projection-cut-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-projection-cut-exact-policy-replay-20261118.json) · [Authored control](../../../target/validation/regional-projection-cut-signed-positive-20261118.json)

The [repeat launcher](../../../target/validation/regional-streaming-six-station-projection-cut-20261118.py) and [timing verifier](../../../target/validation/regional-streaming-six-station-projection-cut-signed-timing-20261118.py) accept fresh output paths with the same arguments as the original six-station drill.

## Pinned response preparation before ingress

The original `833727c` journal places the first assembly-to-motion interval at 2.69–8.09 s across the six stations. At `c242c3b`, the opt-in regional descriptor field `verified_station_response_preparation_utc_nanos` selects a sample UTC for resolving each declared triplet channel in pinned metadata. Startup prepares the immutable designs before opening waveform connections and records the exact snapshot and epoch digests. Processing still checks the admitted waveform epoch, actual sample rate, sensitivity frequency and SI unit for exact reuse. Preparation leaves causal filter histories empty, and the focused regression compares the first prepared and cold output directly and checks rederivation under a different epoch.

The repeat prepared all 18 channels in 49.21 s. The first original packet arrived 4.43 s after preparation finished. On this Windows host, station queue p95 was 0.70 ms and the maximum was 30.15 ms, compared with 12.38 s and 23.45 s before preparation. The first assembly-to-motion interval was 11.02–27.95 ms across the six stations. Both runs used the same original packet plan at authored 1× pacing. Host load varied. [Startup comparison](../../../target/validation/regional-streaming-six-station-startup-comparison-20261118.json) · [Repeat launcher](../../../target/validation/regional-streaming-six-station-prepared-response-20261118.py)

Both routes verified and delivered all 1,134 original packets. The station processors reported 302 available frames out of 1,278, with zero phase candidates or picks. Projection accepted and processed all 1,009 station-motion batches with zero refusals, retained all original batch references and closed normally. The independent receiver authenticated all 301 original policy cuts, and a fresh session recovered the terminal cut. The stopped replay reproduced 299 grid batches, 301 cuts, 903 content objects and both ledger commits. The historical run produced zero decision revisions. Separately, the same relay and receiver authenticated all nine cuts from the retained authored control, including issue and expiry. These are finite engineering observations with historical sample times. Provider arrival latency, prospective source accuracy and warning lead time remain unqualified. [Retained-waveform receipt](../../../target/validation/regional-streaming-six-station-prepared-response-20261118.json) · [Signed timing](../../../target/validation/regional-streaming-six-station-prepared-response-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-prepared-response-exact-policy-replay-20261118.json) · [Authored control](../../../target/validation/regional-prepared-response-signed-positive-20261118.json)

## Matched triplet assembly deadlines

The two-second run's 302 available orientation frames contained zero valid samples. The other 976 frames were withheld for incomplete components or unavailable resampling. The active frame products report 1,135 channel resampling refusals for incomplete input spans. An independent archive-only enumeration found 301 complete one-second triplets within two seconds of the first contributing packet under the authored record-end schedule. No station had more than five consecutive complete windows in that model. The enumeration requires unique input coverage and makes no claim about original provider arrivals or the runtime's timestamp-precision admission. [Frame and coverage census](../../../target/validation/regional-retained-triplet-release-diagnosis-20261118.json) · [Census script](../../../target/validation/regional-retained-triplet-release-diagnosis-20261118.py)

The same `c242c3b` binaries replayed all 1,134 original packets at 1× with a five-second assembly limit, the existing configured ceiling. The run reused the detector settings, StationXML snapshots, response selections and policy files with fresh loopback sockets. It produced 1,085 available orientation frames and 36,440 valid samples across DJJ, GR2, PASC, SPF and WSS. GSC still had zero valid samples. Host-monotonic observation wait p95 was 5.09 s, compared with 2.10 s in the two-second run. This interval starts at first observation of the component window. [Five-second replay](../../../target/validation/regional-streaming-six-station-five-second-assembly-20261118.json) · [Repeat launcher](../../../target/validation/regional-streaming-six-station-five-second-assembly-20261118.py)

The station workers emitted eight candidates and two refined indeterminate picks. The PASC and DJJ onsets were 30.532 s before and 39.728 s after the catalog origin respectively. These onsets have no adjudicated phase or event match. The source consumer observed both picks and withheld them at its 30-second sample-age guard because the service used current host UTC. It admitted zero observations and produced zero births. The retained source configuration uses an unrelated PASC-area source grid. This run establishes receipt and processing boundaries for the retained waveform path. Scientific phase accuracy and regional source accuracy remain open.

Projection processed all 832 accepted station-motion batches with zero refusals. The independent receiver authenticated all 288 policy cuts and recovered the final cut in a fresh session. The stopped check reproduced 286 grid batches, 288 cuts, 864 content objects and both ledger commits. The historical run recorded zero decision revisions. [Signed timing](../../../target/validation/regional-streaming-six-station-five-second-assembly-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-five-second-assembly-exact-policy-replay-20261118.json)

Two runs through the network-free recorded regional processor retained the same 1,134 ordered manifest pins, all accepted-pending input dispositions and both original onset timestamps and phase classifications. The observed-UTC replay withheld both picks at availability admission. The second replay applied one authored offset to processing UTC based on the minimum observed packet-end-to-assembly UTC difference and a 1 ms margin. It kept original receipt UTC, sample UTC and recorded monotonic processing intervals. Both picks then reached phase admission and were excluded as indeterminate under the same policy. Both replays admitted zero source observations. [Clock control](../../../target/validation/regional-retained-phase-source-clock-control-20261118.json) · [Control launcher](../../../target/validation/regional-retained-phase-source-clock-control-20261118.py)

## Per-station triplet assembly deadlines

The archive record-end model found that covering the retained complete triplets required up to 7.430 s at GSC and 6.170 s at SPF. At `6871670` the same 1,134 records ran over two loopback routes under the same 1× schedule, response profiles and policy. Complete-coverage release used eight seconds for GSC, seven for SPF and five for the other stations. The regression checks that a complete triplet can release at 7.43 s with the eight-second setting and that a missing component still closes at the deadline. [Archive coverage](../../../target/validation/regional-declared-triplet-packet-end-coverage-20261118.json) · [Retained replay](../../../target/validation/regional-streaming-six-station-per-station-triplets-20261118.json)

| Measure | Shared five seconds | Station-specific deadlines |
| --- | ---: | ---: |
| Available orientation frames out of 1,278 | 1,085 | 1,243 |
| Valid detector samples | 36,440 | 52,958 |
| GSC valid samples | 0 | 8,668 |
| SPF valid samples | 968 | 8,818 |
| Unselected candidates | 8 | 11 |
| Refined picks with indeterminate phase | 2 | 3 |
| Observation wait p95, seconds | 5.090 | 7.111 |

The remaining four stations retained their valid sample counts and candidate and pick counts. PASC and DJJ retained the same onsets and phase assessments. GSC's additional onset was 69.828 s after the catalog origin, with no adjudicated event or phase match. The three historical picks all exceeded the unchanged 30-second source age window under observed host UTC. The source journal recorded zero admitted observations and births. The reported observation wait begins at first host observation of the component window. The study uses authored record-end pacing and therefore leaves original provider latency, phase accuracy and warning lead time undetermined. [Matched comparison](../../../target/validation/regional-retained-per-station-triplet-comparison-20261118.json)

An independent receiver authenticated all 264 live policy cuts and recovered the terminal cut through a fresh session. The stopped policy replay reproduced 262 grid batches, 264 cuts, 792 content objects and both ledger commits. It retained zero decision revisions. The same relay and a separate receiver authenticated all nine cuts in the existing authored issue-and-expiry control. [Signed timing](../../../target/validation/regional-streaming-six-station-per-station-triplets-signed-timing-20261118.json) · [Stopped replay](../../../target/validation/regional-per-station-triplets-exact-policy-replay-20261118.json) · [Authored control](../../../target/validation/regional-per-station-triplets-signed-positive-20261118.json)

The two clock-control replays reproduced each original source identity, candidate crossing, onset, picker, family and refinement state. Each consumed the same 1,134 deliveries. The observed-UTC arm withheld three picks at availability admission. Changing only the supplied processing UTC by the declared constant offset let all three reach phase admission, where the unchanged indeterminate-phase rule excluded them. Both cases admitted zero source observations. The original sample and receipt UTC and the assembly monotonic intervals were retained. [Clock control](../../../target/validation/regional-per-station-triplet-source-clock-control-20261118.json) · [Original and replay pick comparison](../../../target/validation/regional-per-station-triplet-pick-clock-verified-20261118.json)

Enabling full frame diagnostics on a fresh live repeat reached the aggregate primary journal storage limit. The daemon stopped with 2,467 confirmed events and 58,532,977 bytes of stored data. The sealed journal declared an unknown suffix and recorded one discarded queued event. This run provides bounded-failure evidence and incomplete exposure. The clock controls above replay the original complete trial. [Live diagnostic stop](../../../target/validation/regional-live-triplet-diagnostics-capacity-20261118.json)

The recorded adapter replayed the original complete trial with its existing frame diagnostics. It retained 11 candidates, including eight declined by the picker. The three picks reproduced the original source channels, crossings, onsets, algorithms and families. The recorded measurements agree with their stored f64 bits. All three passed the existing rectilinearity minimum of 0.7. The P path requires a horizontality of at most 0.3 and a horizontal-to-vertical growth ratio of at most 0.5. The measured arguments explain each unselected classification. [Recorded diagnostic receipt](../../../target/validation/regional-recorded-per-station-triplet-pick-diagnostics-20261118.json) · [Verified phase inputs](../../../target/validation/regional-per-station-triplet-pick-diagnostics-verified-20261118.json)

| Station | Rectilinearity | Horizontality | Horizontal-to-vertical growth | Requirement missed |
| --- | ---: | ---: | ---: | --- |
| PASC | 0.927 | 1.000 | 1.704 | Direction and growth |
| DJJ | 0.851 | 0.061 | 1.108 | Growth |
| GSC | 0.752 | 0.799 | 0.479 | Direction |

## Full retained development interval

The exact `6871670` daemon processed the original 4,805 records selected from the 900-second private development interval. Production header inspection recovered every corrected sample time and matched the original 1,134-record live-plan subset. The recorded daemon matched all 4,805 normalized start and end times to that inventory. Both deadline settings share the same pinned raw inputs. The authored processing clock delivers at each corrected record end and advances every 100 ms between deliveries. The fixture capture stamps are authored before the interval. The unchanged 30-second source window and indeterminate-phase rule use the earlier uniform 63×63 regional development grid for both settings. [First-arm evidence](../../../target/validation/regional-full-retained-triplet-first-arm-20261118.json) · [Replay driver](../../../target/validation/regional-full-retained-triplet-source-20261118.py)

The station-specific arm offered 260,058 valid detector samples and produced 39 unselected candidates and six refined picks. The shared five-second arm offered 175,958 valid samples, 33 candidates and five refined picks. GSC gained 43,318 samples and SPF gained 40,782. The four stations that kept their deadlines reproduced the ordered canonical frame digests, validity, resets, candidate fields and picks exactly. The two arms reproduced all 4,805 normalized inputs and processing clocks. [Deadline comparison](../../../target/validation/regional-full-retained-triplet-source-comparison-20261118.json)

Every pick in the station-specific arm passed the sample-age window. Both arms admitted the same PASC S observation and excluded all indeterminate picks. The maximum overlap eligible by age and phase was one station in each arm. The four-station minimum withheld source birth and the solver made zero evaluations. The retained catalog lists three events during the input span. Pick and event assignments are unadjudicated. [Source admission and catalog context](../../../target/validation/regional-full-retained-triplet-source-comparison-20261118.json)

At `6569b4e`, the assembly object can select the existing fixed unselected Baer–Kradolfer detector. The default recorded replay reproduced all 14 original ordered candidate and pick payloads across 1,134 deliveries. Station configuration pins, source configuration and source counters matched. [Default compatibility](../../../target/validation/regional-classical-default-compatibility-20261118.json) · [Focused tests](../../../target/validation/regional-native-classical-comparison-focused-20261118.log)

Baer–Kradolfer consumed the same normalized records and ordered physical frames as the station-specific STA/LTA arm, with matching canonical digests, masks and resets at all six stations. It produced 235 candidates and 21 refined picks. One WSS P assessment and four PASC S assessments reached the source consumer. The other 16 picks were indeterminate. At most one station was eligible at a time, and the source solver made zero evaluations. The receipt check initially compared the authored JSON literally against the daemon's expanded default response fields. The recovered receipt verifies the effective settings on the same sealed execution. [Paired method comparison](../../../target/validation/regional-full-retained-classical-comparison-20261118.json) · [Sealed Baer–Kradolfer run](../../../target/validation/regional-full-retained-baer-source-20261118.json)

On the same revision, an independent receiver authenticated all nine staged authored cuts including issue and expiry. These cuts came from the original authored producer. The retained natural runs supplied no source birth or scientific event or warning-time qualification. [Authored signed control](../../../target/validation/regional-native-classical-signed-positive-20261118.json)

## Exact reference coverage and phase refusals

The six previously exposed STP phase files contain one event inside this retained interval with original P and S references on at least four exact waveform stations. Event 37829088 has exact references at DJJ, GR2, SPF and WSS. Its PASC references carry location 10 and the retained waveform is location 00. Every exact vertical reference arrival is covered by a production-normalized record. At each of the four stations, both methods offered 250 eligible samples with an available characteristic across five whole frames contained in the existing development proximity interval. Both methods emitted a candidate near each original P reference. The offsets of the first compatible crossings were +0.200 to +0.424 s. WSS refined at +0.344 s under both methods, with STA/LTA indeterminate and Baer–Kradolfer P. These offsets describe nominal proximity to uncertain provider references. [Exact-channel screen](../../../target/validation/regional-retained-exact-phase-screen-20261118.json)

DJJ's original candidate was declined on rectilinearity of 0.400 against 0.7. GR2's refinement separation ratio was 0.195 against 2.0 and SPF's refinement minimum fell at the window edge. Both methods retained those measurements. The preceding onset directed the DJJ candidates to S assessment after more than 121 s on both methods. Under Baer–Kradolfer the GR2 and SPF candidates also used S assessment after 96.74 s and 122.54 s respectively. WSS's extra Baer candidate used the S path 2.54 s after the WSS P pick and was declined on separation. The retained histories and f64 bits identify the reasons at the original consuming boundary. [Native refusals](../../../target/validation/regional-retained-phase-refusals-20261118.json)

At `9ee92a1`, declared physical triplets can limit prior arrivals in sample time. The window starts at the first refined onset and later nearby picks retain their S-path history. A candidate crossing at the exact expiry can take the first-arrival P assessment path. A rejected candidate cannot extend the interval. Both recording and verified socket consumers pin the optional bound, and a continuity restart constructs fresh state from the same configuration. The comparison fixes a 60-second window before replay. The existing development model gives a P–S separation of about 59.5 s over its 500 km maximum distance at 6 and 3.5 km/s. The window is an unselected control. Existing detector, refinement, phase and source-admission criteria provide the comparison boundary. [Repeat driver](../../../target/validation/regional-phase-history-replay-20261118.py) · [Focused checks](../../../target/validation/regional-phase-history-verified-focused-20261118.log)

The default recorded replay on the same revision reproduced all 14 original ordered products and the station and source configuration pins over 1,134 deliveries. An independent receiver authenticated all nine staged authored cuts, including issue and expiry, and recovered the closed state. Its inputs and decisions came from the original authored control. [Default compatibility](../../../target/validation/regional-phase-history-default-compatibility-20261118.json) · [Signed control](../../../target/validation/regional-phase-history-signed-positive-20261118.json)

Each 60-second arm matched its original 4,805 normalized records, 5,419 ordered physical frames and detector crossings exactly. At event 37829088, DJJ's two comparisons and the Baer–Kradolfer GR2 and SPF candidates moved from S to P assessment. All retained their earlier typed refusals and numerical arguments. WSS's Baer P and its subsequent S-path refusal retained their original outcomes. A path error in the comparison reader was corrected and the sealed runs were verified directly. [Paired phase-history result](../../../target/validation/regional-phase-history-comparison-20261118.json)

Over the entire interval, STA/LTA retained 39 candidates and six refined picks. It classified all six as indeterminate and admitted observations fell from one to zero. Baer–Kradolfer retained 235 candidates and 21 refined picks, with two P, two S and 17 indeterminate. Admitted observations fell from five to four. Its eligible overlap remained at most one station. Both replays made zero source-fit evaluations and produced zero source births. The result measures the routing and refusal behavior of an unselected history configuration on this exposed interval. [STA/LTA evidence](../../../target/validation/regional-phase-history-recursive_sta_lta-20261118.json) · [Baer–Kradolfer evidence](../../../target/validation/regional-phase-history-baer_kradolfer-20261118.json)

## Crossing-aligned refinement

At `2a963e8` declared physical triplets can opt into AIC /2. The original /1 waits for the declared post-crossing context and then scores the latest retained samples. Frame-end overshoot can shift its left and right bounds. AIC /2's scored interval includes the crossing with exactly the declared samples on both sides. It retains an extra second so a later frame handoff can still address that interval. Missing retained pre-crossing samples produce a typed refusal. The test modifies the samples beyond the required context and verifies that a handoff with 70 extra samples returns the same AIC window, statistic and pick. [Focused checks](../../../target/validation/regional-crossing-aligned-refinement-verified-focused-20261118.log)

Both modes expose the original scored bounds, winning split, variances and same-frame polarization through the existing diagnostic option. The accompanying source times come from the retained sample-time ring. The replay comparison holds the Baer–Kradolfer configuration, 60-second phase history and all original packets and clocks fixed. The catalog-excluded control uses a 150-second origin guard on both sides of each catalog row. These samples remain exposed development observations with unknown quiet and event labels. [Replay driver](../../../target/validation/regional-refinement-window-replay-20261118.py) · [Comparison driver](../../../target/validation/regional-refinement-window-comparison-20261118.py)

The independent receiver on this revision authenticated all nine staged authored control cuts. The original issue and expiry revisions and the terminal upstream closure were verified. [Signed control](../../../target/validation/regional-refinement-window-signed-positive-20261118.json)

The refiner-only control imposed one crossing on each of 64 deterministic stationary-noise signals and 64 signals with a known variance step. It replayed four handoffs per signal. Both modes refused all 256 stationary reviews. With the variance step, /1 refined within five samples of the known onset in 128 of 256 reviews. AIC /2 did so in all 256 and reproduced the scored window and result at every handoff. These fixtures isolate refinement after a supplied crossing. [Stationary and step controls](../../../target/validation/regional-refinement-stationary-controls-20261118.json)

The retained pair matched all 4,805 normalized records, 5,419 physical frames and 235 detector crossings. The /1 arm reproduced the original picks and source counters. Both arms retained exact scored indices and variance bits. At the first reference-compatible candidate, /1 scored 19 pre-crossing samples at DJJ, 17 at GR2, zero at SPF and 28 at WSS. AIC /2 used 50 pre-crossing and 25 post-crossing samples at each. GR2's winning split had a variance ratio of 131.257, and SPF's had 167.491. Their earlier AIC refusals cleared. GR2's phase assessment then refused rectilinearity of 0.660 against 0.7. SPF's phase assessment reported growth of 1 against 3. Its frame-end energy window begins at the crossing, so it supplies no pre-crossing mean-square measurement. DJJ still had rectilinearity of 0.400. WSS retained its P pick at +0.344 s to the original reference. [Matched retained comparison](../../../target/validation/regional-refinement-window-comparison-20261118.json)

Across the full interval, refined picks rose from 21 to 34 and admitted observations from four to nine. Each arm's phase-age overlap was at most one station. Both made zero source-fit evaluations and produced zero source births. The 47 catalog-excluded candidates yielded three refined picks with /1 and five with AIC /2, with unknown event labels. Each arm accepted one indeterminate pick at the rightmost scored split. The guard at `2a963e8` caught only the leftmost scored split. [Latest retained receipt](../../../target/validation/regional-refinement-latest_retained-20261118.json) · [Crossing-aligned receipt](../../../target/validation/regional-refinement-crossing_aligned-20261118.json)

At `4a636c5`, AIC /2 refuses the minimum at either scored endpoint. A deterministic variance-step regression exercises both endpoints and records the winning sample before the refusal. All 12 refiner tests and strict detector Clippy passed. On the corrected daemon, an independent receiver authenticated all nine original authored cuts, including the issue and expiry revisions and the final upstream closure. The test used local unqualified clocks and warnings stayed disabled. [Focused checks](../../../target/validation/regional-refinement-endpoints-focused-20261118.log) · [Signed control](../../../target/validation/regional-refinement-endpoints-signed-positive-20261118.json)

The historical replay reproduced all 4,805 normalized records, 5,419 physical frames, 235 crossings and original scored windows exactly. Both endpoints were refused for all 13 left and 11 right minima. The correction removed one indeterminate PASC pick. The remaining 33 picks preserved their onset, phase family and reported observation wait. Nine reached the source consumer and the eligible overlap remained at most one distinct station. No source-fit evaluations or births occurred. [Matched endpoint comparison](../../../target/validation/regional-refinement-endpoints-comparison-20261118.json)

At development revision `38a7998`, a separate phase-energy option measures pre- and post-crossing mean squares over the AIC window, splitting at the original detector crossing. It uses the same pre-crossing vertical energy for first-motion background. The rolling polarization covariance and phase thresholds are held fixed. A ring regression checks exact means through wraparound with large samples outside the selected bounds. The normal station and diagnostics paths emit identical products with the new setting, and the recorded consumer checks the descriptor and distinct station configuration pin. The independent receiver authenticated nine original authored cuts on this revision. [Station tests](../../../target/validation/regional-crossing-aligned-phase-energy-focused-20261118.log) · [Consumer checks](../../../target/validation/regional-crossing-aligned-phase-energy-consumer-20261118.log) · [Signed control](../../../target/validation/regional-crossing-aligned-phase-energy-signed-positive-20261118.json)

The same-binary control reproduced the corrected endpoint run's pick products, diagnostics and source counters. With phase-energy alignment, the replay kept all 4,805 normalized records, 5,419 physical frames, 235 crossings, exact AIC scores and polarization measurements. SPF passed the growth check and failed rectilinearity at 0.355 against 0.7. DJJ and GR2 retained their rectilinearity refusals. WSS retained its P onset with vertical growth of 56.196 versus 38.128 in the control. The replay measured 41 refined picks versus 33, with 31 indeterminate, eight S and two P. Ten observations reached source processing versus nine in the control. Both arms had at most one distinct station inside the phase-age overlap bound and recorded zero source fits and births. The waveforms are exposed development data with original source times and authored record-end pacing. Source-clock accuracy and phase correctness remain unqualified. [Matched phase-energy comparison](../../../target/validation/regional-crossing-aligned-phase-energy-comparison-20261118.json) · [Verified socket test](../../../target/validation/regional-crossing-aligned-phase-energy-live-20261118.log)

Using the original three catalog origins and fixed 150-second guards, the same 47 excluded candidates produced four indeterminate picks and one S pick in the control, and five indeterminate picks and one S pick with aligned phase energy. Event and quiet labels for those candidates remain unknown. [Control arm](../../../target/validation/regional-crossing-aligned-phase-energy-control-20261118.json) · [Aligned arm](../../../target/validation/regional-crossing-aligned-phase-energy-retained-20261118.json)

The existing two-cluster authored source control initially observed six source revisions and zero withdrawals attributed to the scripted loss. A traced repeat on the same production code observed two births, four loss withdrawals and survival of the other cluster until finalization. The original failed run did not retain the event transitions needed to attribute the discrepancy. At `434d7b2`, the authored tests advance receipt UTC and monotonic readings by 250 ms per batch and place loss at 6.5 s, inside the configured 15 s event lease. They retain real loopback transport and verify the original phase-pick hashes in source lineage. Both six- and twelve-station tests passed twice with the authored clock. The final twelve-station repeat verified 900 originals, 12 original picks, two births, four affected withdrawals and four terminal withdrawals. [Initial failure](../../../target/validation/regional-crossing-aligned-phase-energy-native-source-control-20261118.log) · [Traced host-clock repeat](../../../target/validation/regional-crossing-aligned-phase-energy-native-source-traced-20261118.log) · [Authored-clock run](../../../target/validation/regional-source-authored-pinned-loss-clock-20261118.log) · [Authored-clock repeat](../../../target/validation/regional-source-authored-pinned-loss-clock-repeat-20261118.log)

On the `434d7b2` build, an independent receiver also authenticated the nine original cuts from the separate authored signed control, including issue, expiry and final closure. [Signed repeat](../../../target/validation/regional-crossing-aligned-phase-energy-integrated-signed-20261118.json)

## Association with exact external references

An offline component check fed the current Rust association operator the original P and S references for event 37829088 at DJJ, GR2, SPF and WSS. The check opened the StationXML epoch for each original reference channel. It used the replay's pinned source configuration with 10 km fixed depth, 0.3 s residual tolerance and four distinct stations. The four-P run made 15,876 evaluations and returned no hypotheses. The mixed run made 48,596 evaluations and retained P at DJJ, SPF and WSS plus S at GR2. Its single fit was 62.467 km from the catalog epicenter and 9.662 s earlier than the catalog origin. It had a 344.623-degree azimuthal gap and a 0.069 s RMS residual. The static result repeated byte for byte. [Exact input](../../../target/validation/regional-exact-reference-source-input-20261118.json) · [Rust component fit](../../../target/validation/regional-exact-reference-source-fit-20261118.json)

At the catalog position and origin, the fixed-depth model gives a DJJ P residual of −0.744 s and WSS P of +0.328 s. Using the catalog depth of 5.8 km at the same position and origin yields −0.044 s and +0.602 s respectively. The finite, poorly distributed cohort gives a concrete association and travel-time case for further testing, even with external picks. The catalog and individual references carry uncertainty. This component check supplies no native phase admission, source timing, live publication or scientific qualification. [Geometry and residuals](../../../target/validation/regional-exact-reference-source-geometry-20261118.json)

## Declared depth search

At 10 km, the existing beam search also returned no four-P fit. All four picks can satisfy a 0.3 s residual tolerance only if their implied origins span at most 0.6 s. An independent geometric bound partitioned the entire declared region and excluded every cell at 10 km. It uses an upper bound on distance from any point in a cell to its center, and the resulting maximum travel-time change. The smallest exclusion margin was 0.000657 s. The catalog-depth control at 5.8 km supplied a valid example. A 5 km layer also supplied a valid point, while the bound excluded 20 km across the same region. [Fixed-depth beam](../../../target/validation/regional-exact-reference-source-beam-20261118.json) · [Region bound](../../../target/validation/regional-four-p-reference-feasibility-20261118.json) · [Additional-layer diagnostics](../../../target/validation/regional-four-p-additional-depth-feasibility-20261118.json)

Revision `8561622` can search up to eight declared depths. Each depth gets the same horizontal search and refinement before the locator ranks candidate fits. Distinct station support, assigned observations and residual RMS retain their original order. Work and deadlines apply across all depths and hypotheses. Exact comparisons preserve the original single-depth coarse and beam outputs and computation counts. Rust tests cover depth recovery, invalid or repeated depths, input-order invariance and refusal one evaluation below the required budget. The recorded consumer test verifies original pick lineage, the depth configuration pin and withdrawal on connection loss. An independent receiver authenticated the nine separate original authored cuts on this revision. [Focused and strict checks](../../../target/validation/regional-declared-source-depths-focused-20261118.log) · [Signed control](../../../target/validation/regional-declared-source-depths-signed-20261118.json)

The unselected development comparison retained the 10 km primary depth and added 5 and 20 km. Coarse search still returned no four-P fit. With beam refinement the same depths produced one four-P fit at 5 km after 53,436 evaluations, 2.878 km from the catalog epicenter and 0.179 s later than its origin. Its gap was 189.927 degrees, and RMS residual was 0.134 s. With mixed P/S references, both strategies exceeded the original 100,000-evaluation budget and returned a typed capacity refusal. Four stations still supplied unassigned references after the first accepted fit, so a second search was required. A 300,000-evaluation diagnostic completed both strategies. Their chosen mixed fit used 20 km depth, lay 58.373 km from the catalog, and had a 344.411-degree gap. This remains outside the development geometry safeguard for arrival fields. These are static checks using one exposed event and uncertain external picks. Natural native-pick support, model selection, calibrated depth and location uncertainty, and qualified source performance remain open. [Coarse comparison](../../../target/validation/regional-exact-reference-declared-depths-20261118.json) · [Beam comparison](../../../target/validation/regional-exact-reference-declared-depths-beam-20261118.json)

The 300,000-work control also replayed every prefix in original phase-reference time order. The first four-station fit used five references when WSS P arrived at +3.964 s. It lay 2.290 km from the catalog with a 185.441-degree gap. At +4.897 s, adding GR2 S displaced it with the 58.373 km fit using four references. All five earlier observations still met the tolerance at the earlier location, with absolute residuals at most 0.1811 s. GR2 S had a 0.464 s residual there. The single-layer check confirms the 5 km beam is reached on the first prefix because coarse search returned zero fits. After GR2 S enters, the coarse search finds four observations and bypasses exploratory refinement. Each prefix here is an independent static fit with original sample times. [Chronological fits](../../../target/validation/regional-exact-reference-depth-arrival-order-20261118.json) · [5 km comparison](../../../target/validation/regional-exact-reference-5km-arrival-order-20261118.json) · [Earlier support check](../../../target/validation/regional-source-arrival-order-feasible-support-20261118.json)

The matched recorded replay on `8561622` installed the depth list and beam strategy with the original work ceiling. It verified all 4,805 normalized records, 5,419 physical frames, 235 crossings and 41 pick products against the retained phase-energy run. Its ten admitted native observations remained below four overlapping stations and made no source-fit evaluations or births. The optional association operator has separate external-reference and authored coverage. [Matched native replay](../../../target/validation/regional-declared-source-depths-retained-20261118.json)

## Polarization cutoff at the scored sample

Revision `b969b1a` can evaluate the existing rolling covariance through the last sample in the crossing-aligned AIC window. It retains one covariance snapshot for each possible distance from frame completion to that sample, bounded by the refiner's frame overhang and cleared with station continuity state. The adapter test independently recomputes polarization after each valid canonical sample and matches the exact cutoff values. Its fixture also observes a change in covariance between the selected sample and frame completion. The recorded consumer verifies the new configuration pin. An independent receiver authenticated nine original authored cuts on the same revision. [Focused checks](../../../target/validation/regional-refinement-end-polarization-focused-20261118.log) · [Signed control](../../../target/validation/regional-refinement-end-polarization-signed-20261118.json)

The matched replay retained all 4,805 normalized inputs, 5,419 physical frames, 235 detector crossings and 235 exact AIC windows. Phase-energy and first-motion arguments matched on shared picks. The scored cutoff changed polarization for 230 candidates. At the four-station reference case, DJJ rectilinearity rose from 0.4001 to 0.7700 and GR2 from 0.6597 to 0.7040. Both emitted indeterminate picks. Their horizontal-to-vertical growth ratios met the P check of at most 0.5, while measured horizontality of 0.6571 and 0.5155 exceeded the P limit of 0.3. SPF was still declined at 0.3535 rectilinearity. WSS retained its P assessment. [Matched cutoff replay](../../../target/validation/regional-refinement-end-polarization-comparison-20261118.json) · [P assessment arguments](../../../target/validation/regional-refinement-end-p-projection-evidence-20261118.json)

Across the interval, refined picks rose from 41 to 45, with two P, ten S and 33 indeterminate in the scored-end arm. The source path admitted twelve observations versus ten in the frame-end arm. Both arms had at most one station in the phase-age overlap bound and made zero source-fit evaluations or births. Under the same three catalog origins and fixed 150-second guard, the 47 excluded candidates produced five indeterminate and one S pick at frame end, and six indeterminate and one S at the scored cutoff. Catalog-excluded cases remain unlabeled. The experiment retains original sample times and authored record-end processing, with source-clock accuracy, phase correctness and model selection open. [Frame-end run](../../../target/validation/regional-crossing-aligned-phase-energy-retained-20261118.json) · [Scored-end run](../../../target/validation/regional-refinement-end-polarization-retained-20261118.json)

## Revalidation of active source fits

Revision `c9f7b45` adds `revalidate_previous_fits_v1`. The locator compares fresh beam search with candidates at active source locations. It recomputes origin and residuals against still-admitted original support, with the same distinct-station and distance requirements. A separate check for compatible new observations competes under the existing ranking. Both searches charge the same work and deadline budget. The backend supplies only its own active fits after expiry and observed loss. The configuration hash distinguishes this strategy, and the original strategies retain their configuration pins. Authored checks cover removed support, changed residuals, extra compatible support, capacity refusal and recorded connection loss. The separate independent receiver authenticated nine original authored cuts on the exact revision. [Focused and strict checks](../../../target/validation/regional-revalidated-source-fits-focused-20261118.log) · [Signed control](../../../target/validation/regional-revalidated-source-fits-signed-20261118.json)

The original eight exact external phase references were replayed in reference-time order. At GR2 S, the strategy kept all five earlier assignments at the 5 km fit. SPF S later brought support to six. The eight-reference update used 98,168 evaluations within the original 100,000 limit. The separate 300,000-limit run gave identical results, so the smaller ceiling did not change that trajectory. [Component replay](../../../target/validation/regional-exact-reference-revalidated-fits-20261118.json)

The historical backend verified the original phase file, eight waveform files and four StationXML objects in both arms. Both produced the same initial five-reference source and two conditional arrival fields. Earlier beam search used a 300,000 per-update ceiling and cancelled both fields on GR2 S because the source became tentative. Revalidation used the 100,000 ceiling and made no revision at that arrival. When SPF S joined, it revised the same source to six references, cancelled the prior fields before installing both replacements, and expired the source and replacement fields at the declared lease. The two arms charged 425,529 and 372,114 evaluations across the reference timeline. Original reference times drive each arm's declared historical availability, so the test gives no native picking or live timing qualification. [Historical lifecycle comparison](../../../target/validation/regional-source-lifecycle-revalidated-comparison-20261118.json)

The matched recorded waveform arm uses the same scored-window polarization and held the original exclusion of indeterminate phases. On the integrated revision, it reproduced 4,805 normalized inputs, 5,419 station frames, 235 candidates, and all 45 original pick payloads. The source admitted twelve native observations and made zero evaluations. [Matched integrated waveform replay](../../../target/validation/regional-revalidated-source-fits-retained-20261118.json)

### Conditional P interpretation of original native picks

A paired `c9f7b45` replay changed only the source policy for indeterminate assessments to `assume_p`. Delivery, station-frame, candidate and pick trace digests matched the exclusion arm. The daemon published one event, one point source and two conditional arrival fields after delivery 2,851. The fit used an original P assessment at WSS and conditional P interpretations of the original indeterminate picks at DJJ, GR2 and PASC. An independent reader recomputed the candidate and pick envelope digests and verified the original bodies embedded in the source provenance. The fit used 5 km depth, a 221.54-degree gap and a 0.167 s RMS residual. PASC location `00` differs from the external reference's `10`. Phase and location accuracy, live latency and warning qualification remain open. This replay used authored record-end processing clocks. [Matched conditional replay](../../../target/validation/regional-indeterminate-as-p-source-control-20261118.json) · [Original-parent and lifecycle audit](../../../target/validation/regional-indeterminate-as-p-lineage-20261118.json)

All four products expired in order on the same IDs at the 15-second monotonic lease. The finite source track reached its 64-update lifetime limit after delivery 3,442, with 34 admitted observations and 791,670 successful evaluations. At that point all source heads had already expired. The journal recorded the source capacity refusal, and station processing completed all 4,805 deliveries and 45 picks. This exposes a limit of the finite recorded source profile when using it to measure a continuous regional workload. [Capacity and final counters](../../../target/validation/regional-indeterminate-as-p-source-control-20261118.json)

#### Sensitivity of the WSS pick to delayed horizontal input

Both retained arms for event 37829088 completed 25 sealed segments with 4,805 original deliveries and 5,419 station frames. All 4,804 unchanged deliveries matched in normalized identity and processing clock. In the baseline, the WSS P onset was 17:16:50.028393 UTC, 0.344393 s after the uncertain external P reference. The original pick published at modeled 17:16:52.788393 UTC. Both dependent windows offered 50 detector samples.

The alternate schedule delayed only WSS HHE sequence 763 by 4.891607001 s. Seven later records overtook it. Sequence 764 exposed one skipped value, and the daemon withheld sequence 763 on arrival as reordered behind sequence 770. The corresponding deadline windows offered zero detector samples, and the original P and any nearby WSS replacement were absent. The full interval contained 235 candidates and 45 picks in the baseline and 233 candidates and 44 picks in the delayed arm. The baseline source diagnostic emitted one tentative source using one classified P and three assumed phases. The delayed arm emitted none. The two clocks are original corrected sample UTC and modeled complete-record availability. This is a historical sensitivity result on one labelled case. [Independent paired replay verification](../../../../seismic-corpus-private/shakemon-wss-paired-release-37829088-20261129/paired-wss-verified-receipt.json)

### Regional observation-window replay

Integrated `36f0eca` gives recorded series an explicit `native_source_work_budget` selection. The selected regional publisher applies the existing limits over its observation window, ages out original-pick witnesses, and consumes the station owner's metadata retirement observations. The original finite profile remains the default.

The 900-second matched replay used the same source configuration bytes and all 25 original segment controls. All 4,805 normalized inputs, 5,419 frames, 235 candidates and 45 pick payloads reproduced. The regional source remained available through the final delivery and completed 86 fitting updates, admitted all 45 picks, and charged 839,298 evaluations with zero source refusals. Its fit and expiry occurred at the same authored clocks as in the finite run. The independent typed audit verified the original parents in both arms and matched all four assignments by station, along with the geometry, residual, product kinds and lifecycle. The distinct regional publisher configuration gives derived products their own authority identity. [Paired replay and sealed journals](../../../target/validation/regional-rolling-source-retained-20261118.json) · [Independent lineage and lifecycle audit](../../../target/validation/regional-rolling-source-lineage-20261118.json)

Twenty-seven recorded integration tests and strict Clippy passed. Separate authored checks verified the independent signed receiver's issue, update, cancel and expiry, and verified receiver metadata-group retirement. This retained run measures bounded source work on an authored timeline. Within-window overload recovery, prospective clocks, phase accuracy and delivery of source-derived signed decisions remain open. [Focused checks](../../../target/validation/regional-rolling-source-focused-36f0eca-20261118.log) · [Authored receiver and retirement controls](../../../target/validation/regional-rolling-source-independent-controls-36f0eca-20261118.log)

### Recovery from rolling source saturation

Revision `3b93c13` cancels current source products when the regional fitting window runs out of updates or evaluations. Its journal records the limiting budget and the monotonic retry time. The source continues admitting bounded input. At the retry cut it fits only still-eligible observations and records resumption. A search that uses up a shortened budget spends its allowance before retry. An over-limit fit with a fresh window, computation deadline refusal, and integrity failures still end the source worker.

The authored six-station loopback verified 450 original raw records on two connections. With one fit allowed per observation window, it recorded a deferral and resumed at exactly 34.5 seconds on the authored monotonic clock while both peers remained connected and quiet. The sealed resumption row had no station admission clock. Backend tests checked cancellation of the prior source and arrival heads, refitting from fresh support, the one-nanosecond boundary, and failure under an insufficient fresh budget. The recorded series recovered on the authored quiet clock advance after its last delivery. The separate 900-record two-cluster loopback kept the healthy source active through a provider loss. These are engineering checks with authored clocks and inputs. [Exact revision controls](../../../target/validation/regional-source-deferral-focused-3b93c13-20261118.log)

The same 900-second retained series reproduced all station trace digests, 45 admitted observations, 86 fitting updates and the original conditional source birth and expiry. The final revision and the replay build produced byte-identical daemons. The independent audit matched source parents, geometry, residuals and lifecycle clocks without a saturation transition. A separate authored signed receiver check verified issue, update, cancel and expiry. Prospective performance and delivery of source-derived signed decisions remain open. [Retained parity audit](../../../target/validation/regional-source-deferral-parity-20261118.json) · [Signed receiver control](../../../target/validation/regional-source-deferral-signed-3b93c13-20261118.log)

### Regional source revisions at private sites

Revision `d330549` projects original source and P/S heads after their regional journal admission. A separate bounded worker uses the existing nominal-site arrival contract and the explicitly selected local-file snapshots. It retains the original target bytes privately and keeps the source dispatch clock separate from station admission, projection and parent expiry. A source withdrawal clears dependent values. A tentative source or out-of-scope target carries an explicit unavailable reason. The projection carries no warning authority.

The 450-record authored loopback matched each site reference to the original source and arrival envelope hashes, checked the P/S arithmetic and lease, and cleared site values at source loss. The 900-record test kept the healthy site's conditional values through an independent connection loss and cleared the lost site's values. Both runs sealed value-free terminal site references. Snapshot checks refused session-only persistence and duplicate target identities. The existing local-service saved-site entry point passed its deletion and native-state regression. [Exact regional and backend checks](../../../target/validation/regional-site-arrivals-focused-d330549-20261118.log)

The exact projection library replayed both sealed source cuts from the earlier 900-second retained-waveform run at two authored coordinates. It verified the original source and P/S envelope hashes, calculated a 5.029 km slant distance at the in-grid site, refused values at the outside site, and cleared both on the original 15-second lease. At source publication the authored record-end clock was 7.814 s past the modeled nominal S arrival at the in-grid site. The result uses the same three conditional P interpretations as the retained source fit. Prospective timing, phase accuracy, and source-derived signed decisions remain open. [Retained source-to-site audit](../../../target/validation/regional-site-arrivals-retained-d330549-20261118.json)

### Regional conditional source-motion forecasts

Integrated revision `ac8cd9e` optionally runs the existing BA08 reference-field operator on source revisions admitted to the regional journal. A separate bounded worker retains the original request bytes, source configuration and exact source envelope digest. It records the source dispatch and forecast completion clocks, and caps each field at the original source's UTC and monotonic deadline. A source withdrawal clears the corresponding forecast. Quiet expiry, a late projection and a closed upstream cannot extend or reactivate a field.

The authored compatible-Mw case matched the historical operator's PGA and PGV cells and retained the parent lease. The exact 450-record and 900-record loopbacks preserved the original source lineage, forecast applicability reasons and terminal states. The two-cluster test retained the healthy event's forecast through independent loss. Separate checks exercised saturation recovery, forecast rejection at each exact clock boundary, and a mismatched source producer identity. An authored UTC step shortened the remaining wall-clock lease to one nanosecond while preserving the original monotonic deadline. [Exact focused tests and strict Clippy](../../../target/validation/regional-source-prediction-focused-ac8cd9e-20261118.log)

The retained waveform check verified the 26 sealed source journal files, then consumed the original source revisions at deliveries 2,851 and 2,936 with authored record-end clocks. At source publication, both 16-cell fields contained zero motion values. Eight cells per field reported incompatible magnitude and the other eight were outside the model distance scope. Both fields expired at the original 15-second source deadline. The retained point fit used the same three conditional P interpretations as the site projection. A compatible native Mw estimate, positive nominal lead and delivery of a source-derived signed decision remain open. [Exact retained forecast audit](../../../target/validation/regional-source-prediction-retained-ac8cd9e-20261118.json)

A separate authored direct-motion lifecycle control on the same revision passed independent signed receipt of issue, update, cancel and expiry. The source-derived path still lacks a signed decision. [Observed receiver regression](../../../target/validation/regional-source-prediction-signed-ac8cd9e-20261118.log)

### Regional conditional source policy assessments

Revision `7f03d59` adds an optional single private site and explicit human PGA or PGV profile. The bounded evaluator consumes original site-arrival and forecast heads after admission to their respective regional journals. It matches the source ID, revision and full envelope digest across both parents. The target matches its configured private snapshot. The declared velocity model and original P/S scenario must agree. The point calculation uses the original forecast configuration and reports conditional model aleatory probability. Each successful assessment expires at the earliest parent or policy deadline, including the minimum nominal S lead on the evaluation clock. A change to either parent or closure of either upstream clears the affected current assessments.

The authored compatible-Mw fixture reproduced 0.5 exceedance at a threshold equal to the conditional median, independently checked nominal S lead, and checked the lead-based lease. Late lead, a changed source digest and a model with the same label and a different S velocity all withheld a score. The 450-record and 900-record localhost runs independently located both journal parents by their complete envelope hashes. In the exact run the tests verified three and twelve pairs respectively, with no current scores. The present lead survived prediction refusal at three and seven of those evaluations. The remaining pairs also carried an unavailable result. Original inputs and authored receipt clocks bound these engineering checks. [Exact focused checks](../../../target/validation/regional-conditional-source-policy-focused-7f03d59-20261118.log)

The retained check verified all 26 original source journal files and projected the sealed source birth at delivery 2,851. At the authored nominal site, the source lacked compatible Mw and modeled S lead was −7.814 s on the authored record-end clock. Reusing the original parent envelopes at delivery 2,936 correctly refused their elapsed lease. These private assessments carry no warning capability. Source-derived ledger decisions and independent signed receipt remain open. [Exact retained source-policy audit](../../../target/validation/regional-conditional-source-policy-retained-7f03d59-20261118.json)

A separate authored direct-motion control passed independent signed receipt of issue, update, cancel and expiry on the same revision. [Observed receiver regression](../../../target/validation/regional-conditional-source-policy-signed-7f03d59-20261118.log)

### Independent signed conditional source decisions

Revision `2622792` joins the admitted conditional assessments to a bounded decision owner. Acknowledged decisions retain the original forecast envelope, site-arrival envelope, evaluation, rule and exact private target snapshot. The local relay reconstructs the assessment at its recorded clock, checks the proposed level and both lease bounds, and verifies chain and acknowledgement identities before signing. Each forecast identity owns its own episode. The withdrawal cut retains the original retired assessment and matches it to the acknowledged basis.

In the compatible-Mw engineering control, the production forecast and site workers processed two authored sources to one private site. A separate `eewctl` process authenticated and matched all eight local cuts. They contained two issues, two updates, one cancellation and one expiry. Removing the first source cancelled only its episode. The second continued until the authored monotonic lease elapsed. The relay refused a changed retained forecast on startup. The terminal ledger snapshot verified without an unacknowledged tail. [Execution receipt](../../../target/validation/regional-conditional-source-decisions-focused-2622792-20261118-execution.json) · [Original signed transcript](../../../target/validation/regional-conditional-source-decisions-authored-2622792-20261118/independent-receiver.jsonl)

The 450-record and 900-record waveform loopbacks both closed the conditional ledger with zero decision revisions. The retained waveform replay on the exact binary inputs again withheld a score for absent compatible Mw with −7.814 s of nominal S lead and refused the original inputs at their expiry. The observed-motion receiver and existing custody regressions also passed. These are scoped engineering and retained replay results. Native compatible magnitude, prospective latency, calibrated applicability and operational authorization remain open. [Focused runs](../../../target/validation/regional-conditional-source-decisions-focused-2622792-20261118.log) · [Retained replay](../../../target/validation/regional-conditional-source-decisions-retained-2622792-20261118.json)

### Precision-aligned release on original regional inputs

The original onset-to-site timing audit verified all 26 sealed journals and matched the four source assignments to their original pick payloads. At source birth, nominal S had already passed the fixed private site by 7.814 s on the authored record-end clock. With those same onsets and zero processing delay, the latest onset at PASC was still 2.922 s after nominal S. Three of the four assignments used conditional P interpretations. These timings describe the fitted source and declared site on the original authored timeline. [Original timing and pick lineage](../../../target/validation/regional-original-source-timing-audit-20261118.json)

The last required PASC record had already been admitted 2.872 s before either the candidate window or the following pick window was published. An HHN boundary differed by 2 microseconds, within the 2.001-microsecond representational tolerance of the assembly. The exact-phase release selector held the older frame until deadline and the chronological queue held the following frame behind it.

Revision `29f8c49` adds a precision-aligned release mode for triplets. Early release requires a unique full native sample cover on all three channels and runs the same in-window continuity and precision checks used during assembly. The recorded-series descriptor selects this mode explicitly. In the matched six-station replay, all 4,805 original normalized deliveries and authored clocks matched. All 5,419 physical frames matched in canonical vector digests, validity masks and timing bases. The mode released 1,789 frames earlier, by up to 4.002 s, and released zero frames later. Both runs emitted the same 235 candidate and 45 pick identities. The producer configuration digest reflects the selected mode. All other differences in those envelopes were timing fields, with 63 candidates and 13 picks available earlier. [Product identity and field comparison](../../../target/validation/regional-precision-aligned-product-identity-29f8c49-20261118.json)

PASC's original pick onset was unchanged and its publication advanced by 2.872 s. WSS was the final available pick in the precision-aligned run. The fit published 2.712 s earlier with the same four onsets and source geometry. The fixed site's modeled nominal S lead remained negative at −5.102 s. Magnitude remained unavailable. The authored schedule measures replay availability. Source-clock qualification and prospective latency are still open. All 36 component tests, three regional loopbacks, the independent signed-source check and strict Clippy passed on this revision. [Matched retained replay](../../../target/validation/regional-precision-aligned-triplets-retained-29f8c49-20261118.json) · [Exact focused checks](../../../target/validation/regional-precision-aligned-triplets-focused-29f8c49-20261118-execution.json)

The three catalog events in the sealed comparison interval have magnitudes ML 0.90, Mw 3.61 and ML 1.75. A separate reference screen of all five registered EXP-0008 development days found 190 catalog rows, of which three carry Mw. The maximum reported Mw was 3.61. The selected BA08 model's magnitude interval is Mw 5–8. The catalog screen is scoped to the pinned snapshot and dates, and the measured source still carries an unavailable magnitude. Original provider arrival timing, phase accuracy and positive native source-derived decision evidence remain open. [SCEDC catalog format](https://scedc.caltech.edu/eq-catalogs/docs/scec_dc.html) · [BA08 model](https://onlinelibrary.wiley.com/doi/10.1193/1.2830434) · [Registered development catalog screen](../../../target/validation/regional-ba08-development-catalog-screen-20261118.json)

### Source fitting wall time with identical results

Revision `681c908` reuses the surface arc for the distance check and phase duration. The fitter skips origin windows that cannot contain the required number of stations, and counts distinct stations in its already ordered assignments. Time arithmetic, residuals, fit ranking and charged observation evaluations use the existing criteria.

The optimized same-host comparison alternated 12 pairs after one warmup per arm. Across the 13 tested prefixes it reproduced every hypothesis, residual and geometry bit, original assignment, unassigned and out-of-scope identity, and charged evaluation count. The paired median reduction was 56% for five prefixes of the exposed exact-channel phase references, 32% for four prefixes of a two-event 64-station authored case and 38% for four prefixes of separated authored arrivals. The candidate was faster in all 12 pairs for each case. The initial build reused the baseline library across worktrees. The measured candidate was rebuilt in an isolated target and its linked libraries were checked before any comparison. These measurements cover elapsed time inside the optimized Rust fitter on this Windows host during concurrent validation. Provider latency, accuracy and warning time retain their separate evidence requirements. [Paired component results](../../../target/validation/regional-source-computation-kernel-paired-681c908-20261118.json)

The focused tests passed all 132 source and product cases and eight live-source cases. Strict Clippy passed for both packages, the backend and the daemon. On the exact daemon and receiver, all three regional loopbacks passed. The separate receiver authenticated all eight authored source-decision cuts and refused a changed retained forecast. [Exact consumer checks](../../../target/validation/regional-source-computation-consumers-681c908-20261118-execution.json) [Source and product tests](../../../target/validation/regional-source-computation-preflight-20261118.log) · [Backend and lint checks](../../../target/validation/regional-source-computation-focused-20261118.log)

The candidate daemon then replayed the identical sealed index with all 4,805 original records and authored processing clocks. All 26 journal files matched their baseline hashes. The comparison independently matched 5,419 station frames, 235 candidate envelopes, 45 pick envelopes and both ordered source updates, with the same unavailable magnitude. This retained replay measures product parity on the authored schedule. [Exact daemon replay](../../../target/validation/regional-source-computation-retained-681c908-20261118.json)

### Provisional local magnitude on the recorded regional timeline

Integrated revision `abece27` adds an explicit setting on the recorded regional source path. The selected physical /5 and /6 triplets drive the existing causal Wood–Anderson model and pin each output to the original typed station-motion revision. Regional state retires exact old metadata groups and station history on loss. The magnitude estimator uses a 90-second rolling waveform history with a 30-second monotonic freshness limit and preserves the existing source lease. A magnitude revision retains original source pick identities. Independent motion and candidate and pick processing continue when one station's magnitude waveform producer refuses work.

The focused run passed four core numerical and physical-frame tests, thirteen backend source tests, and 27 recorded ingress tests. The core comparison checks that /6 admission is explicit and that retirement requires fresh filter history. The backend compares waveform availability on the monotonic clock across authored UTC steps. Both historical magnitude regressions passed, including waveform-driven revisions at the original source lease. A separate receiver authenticated all eight authored conditional source-decision cuts and refused a changed forecast. [Exact focused checks](../../../target/validation/regional-local-magnitude-focused-abece27-20261118-execution.json) · [Historical and independent receiver checks](../../../target/validation/regional-local-magnitude-compatibility-abece27-20261118-execution.json)

The first retained attempt was stopped when its measured journal growth projected past the original 768 MiB quota. The repeat reserves a bounded 2 GiB output quota for the original station-motion evidence and keeps the sealed waveform inputs and authored processing clocks fixed. This profile estimates development ML. Peak-displacement candidates for Mw require a separately admitted displacement signal and evaluation of P-window contamination, distance, low-frequency processing and time-dependent saturation. [Southern California P-wave measurements](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1365-246X.2007.03430.x) · [Peak-displacement saturation](https://pubs.usgs.gov/publication/70203402) · [Near-field and scaling study](https://rallen.berkeley.edu/pub/2025WilliamsonLux/WilliamsonLuxAllen-EPICmag-SRL-2025.pdf)

The completed replay verified all 4,805 normalized records and their clocks, all 5,419 station frames, all 235 candidate envelopes and all 45 pick envelopes against the original run. At source birth, the original four pick parents, fit geometry, origin and monotonic lease matched. The journal contained eight active magnitude revisions and one expiry. The first two active cuts had unavailable ML. The other six had provisional ML, first 1.633 with two usable stations (PASC and WSS), and 1.791 at the last active cut. The first estimate followed source birth by 4.120 s and modeled nominal S at the declared private site by 9.222 s on the authored clock. An independent reader matched 80 station-motion input references against the exact earlier payloads, checked every source payload pin and lease, and reproduced the component, station and aggregate magnitude formulas. Source association and magnitude accuracy, captured latency, and positive warning lead remain unqualified. [Exact retained replay and evidence](../../../target/validation/regional-local-magnitude-retained-abece27-20261118.json)

The exact BA08 consumer read the first available ML source revision and its terminal revision from those sealed journals. Both 16-cell fields produced zero motion values at both cuts. At the active cut, eight cells per field reported incompatible magnitude. The expiry cut withheld every cell. The projections retain the original ML scale, source envelope digest and deadlines. [Forecast refusal on the original ML cut](../../../target/validation/regional-local-magnitude-forecast-abece27-20261118.json)

### Verified socket waveforms and source magnitude

Integrated `bae3a7d` enables the existing Wood–Anderson and development ML owners for declared physical triplets on verified regional sockets. Each station journal cut binds its waveform witness to the original motion payload digest. The bounded source queue accepts waveform work after the station journal admits that cut. The magnitude companion follows the exact source parent and its monotonic lease. Site projections and BA08 forecasts retain the original source products. Scoped loss clears the affected waveform history.

The two-route authored integration verified 450 records, six original picks, 150 waveform witnesses and 93 original waveform references. It produced one source, 12 active magnitude revisions and a magnitude withdrawal after loss. The BA08 projection published no predicted values on the development ML scale. The exact focused checks passed four socket tests, 27 recorded ingress tests and strict Clippy. A separate local receiver authenticated all eight authored source-decision cuts, including scoped cancellation and expiry, and refused a changed forecast. [Exact focused checks and logs](../../../target/validation/regional-socket-magnitude-focused-bae3a7d-20261118-execution.json)

The retained localhost replay sent the same 1,134 original records across two routes at one-times historical record-end pacing. All 1,134 raw objects and station deliveries verified. The station journal contained 1,278 waveform witnesses, including 647 with usable values. Every witness matched its same-cut original motion payload. The source owner processed 724 batches with zero refusals or unprocessed accepted batches and closed its journal. It published no source, magnitude or decision revisions. Capture-to-station-processing P50 and P95 were 42.48 and 77.64 ms on the host monotonic clock. Historical sample UTC and the unqualified host receipt clocks remain separate. [Exact retained replay](../../../target/validation/regional-streaming-six-station-local-magnitude-bae3a7d-20261118.json)

An independent receiver authenticated the exact payload of every one of the 262 observed-policy cuts in order. The active receiver reached its observation deadline after the last cut. A fresh receiver authenticated the same terminal cut. The retained run exercises signed observed-policy transport and catch-up. The authored case supplies the source-decision evidence. [Exact signed cut comparison](../../../target/validation/regional-streaming-six-station-local-magnitude-bae3a7d-20261118-signed.json)

For the next numerical increment, ObsPy evalresp matched one covering response epoch to each of the 18 pinned channels. The original sample intervals supply at least 120.292 s before the catalog origin at each channel. At 0.075 Hz, the velocity-equivalent instrument transfer was 0.01–22.51 dB below its 1 Hz level. A nominal two-section 0.5–20 Hz bandpass at 50 Hz attenuated the same frequency by 33.14 dB in the independent frequency-response calculation. This metadata and filter inspection supports testing a separately admitted low-frequency path. It leaves sensor-noise amplification, causal displacement accuracy, phase-window suitability and Mw scaling unevaluated. The single M3.61 engineering fixture is below the M>4 domain of the cited Southern California study. [Exact response inventory](../../../target/validation/regional-displacement-response-inventory-20261118.json) · [Southern California displacement study](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1365-246X.2007.03430.x)

### Low-frequency response warmup and displacement feasibility

On the exact retained 18 StationXML channel epochs and native 100 Hz grids, the original selected /5 and /6 inverse produced 18 designs at 0.5–20 Hz. At 0.075–20 Hz all 18 passed the spectral checks and failed the 30-second impulse-tail limit. They did not reach an admitted streaming design. [Original design comparison](../../../target/validation/regional-displacement-existing-inverse-20261118.json)

Revision `e23d1d6` lets the bounded equalizer use a longer declared warmup when the original minimum fails the tail check. The same finite impulse horizon and both limits apply. The 18 baseline reports at 0.5–20 Hz remained identical. With a 90-second declaration, all 18 low-frequency designs passed. Their 90-second tail mass fractions ranged from 2.893e-8 to 4.914e-8. The maximum in-band relative amplitude error of any design was 4.159e-4. The regression covers legacy pass, insufficient history, an out-of-horizon request and successful longer history. Strict Clippy and the existing response-correction suite passed on the exact revision. [Exact focused execution](../../../target/validation/regional-displacement-warmup-exact-e23d1d6-20261118-execution.json) · [Qualified designs](../../../target/validation/regional-displacement-qualified-warmup-20261118.json)

The native DSP probe reverified all 1,134 original SeedLink captures and the pinned metadata before feeding the existing scaling, assembly and response pipeline on an authored record-end schedule. It compared all 378,248 corrected scalar samples with SciPy on the exact coefficient, reset and window slices and verified all valid-from indices. The maximum window-peak-normalized difference was 2.809e-9. All 18 channels supplied valid values, totaling 212,171 admitted samples. First valid sample times lay 29.572–31.572 s before the catalog origin. This is sample-time coverage and numerical conformance on exposed historical development data. [Native correction comparison](../../../target/validation/regional-displacement-native-conformance-20261118.json)

A separate offline displacement check factored explicit DC zeros out of the admitted inverse numerator before trapezoidal conversion to metres. The conversion adds no integrator pole. The retained velocity responses each had two exact DC zeros and the three acceleration responses each had four. The PASC vertical integrated response exceeded the same tail limit at 90 s. At 105 s every integrated candidate passed, with a maximum tail mass of 8.792e-7. A first comparison using cascaded integration of rounded native outputs exceeded the per-window numerical tolerance on one acceleration window. The extended 50-digit direct-form reference reproduced accumulated rounding differences up to 2.315e-11 m in that comparator and matched the fused representation across 185,171 retained samples within 5.492e-13 m. The analytic frequency-response comparison matched within 9.611e-12 relative complex difference. Displacement remains an engineering contender. Rust displacement delivery, phase selection, startup coverage on a continuous population, station noise amplification, saturation and Mw calibration remain open. [90-second impulse refusal](../../../target/validation/regional-displacement-fused-integration-feasibility-20261118.log) · [First waveform comparison](../../../target/validation/regional-displacement-fused-integration-105s-20261118.log) · [50-digit comparison](../../../target/validation/regional-displacement-fused-integration-decimal-20261118.json)

### Native recorded displacement and source-conditioned coverage

Revision `c5fdcaa` adds an explicit recorded-series option. It consumes the same verified assembled station inputs in a separate 0.075–20 Hz branch at the native 100 Hz sample rate. The Rust conversion removes one or two exact DC zeros for velocity or acceleration and retains the original stable poles and residual FIR. The remaining DC zero rejects constant offsets. After 10,500 observed samples the validated transient permits amplitude measurements. Incomplete component coverage and amplitude exclusions invalidate the relevant history. Each diagnostic keeps the admitted capture manifests, output digest, clock, input epoch and response pins, original and converted coefficient identities, and eligible channel peak. The journal retains hashes and eligible peaks. [Exact focused execution](../../../target/validation/regional-native-displacement-focused-c5fdcaa-20261118-execution.json)

The Rust probe reverified all 1,134 original captures at 18 pinned channels. PASC and SPF amplitude exclusions removed the uninterrupted history needed by six channels. The remaining 12 channels produced 94,600 eligible samples, matching an independent 50-digit reference with a maximum difference of 3.918e-13 m. A separate stricter SciPy per-sample rounding diagnostic flagged 30,640 of the 367,300 computed samples, including startup. The original per-window acceptance limits against the high precision reference passed for every admitted sample. [Native numerical conformance](../../../target/validation/regional-native-displacement-numeric-20261118.json) · [Stricter comparison diagnostic](../../../target/validation/regional-native-displacement-numeric-strict-20261118.log)

The recorded daemon verified 4,805 original deliveries on the exact stored availability sequence. All 5,419 existing station frames and every ordered product body matched the original run, including 5,425 motion revisions, 235 candidate envelopes, 45 picks and all nine source cuts. All 18 coefficient epochs were observed. The displacement branch produced 6,874 eligible channel windows and 687,400 eligible samples. It recorded 31 incomplete component windows. [Exact retained replay](../../../target/validation/regional-native-displacement-retained-c5fdcaa-20261118.json)

One retained fit assigned four native onsets to P, including one original P assessment and three explicit assumptions. An independent audit checked the exact original pick, vertical axis, epoch and known instrument delay for each three-second onset window. Each had zero eligible samples both at source publication and after replay. Vertical traces near the onsets recorded amplitude exclusions and at most 9,100 samples of uninterrupted history, below the 10,500-sample requirement. This is a retained negative result for source-conditioned coverage. The diagnostic cannot establish phase purity, true source association, magnitude accuracy or warning lead. A P-displacement estimate also needs independently supported phase separation and time-window behavior. [Original onset check](../../../target/validation/regional-native-displacement-retained-c5fdcaa-20261118-onsets.json) · [Amplitude exclusions and restart](../../../target/validation/regional-native-displacement-retained-c5fdcaa-20261118-onset-exclusions.json) · [Peak-displacement time-window study](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2018JB017093)

The follow-up audit traced all 256 amplitude refusals to recorded causal-spike and unavailable-noise flags. Seventy also carried an extended-outlier flag. The six-station sample timeline had 2,334 eligible vertical frame extents, with at least four stations simultaneously eligible for 304.000 seconds and a maximum of five. Using the original external reference for event 37829088, all four vertical P windows also had zero eligible samples. Each window used the matching instrument's horizontal S reference, the recorded residual delay and the shorter of three seconds or the P-to-S interval. The durations were 0.798, 2.119, 2.526 and 3.000 seconds. The reference labels are uncertain and the replay uses retained development data on the authored availability clock. [Amplitude flags](../../../target/validation/regional-native-displacement-retained-c5fdcaa-20261118-health-causes.json) · [Sample-time coverage](../../../target/validation/regional-native-displacement-retained-c5fdcaa-20261118-coverage.json) · [External reference windows](../../../target/validation/regional-native-displacement-retained-c5fdcaa-20261118-exact-reference-coverage.json)

### Waveform health accounting and response-qualified startup

Revision `223fc61` uses the first-owner samples of each assembled window to combine miniSEED quality flags and record clean digital-noise exposure. The regressions reproduce lost clipping and timing flags when a later record contributes samples, including a mixed miniSEED 3 and 2 window. A two-second record crossing three windows had credited 2 and 4 prior seconds at the next two cuts. The corrected counts are 0.5 and 1.5 seconds. Thirteen waveform-health tests, two aggregation tests, 41 response-correction tests, eleven live-station tests, 27 recorded regional tests and strict Clippy passed. [Baseline failures](../../../target/validation/assembled-health-regression-baseline-20261118.log) · [Core and backend checks](../../../target/validation/assembled-health-consumers-20261118.log) · [Recorded daemon checks](../../../target/validation/assembled-health-recorded-223fc61-20261118.log) · [Clean aggregate](../../../target/validation/assembled-health-ci-223fc61-20261118-execution.json)

ObsPy decode matched the native input bits of all 4,805 original records. Independent first-owner reconstruction matched all 16,232 channel windows in the corrected replay, including 4,735 with multiple record owners and all 149 warmup observations. The earlier replay overstated 63 warmup observations by up to 17.19 seconds. Eighteen windows moved from nominal noise to warmup. The aggregated flags matched the earlier observations on these original inputs. All 5,419 original station clocks and all displacement cuts matched. Detection, phase, source and arrival products matched. Of 5,425 station-motion envelopes, 28 changed in the health and quality fields while the PGA and PGV values matched. [Earlier accounting](../../../target/validation/assembled-health-original-samples-20261118.json) · [Corrected replay](../../../target/validation/assembled-health-replay-223fc61-20261118.json) · [Motion comparison](../../../target/validation/assembled-health-motion-details-223fc61-20261118.json)

The independent causal replay reproduced 409 short spikes and 316 extended bursts. Fifteen short runs intersected the external P windows at GR2, SPF and WSS. DJJ's external window overlapped two extended bursts. Four short runs were confirmed in a later frame across the replay as a whole. The earlier frame admitted zero of the affected displacement samples in all four cases. The native boundary counter was zero in the four confirmation frames because it tracks the representative capture identity. [Causal spike reconstruction](../../../target/validation/assembled-health-original-samples-20261118.json) · [Frame-crossing checks](../../../target/validation/assembled-health-late-spike-diagnosis-20261118.json)

The independent impulse calculation kept the same 262,144-sample horizon, 4,096-sample guard and tail and guard thresholds. The first whole second meeting both limits was 79–98 seconds across the 18 original fused responses. Applying those intervals to the same health checks and recorded reset sequence estimates 787,000 eligible samples, compared with 687,400 under fixed 105-second warmup. It finds 80 samples in DJJ's 0.798-second external P window, with zero in each of the other three. Independent reconstruction verified 91 native window value digests from the last reset. DJJ's 80 samples gave a window peak of 3.15719e-7 m and agreed with the 50-digit reference within 2.03e-19 m. These use the original sample UTC, the recorded residual delay, authored processing availability and uncertain external phase bounds. [Impulse and coverage comparison](../../../target/validation/displacement-epoch-startup-feasibility-20261118.json) · [DJJ reference window](../../../target/validation/qualified-displacement-djj-reference-peak-20261118.json)


The source-conditioned audit had compared epoch hashes represented as JSON byte arrays with their hexadecimal text representations. Its corrected identity join reproduces zero eligible samples for all four fixed-startup onset cuts. For the response-qualified coverage estimate, 103 DJJ samples fit the three-second interval at its original source publication clock. Fifty-four also fit the independent external P window. DJJ retained its original indeterminate phase assessment and conditional P assignment. The other three source-assigned stations had zero in the estimate. No calibrated regional magnitude follows from one channel. [Fixed-startup repeat](../../../target/validation/regional-native-displacement-c5fdcaa-source-onsets-identity-20261118.json) · [Source-publication coverage](../../../target/validation/qualified-startup-original-source-feasibility-identity-20261118.json)

Local revision `bde1e88` exposes this mode for recorded displacement as `response_qualified`. It measures the existing fused transfer with the same eligibility bounds, preserves the fixed policy by default and records its own method identity and per-response history requirement. The focused test checks unchanged coefficients and refusal at the preceding whole second. Forty-one response-correction cases, five bounded-equalizer cases, 28 recorded regional cases and strict Clippy passed. The sealed daemon prefix confirms the 80 DJJ external-reference samples and matches the independent peak's exact window digest. At the original source publication clock the daemon supplies 103 samples around the assigned DJJ onset, of which 54 lie in the independently bounded P window. The source envelope and pick identities match the original. The other three assigned stations supply zero. The full daemon replay admitted 787,000 samples, up from 687,400 with fixed startup. It matched all 4,805 original deliveries, 5,419 station frames, 5,750 ordered products and 15,908 displacement vector digests. The health exclusions matched. Independent local receivers on the same revision passed the authored observed-motion and conditional-source lifecycle checks. The source receiver authenticated eight cuts, including issue, update, scoped cancellation and expiry, and refused a changed forecast. The clean integrated aggregate passed 2,585 Rust tests and 410 Python tests. [Aggregate](../../../target/validation/qualified-displacement-ci-bde1e88-20261118-execution.json) · [Whole-run replay](../../../target/validation/qualified-displacement-startup-replay-bde1e88-20261118.json) · [Independent signed checks](../../../target/validation/qualified-displacement-signed-bde1e88-20261118-execution.json) Phase accuracy, compatible causal Mw and scientific transfer remain open. [Native source and P-window comparison](../../../target/validation/qualified-displacement-source-prefix-bde1e88-20261118.json) · [Whole-run source onset audit](../../../target/validation/qualified-displacement-startup-source-onsets-bde1e88-20261118.json) [Focused checks](../../../target/validation/qualified-displacement-startup-focused-20261118.log) · [Recorded daemon tests](../../../target/validation/qualified-displacement-recorded-bde1e88-20261118.log)

### Short outlier controls and pending displacement samples

An unselected engineering comparison used five tapered carrier frequencies from 4 to 20 Hz and exact synthetic additive impulse controls. The paired-edge rule used the adjacent same-direction increments at both ends of a short run. Requiring support on another component still accepted 21 of 712 detected injected short runs in each of the single-axis and common-mode arms. It accepted 13 of 65 short runs in the clean tapered-signal arm. In the retained replay, 21 of 409 original short runs met both observations. Two of the 15 short runs in the external P windows did so. The remaining three source-assigned stations each had unresolved short runs inside their required history. The result rejects using this rule to clear a health exclusion. [Authored and retained comparison](../../../target/validation/causal-short-outlier-controls-20261118.json)

A separate audit kept the original exclusions and estimated what a causal prefix before the first confirmed outlier could supply. At the existing transient limits, 27 of 256 excluded windows permit 1,443 earlier samples with a proven predecessor. Seventy-two are in DJJ's source-assigned window at original publication. None is in the four external P windows or supplies a second station at the source publication clock. The estimate leaves the waveform history and published values intact. [Confirmed-spike prefix comparison](../../../target/validation/displacement-confirmed-prefix-feasibility-20261118.json)

Fourteen channel windows in the exact `bde1e88` replay had a pending tail that could still become a short spike. There were five eligible pending samples in one already warmed DJJ horizontal window. Reconstructing the causal vector from raw counts matched all 211 native window digests from that channel's last reset. The earlier peak was 5.9952315e-7 m at index 99, within the pending tail. Ending the peak range at index 95 exclusive preserves the clean prefix. Its independently reconstructed peak is 5.6556374e-7 m at index 93. [Original eligibility](../../../target/validation/displacement-pending-tail-audit-bde1e88-20261118.json) · [Independent waveform calculation](../../../target/validation/displacement-pending-tail-reference-bde1e88-20261118.json)

Local `9ad9d32` applies the peak boundary to both startup settings. The optional exclusive index and existing filter-warmup index identify the range used in reduction. The full computed vector remains identifiable by its original digest. The broader health check still owns confirmation and reset. Twelve live-station tests, 28 recorded regional tests and strict Clippy passed. The exact replay matched 4,805 deliveries, 5,419 station frames and 5,750 ordered products. The new limit applies in 13 measured channel windows. It omits 40 pending samples, including five that had already met filter warmup. The replay verifies 786,995 peak-eligible samples and reproduces the independent DJJ peak. The integrated aggregate passed 2,586 Rust and 410 Python tests. [Aggregate](../../../target/validation/displacement-pending-tail-ci-9ad9d32-20261118-execution.json) · [Focused tests](../../../target/validation/displacement-pending-tail-focused-9ad9d32-20261118.log) · [Retained run](../../../target/validation/displacement-pending-tail-replay-9ad9d32-20261118.json) · [Aggregate log](../../../target/validation/displacement-pending-tail-ci-9ad9d32-20261118.log)

### Prepared displacement on verified regional sockets

Revision `f5979e3` prepares the displacement design on the declared StationXML sample epoch before opening a connection. Verified intake uses the matching immutable model result. A different epoch without a prepared result gets a typed displacement refusal on its channel. A core regression checks that intake does no design work on either miss and that a reset keeps the prepared model. An authored loopback preserves the normal station output and returns the same typed unavailable result for the deliberately unsupported displacement response. The compact journal records displacement and original frame bounds without enabling full station diagnostics. All 42 correction tests, 28 recorded regional tests, 35 development regional tests and strict Clippy passed. [Focused execution](../../../target/validation/prepared-live-displacement-consumers-f5979e3-20261118.log)

The six-station retained run opens two local sockets and paces the 1,134 original records on their authored historical schedule. It read back all 1,134 raw captures, processed the corresponding station deliveries and observed 1,278 displacement frames. All 18 prepared response epochs matched their original metadata. Fourteen channels had usable peaks, with 130,200 eligible samples. The independent reconstruction checks all 1,134 decoded digital sample hashes, derives exact frame ownership from the captured sample times and reproduces all 3,673 computed displacement vector hashes and 1,302 peak values. It also checks the host-monotonic ordering between completion of preparation and capture. [Retained socket execution](../../../target/validation/prepared-live-displacement-retained-f5979e3-20261118.json) · [Independent waveform check](../../../target/validation/prepared-live-displacement-bit-reference-f5979e3-20261118.json)

The compact journal closes with zero discarded events. It uses 58,469,914 stored data bytes including epoch manifests, 250,342 bytes below the limit. Its decoded segment streams total 239,687,936 bytes including seals. Preparing both processing paths for the 18 channels took 117.273 seconds against the 120-second ceiling during concurrent local checks. The pinned inventory has 11 distinct complete response keys across the 18 channels. Capture-to-processing P95 was 67.6 ms on the host monotonic clock. These elapsed measurements describe the authored loopback and load. They leave prospective intake, scale, and warning latency open. [Preparation and journal bounds](../../../target/validation/prepared-live-displacement-capacity-f5979e3-20261118.json)

The source owner closed after processing all 723 accepted batches. The retained run produced zero source products and zero decision revisions. A separate receiver authenticated all 266 observed-policy cuts in their original order. Its observation deadline expired after the last cut. A fresh receiver recovered and authenticated the terminal cut. This tests signed transport and catch-up on the retained run. The authored source decision exercise remains the evidence for issue, update, cancellation, and expiry. The exact integrated aggregate for `f5979e3` passed 2,587 Rust and 410 Python tests. [Independent signed comparison](../../../target/validation/prepared-live-displacement-signed-f5979e3-20261118.json) · [Aggregate](../../../target/validation/prepared-live-displacement-ci-f5979e3-20261118-execution.json)

### Shared response preparation across pinned epochs

Revision `7a06a94` shares immutable design results during the bounded preparation pass. The key uses the decoded full response, StationXML parser and response schema, filter configuration, exact native sample rate and sensitivity frequency, physical unit, response profile, and displacement startup policy. Each station analyzer retains the result against its original source and exact epoch. The regressions check independent snapshot identities and filter state, bit-equivalent output with original provenance, and misses for changed response, rate, configuration, profile, and startup. All 44 response-correction tests, 28 recorded regional tests, 35 development regional tests and strict Clippy passed. [Focused execution](../../../target/validation/exact-response-preparation-focused-20261118.log)

The retained six-station run used the same pinned plan and exact 18 per-channel preparation rows. It reused 14 of 36 requests. The host-monotonic preparation stage took 75.213 seconds, with 44.787 seconds of headroom under the existing limit, compared with an observed 117.273 seconds on `f5979e3`. The runs had concurrent local test load. The journal confirmed terminal custody and discarded zero queued events. It charged 58,426,646 stored data bytes, with 293,610 bytes of headroom. The decoded segment streams including seals used 239,690,253 bytes. Capture-to-processing P95 was 84.5 ms on this host. These timings describe the authored historical loopbacks. [Retained execution](../../../target/validation/exact-response-preparation-retained-7a06a94-20261118.json) · [Bounds and pinned-channel parity](../../../target/validation/exact-response-preparation-capacity-7a06a94-20261118.json)

Independent calculation matched all 1,134 raw vectors, 3,673 displacement vectors and 1,302 peaks across 130,200 eligible samples. The source path processed all 724 accepted batches and produced zero source products and zero decision revisions. A separate receiver authenticated all 262 original observed-policy cuts in order and a fresh receiver recovered the terminal cut. The authored source decision exercise remains the evidence for issue, update, cancellation and expiry. [Waveform reference](../../../target/validation/exact-response-preparation-bit-reference-7a06a94-20261118.json) · [Signed receipt](../../../target/validation/exact-response-preparation-signed-7a06a94-20261118.json)

The exact integrated Windows aggregate passed 2,589 Rust and 410 Python tests, with 42 Rust skips and one Python deselection. PR 215 merged at `a6be871` with the exact checked tree. Hosted PR run 584 and main run 585 executed zero steps across 24 jobs each with a GitHub payment or spending-limit refusal. [Local aggregate](../../../target/validation/exact-response-preparation-ci-7a06a94-20261118-execution.json) · [Hosted receipt](../../../target/validation/pr215-hosted584-refusal-20261118.json) · [Main run](https://github.com/wellivea1/seismic-code/actions/runs/44456977283) · [Merge receipt](../../../target/validation/pr215-merged-main-20261118.json)

A read-only encoding run reconstructed all 196 stored gzip segments from their original JSONL rows, byte for byte, using the daemon's level 1 encoder. At level 3 the same rows sum to 37,507,353 compressed bytes, compared with 58,347,812 at level 1. Per-row encoding P99 on this host was 7.291 ms at level 3 and 4.130 ms at level 1. This measurement covers the encoder. The remaining check exercises writer queue delay, original bytes and recovery under the retained socket schedule. [Encoding comparison](../../../target/validation/regional-gzip-encoding-comparison-20261118/7a06a94-output.txt)

### Denser primary gzip journal and measured queue age

Revision `82203b2` writes each new regional gzip member at level 3 and reports the peak host-monotonic duration from event queue admission to writer dequeue. The writer records the gauge before the event's storage I/O. The focused suite passed 29 regional library tests, 35 daemon integration tests and strict Clippy. The mixed-level readback, segment custody, queue-pressure and killed-daemon checkpoint tests passed. [Focused checks](../../../target/validation/bounded-regional-journal-compression-focused-20261118.log)

On the same retained six-station, two-socket schedule, charged stored journal data fell from 58,426,646 to 37,583,744 bytes, including epoch manifests. Independent readback matched the stored and decoded digest of every segment, checked ordered event counts and confirmed terminal custody with zero discarded events. Stored headroom increased to 21,136,512 bytes. The decoded events used 239,611,505 bytes with 28,823,951 bytes below the decoded limit. Peak event queue age was 101.571 ms. Capture-to-processing P95 was 60.848 ms on this run, with 84.465 ms on the earlier loopback. These host observations had distinct processing schedules and local load. [Capacity, timing and custody](../../../target/validation/bounded-regional-journal-compression-capacity-82203b2-20261118.json)

The independent waveform reference matched all 1,134 raw records, 3,673 native displacement vectors and 1,302 peaks over 130,200 eligible samples. The source owner processed all 723 accepted batches and produced zero source decision revisions. An independent receiver authenticated all 264 observed-policy cuts in order, and a new process recovered the terminal cut. [Retained loopback](../../../target/validation/bounded-regional-journal-compression-retained-82203b2-20261118.json) · [Waveform reference](../../../target/validation/bounded-regional-journal-compression-bit-reference-82203b2-20261118.json) · [Signed receipt](../../../target/validation/bounded-regional-journal-compression-signed-82203b2-20261118.json)

A separate cold successor reopened the original 196-segment level 1 checkpoint through the level 3 daemon. It reverified all 1,134 original raw captures, restored the six native station frontiers, and verified and withheld six repeated originals before scientific processing. It confirmed terminal closure with zero discarded queued events. Both executions used only original development data on localhost. [Legacy checkpoint successor](../../../target/validation/bounded-regional-journal-compression-legacy-successor-82203b2-20261118.json)

The exact Windows aggregate passed 2,590 Rust and 410 Python tests, with 42 Rust skips and one Python deselection. PR 216 merged at `0f6d20e` with the exact checked tree. Hosted PR run 586 and main run 587 started zero jobs due to a GitHub payment or spending-limit restriction. [Local aggregate](../../../target/validation/bounded-regional-journal-compression-ci-82203b2-20261118-execution.json) · [PR run](../../../target/validation/pr216-hosted586-refusal-20261118.json) · [Main run](https://github.com/wellivea1/seismic-code/actions/runs/44461151681) · [Merge receipt](../../../target/validation/pr216-merged-main-20261118.json)

The exact daemon also replayed both versions against their original host service clocks. It reproduced all 262 preceding and 264 current observed-policy cuts with the original terminal cut digests. [Level 1 policy replay](../../../target/validation/bounded-regional-journal-compression-baseline-policy-replay-82203b2-20261118.json) · [Level 3 policy replay](../../../target/validation/bounded-regional-journal-compression-level3-policy-replay-82203b2-20261118.json)

All 1,284 retained station motion products repeat the orientation and waveform-health objects already carried in their input frames. The two copies use 121,221,620 JSONL bytes. Both exact field slicing and the pinned Rust serializer reproduced every original payload byte from the embedded copies. A separate whole-row proof restored all 705 affected event lines byte-for-byte. Removing the exact duplicates and adding an index array used 118,417,128 decoded event bytes versus 239,611,505. Gzip level 3 used 23,067,310 bytes for the projected event members before seals and manifests. This measurement covers the archived representation. Next check codec integration, validated expansion and interrupted recovery with original event bytes. [Payload proof](../../../target/validation/bounded-regional-journal-byte-reconstruction-82203b2-20261118.json) · [Whole-row Rust proof](../../../target/validation/regional-journal-whole-row-roundtrip-20261118/82203b2-output.txt)

### Compact regional journal with verified original events

Revision `12de61c` adds the opt-in compact gzip journal for checkpointed runs with epochs. It stores one copy of matching station-motion evidence, binds the compressed, decoded and restored bytes separately, and delivers the original event to the recovery consumer. The reader checks the byte budget before cloning restored values. The existing stored quota and 8 MiB line limit apply, with separate 256 MiB decoded and 512 MiB restored event budgets. Tests passed for exact encoded equality including signed zero, malformed projections, exact expansion limits, altered receipts, epoch rollover and recovery after process interruption. The focused suite passed 32 regional library tests, 36 daemon integration tests and strict Clippy. [Focused checks](../../../target/validation/compact-regional-journal-focused-20261118.log)

The original six-station, two-socket trace charged 23,227,023 stored bytes versus 37,583,744 with level 3 alone. An independent byte-slice reader matched every restored digest, covering 705 compact event lines and 1,284 original station-motion products. It counted 118,416,751 decoded stored bytes and 239,611,138 restored bytes. The journal confirmed terminal custody with zero discarded events. Local observed peak queue age was 233.814 ms and capture-to-processing P95 was 61.961 ms. The independent waveform reference matched all 1,134 raw record vectors, 3,673 displacement vectors and 1,302 peaks across 130,200 eligible samples. A separate receiver verified all 263 ordered observed-policy cuts and recovered the terminal cut. The exact daemon replay reproduced those cuts with their recorded service clocks. [Capacity and event checks](../../../target/validation/compact-regional-journal-capacity-12de61c-20261119.json) · [Native waveform reference](../../../target/validation/compact-regional-journal-bit-reference-12de61c-20261119.json) · [Independent signed receipt](../../../target/validation/compact-regional-journal-signed-12de61c-20261119.json) · [Policy replay](../../../target/validation/compact-regional-journal-policy-replay-12de61c-20261119.json)

The new writer reopened the earlier level 1 checkpoint, verified all 196 segments and 1,134 original raw records, restored six station frontiers and withheld six repeated originals. A 360-second profile was refused by the 300-second development capture limit before socket intake. The bounded 285-second retry uses 1,542 original retained packets at 100 Hz. The maximum difference between scheduled sample times and independently decoded archive times is 94 microseconds. These runs are local authored engineering evidence. [Earlier checkpoint successor](../../../target/validation/compact-regional-journal-legacy-successor-12de61c-20261119.json) · [Rejected profile log](../../../target/validation/compact-regional-journal-extended-12de61c-20261119.log) · [Bounded input plan](../../../target/validation/compact-regional-journal-extended-285-plan-20261119.json) · [Independent input clock check](../../../target/validation/compact-regional-journal-285-plan-clock-audit-20261119.json)

The exact Windows aggregate passed 2,594 Rust and 410 Python tests, with 42 Rust skips and one Python deselection. PR 217 merged into main at `3ac48be` with the tested tree. Hosted PR run 588 and main run 589 started zero jobs because of the GitHub payment or spending-limit restriction. [Local aggregate](../../../target/validation/compact-regional-journal-ci-12de61c-20261119-execution.json) · [Merge receipt](../../../target/validation/pr217-merged-main-20261119.json) · [PR run](../../../target/validation/pr217-hosted588-refusal-20261119.json) · [Main run](https://github.com/wellivea1/seismic-code/actions/runs/44465521073)

The bounded 285-second replay retained all 1,542 originals and confirmed all 4,896 events across 268 segments. Independent readback verified every stored, decoded, and restored digest. The journal charged 31,596,532 stored bytes for 160,839,946 decoded compact bytes and 325,095,668 restored event bytes. Those original events exceed the earlier decoded ceiling by 56,660,212 bytes. The new journal confirmed terminal custody with zero discarded events. Peak event queue age was 224.539 ms and capture-to-processing P95 was 86.102 ms on the unqualified host clock. [Extended capacity and custody](../../../target/validation/compact-regional-journal-extended-285-capacity-12de61c-20261119.json)

The independent checks matched all 1,542 raw vectors, 5,019 native displacement vectors and 1,823 peaks across 182,295 eligible samples. A separate receiver authenticated all 366 ordered observed-policy cuts and recovered the terminal cut. The exact daemon reproduced the cuts at their original service clocks. The retained run produced zero source decision revisions. [Extended waveform comparison](../../../target/validation/compact-regional-journal-extended-285-bit-reference-12de61c-20261119.json) · [Independent signed cuts](../../../target/validation/compact-regional-journal-extended-285-signed-12de61c-20261119.json) · [Measured-clock replay](../../../target/validation/compact-regional-journal-extended-285-policy-replay-12de61c-20261119.json)

A fresh daemon reopened the exact 268-segment compact checkpoint, reverified all 1,542 raw records, restored six station frontiers and withheld all six repeated originals. The successor confirmed terminal custody. Its host-monotonic run start followed 64.251 seconds of process startup and predecessor checking, and response preparation completed at 128.534 seconds from the process clock origin. This measures an authored cold restart including original raw verification and new response preparation. [Extended compact successor](../../../target/validation/compact-regional-journal-extended-285-successor-12de61c-20261119.json)

### Staggered capture grant handoffs and finalized recovery

The tested tree from `12de61c`, merged at `3ac48be`, replayed a 360-second retained trace through four separately bounded socket captures. Each grant had a 280-second limit. All four closed at their registered record counts, 450 and 379 on route A and 727 and 403 on route B. The authored peers each stayed quiet for five seconds after successor negotiation. The daemon measured 5.048 seconds from the A cut to its first successor processing. The three B stations continued in the same generation and processed 17 deliveries and 12 native frame observations. The B cut lasted 5.044 seconds, during which the three A stations processed 12 deliveries and 11 native frame observations without changing generation again. Each affected station reset once at its own cut, with its prior station queue drained and sample loss recorded as unknown. The six station queues dropped zero deliveries. Terminal custody covered all 1,959 original records. Independent ObsPy decoding put archive sample timestamps within 96 microseconds of their authored pacing values. The handoff intervals use the daemon's local monotonic clock, and the original archive provides the sample clock. No provider was contacted. [Replay receipt](../../../target/validation/staggered-regional-grants-12de61c-20261119.json) · [Retained schedule](../../../target/validation/compact-regional-journal-extended-plan-20261119.json) · [Archive clock check](../../../target/validation/staggered-regional-grants-clock-audit-20261119.json)

Independent readback verified all 6,221 events in 339 segments and five sealed epochs, including every restored event digest. The journal charged 39,704,371 stored bytes, decoded 202,366,409 compact bytes and restored 409,451,298 original bytes within the declared budgets. It confirmed terminal custody with zero discarded events. The waveform reference matched all 1,959 raw vectors, 6,268 native displacement vectors and 1,675 peaks across 167,500 eligible samples. A separate receiver authenticated 452 ordered observed-policy cuts and recovered the terminal cut. Exact daemon replay reproduced those cuts using the recorded service clocks. There were zero source decision revisions. [Capacity and custody](../../../target/validation/staggered-regional-grants-capacity-12de61c-20261119.json) · [Waveform reference](../../../target/validation/staggered-regional-grants-bit-reference-12de61c-20261119.json) · [Independent signed receiver](../../../target/validation/staggered-regional-grants-signed-12de61c-20261119.json) · [Recorded-clock replay](../../../target/validation/staggered-regional-grants-policy-replay-12de61c-20261119.json)

A fresh daemon reverified all 1,959 original records across the four grants and restored six closed station frontiers from the finalized run. It withheld six repeated packet deliveries and accepted 54 later archive packets. These produced 85 native frames and advanced all six station frontiers by 9 to 25 sample seconds. The successor closed with zero station queue drops. Its run start followed 67.868 seconds of process startup and predecessor verification, and response preparation finished 125.673 seconds after process clock origin. These are local authored restart observations on an unqualified host clock. [Finalized successor receipt](../../../target/validation/staggered-regional-grants-finalized-successor-12de61c-20261119.json)

The uninterrupted control and staggered run share the same first 1,542 original records. On 3,795 matched channel windows before their respective cut points, both runs had 131,900 eligible displacement samples. On 1,203 matched windows after the cuts, the uninterrupted run had 46,895 eligible samples and the staggered run had 2,100. The comparison pairs windows by archived sample times in the common 285-second span. Each run used its own host service clocks and queues. Independent decoding of the 36 bracketing packets found exact sample adjacency at 13 of 18 archive seams and differences of at most two microseconds at the other five. The resulting eligibility loss shows the cost of resetting native history when continuity is unresolved. Live successors still require evidence of source identity, epoch, sample grid and gap status before retaining history. [Paired eligibility and seam audit](../../../target/validation/staggered-regional-grants-displacement-cut-comparison-12de61c-20261119.json)

### Capture handoff proof in the native core

Local `bde1d3e` adds a channel-level proof for two verified SeedLink captures. It binds both original record IDs and manifest digests, checks receipt order, source lineage, metadata, response, rate, encoding and clock flags, and resolves adjacency within the encoded precision only where that precision identifies a unique sample boundary. Assembly retains the real old and new sessions. A matching proof can carry the health, passband and response-correction history across an otherwise valid boundary. The proof authorizes only the exact pair seen by assembly. [Source and execution receipt](../../../target/validation/staggered-regional-grants-core-handoff-execution-20261119.json)

The product tests sent real capture objects through SeedLink normalization and native processing. Handoffs between windows and inside a window matched the uninterrupted canonical vectors bit for bit. The tests refused gaps, overlaps, changed metadata and unverified input. A different verified payload with the same transport record ID could not satisfy the original manifest binding. The core library passed 630 tests with one ignored, and strict Clippy passed. [Core tests](../../../target/validation/staggered-regional-grants-core-handoff-tests-20261119.log) · [Strict Clippy](../../../target/validation/staggered-regional-grants-core-handoff-strict-clippy-20261119.log)

The retained six-station archive check reverified all 36 original captures that bracketed the 18 channel seams across the registered grant directories. All 18 passed. The residuals were zero for 13 channels, positive 2 microseconds for three and negative 2 microseconds for two, agreeing with the independent ObsPy audit. Each pair allowed 2,001 nanoseconds from its original miniSEED precision. This is evidence of recorded sample adjacency and original custody. The daemon still uses the scoped reset at planned cuts, and the qualified-count input still requires its own continuity handling. [Original capture seam checks](../../../target/validation/staggered-regional-grants-core-handoff-natural-20261119.json)

### Verified handoff admission in the regional daemon

Local `be3aad6` adds opt-in, all-channel station admission at a drained capture boundary. The station fences the new grant, checks the latest admitted preceding and first verified successor packet for every declared channel, and buffers up to 12 packets until the proof resolves. Motion and native assembly keep their real processing clocks. The existing reset handles missing, late, incompatible or discontinuous evidence. The qualified-count lane still resets across verified handoffs. Authored loopback checks exercise successful proof, a gap, an epoch change, the deadline and capacity, with independent route progress and original manifest custody. Strict focused Clippy passed. [Authored cases](../../../target/validation/regional-grant-admission-authored-be3aad6-20261119.log) · [Focused Clippy](../../../target/validation/regional-grant-admission-clippy-be3aad6-20261119.log)

The 360-second retained schedule replayed all 1,959 original packets across four bounded grants, with zero station queue drops and zero discarded journal events. GR2, DJJ, WSS, PASC and SPF proved all 15 selected boundaries in 1.123 to 3.632 seconds on the daemon monotonic clock. GSC had two selected channels by the 4.300-second deadline and was the only station to reset. The other routes processed ten and three deliveries before the respective first held packets were released. Independent checking bound the 15 channel proofs to the expected old and new grant directories and independently decoded archive seams. Capture-to-processing P95 was 66.167 ms and the maximum was 4.061 seconds on this unqualified host. [Retained run](../../../target/validation/verified-regional-grant-handoffs-be3aad6-20261119.json) · [Independent seam bindings and paired windows](../../../target/validation/verified-regional-grant-handoffs-comparison-be3aad6-20261119.json)

Independent readback confirmed all 6,219 events across 340 segments and five epochs. The journal charged 39,866,475 stored bytes for 202,911,841 decoded compact bytes and restored 410,140,554 original event bytes. The waveform reference matched all 1,959 raw sample vectors, 6,314 displacement vectors and 1,980 peaks across 197,995 eligible samples. An independent receiver authenticated all 458 ordered policy cuts and reproduced the terminal cut on reconnect. Daemon replay reproduced all 458 at recorded service clocks, with zero source decision revisions. The peer traffic stayed on loopback. [Journal and custody](../../../target/validation/verified-regional-grant-handoffs-capacity-be3aad6-20261119.json) · [Waveform reference](../../../target/validation/verified-regional-grant-handoffs-bit-reference-be3aad6-20261119.json) · [Signed decisions](../../../target/validation/verified-regional-grant-handoffs-signed-be3aad6-20261119.json) · [Policy replay](../../../target/validation/verified-regional-grant-handoffs-policy-replay-be3aad6-20261119.json)

Over the identical 1,542-packet prefix, 3,795 matched pre-cut channel windows contained 131,900 eligible samples in every replay. Across 1,203 matched post-cut windows, the uninterrupted control had 46,895 eligible samples, the scoped-reset replay had 2,100 and the verified-handoff replay had 27,095. The earlier scoped-reset replay had five authored seconds of quiet at each cut. The proof replay omitted that quiet period. Each local run had its own receipt, deadline and queue clocks. A same-pace comparison is needed to attribute the eligibility difference to admission alone. [Matched-window comparison](../../../target/validation/verified-regional-grant-handoffs-comparison-be3aad6-20261119.json)

A fresh daemon reopened the exact finalized candidate, reverified all 1,959 originals across four grants, withheld six repeated packets and advanced all six station frontiers on 54 later originals. It produced 85 new frames, with frontier gains of 9 to 25 sample seconds. Its process-monotonic start and response-preparation cuts were 75.782 and 137.916 seconds on an unqualified host. [Cold successor receipt](../../../target/validation/verified-regional-grant-handoffs-finalized-successor-be3aad6-20261119.json)

### Same-pace scoped-reset control

Both 360-second replays used the same `be3aad6` daemon and receiver binaries, routes, grant limits, metadata and ordered 1,959 original packets. The proof arm used the 4,300 ms admission option. Both peers omitted an authored pause at both cuts. There were zero station queue drops in either arm. The control used one scoped reset per station. The proof arm reset GSC when its third channel missed the deadline. The host receipt and processing clocks were separate, and local CI ran during part of the control. [Control receipt](../../../target/validation/same-pace-regional-reset-control-be3aad6-20261119.json) · [Same-pace comparison](../../../target/validation/same-pace-regional-handoff-comparison-be3aad6-20261119.json)

Across 2,553 matched post-cut channel windows, the scoped-reset run produced 35,600 eligible displacement samples and verified handoffs produced 64,695. The 3,795 matched pre-cut windows had 131,900 eligible samples in each run. There were 42 additional windows in the proof replay outside the matched set. WSS, DJJ and GR2 accounted for the increase on matched post-cut windows. PASC, SPF and GSC had equal eligibility in the two runs. The first 285 seconds gave 2,900 and 28,195 eligible samples on their 1,242 matched post-cut windows. Seventeen packets waited for proof or a scoped reset. The maximum capture-to-processing duration for those 17 was 4.061 seconds in the proof arm and 40.087 ms for the same packets in the control. These durations cover the local host path on this replay. [Paired windows and receipt timings](../../../target/validation/same-pace-regional-handoff-comparison-be3aad6-20261119.json)

Control readback verified 6,225 journal events, 1,959 raw sample vectors, 6,268 displacement vectors and 1,675 peaks. All 464 signed policy cuts matched the independently received copies in order, and recorded-clock daemon replay reproduced them. Terminal custody discarded zero queued events, and the exercised policy produced zero source decision revisions. [Independent control readback](../../../target/validation/same-pace-regional-reset-capacity-be3aad6-20261119.json) · [Signed control cuts](../../../target/validation/same-pace-regional-reset-signed-be3aad6-20261119.json) · [Control policy replay](../../../target/validation/same-pace-regional-reset-policy-replay-be3aad6-20261119.json)

Local `7823810` adds a separately identified qualified-count input option. It carries the existing filter and first-sample anchor only when the assembler's proof names the last capture actually consumed by the count filter and the next count sample is exactly adjacent. A session change without that evidence still resets. Tests covered a boundary between windows and one inside a window, matching uninterrupted count values, sample times and warmup eligibility bit for bit. The legacy count config still resets even when the normalized record carries a valid proof. All 15 focused tests and strict core Clippy passed. The matching daemon lane at `69a1688` passed both authored tests: it kept the original capture bindings and anchor through a proved grant and restarted the default control at zero filter samples. Strict Clippy passed across the touched crates. The retained waveform run is in progress. [Authored daemon checks](../../../target/validation/qualified-count-handoff-daemon-first-20261119.log) · [Daemon Clippy](../../../target/validation/qualified-count-handoff-daemon-clippy-20261119.log) · [Qualified-count tests](../../../target/validation/qualified-count-handoff-core-first-20261119.log) · [Core Clippy](../../../target/validation/qualified-count-handoff-core-clippy-20261119.log)

PR 218 merged at `af11a55` and the fetched main tree matches the fully checked `be3aad6` tree. The exact Windows aggregate passed all 2,597 workspace tests with 42 skipped, and 410 Python tests with one deselected. Hosted runs 590 and 591 started zero steps because of the GitHub account billing or spending-limit restriction. [Merge receipt](../../../target/validation/pr218-merged-main-20261119.json) · [Local aggregate](../../../target/validation/verified-regional-handoffs-ci-be3aad6-20261119-execution.json) · [Hosted PR run](../../../target/validation/pr218-hosted590-refusal-20261119.json) · [Hosted main run](../../../target/validation/pr218-main591-refusal-20261119.json)

### Count window closure at retained grant handoffs

The `69a1688` replay used the same 360-second retained MiniSEED2 archive and four bounded grants. It processed and reverified all 1,959 original packets with zero station queue drops. All six stations proved their selected boundaries before the station admission deadline. A separate receiver authenticated all 459 ordered policy cuts and recovered the terminal cut in a fresh process. The exercised policy produced zero source decision revisions. Independent displacement reconstruction matched 1,959 raw sample vectors, 6,280 displacement vectors and 1,684 peaks. The peers stayed on loopback. [Retained run](../../../target/validation/qualified-regional-grant-handoffs-69a1688-20261119.json) · [Signed cuts](../../../target/validation/qualified-regional-grant-handoffs-signed-69a1688-20261119.json) · [Displacement reconstruction](../../../target/validation/qualified-regional-grant-handoffs-motion-bit-69a1688-20261119.json)

Independent ObsPy 1.5.2 decoding and causal filter reconstruction matched 184 original count packets, 848 count frames, 68,207 filtered samples and 52,457 eligible samples. GSC HNZ and PASC HHZ had exact raw sample adjacency at their grant cuts. The count assembler's five-second deadlines had already closed both boundary windows. It withheld the first 35 successor samples at GSC and 97 at PASC, leaving effective sample gaps of 350 and 970 ms. Both count filters reset at their first emitted successor frames. Time from the preceding verified raw packet to its successor was 6.655 seconds at GSC and 8.664 seconds at PASC on the replay's host monotonic clock. This run establishes the truthful reset at a count gap and raw station admission at the same cut. [Independent count and boundary audit](../../../target/validation/qualified-regional-grant-handoffs-native-audit-69a1688-20261119.json)

Six standalone verification passes across retained grant directories took 0.122 to 8.681 seconds on this host. Filesystem cache state and background load were uncontrolled. Both route boundaries followed full original-capture read-back. Local `8ce92fc` verifies original manifest and chunk pairs through at most four concurrent readers inside the existing progress-bounded stage. The grant still requires a complete inventory and successful validation of every pair. Each grant now records the start and completion of read-back in the daemon's monotonic clock. Ten capture manifest tests, the daemon's stalled-read-back test, three grant successor tests, both authored count cases and strict Clippy passed. The same retained schedule runs with the original count-window deadline. [Serial read-back observations](../../../target/validation/qualified-regional-handoff-serial-readback-timing-20261119.log) · [Capture tests](../../../target/validation/concurrent-grant-readback-capture-tests-20261119.log) · [Stalled read-back](../../../target/validation/concurrent-grant-readback-daemon-timeout-20261119.log) · [Grant successor tests](../../../target/validation/concurrent-grant-readback-daemon-grants-20261119.log) · [Count tests](../../../target/validation/concurrent-grant-readback-daemon-counts-20261119.log) · [Strict Clippy](../../../target/validation/concurrent-grant-readback-clippy-20261119.log)

### Bounded read-back and retained count continuity

The same retained 1,959 packets passed through `8ce92fc` with the original five-second count-window and 4,300 ms station deadlines. All four grant directories reverified. The first route A and B read-back stages took 44.127 and 73.973 ms. The full gaps from the last raw receipt to the recorded route cut were 134.032 and 202.532 ms, compared with 5.924 and 7.082 seconds on `69a1688`. The runs had separate host clocks and uncontrolled filesystem state. [Concurrent run](../../../target/validation/qualified-regional-grant-handoffs-8ce92fc-20261119.json) · [Prior clock audit](../../../target/validation/qualified-regional-grant-handoffs-clock-audit-69a1688-20261119.json) · [Concurrent clock audit](../../../target/validation/qualified-regional-grant-handoffs-clock-audit-8ce92fc-20261119.json)

PASC completed its three-channel proof 407.655 ms before the count-window deadline. It consumed the three final predecessor samples and all 97 initial successor samples in the same assembled window. The first successor frame kept all 1,201 prior filtered samples and its original anchor, with zero effective sample gap. GSC received HNZ 5.366 seconds after the route cut. The scoped reset at its 4.300-second station deadline left a 650 ms gap between emitted count frames, with a fresh filter on the first admitted successor frame. Independent decoding and causal reconstruction matched 184 original count packets, 849 emitted frames, 68,274 filtered samples, and 52,674 samples past warmup. [Independent clocks, proof bindings, and count vectors](../../../target/validation/qualified-regional-grant-handoffs-clock-audit-8ce92fc-20261119.json)

The separate displacement and custody check matched all 1,959 raw sample vectors, 6,314 displacement vectors and 1,980 peaks across 197,995 eligible samples. It verified 6,504 sealed events with zero discarded queued events. An independent receiver authenticated and matched all 456 ordered policy cuts and recovered the terminal cut in a fresh process. There were zero source decision revisions. The peers stayed on loopback and the host UTC was unqualified. [Displacement reference](../../../target/validation/qualified-regional-grant-handoffs-motion-bit-8ce92fc-20261119.json) · [Journal read-back](../../../target/validation/qualified-regional-grant-handoffs-capacity-8ce92fc-20261119.json) · [Signed cuts](../../../target/validation/qualified-regional-grant-handoffs-signed-8ce92fc-20261119.json)

A cold daemon reverified all 1,959 originals across the four prior grants and restored six finalized station frontiers. It withheld six repeated originals and advanced each station on 54 later originals. PASC and GSC each withheld a repeated selected vertical packet at the restored frontier and started the filter with a fresh anchor and zero prior samples on a later original. A separate recorded-clock daemon replay reproduced all 456 policy cuts and their terminal identity. [Cold recovery](../../../target/validation/qualified-regional-grant-handoffs-finalized-successor-8ce92fc-20261119.json) · [Recorded-clock policy replay](../../../target/validation/qualified-regional-grant-handoffs-policy-replay-8ce92fc-20261119.json)

PR 219 merged at `027a648` with the exact locally checked `12319dc` tree. The full Windows aggregate passed 2,600 Rust tests with 42 skipped and 410 Python tests with one deselected. The locally checked implementation matches `8ce92fc` used for the retained replay. Hosted PR run 592 and main run 593 each had 24 jobs refused before any steps because of GitHub billing. The merge used the authorized exact local aggregate. The completion matrix has 20 of 96 required capabilities implemented and zero invalid or stale rows. [Exact aggregate](../../../target/validation/registered-count-handoffs-ci-12319dc-20261119-execution.json) · [Hosted PR receipt](../../../target/validation/pr219-hosted592-refusal-20261119.json) · [Hosted main receipt](../../../target/validation/pr219-main593-refusal-20261119.json) · [Merge receipt](../../../target/validation/pr219-merged-main-20261119.json) · [Completion status](../../../target/validation/registered-count-handoffs-completion-12319dc-20261119.json)

### GSC count continuity at matched grant cuts

The retained schedule screen considered 481 route A packet boundaries between sample offsets 65 and 275 seconds. It found 319 boundaries with exact GSC HNZ adjacency and all nine channel seams within 2,001 ns. The nominal send schedule offered 30 candidates with positive headroom at the seven-second count and 4,300 ms station deadlines. The five-second count deadline had zero. The paired loopback used the selected route A cut at 253.9483 sample seconds and the prior route B cut. Both arms ran `027a648`, sent the same 1,959 original packets in the same order across four grants, and proved all six station handoffs. The arms changed only GSC's count wait at the same station deadline. [Pinned grant plan](../../../target/validation/gsc-aligned-retained-grant-plan-20261119.json) · [Paired comparison](../../../target/validation/gsc-aligned-retained-grant-comparison-027a648-20261119.json)

In the five-second arm the GSC station proof arrived 901.516 ms after the count window's deadline. The assembler excluded 72 successor samples, leaving a 720 ms effective gap and a filter reset. In the seven-second arm the proof arrived 1.098 seconds before the count deadline. The first successor frame retained 1,785 samples of filter history and all 72 initial successor samples at the exact raw seam. PASC carried its count filter in both arms. Independent reconstruction matched 849 count frames with five seconds and 909 with seven. [Five-second reference](../../../target/validation/gsc-aligned-retained-grant-audit-5s-027a648-20261119.json) · [Seven-second reference](../../../target/validation/gsc-aligned-retained-grant-audit-7s-027a648-20261119.json)

The 366 matched GSC count windows contained 23,210 and 33,301 samples past filter warmup. Their p95 host-monotonic duration from first window observation to count output was 5.078 and 7.019 seconds. The 361 matched PASC windows contained 29,494 eligible samples in each arm. Independent displacement reconstruction matched 6,327 displacement vectors and 2,004 peaks across 200,395 eligible samples in each arm. Sealed custody had zero discarded queued events. Independent receivers authenticated 459 and 457 ordered policy cuts respectively and each recovered its terminal cut in a fresh process. Each arm had zero source decision revisions. The observations cover separate local host clocks during the retained loopback. [Window and clock comparison](../../../target/validation/gsc-aligned-retained-grant-comparison-027a648-20261119.json) · [Five-second signed custody](../../../target/validation/gsc-aligned-retained-grant-custody-5s-027a648-20261119.json) · [Seven-second signed custody](../../../target/validation/gsc-aligned-retained-grant-custody-7s-027a648-20261119.json)

The clock audit for the longer archive matched 1,134 sender staging clocks from the frozen 360-second input. Another 825 sender staging clocks used the fixed-header timestamp and omitted the original 91–96 microsecond blockette 1001 correction. Both arms retained the frozen sender plan and the count reconstruction used the original corrected sample clocks. The separate 900-second plan decodes the corrected start and end of all 4,805 previously exposed packets and pins eight bounded loopback grants on the same two routes. The live capacity and recovery check for this plan is pending. [Corrected packet plan](../../../target/validation/regional-retained-900-live-plan-20261119.json) · [Eight-grant plan](../../../target/validation/regional-retained-900-live-grants-20261119.json)

### First live capacity stop and confirmed recovery

The published `027a648` daemon stopped at the 256 MiB decoded journal limit during the corrected 900-second two-route replay. Six grant roots held 2,513 original captures through sample offset 474.118 seconds. The 443 sealed segments and seven epoch manifests charged 52,238,904 stored data bytes. Independent expansion matched all original byte identities and counted 268,430,772 decoded bytes, 4,684 bytes below the limit after sealing the accepted prefix. The journal recorded 8,256 sealed events, three discarded events and a terminal status with the suffix outcome unknown. Station delivery and advancement accounted for 258,700,895 decoded bytes. [Before-stop plan](../../../target/validation/regional-retained-900-live-grants-20261119.json) · [Sealed prefix and byte audit](../../../target/validation/regional-retained-900-confirmed-prefix-027a648-20261119.json)

The last checkpoint independently verifies 8,248 events and 2,510 raw receipt bindings. Three verified originals fall outside that checkpoint. The replay harness misclassified the receiver's initial signed handshake as a policy cut during postprocessing. The independent comparator read the preserved transcripts and matched all 512 actual signed cuts in order. A fresh receiver recovered cut 512. The policy produced zero source decision revisions. [Signed receiver audit](../../../target/validation/regional-retained-900-capacity-signed-027a648-20261119.json)

A fresh daemon opened the exact checkpoint and restored all six frontiers after reverifying the 2,513 originals. It withheld six repeated originals that overlapped each instrument's unknown tail and six older packets at the restored frontier. It processed 72 later originals and advanced all six station frontiers by 14 to 40 sample seconds. Both count lanes started with fresh first-sample anchors. The successor sealed cleanly with zero discarded events. The bound applies to this retained loopback and its host clocks. [Cold successor](../../../target/validation/regional-retained-900-checkpoint-recovery-027a648-20261119.json)

### Scoped epoch custody over the full retained plan

Local `8649d96` adds the `gzip_compact_epoch` selection and a reader that verifies each epoch independently while checking the global event order. The same corrected 900-second loopback used sixteen authorized journal epochs and the eight original capture grants. It verified all 4,805 original packets and confirmed all 15,755 events across 855 segments in fourteen epochs. The runtime sealed its primary journal with zero discarded events. Each original receipt appears in the confirmed checkpoint. Independent reconstruction matched 517,164,075 decoded and 1,033,039,785 restored event bytes. The producer charged 100,756,659 bytes of stored data and manifests. All fourteen epochs met their declared bounds. [Exact replay](../../../target/validation/regional-retained-900-epoch-budget-8649d96-20261119.json) · [Sealed custody audit](../../../target/validation/regional-retained-900-epoch-budget-audit-8649d96-20261119.json)

Independent ObsPy and causal reconstruction matched 2,244 count frames, 180,004 filtered samples and 162,754 samples past warmup. PASC carried count history at all three cuts. GSC carried it at two cuts and took a scoped reset at the other. The independent displacement reference matched 4,805 raw sample vectors, 15,874 displacement vectors and 6,919 peaks across 691,895 eligible samples. All measurements cover the retained loopback on unqualified host clocks. [Count reference](../../../target/validation/regional-retained-900-native-count-8649d96-20261119.json) · [Displacement reference](../../../target/validation/regional-retained-900-native-displacement-8649d96-20261119.json)

The source processor completed all 3,072 accepted batches. The direct-motion journal stopped at its aggregate data quota after admitting 2,752 batches and processing 2,751. It refused 302 further batches. The observed policy stopped at its separate 512-cut quota and reported terminal status unconfirmed. An independent receiver matched all 512 published cuts in order. A second receiver overlapped at cut 512, and a fresh receiver recovered that last published cut. No source decision revisions were published. The direct-motion journal and signed publication continue to bound the integrated path. [Per-lane capacity and signed receipts](../../../target/validation/regional-retained-900-lane-capacity-8649d96-20261119.json)

Published as `fff83c3` through [PR #220](https://github.com/wellivea1/seismic-code/pull/220). Local `cargo xtask ci` passed 2,602 Rust tests and 410 Python tests on the exact candidate. The published tree has the same identity. GitHub billing stopped both hosted runs before any of their 24 jobs ran a step. [Local aggregate](../../../target/validation/rotating-regional-journal-aggregate-8649d96-20261119-execution.json) · [Pull-request hosted result](../../../target/validation/pr220-hosted594-refusal-20261119.json) · [Published hosted result](../../../target/validation/pr220-main595-hosted-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr220-merged-main-20261119.json)

### Direct motion through the full retained plan

The exact `42852ac` loopback ran all 4,805 retained originals through the same eight grants on the authored one-times schedule. The primary journal sealed 15,750 events with zero discards. Direct motion processed all 3,056 admitted station batches, with zero refusals and zero accepted batches left unprocessed. Its terminal seal confirmed 1,162 events and two compact segments using 8,893,177 bytes including finalization. The retained workload fit in one epoch. Focused journal tests exercised rollover separately. The host UTC and current data age remained unqualified. [Exact execution](../../../target/validation/regional-retained-900-direct-motion-42852ac-20261119.json) · [Focused checks](../../../target/validation/rotating-direct-motion-tests-retry-20261119.log)

Independent read-back verified both segment seals, 65,736,764 decoded and restored bytes, 2,320 active grid revisions, and two terminal revisions. It checked all 13,878 grid input references against the original station revision, station identity, and exact station payload digest. The authored host-policy test independently regenerated the grid batches and reproduced issue and expiry from the scoped journal. The integrated branch `6fac61d` has the same source tree as the retained execution. [Grid and station audit](../../../target/validation/regional-retained-900-direct-motion-audit-42852ac-20261119.json) · [Exact integration aggregate](../../../target/validation/rotating-direct-motion-aggregate-6fac61d-20261119.log)

The observed policy processed 511 batches and hit its ceiling at 512 cuts. It refused 649 batches and reported its terminal state as unconfirmed. An independent receiver authenticated every published cut. The overlapping and fresh receivers both authenticated the last published cut. The retained run produced zero source decision revisions and used a development signing key. [Signed receipt and capacity results](../../../target/validation/regional-retained-900-direct-motion-42852ac-20261119.json)

Published as `9333397` through [PR #221](https://github.com/wellivea1/seismic-code/pull/221). The verified tree passed 2,603 Rust tests and 410 Python tests in the full aggregate. GitHub billing stopped every hosted job before its first step. [Local aggregate](../../../target/validation/rotating-direct-motion-aggregate-6fac61d-20261119-execution.json) · [Pull-request hosted result](../../../target/validation/pr221-hosted596-refusal-20261119.json) · [Published hosted result](../../../target/validation/pr221-main597-hosted-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr221-merged-main-20261119.json)

### Signed policy publication across storage epochs

The prior retained run stopped publishing at 512 cuts, after it charged 16,012,022 publication bytes of a 64 MiB allowance. The direct-motion queue continued through the full input. Candidate `e6cc768` keeps the existing decision owner, monotonic clocks, and global cut hash links while storing fixed-size groups of cuts and evidence in bounded directories. The relay verifies the complete ordered prefix before signing a later cut. The stopped result pins the declaration. [Storage decision](../../decisions/0111-bounded-observed-policy-publication-epochs.md)

An authored fixture issued three decisions and expired each one in the next storage epoch. The independent reconstruction reproduced every recorded ledger commit and acknowledgement. A separate relay and receiver authenticated all nine cuts and a fresh receiver recovered the terminal cut. A custody test refused publishing past a missing cut in the preceding directory. The 900-second retained replay and full aggregate are running on the exact candidate. [Focused tests](../../../target/validation/regional-policy-epochs-focused-all-20261119.log) · [Signed authored results](../../../target/validation/regional-policy-epochs-authored-signed-e6cc768-20261119.json) · [Exact aggregate](../../../target/validation/regional-policy-epochs-aggregate-e6cc768-20261119.log)

A restarted relay reconstructed the active authored prefix through cut 5. A new receiver pinned the first receiver's closed transcript, authenticated the recovered cut, and continued through cuts 6–9 and the original terminal view. A separate relay invocation refused an immutable later epoch whose preceding cut was missing. [Relay and observer restart](../../../target/validation/regional-policy-epochs-authored-restart-e6cc768-20261119.json) · [Actual relay gap refusal](../../../target/validation/regional-policy-epochs-authored-gap-refusal-e6cc768-20261119.json)

In the retained run, a separate receiver authenticated cut 512 in the first epoch and cut 513 in the second. Exact original bytes and the signed products matched at both cuts. Cut 513 pins the exact cut 512 digest. This is a confirmed live prefix on the unqualified loopback clocks. [First retained rollover](../../../target/validation/regional-policy-epochs-retained-first-rollover-e6cc768-20261119.json)

The exact 900-second replay verified all 4,805 originals across eight capture grants. The policy processed all 1,168 accepted grid batches with zero refusals or unprocessed batches. It published 1,170 cuts in epochs of 512, 512 and 146 cuts, charged 36,813,352 bytes, and confirmed upstream closure. Each epoch met its declared limits. The independent receivers matched cuts 1–696 and 633–1,170 with 64 overlapping cuts. A fresh receiver authenticated cut 1,170 and the terminal view. The retained run recorded zero policy decision revisions on its unqualified host clocks. [Retained execution](../../../target/validation/regional-retained-900-policy-epochs-e6cc768-20261119.json) · [Cut and storage audit](../../../target/validation/regional-retained-900-policy-epochs-audit-e6cc768-20261119.json)

Stopped policy replay reconstructed all 1,168 admitted grid batches, the 1,170 exact policy cuts, 3,510 retained content objects and both original ledger commits. It matched the original declaration, terminal cut and decision checkpoint under the recorded service clocks. This verifies finite loopback custody, replay and signed continuity for a complete retained schedule. [Exact stopped replay](../../../target/validation/regional-retained-900-policy-epochs-exact-stopped-e6cc768-20261119.json)

Independent ObsPy and causal reconstruction matched 2,245 count frames and 180,069 filtered samples. Both selected count paths carried verified filter history at all three grant boundaries. The displacement reference matched all 4,805 raw sample vectors, 15,889 displacement vectors and 6,929 peaks over 692,895 eligible samples. An independent grid audit matched 13,958 station payload references and verified all 3,055 admitted station batches. The source worker processed all 3,073 admitted batches and refused all six observed onsets at the existing host-UTC age gate. The retained archive continues to exercise native signal processing and custody under unqualified host clocks. [Count reference](../../../target/validation/regional-retained-900-native-count-e6cc768-20261119.json) · [Displacement reference](../../../target/validation/regional-retained-900-native-displacement-e6cc768-20261119.json) · [Grid read-back](../../../target/validation/regional-retained-900-policy-epochs-grid-audit-e6cc768-20261119.json)

Published as `8a2d066` through [PR #222](https://github.com/wellivea1/seismic-code/pull/222). The exact tree passed `cargo xtask ci` with 2,605 Rust tests and 410 Python tests. GitHub billing stopped the pull-request and main workflows before any hosted job ran its first step. [Exact aggregate](../../../target/validation/regional-policy-epochs-aggregate-e6cc768-20261119-execution.json) · [Pull-request hosted result](../../../target/validation/pr222-hosted598-refusal-20261119.json) · [Published hosted result](../../../target/validation/pr222-main599-hosted-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr222-merged-main-20261119.json)

### Producer interruption and durable decision custody

A copy of the authored publication contained the complete cut for an issue at ledger head 3. Its exact ledger commit was present and its durable acknowledgement still ended at head 2. The published `8a2d066` relay authenticated the cut while the stopped owner inspection exposed the unacknowledged tail. Candidate `b907cb8` verifies the registration, exact acknowledgement, commit digest, checkpoint and revisions before it signs an advancing observed /2 cut. The same isolated archive now fails at the missing acknowledgement. [Published behavior](../../../target/validation/regional-policy-acknowledgement-relay-baseline-8a2d066-20261119.json) · [Candidate refusal](../../../target/validation/regional-policy-acknowledgement-relay-b907cb8-20261119.json)

Two authored subprocess runs held the capture peer open, blocked either the acknowledgement or the next cut promotion in fresh private test storage, and killed the producer. In the first case, cut 1 pinned acknowledged head 2, durable acknowledgement stayed at 2, and the independently verified ledger reached 3. In the second case, cut 1 still pinned head 2 and the durable acknowledgement and ledger both reached 3. An independent receiver and a restarted relay recovered cut 1 in both cases. Read-only inspection verified the original issue in recorded state and preserved the underlying bytes. [Killed-producer and receiver evidence](../../../target/validation/regional-policy-producer-crash-readback-b907cb8-20261119.json) · [Focused checks](../../../target/validation/regional-policy-recovery-focused-b907cb8-20261119.log)

The registered continuation command reopened separate copies of both interrupted ledgers from the signed head anchor. It created a first successor generation with the same recorded decision identity and checkpoint, and reverified the successor against its retained predecessor. The originals stayed byte-identical. [Copied archival continuation](../../../target/validation/regional-policy-killed-producer-continuation-b907cb8-20261119.json)

A standalone backend process reopened separate copies of both continued ledgers under a fresh local host clock. Each writer durably advanced its successor head from 1 to 2 and expired the retained issue with cause `ClockEpochChanged`. The decision ID and evidence basis matched and the revision advanced from 1 to 2. Both retained predecessors stayed byte-identical. This component check exercised software-local writer recovery with the original observed-policy settings. [Fresh writer clock evidence](../../../target/validation/regional-policy-writer-probe-20261119/execution.json)

The published daemon ran a separate authored waveform case with a held loopback peer and an extended test lease. A separate relay and observer authenticated active cut 6 with ledger head 7 and decision revision 5 while the producer was still running. The fixture then killed the producer before result finalization, and readback matched all three heads. A copied continuation under a new local clock expired the same decision as revision 6 and preserved its original basis and predecessor bytes. The first fixture assumption that cut 2 would still be current missed concurrent accepted updates. The repeated test pinned the exact latest cut independently observed before the kill. [Active-cut interruption and local expiry](../../../target/validation/regional-published-policy-crash-proof-d27bc25-20261119.json)

At published `6b20029` the regional producer starts a fresh publication without a policy predecessor. The offline daemon entry point refused the copied observed-policy successor with its original control records unchanged. That entry point uses the separately registered offline settings. The current relay requires one declared registration, one writer and ordered service clocks for its cut chain. Signed takeover across a new writer and clock epoch remained open on that revision. The recovery boundary must account for an authenticated active decision and distinguish it from either of the unexposed issue boundaries above. [Offline restart refusal](../../../target/validation/regional-published-policy-offline-restart-refusal-d27bc25-20261119.json)

The candidate relay authenticated all 1,170 original cuts when their retained bytes were staged in order. After a cold relay restart the independent receiver authenticated the terminal cut with an explicit 32-session allowance. The default three-session allowance expired before a separate cold restart opened the endpoint. This check covers archived signed custody on local clocks. [Full archived relay replay](../../../target/validation/regional-policy-acknowledgement-retained-b907cb8-20261119.json)

A separate relay and receiver followed the actual authored producer while its writer lock was held. The receiver matched all ten original cuts, including issue and expiry before the producer's result existed. This exercised the new acknowledgement and ledger verification during production writes. [Live authored receiver](../../../target/validation/regional-policy-durable-live-authorship-b907cb8-20261119.json)

Published as `21e8fc8` through [PR #223](https://github.com/wellivea1/seismic-code/pull/223). The exact tree passed `cargo xtask ci` with 2,608 Rust tests and 410 Python tests. GitHub billing stopped the pull-request and main workflows before any hosted job ran its first step. [Exact aggregate](../../../target/validation/regional-policy-recovery-aggregate-b907cb8-20261119-execution.json) · [Pull-request hosted result](../../../target/validation/pr223-hosted600-refusal-20261119.json) · [Published hosted result](../../../target/validation/pr223-main601-hosted-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr223-merged-main-20261119.json)

### Cold signed attachment during prefix verification

The acknowledgement-checking relay previously exhausted the default three attempts on a 1,170-cut cold attach while it was still verifying history before binding. Candidate `a4805c3` binds after validating the declaration and signing key, and holds the first signed response until the existing prefix is verified. Both a new receiver and a receiver resuming from a pinned transcript authenticated cut 1,170 as the first cut in one default connection. The focused test held negotiation until recovery completed, and the missing-acknowledgement test still confirmed relay refusal. The archived inputs and signed epochs remained identical. [Cold restart comparison](../../../target/validation/regional-policy-attach-cold-restart-a4805c3-20261119.json) · [Focused checks](../../../target/validation/regional-policy-attach-focused-20261119.log)

An independently launched observer authenticated the terminal cut and was killed before it wrote its footer. The successor received the exact interrupted transcript digest and refused resume at the footer check. The interrupted file remained byte-identical. Recovery from a pinned unclosed signed prefix remained open on that revision. [Killed-observer result](../../../target/validation/regional-policy-interrupted-observer-gap-a4805c3-20261119.json)

[PR #224](https://github.com/wellivea1/seismic-code/pull/224) merged as `d27bc25`. Its tree matches the cold restart proof and clean `def8f97` aggregate. Local CI passed 2,608 Rust and 410 Python tests. GitHub billing prevented all 24 jobs in each of the pull-request and main workflows from starting. The merge used the authorized exact local aggregate. [Exact aggregate](../../../target/validation/regional-policy-attach-aggregate-def8f97-20261119-execution.json) · [Hosted PR result](../../../target/validation/pr224-hosted602-refusal-20261119.json) · [Hosted main result](../../../target/validation/pr224-main603-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr224-merged-main-20261119.json)

### Recovery of an interrupted signed observer

Local `4faf164` adds explicit recovery from an unclosed, SHA-256-pinned receiver transcript. The receiver revalidates complete records through the existing signed-session reducer and uses each original recorded clock. It checks the signer, session challenge, declaration, each adopted cut and its signed continuity. The output records the authenticated cut, the extent of the verified prefix, and the unconfirmed closure. The prior transcript stays byte-identical. A final incomplete physical record is withheld. The test suite also refused a wrong digest, a tampered signature and a lower cut before accepting a later signed cut. [Focused receiver tests and Clippy](../../../target/validation/regional-observer-recovery-focused-retry-20261119.log)

The new receiver reverified the earlier killed observer's exact pinned transcript through cut 1,170. In a separate copy of the full archived stream, it verified 1,172 signed messages in 1,175 complete records through the same terminal cut and withheld 39 bytes of an incomplete final record. A third run killed an actual older receiver after cut 1,170. An independently restarted relay confirmed that same cut to the recovering receiver in a fresh session. These checks use authorized local transport and preserved archived policy inputs. [Interrupted and retained transcript evidence](../../../target/validation/regional-observer-recovery-proof-4faf164-20261119.json)

Published `6b20029` matches the recovered receiver proof and the clean `ba95772` aggregate tree. The aggregate passed 2,609 Rust tests and 410 Python tests. GitHub billing prevented every job in the pull-request and main workflows from starting. The merge used the authorized exact local aggregate. [PR #225](https://github.com/wellivea1/seismic-code/pull/225) · [Exact aggregate](../../../target/validation/regional-observer-recovery-aggregate-ba95772-20261119-execution.json) · [Hosted PR result](../../../target/validation/pr225-hosted604-refusal-20261119.json) · [Hosted main result](../../../target/validation/pr225-main605-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr225-merged-main-20261119.json)

### Signed policy retirement after producer restart

Candidate `9e01a74` adds explicit takeover to the scoped observed-policy daemon. Startup verifies the original publication, stages the exact acknowledged prefix, and applies the existing ledger's new-clock expiry before it publishes a recovery artifact. The successor opens its own decision authority. A registered digest next to the predecessor publication fixes the one permitted terminal recovery. The relay signs it under the predecessor declaration and the receiver and reference console recognize its disposition. [Recovery decision](../../decisions/0112-retire-published-regional-policy-on-new-clock.md)

Three authorized loopback runs used the retained authored frames and copies of the actual interrupted policy artifacts. In each case a separate observer first authenticated the archived cut. The new producer verified and captured all 63 original wire frames and each fresh authority independently authenticated cut 5. On the active case the resumed observer adopted terminal cut 7 after cut 6. The recovered record is expiry revision 6 with the original decision ID and evidence basis from revision 5. Both unpublished-issue cases yielded an empty terminal view at cut 2. The source copies and original policy bytes remained identical. The test uses real local processes and recorded policy inputs in a component experiment. [Exact daemon and signed receiver proof](../../../target/validation/regional-policy-takeover-proof-9e01a74-20261119.json)

A repeated startup and the old ordinary relay each refused an already registered predecessor. The retired relay refused a changed recovery ledger commit before signing. A focused ledger regression covered an acknowledged but unpublished update as well as an unpublished second ID. The recovery expired the last published revision and left both unpublished changes outside the terminal checkpoint. [Focused checks](../../../target/validation/regional-policy-takeover-checks-9e01a74-20261119.log)

In a separate run two successor processes raced against the same published
predecessor. The original ledger lock refused one before it contacted its local
peer. The other registered the retirement and captured the complete retained
input. The already connected predecessor relay exited after registration. An
observer killed after authenticating cut 6 reverified its interrupted
transcript and authenticated terminal cut 7 through the restarted relay.
[Concurrent producer and interrupted observer](../../../target/validation/regional-policy-takeover-concurrent-9e01a74-20261119.json)

Published `2be8b35` matches the verified `9e01a74` tree after local CI passed
2,610 Rust tests and 410 Python tests. GitHub billing prevented all 24 hosted
jobs in each workflow from starting. The merge used the authorized exact
local aggregate. [PR #226](https://github.com/wellivea1/seismic-code/pull/226) · [Exact aggregate](../../../target/validation/regional-policy-takeover-aggregate-9e01a74-20261119-execution.json) · [Hosted PR result](../../../target/validation/pr226-hosted606-refusal-20261119.json) · [Hosted main result](../../../target/validation/pr226-main607-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr226-merged-main-20261119.json)

### Signed handoff to the successor authority

Local `ca007d5` adds a successor declaration to terminal signatures for new /2
retirement artifacts. An independent observer follows the authenticated
declaration over an operator-selected local endpoint with the same signer.
The new snapshot must carry a distinct decision authority. Existing /1
artifacts keep their original signed envelope. The focused transport tests
refused both an unrelated declaration and reuse of the old decision authority
under the same signer. All eight receiver tests and strict Clippy passed.
[Focused checks](../../../target/validation/signed-regional-successor-focused-retry-20261119.log)

The same receiver process authenticated retirement cut 7 in the predecessor
scope followed by cut 5 in the successor scope on the 63-frame retained
authored loopback. A second invocation reverified the interrupted transcript
across both declarations and reconstructed the successor cut. The earlier /1
relay and updated relay reproduced the identical retained /1 envelope under
the same key. The original files remained intact.
[Linked transport and retained /1 comparison](../../../target/validation/signed-regional-successor-proof-ca007d5-20261119.json)

A second loopback held new input until the observer adopted retirement cut 7
and successor startup cut 1. With 66 freshly stamped authored frames, that
same observer authenticated a distinct authority's active issue at cut 2,
revision 1, before the producing daemon finalized. The captured bytes match the
new authored schedule. An initial fixture accidentally sent the packets in
filesystem enumeration order and produced 59 transport-overlap refusals. The
verified run sent the explicit ascending sequence and left the original
fixture and policy bytes intact. This is component evidence on local producer
and receiver clocks.
[New issue through the linked relay](../../../target/validation/signed-regional-successor-live-issue-ca007d5-20261119.json)

Published `141ff2b` matches the verified `f191ee8` handoff tree. The exact
aggregate passed 2,611 Rust tests and 410 Python tests. GitHub billing stopped both hosted workflows before their first step. The merge used the authorized exact local aggregate. [PR #227](https://github.com/wellivea1/seismic-code/pull/227) · [Exact aggregate](../../../target/validation/signed-regional-successor-aggregate-f191ee8-20261119-execution.json) · [Hosted PR result](../../../target/validation/pr227-hosted608-refusal-20261119.json) · [Hosted main result](../../../target/validation/pr227-main609-refusal-20261119.json) · [Main tree confirmation](../../../target/validation/pr227-merged-main-20261119.json)

### Linked policy and native checkpoint across six stations

On the integrated `f191ee8` tree, two loopback routes sent the pinned 210-second
retained waveform plan at sample pace with a process interruption at the
105-second split. The original daemon captured 553 exact waveform packets
across DJJ, GR2, GSC, PASC, SPF and WSS. It was killed with confirmed
checkpoint 97 and no result. A separate receiver authenticated all 126
published cuts before it was killed. Both the checkpoint and the complete
interrupted transcript were retained. [Run and native checkpoint](../../../target/validation/regional-six-station-signed-checkpoint-restart-f191ee8-20261119.json)

The successor started with the pinned checkpoint and policy cut in the same
daemon invocation. It reverified 553 original captures, restored six native
frontiers and captured the remaining 581 original packets. The sealed
journal records 563 deliveries and 18 whole packets withheld against an
uncertain prior outcome, three per station. Every new capture has a recorded
disposition. The producer confirmed terminal closure.
[Independent custody audit](../../../target/validation/regional-six-station-linked-custody-f191ee8-20261119.json)

The independent observer reverified its 126 previous scoped cuts,
authenticated retirement cut 127, and matched all 127 original successor
view payloads under the distinct authority. Neither natural-record scope
submitted a decision revision under the fresh local host clocks. The
authored live issue exercised previously remains a separate result.
[Signed comparison](../../../target/validation/regional-six-station-linked-signed-audit-f191ee8-20261119.json)

The independent ObsPy scalar reconstruction matched all 563 delivered raw
sample vectors, 1,732 native displacement vectors and 139 peaks over 13,900
eligible post-restart samples. The checkpoint restores confirmed frontiers.
The successor filters start with a fresh clock and fresh signal history.
The numerical check uses original sample times and separate local process
clocks. [Native displacement bit reference](../../../target/validation/regional-six-station-linked-native-audit-f191ee8-20261119.json)

### Fixed native replay on the linked handoff tree

The `141ff2b` tree reran the original 4,805-input, 25-segment development
series with the exact previous rolling source configuration. The delivery,
235 detection and 45 pick payload digests match the earlier trace. All
5,419 station frame identities and sample intervals match in order. The
full station-frame digest differs on 28 frames, limited to waveform-health
noise exposure, channel reasons and health levels. Source configuration,
original artifacts and authored processing clocks remain pinned.
[Fixed replay](../../../target/validation/regional-fixed-source-current-replay-f191ee8-20261119.json) · [Field comparison](../../../target/validation/regional-current-frame-diff-f191ee8-20261119.json)

The current replay produced 33 indeterminate, ten S and two P pick products.
Each of the eight exact-channel provider marks has a covering original
capture and an assembled frame with some detector input. The closest native
picks on the exact WSS and DJJ vertical sources were 0.344393 s and
0.260394 s after their respective provider P marks. The WSS pick was native
P. The DJJ pick remained indeterminate in the deterministic native trace.
The existing conditional source branch interpreted it as P and used four
native pick products in its active source assignment. The provider marks
remain incomplete external references. These are descriptive sample-time
differences on previously exposed development data with authored processing
clocks. [Exact-channel coverage and original pick identities](../../../target/validation/regional-current-exact-phase-coverage-f191ee8-20261119.json)

### Native phase criteria and original source inputs

The current fixed replay uses crossing-aligned AIC and energy bounds, with
polarization taken at the last scored sample. The nearest crossings to the
four exact vertical-source provider P marks took these paths.

| Station | Crossing after mark (s) | Rectilinearity | Horizontality | Horizontal to vertical growth | Picker outcome |
| --- | ---: | ---: | ---: | ---: | --- |
| DJJ | 0.200394 | 0.770035 | 0.657108 | 0.146635 | Indeterminate, direction criterion failed |
| GR2 | 0.350393 | 0.703956 | 0.515525 | 0.213265 | Indeterminate, direction criterion failed |
| SPF | 0.380393 | 0.353505 | | | P assessment refused below 0.70 rectilinearity |
| WSS | 0.384393 | 0.828657 | 0.068052 | 0.139743 | P, both criteria passed |

The unselected P path requires horizontality at most 0.30 and horizontal
growth relative to vertical growth at most 0.50, after the absolute energy
growth, refinement and rectilinearity checks. DJJ's score and energy window
ran from index 24,412 through 24,487. The refined onset at index 24,465 was
0.260394 s after the provider mark. The active conditional source retained
DJJ's and GR2's original indeterminate payloads and recorded its assumed P
assignments. The WSS assignment directly used its native P. These
provider marks are incomplete external references in previously exposed
development data. The offsets use original sample time. Source availability
uses the authored replay processing clock.

The `72a2bbc` tree adds the two actual comparisons to each opt-in
station assessment. An independent reader reconstructed the ratio from the
recorded floating-point values and verified the directions, limits,
results and reported families on all 45 rows. In this replay, six first
arrivals failed the direction criterion alone and eleven failed both P
criteria. Fifteen later arrivals passed the direction criterion and failed
the growth-ratio criterion. One later arrival failed both S criteria.

The exact replay matched 4,805 deliveries, 5,419 physical frame observations,
235 detection products, 45 pick products and all eight source lifecycle
products. The comparison verified all four original pick payloads carried
inside source provenance and accounted for all 10,484 additional bytes in
the station diagnostics. [Pinned replay](../../../target/validation/native-phase-criteria-replay-72a2bbc-20261119.json) ·
[Criterion and original source provenance audit](../../../target/validation/native-phase-criteria-parity-72a2bbc-20261119.json)

At WSS the closest crossing to the exact horizontal-source S mark was
0.169607 s before the mark. It followed the WSS P at index 24,869, so the
station entered the S path. Its AIC minimum was index 24,966, the first
searched index inside the scored window 24,946 through 25,021. The S path
refused that boundary minimum before evaluating phase criteria. At DJJ,
GR2 and SPF, the closest crossing to each S mark was the same crossing
reported for its station's P mark above. [Original journal and segment digests](../../../target/validation/native-phase-criteria-replay-72a2bbc-20261119.json)

The published `5786c9d` tree matched the tested candidate. The local
`cargo xtask ci` run passed 2,611 Rust and 410 Python tests. GitHub billing
prevented jobs from starting in both hosted runs, so publication used the
authorized exact-tree local check. [Merged PR](https://github.com/wellivea1/seismic-code/pull/228) ·
[Aggregate execution](../../../target/validation/native-phase-criteria-ci-72a2bbc-20261119-execution.json) ·
[Hosted PR receipt](../../../target/validation/native-phase-criteria-hosted-44532208777-20261119.json) ·
[Published tree receipt](../../../target/validation/pr228-merged-main-20261119.json)

### AIC boundary minima and three-component controls

An isolated replay instrument read the actual canonical ZNE values under the
same original inputs, settings and authored processing clocks. A separate
reader verified 269,400 canonical vectors against 5,388 native frame hashes,
then reconstructed the continuity and source times of the 260,058 samples
offered to the detector. It reproduced every winning index and all 705
score and variance values bit for bit across 235 AIC assessments. The full
journal comparison accounted for the probe field and its byte count. All
other original journal content matched. [Independent score and continuity audit](../../../target/validation/retained-aic-boundary-audit-5786c9d-20261119.json) ·
[Instrumented replay and segment digests](../../../target/validation/retained-aic-probe-replay-20261119.json)

There were 13 first-searched and 11 last-searched minima. Nine of the 24
also met the existing 2.0 post-split to pre-split variance ratio. The WSS
S-path minimum at sample 24,966 had a ratio of 0.404583. Its best interior
split also failed at 0.429228. A fixed horizontal control summed the two
orthogonal component variances and searched the same causal samples. It
placed the minimum at interior sample 24,995, one sample before the
crossing, and measured a ratio of 0.572042.

Across the 81 candidates routed to S on the original pick history, the
vertical refiner accepted 53 windows and the horizontal control accepted
45. Four previously refused windows and 41 previously accepted windows
passed under the control. Twelve vertical-pass windows failed under it.
These are refinement outcomes at fixed crossings and histories on
previously exposed development records. The comparisons use incomplete
external phase marks and no adjudicated labels.

### Native detector state at exact phase marks

The sample immediately preceding each of the eight provider marks was
eligible and consumed. The vertical detector was quiet at all four P marks
and triggered at all four S marks. At DJJ, GR2 and SPF the trigger at the
S mark began at the same crossing nearest the station's P mark. The WSS
S mark had its own trigger. The sample-time bounds below describe the
trigger containing the mark on the published causal trace.

| Station | Trigger start from S mark (s) | Exclusive end from S mark (s) |
| --- | ---: | ---: |
| DJJ | -0.597606 | 13.222394 |
| GR2 | -1.768607 | 3.291393 |
| SPF | -2.145607 | 8.834391 |
| WSS | -0.169607 | 3.930393 |

[Consumed samples and trigger identities](../../../target/validation/retained-native-trigger-history-5786c9d-20261119.json)

The fixed-axis comparison used the same Baer–Kradolfer configuration,
admission and resets independently on Z, N and E. Its Z arm matched all
260,058 sample dispositions, 235 crossings and all reported crossing,
peak and threshold bits. N yielded 337 proposals and E yielded 215.
Outside the existing 150-second catalog-origin exclusion the counts were
47 on Z, 82 on N and 42 on E. Those intervals carry unknown event labels.
At the GR2 S mark, E's nearest crossing was 0.471393 s later, while Z's
nearest crossing was 1.768607 s earlier. Z remained closest at WSS.
DJJ and SPF retained earlier proposals on each axis. The control evaluated
individual proposal streams without changing phase assessment, source
admission or any selected configuration.
[Matched directional proposal control](../../../target/validation/retained-axis-trigger-control-5786c9d-20261119.json)

### Terminal refusal for insufficient scored capacity

The refiner now distinguishes a permanent sample-capacity deficit from
waiting for causal context. With the default segment length at 25 Hz, the
latest-retained mode can score at most 38 samples and the crossing-aligned
mode at most 39. Both require 41. The focused test verifies the terminal
refusal before and after the post-crossing time and covers an overflowing
segment requirement. The physical-station regression processed three
successive candidates with a one-entry pending limit. Each carried its
terminal capacity reason, and the next candidate proceeded.

The `5829979` build used the fixed 50 Hz replay and reproduced all
26 original journal files byte for byte. This covers 4,805 deliveries,
5,419 frames, 235 detection products, 45 pick products and both source
updates. [Exact replay parity](../../../target/validation/finite-refinement-capacity-parity-5829979-20261119.json) ·
[Focused tests](../../../target/validation/finite-refinement-capacity-focused-20261119.log) ·
[Strict Clippy](../../../target/validation/finite-refinement-capacity-clippy-5829979-20261119.log)

Published `a9347ed` matches the candidate tree tested by the local
`cargo xtask ci` run, which passed 2,613 Rust and 410 Python tests.
GitHub billing prevented all 24 jobs from starting in each hosted run.
[Merged PR](https://github.com/wellivea1/seismic-code/pull/229) ·
[Exact aggregate](../../../target/validation/finite-refinement-capacity-ci-5829979-20261119-execution.json) ·
[Published completion audit](../../../target/validation/finite-refinement-capacity-completion-a9347ed-20261119.json) ·
[Published tree receipt](../../../target/validation/pr229-merged-main-20261119.json)

### Causal phase assessment of retained horizontal proposals

An offline control rebuilt the native AIC, energy and phase assessments
from the original canonical vectors, resets and frame clocks on the
`a9347ed` source tree. It reproduced the original 235 phase dispositions,
including the scored minima, covariance and accepted amplitude-ratio bits.
Each additional N or E proposal used the original station history available
before its assessment frame. A reset cleared one pending proposal and
both arms assessed the other 551. The arms used the same causal window,
covariance cutoff and thresholds. One refined on the original vertical
input and the other on the triggering axis.

| Refiner input | S assessments | S assessments outside the original catalog-origin guard |
| --- | ---: | ---: |
| Vertical | 23 | 6 |
| Triggering axis | 41 | 14 |

Both arms supported the same 23 S assessments. The triggering-axis arm
supported 18 additional assessments. The original 150-second origin guard
defines exposure with unknown event labels. These counts describe unselected
proposals on previously exposed development inputs.

At GR2, the exact east-channel proposal crossed 0.471393 s after the
provider S mark. The existing vertical refiner estimated its onset
0.511393 s after the mark. The earlier native episode was already available
at assessment. GR2's rectilinearity was 0.710309, horizontality was
0.996762 and the horizontal-to-vertical growth ratio was 5.099959. The
assessment became available 3.841393 s after the mark on the authored replay
clock. The WSS east proposal failed both arms, at the vertical variance
check and at the triggering-axis arm's rectilinearity check.
[Original histories and paired phase outcomes](../../../target/validation/retained-axis-phase-control-a9347ed-20261119.json) ·
[Offline runner build and repeated output](../../../target/validation/retained-axis-phase-control-build-a9347ed-20261119.json)

### Recorded source admission of the GR2 S control

A private daemon build ran the canonical east detector on the original GR2
samples and presented the single pinned crossing to the existing native
picker and regional source consumer. It verified the exact crossing value,
peak, threshold and onset and preserved the original station episode.
The comparison matched all 4,805 deliveries, 5,419 physical frames, 235
original candidate envelopes and 45 original pick envelopes. The GR2 S
was the additional pick. Its publication preceded the first source
publication by 1.041607 s on the authored replay clock.

The regional source admitted the GR2 S, raising its observation count from
45 to 46. Its eight source lifecycle envelopes matched the baseline.
The active fit and expiry carried the original four P assignments. Fit
work rose from 839,298 to 900,285 evaluations across two extra updates.

At the original source geometry, the GR2 P residual and the two declared
velocities determine the S travel time along the same receiver path. The
verified GR2 S had a +0.634631 s residual against the configured 0.300 s
tolerance. The triggering-axis onset from the offline arm had a +0.494631 s
residual at the same fit. The incomplete provider mark had a +0.123238 s
residual there. These comparisons retain the original point-source model,
coordinates and clocks on one exposed development event.
[Matched source admission, residuals and work](../../../target/validation/retained-axis-source-control-audit-a9347ed-20261119.json) ·
[Isolated daemon build](../../../target/validation/retained-axis-source-control-build-20261119.json) ·
[Recorded replay and journal digests](../../../target/validation/retained-axis-source-control-replay-20261119.json)

### Regional observation-capacity recovery

The regional source now counts validated observations omitted at its
configured working-set bound. It keeps a single deadline through the
latest omitted observation's lease, publishes the observation-capacity
deferral, and closes current source products. It continues receiving inputs
into available slots. Fitting resumes from current support after the
omitted interval ends. The finite profile still reports terminal capacity
refusal under its original contract.

The authored backend test starts with four current source products. Two
omissions produce one four-product cancellation and extend the pending
cut. Fresh observations arrive after the first omission's deadline.
The source spends zero fit evaluations on the incomplete window, stays
deferred one nanosecond before the final cut, then publishes a new source
from only the fresh support. The unit also verifies the refusal count and
distinct product identities after recovery.
[Focused source checks](../../../target/validation/regional-observation-retry-focused-272581d-20261119.log) ·
[Strict source and daemon Clippy](../../../target/validation/regional-observation-retry-clippy-272581d-20261119.log)

The paired 900-second recorded control changed the configured observation
capacity from 64 to four and reused all 25 original descriptor rows.
The published baseline stopped source processing at 68.828393 s when the
first excess observation arrived. The candidate counted four omissions
across two deferral episodes. First recovery ran at 98.900000 s, the
first replay cut after 98.828393 s. Three later omissions extended the
second retry to 444.100000 s, and that cut recovered exactly.

Both pressure arms matched all 4,805 deliveries, 5,419 physical frames,
235 candidate envelopes and 45 pick envelopes. After recovering, the
candidate published the original four-station conditional fit at
535.500000 s and expired it at 550.500000 s. All eight source products
matched the original-configuration arm in their scientific values,
assignments, revisions and publication clocks. The candidate's separate
original-configuration run reproduced all 26 original journal files
byte for byte. Clock offsets here refer to the authored monotonic replay.
[Pressure and normal replay comparison](../../../target/validation/regional-observation-retry-parity-272581d-20261119.json)

The published `2acfa1a` tree matches the local integrated check with
2,614 Rust and 410 Python tests. GitHub billing prevented all 24 jobs from
starting in both hosted runs. [Merged PR](https://github.com/wellivea1/seismic-code/pull/230) ·
[Exact aggregate](../../../target/validation/regional-observation-retry-ci-272581d-20261119-execution.json) ·
[Completion audit](../../../target/validation/regional-observation-retry-completion-2acfa1a-20261119.json) ·
[Published tree receipt](../../../target/validation/pr230-merged-main-20261119.json)

### Regional source witness-capacity recovery

The regional source gives candidate and original-pick witness exhaustion a
fixed monotonic retry one observation window after it first withholds an
eligible new parent. The pending cut closes any current source products.
Fresh arrivals cannot extend the cut. Registered witnesses still recognize
exact repeats and refuse rewrites during their leases. After the cut,
previously unseen parents must have been produced at or after that cut.
The refusal counter counts withheld arrivals, including repeated arrivals
whose identities had never been registered. Station processing continues
through the source deferral.

The authored backend regression exercises each production limit of 512
witnesses. It verifies the one-time withdrawal of four current source
products, an exact duplicate and a conflicting registered parent during
saturation, and the rejection of an expired candidate before the capacity
check. New parents remain withheld one nanosecond before the fixed cut, and
fresh parents are admitted at the cut. The pick case also exercises global
invalidation while recovery is pending.
[Focused source checks](../../../target/validation/regional-witness-retry-focused-provenance-20261119.log) ·
[Strict source and daemon Clippy](../../../target/validation/regional-witness-retry-clippy-fc6153d-20261119.log)

The private pressure build reduced the candidate and pick limits to 16
and four, respectively. It reused all 25 descriptor rows of the 900-second
recorded development run and its authored processing clocks. A separate
three-segment prefix on the published predecessor used the same reduced
limits. Its source stopped at 68.828393 s with an original-pick capacity
refusal and was still unavailable at finalization at 122.900000 s.
The candidate deferred at the same first cut and resumed at the first
eligible replay cut at 98.900000 s. Later deferrals resumed exactly at
204.000000, 437.100000 and 486.100000 s. In all, two pick and two candidate
deferrals withheld 49 parent arrivals, and each scheduled cut was exactly
30 s after the corresponding deferral.

Both candidate runs preserved all 4,805 deliveries, 5,419 physical frames,
235 candidate envelopes and 45 pick envelopes. The pressure run reproduced
the four-station fit at 535.500000 s and its expiry at 550.500000 s with
fresh parent provenance. All eight source products matched in scientific
values, assignments, revisions and publication clocks. The pressure
limits had their own consumed configuration and publisher identities.
The ordinary configuration reproduced all 26 published journal files
byte for byte. These are development replay checks.
[Pressure and normal replay comparison](../../../target/validation/regional-witness-retry-parity-fc6153d-20261119.json) ·
[Published predecessor prefix](../../../target/validation/regional-witness-predecessor-095c9f2-20261119.json) ·
[Reduced-limit build](../../../target/validation/regional-witness-pressure-build-df01ba3-20261119.json)

The published `bc8f2e4` tree matches the exact local aggregate with 2,615 Rust
and 410 Python tests. GitHub blocked 23 jobs for billing. The remaining
macOS job was canceled without a runner. The merged revision has 20 of 96
capabilities implemented and zero invalid or stale completion rows.
[Merged PR](https://github.com/wellivea1/seismic-code/pull/231) ·
[Exact aggregate](../../../target/validation/regional-witness-retry-ci-fc6153d-20261119-execution.json) ·
[Hosted check receipt](../../../target/validation/regional-witness-retry-hosted-44551373316-20261119.json) ·
[Completion audit](../../../target/validation/regional-witness-retry-completion-bc8f2e4-20261119.json) ·
[Published tree receipt](../../../target/validation/pr231-merged-main-20261119.json)

### Regional receiver epochs across station resets

A selected-station reset now retires the regional source's receiver epochs
for that station. It closes source support from the old generation and
keeps the original provenance in terminal products under the existing
source revision rules. The station worker clears its receiver-offer cache
at the same reset. Newly verified waveforms accepted by the station can
repin an unchanged metadata document. The station's preserved closed
sample frontier still withholds an old waveform.

An authored test fed 87 distinct StationXML snapshots through one selected
station and kept three receiver entries for an independent station.
The predecessor exhausted the 256-entry source registry. With the fix,
86 resets left exactly the independent station's three entries at each
reset and at most six entries after rebuilding the selected station's
triplet. A real loopback reconnect reused the same metadata on either
side of the reconnect. Across ten verified transport records, an old
record was marked late and the three current epochs were repinned.
[Predecessor capacity refusal](../../../target/validation/regional-source-receiver-reset-baseline-20261119.log) ·
[Repeated reset check](../../../target/validation/regional-source-receiver-reset-final-focused-20261119.log) ·
[Same-document loopback reconnect](../../../target/validation/regional-source-receiver-reset-loopback-20261119.log)

Four opt-in authored socket runs preserved source birth and loss withdrawal,
independent disjoint source hypotheses, local magnitude lineage and quiet
work-budget resumption. In the 900-record disjoint run, the six stations
on the healthy connection retained 18 receiver entries and their source
fit while the source dependent on the lost connection withdrew four
products. The direct-motion regression retained nine receiver entries
for its three healthy stations.
[Authored source cases](../../../target/validation/regional-source-receiver-reset-authored-source-fee7511-20261119.log) ·
[Direct-motion loss check](../../../target/validation/regional-source-receiver-reset-direct-bb1420a-20261119.log)

The 900-second retained development replay matched all 26 journal files
from the published predecessor, including 4,805 deliveries, 5,419
physical station frames, 235 candidate products, 45 pick products and
both original source updates. The clocks and capture index were reused.
[Retained replay and authored socket audit](../../../target/validation/regional-source-receiver-reset-parity-fee7511-20261119.json)

A separate authored control delivered 87 successive triplet epochs described
by one unchanged StationXML snapshot. It reproduced a receiver registry
refusal on sequence 257 at sample second 85, with 256 entries at refusal.
The assembler admitted the waveform and had no retired document group
at that cut. Its last finalized sample window started at 84 s. Of the
256 stored receiver epochs, 165 ended by both the finalized sample
frontier and the source's 30-second onset horizon. Retiring these
completed channel epochs within a current document remains open.
[Single-document refusal and sample frontier](../../../target/validation/regional-source-single-document-frontier-fee7511-20261119.log)

The published `6083808` tree matches the exact local aggregate with 2,616
Rust and 410 Python tests. GitHub blocked 23 hosted jobs for billing and canceled the macOS job without a runner.
The completion audit reports 20 of 96 implemented with zero invalid or
stale rows.
[Merged PR](https://github.com/wellivea1/seismic-code/pull/232) ·
[Exact aggregate](../../../target/validation/regional-source-receiver-reset-ci-fee7511-20261119-execution.json) ·
[Hosted job receipt](../../../target/validation/regional-source-receiver-reset-hosted-44557201224-20261119.json) ·
[Completion audit](../../../target/validation/regional-source-receiver-reset-completion-6083808-20261119.json) ·
[Published tree receipt](../../../target/validation/pr232-merged-main-20261119.json)

### Regional receiver retirement within a StationXML document

Receiver admission now receives the prior finalized sample start from the
same assembler check that classifies late records. The source marks a
finite channel epoch as eligible for retirement after its end is at least
one source onset window behind that finalized sample start. It removes
the epoch once the current source receipt UTC is also a full window past
the end. The sample proof is scoped to the exact delivery and metadata
group. The source retains that proof for later admissions, including
admissions from another station. Open-ended epochs keep their original
lifetime rules. Existing source products retain their accepted provenance,
and candidate and pick identity witnesses keep their existing leases.

The authored StationXML contains 87 successive triplet epochs and 261
channel epochs. The predecessor refused the 257th accepted waveform.
The source now admits all 261 channel epochs and normally retains 96.
An authored forward UTC step at sample second 10 retains all 33
registered receiver entries. An authored backward UTC step at
second 32 temporarily retains 99 entries. The next ordinary clock cut
restores the 96-entry bound. The first waveform remains late when
repeated on a new sequence at a later monotonic cut with UTC set back.
[Repeated-epoch and UTC-step checks](../../../target/validation/regional-receiver-expiry-focused-20261119.log)

The live localhost test captures and verifies 262 packets, including the
late repeat. It closes the source journal with zero refused or
unprocessed source batches and 96 receiver entries. The source consumes
the earlier finalized sample cut through the ordinary socket and
recorded ingress paths.
[Live receiver turnover check](../../../target/validation/regional-receiver-expiry-loopback-final-20261119.log)

A separate two-station control lets one station advance through the
same 87 triplet epochs while the other remains quiet. All three finite
receiver epochs at the quiet station remain registered. Its support
has no later finalized sample proof.
[Lagging station isolation](../../../target/validation/regional-receiver-expiry-lagging-station-e5693b3-20261119.log)

A six-station authored control still reaches the receiver bound when
every retained epoch is recent. At sample second 14, the 257th
accepted waveform, REG02 HHN, could not register its receiver epoch.
The source stayed unavailable at 256 retained entries while station
processing accepted 72 further records at sample seconds 45 through 48.
An open-ended final epoch reproduced the same refusal and supplied four
fresh records with the exact omitted epoch. The current live worker
caches the last offered receiver identity before the source consumes it.
Recoverable deferral must restore admission for that still-active epoch.
[Six-station recent-epoch pressure](../../../target/validation/regional-receiver-active-capacity-audit-e5693b3-20261119.log) ·
[Continued receipt of the omitted epoch](../../../target/validation/regional-receiver-active-capacity-same-epoch-20261119.log)

The 900-second development replay used a compressed local scratch
directory and a derived index with a 512 MiB free-space reserve after
the original 1 GiB reserve refused further output. The derivative
reused all original segment rows, capture references, source settings
and processing clocks. The 25 output segments and finalization matched
after accounting for their derived input-index digests. The restart
regression separately checks restored in-memory progress and exact
serialized observation and waveform equality. The release build matches
the replayed executable after normalizing the linker timestamps and
debug identifier.
[Cold restart check](../../../target/validation/regional-receiver-expiry-cold-frontier-focused-20261119.log) ·
[Retained replay comparison](../../../target/validation/regional-receiver-expiry-parity-21f5bf5-20261119.json)

The published `183b1a7` tree matches the local aggregate with 2,618 Rust
and 410 Python tests. GitHub blocked 23 jobs for billing and canceled the macOS job without a runner.
The completion check reports 20 of 96 requirements implemented
and zero invalid or stale rows.
[Merged PR](https://github.com/wellivea1/seismic-code/pull/233) ·
[Exact aggregate](../../../target/validation/regional-receiver-expiry-ci-21f5bf5-20261119-execution.json) ·
[Hosted job receipt](../../../target/validation/regional-receiver-expiry-hosted-44567089961-20261119.json) ·
[Completion audit](../../../target/validation/regional-receiver-expiry-completion-183b1a7-20261119.json) ·
[Published tree receipt](../../../target/validation/pr233-merged-main-20261119.json)

### Recovery from regional receiver saturation

A full regional receiver registry now starts a typed source deferral.
Current source products receive terminal revisions. The first refused
receiver offer fixes the recovery cut one source observation window
later. Further offers during the pause leave that deadline fixed. The
source reopens the registry at the cut and requires source parents
produced at or after it. Candidate and pick witnesses still recognize
existing identities through their ordinary leases. Station workers see
the cut and reoffer receiver metadata on subsequent accepted waveforms,
including metadata they already offered before saturation.

In the authored recorded-ingress control, six stations filled all 256
entries. The first refusal was station REG02 HHN on accepted record 257
at 14 s. The publisher withheld 14 receiver offers, remained deferred
one nanosecond before 44 s, and reopened at 44 s while idle. It accepted
the same omitted epoch from four later waveforms and finished with 18
current receiver entries. The publisher regression separately verifies
four cancellations with the next original revisions, the pre-cut
parent fence, and eligibility at the exact recovery cut.
[Recorded six-station recovery](../../../target/validation/regional-receiver-capacity-recovery-recorded-20261119.log) ·
[Source withdrawal and parent fence](../../../target/validation/regional-receiver-capacity-recovery-unit-20261119.log)

The localhost recovery control verified 342 packets through two
connections and six stations. It resumed while both peers were quiet
at 33.75 s on the authored monotonic clock. After recovery, an
18-packet burst rebuilt the registry for all six stations. The
ten-station variant verified 390 packets, resumed at 32.25 s, and
rebuilt all 30 current receiver entries after a 30-packet burst.
Each run closed its source journal with zero queue-refused source
batches and zero station generation resets.
[Six-station reoffer burst](../../../target/validation/regional-receiver-capacity-burst-reoffer-0ab93a9-20261119.log) ·
[Ten-station reoffer burst](../../../target/validation/regional-receiver-capacity-ten-station-reoffer-b14bfe0-20261119.log)

The separate 64-station fixture used the same production tree and a
test-only wait adjustment. The six-second wait first stopped at 555 of
576 expected deliveries. With a longer fixture wait, all 192 packets
from the first post-cut burst reached the station journal in 6.374 s
of host time, and the full run verified 1,152 captured records. The
source withheld 128 receiver offers before the 30.5 s authored cut and
finished with all 192 current entries, zero refused source batches,
and no station generation resets. Host time covers the local test
traffic through its station journal during concurrent validation.
[Six-second fixture result](../../../target/validation/regional-receiver-capacity-sixty-four-station-reoffer-0ab93a9-20261119.log) ·
[64-station recovery at fixture revision `2fe289d`](../../../target/validation/regional-receiver-capacity-sixty-four-station-reoffer-0ab93a9-20261119-longer-wait.log)

A separate authored source decision control authenticated eight cuts
using separate daemon and receiver processes. Its original tamper
check tried to bind the pipe still owned by the first relay and
reached Windows error 5 on both the candidate and the published
parent. Fixture revision `3f0a3ac` uses a fresh
endpoint for the tamper check. With the candidate daemon and receiver,
it authenticated two issues, two updates, one cancellation and one
expiry, then refused the modified forecast at its content hash.
The signed fixture supplied authored compatible-Mw source parents.
[Candidate fixture first run](../../../target/validation/regional-receiver-capacity-recovery-signed-b14bfe0-20261119.log) ·
[Published-parent fixture control](../../../target/validation/regional-receiver-capacity-recovery-signed-21f5bf5-parent-control-20261119.log) ·
[Fresh-endpoint check](../../../target/validation/regional-receiver-capacity-recovery-signed-b14bfe0-20261119-separate-endpoint.log) ·
[Independent receipt](../../../target/validation/regional-receiver-capacity-recovery-signed-b14bfe0-20261119-separate-endpoint/independent-receiver.jsonl)

The 900-second retained replay matched all 26 previous output files
byte for byte. It verified 4,805 preserved deliveries and two source
updates under the same previously derived index and 512 MiB scratch
reserve. The final executable matches the replayed executable after
normalizing the linker timestamps and debug identifier. Source and
processing settings, original capture references and clocks stayed
pinned, and the replay recorded no receiver-capacity refusals.
[Retained replay comparison](../../../target/validation/regional-receiver-capacity-recovery-parity-b14bfe0-20261119.json)

The published `54df9c3` tree passed the local aggregate with 2,621 Rust
and 410 Python tests. GitHub blocked 23 jobs for billing and canceled the macOS job without a runner.
The completion audit reports 20 of 96 requirements implemented
and zero invalid or stale rows.
[Merged PR](https://github.com/wellivea1/seismic-code/pull/234) ·
[Exact aggregate](../../../target/validation/regional-receiver-capacity-recovery-ci-b14bfe0-20261119-execution.json) ·
[Hosted job receipt](../../../target/validation/regional-receiver-capacity-recovery-hosted-44574149811-20261119.json) ·
[Completion audit](../../../target/validation/regional-receiver-capacity-recovery-completion-54df9c3-20261119.json) ·
[Published tree receipt](../../../target/validation/pr234-merged-main-20261119.json)

### Independent motion during receiver saturation

Draft [PR #235](https://github.com/wellivea1/seismic-code/pull/235) exercises the daemon with six stable
source stations and four stations that churn receiver epochs. The
ten-station loopback verified 1,146 packets, cancelled four active
source products, cancelled both forecast fields, and cleared the
site-arrival parents at the pause. It restored 30 current receiver
entries without a station reset. On the authored monotonic schedule,
source admission paused at 11.25 s, resumed at 41.25 s and published a
fresh native source identity at 45.25 s. The follow-up fixture holds
the clock while that deferral reaches the journal. The exact head passed full local CI.
[Focused current fixture](../../../target/validation/regional-receiver-decision-fixed-cut-20261119.log) ·
[Original epoch control](../../../target/validation/regional-receiver-decision-epoch-control-20261119.json)

With the selected 250 ms motion projection interval, a separate relay
and receiver authenticated 131 original observed-motion cuts across
three publication epochs in a staged replay. The 125 decision
revisions comprised 60 issues, 59 expiries, five updates and one
cancellation. Six verified motion-grid parents and 12 observed-policy
cuts fell inside the source pause. The independent receiver also
authenticated eight conditional-source cuts, with six unavailable
assessments and zero decision revisions. Fresh receivers matched both
terminal cuts. The fixture supplies no compatible native Mw. The
unpaced diagnostic separately reached the observed-policy pending
batch limit while the source and motion tracks remained available.
That run stopped at 1,200 station deliveries with a smaller raw file
budget and a different post-cut waveform schedule.
[Independent signed comparison](../../../target/validation/regional-receiver-decision-staged-independent-20261119/comparison.json) ·
[Unpaced diagnostic](../../../target/validation/regional-receiver-decision-path-projections-20261119.log)

Gemini 4 Neon independently reviewed public excerpts and disclosed
test facts. It classified the finite authored shadow run as engineering
evidence and identified continuous recovery, qualified clocks,
calibrated native science, provider authorization and operational
delivery as open. Its suggested numerical targets are proposals.
[External code and evidence review](../../../target/validation/shakemon-live-alerting-antigravity-neon-review-20261119.md)

The published `1282706` tree preserves the focused waveform test
and passed 2,621 Rust tests and 410 Python tests. No hosted job started
because GitHub blocked all 24 for billing. The completion audit remains
at 20 of 96 implemented with zero invalid or stale rows.
[Merged PR](https://github.com/wellivea1/seismic-code/pull/235) ·
[Exact aggregate](../../../target/validation/regional-receiver-decision-continuity-ci-1180527-20261119-execution.json) ·
[Completion audit](../../../target/validation/regional-receiver-decision-continuity-completion-1282706-20261119.json) ·
[Published tree receipt](../../../target/validation/pr235-merged-main-20261119.json)

### Observed-policy recovery after grid admission pressure

The paced and unpaced controls matched all 1,146 original payloads,
transport arrival readings and normalized metadata identities. Native
source publication, receiver deferral, reopening and fresh source
publication matched on the authored clock. At 250 ms projection pacing
the policy processed 71 inputs and closed with zero refusals. The
unpaced arm processed 209 inputs and refused 162 before closing its
policy lane. Source and motion completed their scoped work in both arms.
[Matched input comparison](../../../target/validation/observed-policy-matched-pair-20261119.json)

Draft [PR #236](https://github.com/wellivea1/seismic-code/pull/236) preserves the 16-slot and 16 MiB policy inbox
bounds. It records contiguous omitted ranges when the queue overflows,
withdraws the current decision and resumes evaluation from a fresh
grid. The original direct-motion journal retains the omitted inputs.
The signed relay checks the gap and its unscored evaluation. Stopped
replay reconstructs the exact range, service clocks, cuts and
acknowledged ledger.

The controlled stall used 19 original authored grid updates from the
unpaced loopback. It paused consumption after the first issue. Sixteen
queued inputs and one refused input formed the gap at grids 2 through
18. Cut 3 cancelled the initial decision. Grid 19 issued a distinct
decision at cut 4. A separate relay and receiver authenticated all five
cuts across three epochs, and a fresh receiver recovered the terminal
cut. The stopped replay reproduced all five cuts and six ledger
commits. The new reader also reproduced all 130 cuts in the earlier
closed paced history. Focused daemon, custody and replay checks and
strict eewd Clippy passed.
[Controlled input stall](../../../target/validation/observed-policy-gap-controlled-stall-20261119.json) ·
[Independent signed comparison](../../../target/validation/observed-policy-gap-independent-20261119-controlled/comparison.json) ·
[Earlier stopped policy](../../../target/validation/observed-policy-gap-replays-published-no-gap-20261119.json) ·
[Focused validation](../../../target/validation/observed-policy-grid-gap-focused-matched-threads-20261119.log)

An unpaced short-lease run recorded a 17-input gap and continued
processing. It later stopped on the separate local decision capacity
after processing 335 grid batches. The observed policy holds at most
64 decision identities, including terminal identities. A longer-lease
authored control completed the same 1,146 packets and reproduced its
391 policy cuts, with no grid omissions on that run. The next
engineering action is to integrate durable terminal pruning using the
existing decision command. The signed relay and stopped replay must
verify that acknowledgement while preserving original revisions and
preventing identity reuse.
[Decision capacity boundary](../../../target/validation/observed-policy-grid-gap-native-unpaced-20261119-final.log) ·
[Longer-lease control](../../../target/validation/observed-policy-grid-gap-recovery-control-20261119.json)

[PR #236](https://github.com/wellivea1/seismic-code/pull/236) merged at
`25275b5` with the verified candidate tree. Its exact local aggregate passed
2,622 Rust and 410 Python tests. GitHub Actions refused all 24 hosted jobs
before any steps for billing. The completion audit records 20 of 96
implemented and zero invalid or stale rows.
[Exact aggregate](../../../target/validation/observed-policy-grid-gap-ci-e44c072-20261119-execution.json) ·
[Published tree receipt](../../../target/validation/pr236-merged-main-20261119.json) ·
[Completion audit](../../../target/validation/observed-policy-gap-completion-25275b5-20261119.json)

### Acknowledged retirement of terminal observed decisions

Draft [PR #237](https://github.com/wellivea1/seismic-code/pull/237) applies the existing terminal-prune command at the
64-record working limit. The next grid follows a separate acknowledged cut
that retires the oldest terminal revision. The decision allocator and original
history survive. The relay verifies the command's revision, check clock and
durable acknowledgement, then reconstructs and verifies the checkpoint.

The short-lease two-receiver loopback verified 1,146 authored packets and
processed 353 grid inputs. The inbox accounted for 34 omitted grids across
two overloaded intervals. The policy lane closed normally. Stopped replay
reconstructed all 430 cuts, 413 decision revisions and 422 ledger commits.
An independently running receiver authenticated 70 distinct issued identities
and seven retirements with no allocator change during a retirement. A fresh
process recovered the same terminal cut. The new daemon also reproduced the
earlier 130-cut no-gap history and the five-cut gap history. Focused tests and
strict Clippy passed. Full CI is pending on the draft.
[Exact source and comparison](../../../target/validation/observed-policy-terminal-retirement-verified-tree-20261119.json) ·
[Loopback result](../../../target/validation/observed-policy-retired-terminal-native-20261119.json) ·
[Stopped replay](../../../target/validation/observed-policy-terminal-retirement-stopped-20261119.json) ·
[Independent receiver](../../../target/validation/observed-policy-terminal-retirement-signed-20261119/comparison.json)

The 422 ledger commits occupied 24,590,962 bytes. The most recent commit
occupied 100,311 bytes. The separate byte and commit quotas are 32 MiB and
1,024 commits. The next pressure check should reach the actual byte-bounded
handoff boundary with the signed receiver and confirm the terminal outcome.
This is finite authored component evidence with unqualified UTC.

[PR #237](https://github.com/wellivea1/seismic-code/pull/237) merged at
`71996b1` with the verified candidate tree. The exact local aggregate passed
2,623 Rust and 410 Python tests. GitHub Actions refused all 24 hosted jobs
before any steps for billing. The completion audit records 20 of 96
implemented and zero invalid or stale rows.
[Exact aggregate](../../../target/validation/observed-policy-terminal-retirement-ci-1b182d8-20261119-execution.json) ·
[Published tree receipt](../../../target/validation/pr237-merged-main-20261119.json) ·
[Completion audit](../../../target/validation/observed-policy-terminal-retirement-completion-71996b1-20261119.json)

### Durable observed decision storage pressure and signed handoff

A longer authored two-receiver loopback first stopped at the flat station
journal. The lossless gzip rerun verified all 1,956 packets. Its station
journal closed at 17,683,170 stored bytes. The native source and direct-motion
lanes closed without a reported failure. The observed policy stopped when
the 32 MiB decision ledger could no longer reserve the next commit. The 510
acknowledged commits occupied 33,402,002 bytes. The policy had published
545 complete cuts and recorded its own terminal state as unconfirmed.

One independent receiver authenticated all 545 complete cuts, and a fresh
receiver reconstructed the same last cut. The full transcript used an
explicit 128 MiB output budget after the default 64 MiB transcript filled.
[Exploratory fixture patch](../../../target/validation/observed-policy-ledger-budget-gzip-fixture-20261119.patch) ·
[Gzip loopback result](../../../target/validation/observed-policy-ledger-budget-gzip-probe-20261119.json) ·
[Independent signed prefix](../../../target/validation/observed-policy-ledger-budget-sign-complete-20261119/comparison.json)

The explicit handoff used an exact copy of the exhausted policy publication
and preserved every original object. Its signed cut 546 expired the old
active decision with the original identity and `clock_epoch_changed`.
A separate receiver followed the link into a distinct decision authority
and received a fresh issue at cut 2 while the successor producer was
running. The new scope used 66 authored single-station frames; continued
six-station coverage and automatic rollover remain unverified. Both scopes
were local component evidence with unqualified clocks and public warnings
disabled.
[Signed handoff receipt](../../../target/validation/observed-policy-ledger-budget-signed-handoff-20261119.json)

### Automatic decision ledger continuation across six stations

Draft [PR #238](https://github.com/wellivea1/seismic-code/pull/238) enables same-clock decision ledger
continuation for epoched observed-policy publications. The preceding
ledger uses its durable acknowledgement as the seal boundary. Its
successor starts with the exact checkpoint, authority, decision allocator
and lease clock. The policy writes a separate `ledger_continuation` cut
without a decision revision. The signed reader validates both the seal
and the successor genesis. The operator can still perform explicit
clock retirement from a stopped continued ledger.

The authored two-receiver probe matched all 1,956 packet payloads and
sample starts to the earlier hard-limit arm. The original arm stopped
the policy at 545 complete cuts. This run sealed its first ledger at
509 commits and 32,585,645 bytes. Cut 543 continued in the next
registered ledger. It accounted for 51 omitted grids in three intervals
and closed normally after 740 cuts. Stopped replay reproduced all cuts
and 646 ledger commits. A separate receiver authenticated all 740 cuts,
and a fresh receiver independently adopted the same terminal cut. The
full transcript used an explicit 192 MiB bound.

Each of six stable stations processed 75 deliveries after the rollover
acknowledgement. Per-station generations were zero on both sides.
The source and direct-motion lanes closed normally. The six stations
also advanced their original sample frontiers. The measured clocks are
authored service readings with unqualified UTC. This is component evidence.

A separate staged interruption pinned cut 543 at the new segment's
genesis with the later ledger tail still retained. Clock retirement
verified the sealed ancestor and copied only the published prefix of the
current ledger. A signed cut 544 expired the old active decision and the
receiver followed the link to a new issue at successor cut 2 in a
separate authored single-station scope. The original and staged source
files remained byte-for-byte intact. The revised replay also matched
earlier 130-cut, five-cut and 430-cut results. Focused backend, custody,
replay and strict Clippy checks passed. The full aggregate is running.

[Exact focused proof](../../../target/validation/observed-ledger-continuation-integrated-f377c13-20261119.json) ·
[Authored fixture](../../../target/validation/observed-ledger-automatic-continuation-loopback-fixture-20261119.patch) ·
[Long-run result](../../../target/validation/observed-ledger-automatic-continuation-loopback-20261119.json) ·
[Independent signed comparison](../../../target/validation/observed-ledger-continuation-signed-20261119/comparison.json) ·
[Staged clock retirement](../../../target/validation/observed-ledger-continuation-clock-retirement-20261119.json)

#### Publication lock across live ledger continuation

The regional policy now holds a publication-wide lock over the entire
writer lifetime. Explicit clock retirement checks the lock before it
stages the predecessor. The per-ledger lock can be released during
rollover without allowing a second authority to start from that live
publication. The focused contention and strict Clippy checks passed.

The guarded run matched all 1,956 packet payloads and closed normally
with 734 independently signed cuts and 641 replayed ledger commits.
The signed cut 540 continued the exact acknowledged owner. The run
accounted for 51 omitted grid inputs. Independent station journal
inspection counted nine deliveries at each of the six stable stations
between the rollover evaluation and acknowledgement and 72 each after
acknowledgement. All retained station generations stayed at zero.
These times are authored service clocks with unqualified UTC.

A staged restart from cut 540 copied the exact published prefix, verified
the sealed older segment and expired the active decision at cut 541. The
receiver followed the signed link and authenticated a fresh issue from a
separate authored single-station successor at cut 2. The final draft
moves the lock regression module below implementation items and keeps
the exercised production source. Exact-head full CI is queued.
[Guarded exact proof](../../../target/validation/observed-ledger-continuation-guarded-proof-9a74516-20261119.json) ·
[Independent station window](../../../target/validation/observed-ledger-continuation-guard-station-window-20261119.json) ·
[Staged restart receipt](../../../target/validation/observed-ledger-continuation-guard-clock-retirement-20261119.json)

An extended authored probe reached 925 policy cuts after one rollover.
The single-epoch direct-motion journal exhausted its aggregate data
budget at 58,774,805 stored bytes. The probe recorded upstream loss in
the observed policy. The subsequent run sets the existing direct-motion
journal epoch option to exercise a second decision-ledger rollover.
[Direct-motion capacity finding](../../../target/validation/observed-repeated-ledger-continuation-20261119.log)

#### Repeated ledger continuation and capture probe

With three configured direct-motion journal epochs, an extended authored
loopback recorded two decision-ledger continuations and published 1,029
complete policy cuts. The observed policy closed with no reported
failure, and the source and direct-motion journals closed. Raw capture
stopped with a capacity-probe failure after verifying 2,746 records.
The test peer expected 2,748 deliveries at that point. This diagnostic
did not retain a full stopped replay or independent signed receiver
transcript for the extended run. The repaired probe preserves the full
run result and journal on a peer failure so the capture boundary can be
diagnosed independently.

The unguarded candidate passed all 2,624 Rust and 410 Python checks. The
local aggregate has started on the exact guarded head. Hosted billing
refused all 24 jobs for that head before any steps.
[Repeated rollover diagnostic](../../../target/validation/observed-repeated-ledger-continuation-two-rollover-diagnostic-20261119.json) ·
[Extended fixture log](../../../target/validation/observed-repeated-ledger-continuation-epoch-aware-20261119.log) ·
[Earlier aggregate receipt](../../../target/validation/observed-ledger-continuation-ci-f377c13-20261119-execution.json) ·
[Guarded hosted receipt](../../../target/validation/observed-ledger-continuation-hosted-44603941245-20261119.json)

#### Retained capture deadline diagnostic

A repeat on the guarded candidate retained the original journal on peer
failure. Each route verified 1,317 records and reported a post-write
capacity-probe failure at 200.019 seconds under its 200-second capture
limit. The preceding observations showed more than 4 GB available and
stayed below the configured file and byte ceilings. The post-write
observation uses the earlier of the run deadline and its own timeout.
At the recorded boundary, that path can report an expired run deadline
as a storage probe failure.

Stopped replay matched 994 policy cuts, 834 ledger commits, 764 decision
revisions and both ledger continuations. It accounted for 68 omitted
grid batches. The run used authored clocks and ended before its planned
input completed. The raw-epoch comparison also yielded no complete
result and recorded a missing-file error in the test fixture.

[Retained duration diagnostic](../../../target/validation/observed-repeated-ledger-continuation-capture-boundary-incomplete-20261119.json) ·
[Stopped replay](../../../target/validation/observed-repeated-ledger-continuation-flat-replay-20261119.json) ·
[Raw-epoch comparison log](../../../target/validation/observed-repeated-ledger-continuation-bounded-raw-epochs-20261119.log)

[PR #238](https://github.com/wellivea1/seismic-code/pull/238) merged at
`016a4d0` with the tree exercised by the guarded aggregate. The aggregate
passed 2,625 Rust tests and 410 Python tests, with 46 Rust skips and one
Python deselection. Hosted billing prevented all 24 jobs from starting.
[Merge receipt](../../../target/validation/pr238-merged-main-20261119.json) ·
[Exact local aggregate](../../../target/validation/observed-ledger-continuation-ci-9a74516-20261119-execution.json)

#### Capture deadline classification and observed-policy pressure

Draft [PR #239](https://github.com/wellivea1/seismic-code/pull/239) carries the
caller deadline separately from storage faults and the probe's own shorter
timeout. Serial and buffered acquisition now preserve confirmed receipts and
exclude known-unwritten frames when the run deadline expires. The regression
holds the storage probe at both write boundaries and verifies raw read-back,
the durable cursor, and exclusion accounting. The 89 focused capture tests and
strict core and daemon Clippy passed.
[Focused run](../../../target/validation/capture-probe-run-deadline-final-focused-20261119.log) ·
[Strict Clippy](../../../target/validation/capture-probe-run-deadline-clippy-verified-20261119.log)

The unpaced authored control used the same 200-second capture limit and raw
epochs of at most 256 records. Each route verified 1,698 originals over seven
epochs and shut down in 109.37 seconds with zero probe failures. The expected
second decision-ledger rollover did not occur. Thirty-five overflowing offers
each found the 16-entry queue full. The signed history records 595 omitted
grids in 32 ranges, including 560 previously accepted entries. Exact stopped
replay matched all 829 cuts, 700 commits, and one continuation. A separate
receiver authenticated all 829 cuts and recovered the terminal cut on a fresh
session. Six stable stations preserved their generations across that rollover.
[Queue audit](../../../target/validation/capture-deadline-repeated-ledger-raw-epochs-20261119-queue-audit.json) ·
[Independent signed comparison](../../../target/validation/capture-deadline-repeated-ledger-raw-epochs-20261119-signed/comparison.json) ·
[Unpaced fixture](../../../target/validation/capture-deadline-repeated-ledger-raw-epochs-fixture-20261119.patch)

A second authored control paced 140 tail batches at a minimum wall interval
of 1.2 seconds and registered a 280-second capture limit. Each route verified
1,833 originals and shut down with zero probe failures at 208.52 seconds.
Direct motion and observed policy closed. The latter recorded 1,233 cuts,
two ledger continuations, 238 omitted grids, and no remaining accepted
work. The full fixture failed because the independent source lane reported a
computation/publication deadline refusal. The source cutoff was 48.250
seconds on the authored clock. The source budget checks both wall time and
logical elapsed time. The fixture's one-second clock steps could cross the
500 ms logical budget during a single call. A matched packet control with
100 ms clock steps is running.
[Paced receipt](../../../target/validation/capture-deadline-paced-repeated-ledger-20261119-retained.json) ·
[Paced fixture](../../../target/validation/capture-deadline-paced-repeated-ledger-20261119-fixture.patch)

The first paced run's stopped replay matched 1,233 cuts, 978 ledger commits,
two continuations and the recorded omissions. A separate receiver authenticated
every cut and recovered the terminal cut on a fresh session. Both rollovers
preserved station generations and later deliveries from all six stable stations.
[Exact stopped replay](../../../target/validation/capture-deadline-paced-repeated-ledger-20261119-stopped-replay.json) ·
[Signed paced comparison](../../../target/validation/capture-deadline-paced-repeated-ledger-20261119-signed/comparison.json)

The 100 ms control matched the same 3,666 original packet identities and
payloads. Both captures shut down normally with zero probe failures.
The source lane closed without a reported failure. Direct motion refused
a publication that had reached its lease boundary at authored monotonic
second 71.750. The terminal journal expired the previously admitted PGA
and PGV revision 277 at revision 278. An independent read-back found no
active grid admitted at or after its lease expiry. The direct-motion lane
refused 696 later batches and left three accepted batches unprocessed.
Observed policy closed with `upstream_lost` after 504 cuts. Stopped replay
refused the unaccounted grid history. The control establishes a separate
lease-admission recovery gap. It retains the pressure and failed slices.
[Paired packet and withdrawal audit](../../../target/validation/capture-deadline-smoothed-clock-loopback-20261119-paired-comparison.json) ·
[Exact clock control](../../../target/validation/capture-deadline-smoothed-clock-loopback-20261119-fixture.patch)

[PR #239](https://github.com/wellivea1/seismic-code/pull/239) merged at
`f8a180d` with the exact tested tree. The local aggregate passed 2,626
Rust tests and 410 Python tests. Hosted billing prevented all 24 jobs
from starting. The integrated audit reports 20 of 96 capabilities
implemented and zero invalid or stale rows.
[Merge receipt](../../../target/validation/pr239-merged-main-20261119.json) ·
[Exact aggregate](../../../target/validation/capture-probe-run-deadline-ci-2a06f16-20261119-execution.json) ·
[Merged completion audit](../../../target/validation/capture-deadline-completion-f8a180d-20261119.json)

The tested daemon also replayed all 4,805 original retained inputs on the
pinned historical profile. The independent comparison verified all
5,419 station frames and identified 45 added phase-criteria diagnostic
fields relative to the earlier fixed replay. The aggregate byte count
changed accordingly. The 235 detections, 45 pick payloads and both
source updates matched. This is historical development evidence on
authored processing clocks.
[Retained replay](../../../target/validation/capture-deadline-native-retained-2a06f16-20261119.json) ·
[Journal field audit](../../../target/validation/capture-deadline-native-retained-2a06f16-20261119-parity.json)

#### Recovery at a missed direct-motion publication lease

[PR #240](https://github.com/wellivea1/seismic-code/pull/240) accounts
for leases expiring during regional calculation or at journal admission.
It withholds the unadmitted projection, withdraws the last admitted heads,
and projects again from inputs still within their original leases.
The focused regression tests both boundaries at equality. The stopped
reader checks lease clocks, input binding, exact withdrawal bodies, and
the recorded miss count. Strict backend and daemon Clippy passed.
[Focused backend tests](../../../target/validation/regional-motion-lease-backend-20261119.log) ·
[Replay tests](../../../target/validation/regional-motion-lease-replay-verified-20261119.log)

The revised 100 ms control matched all 3,666 original packets in the
previous failed trial. At the same authored monotonic cut, 71.750 s, the
worker recorded the missed admission and expired the two confirmed grids.
Fresh PGA and PGV revision-one grids followed on the same authored clock
reading, each using six original station inputs. The audit checked all
2,464 active grid revisions for actual lease validity. Direct motion
processed all 1,232 accepted batches and closed with zero refusals.
Source processing also closed. Observed policy recorded 1,245 cuts, two
ledger rollovers and 272 explicit pressure omissions. Stopped replay
matched 985 original commits and reproduced the recorded recovery.
[Matched recovery audit](../../../target/validation/regional-motion-lease-recovery-smoothed-20261119-audit.json) ·
[Exact original and replay](../../../target/validation/regional-motion-lease-recovery-smoothed-20261119.json) ·
[Authored fixture](../../../target/validation/regional-motion-lease-recovery-smoothed-20261119-fixture.patch)

On the prior journal the revised reader matched 1,233 cuts, 978 commits
and the old terminal digest. Both source clocks are authored.
[Prior format read-back](../../../target/validation/regional-motion-lease-prior-reader-c7a939f-20261119.json)

A separate receiver authenticated all 1,245 cuts and recovered the
terminal cut in a fresh session. The parent audit matched 17,730 grid
references to original station-motion bodies and their lease deadlines.
Signed cut 508 used the original recovered PGA revision one. Its site
score had insufficient support and it issued no decision. The same
grid episode reached support at revision ten, and authenticated cut
517 recorded an authored issue. The recorded recovery does not
qualify field warning timing.
[Independent signed transcript check](../../../target/validation/regional-motion-lease-recovery-smoothed-20261119-signed/comparison.json) ·
[Original station lineage](../../../target/validation/regional-motion-lease-recovery-smoothed-20261119-original-parents.json) ·
[Recovered grid through policy and receiver](../../../target/validation/regional-motion-lease-recovery-smoothed-20261119-signed-recovered-grid.json)

The separate 900-second retained-waveform loopback verified 4,805 originals
through eight finite capture grants. Direct motion processed all 3,061
batches. A separate audit checked 5,419 original station revisions,
2,308 active grids and 13,808 original station-motion bindings. Observed
policy processed all 1,155 offered grid batches. Overlapping receiver
sessions authenticated all 1,157 cuts, and the fresh session recovered
the terminal cut. The original sample times, authored one-times sender
pacing, and actual local service clocks remain distinct. This trial
reported zero decision revisions.
[Retained waveform execution](../../../target/validation/regional-motion-lease-retained-900-c7a939f-20261119.json) ·
[Retained motion and station audit](../../../target/validation/regional-motion-lease-retained-900-c7a939f-20261119-original-parents.json)

A follow-up checked all 1,157 cut hashes through the authenticated terminal
cut and verified their evaluation and grid-reference bytes. Of 1,155 grid
cuts, 1,154 recorded an observed-motion cell with no value and zero
contributing inputs. One cut had no reference. Every policy score was
unavailable. Each of the 1,154 site references bound the exact original
PGA grid payload. Across 2,308 active PGA/PGV grids, all 11,811 available
station bindings were over the 600-second sample-age limit. Their ages were
305,612,249.218 to 305,612,257.901 seconds because the sample UTC remained
in 2017 and the service UTC was in 2026. The remaining 1,991 bindings had
no measurement. Absent samples, amplitude exclusions, conversion warmup
and unavailable canonical input account for them. The age gate excluded
the measured inputs before spatial weighting. An analytic calculation
setting aside only that age exclusion finds in-radius station support
for 1,120 nominal-site cuts per measure. The count describes spatial
eligibility alone. The original live run produced zero decisions.
[Policy score audit](../../../target/validation/regional-motion-lease-retained-900-zero-revision-audit-20261119.json) ·
[Original grid and sample-age audit](../../../target/validation/regional-motion-lease-retained-age-audit-20261119.json)

Stopped replay matched the retained run's 1,157 cuts, 1,155 inputs,
3,471 content objects and original terminal cut. Both ledger commits
matched.
[Retained stopped replay](../../../target/validation/regional-motion-lease-retained-900-c7a939f-20261119-stopped-replay.json)

[PR #240](https://github.com/wellivea1/seismic-code/pull/240) merged at
`0c7f079` with the exact tested tree. The Windows aggregate passed 2,628
Rust and 410 Python tests. All 24 hosted jobs were refused before any steps
because of billing. The merged completion audit reports 20 of 96 required
capabilities implemented and zero invalid or stale rows.
[Merge receipt](../../../target/validation/pr240-merged-main-20261119.json) ·
[Exact aggregate](../../../target/validation/regional-motion-lease-ci-c7a939f-20261119-execution.json) ·
[Merged audit](../../../target/validation/regional-motion-lease-completion-0c7f079-20261119.json)

### Signed recorded policy after cumulative memory saturation

The historical-clock control used the original waveform samples, sealed
authored processing times and the same motion rules and test policy thresholds
as the retained host-clock run. The authored site's acquisition and
revision times were set in the historical clock domain. Independent
calculation on the first 800 deliveries matched 463 PGA and 463 PGV grids
with 1,532 supported cells per measure. It verified 1,042 exact original
grid references in the site's assessments, including 880 values.
[Original execution](../../../target/validation/recorded-policy-clock-control-earlier-prefix-0efb146-20261119.json) ·
[Grid and site audit](../../../target/validation/recorded-policy-clock-control-earlier-prefix-audit-final-20261119.json)

The control closed 522 policy cuts. Their complete product arrays occupy
89,586,943 cumulative bytes, crossing the original relay's 64 MiB
working-set limit at cut 460. The original executable refused the
finalized journal. Candidate `3753b75` indexes the checked rows and reads
their pinned bytes when serving a snapshot. A separate same-host receiver
authenticated all 522 original snapshots, including 69 test issues, 52
updates, 66 expiries and three cancellations. A fresh receiver session
recovered the original terminal snapshot. The focused regression refused
a journal row changed after verification. The authored integration check
and strict Clippy passed. This is recorded-clock engineering evidence.
[Original refusal](../../../target/validation/recorded-policy-cut-index-original-refusal-20261119.json) ·
[Independent signed receipt](../../../target/validation/recorded-policy-cut-index-signed-20261119.json) ·
[Draft PR #242](https://github.com/wellivea1/seismic-code/pull/242)

The two full 900-second historical-clock controls exceeded the recorded
writer's 64 MiB per-file output limit after closing 12 and 15 files.
These attempts used 100 deliveries per descriptor with the optional
detailed station frame diagnostics disabled. Both stopped before
finalization. Full historical-clock policy custody and provider-fed
shadow operation remain open.
[Output capacity results](../../../target/validation/recorded-policy-clock-control-capacity-20261119.json)
