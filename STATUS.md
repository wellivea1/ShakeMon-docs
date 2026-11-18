# Project status — 2026-11-18

## Current goal and milestone

Deliver the continuous multi-source EEW objective, then all 96 required release
criteria, applicable evidence and final `cargo xtask ci`, with
`software_complete=true` and zero invalid/stale rows. [GOAL_PROMPT](GOAL_PROMPT.md)
remains stable. [ADR-0105](decisions/0105-continuous-regional-runtime-and-review213.md)
orders regional runtime/state → measured native science → independent signed
shadow delivery → scale and remaining completion. Operational qualification is
separate; intermediate PRs and component counts do not complete this goal.

[Draft PR #214](https://github.com/wellivea1/seismic-code/pull/214) is published at `c9f7b45`.
The [clean local aggregate](../target/validation/regional-revalidated-source-fits-ci-20261118-execution.json)
passed 2,573 Rust tests with 39 skips and 410 Python tests with one deselection in 1,332.66 s.
The [two-route retained-waveform loopback](../target/validation/regional-capture-successors-bounded-io-retained-loopback-20261118.json) verified 79 originals and admitted 78 deliveries across two GR2 capture grants and one WSS grant. GR2 withdrew its old motion revision before successor delivery. WSS processed 18 records between grants without resetting. [Authored scale](../target/validation/regional-capture-successors-bounded-io-64-stations-20261118.log) processed 768 originals at 64 stations across two connections.
The [closed-epoch loopback](../target/validation/regional-closed-epoch-series-loopback-20261118.json) verified 49 raw receipts across two runs, withheld one exact repeat and recorded unknown loss at the session change. The [six-station replay](../target/validation/regional-closed-epoch-six-station-scale-20261118.json) verified 357 originals on an authored schedule. The [raw-rotation loopback](../target/validation/regional-rotated-raw-series-loopback-20261118.json) verified 49 GR2 frames across seven directories under the original capture limits.
The [stopped-run command](../target/validation/regional-stopped-policy-exact-cli-20261118.json) reproduced the authored, GR2 and six-station decisions from sealed grids and recorded service clocks. The [independent observer restart](../target/validation/regional-signed-observer-pinned-restart-processes-20261118.json) restored a closed transcript and refused a lower cut. The [stalled-observer check](../target/validation/regional-signed-slow-client-isolation-20261118.json) delivered all 26 original cuts to a healthy peer and recovered the terminal cut after a stalled session ended.
At local `58fdb9c`, the [six-station reconstruction](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#six-station-reconstruction-from-the-original-concurrent-run) matched all 251 grid batches, 253 policy cuts and four ledger/control files twice. Signed reception authenticated all 253 cuts.
[WSS standby](../target/validation/regional-physical-standby-retained-wss-20261117.json) preserved its frontier and renewed all three channel witnesses on restart.

The finite daemon pools exact subscriptions, pins metadata, isolates station
loss and retains bounded closed progress. Checkpoint/1 distinguishes confirmed
frontiers and unknown captured intervals. [Recovery and lease checks](../target/validation/regional-confirmed-checkpoint-focused-20261117-execution.json)
cover killed processes and late I/O. The published recorded-series consumer
preserves station state across local pinned segments. The [WSS comparison](../target/validation/recorded-regional-series-natural-20261117.json)
preserves split/unsplit science. [Six stations](../target/validation/recorded-series-six-station-integrated-20261117.log)
retain 4140 selected inputs, 12 redundant observations and one boundary overlap.
[Cold replacement](../target/validation/recorded-cold-failover-integrated-natural-20261117.json)
requires explicit loss and compatible overlap. Provider and station lineage survive.

[Prepared DSP](../target/validation/prepared-input-dsp-regional-hook-20261117.json) matched 32 authored frames and
1236 ABJF samples. [Storage pressure](../target/validation/raw-writer-deadline-20261117.json) and
[WSS pacing](../target/validation/regional-shadow-dsp-milestone-natural-20261117.json) retain blocked-write, stale and over-age cuts.

The published daemon adds segmented checkpoint/2 recovery, rotation and bounded shadow intake.
The [checkpoint repeat](../target/validation/regional-segmented-checkpoint-natural-20261117.json) retains 12 confirmed and 15 verified originals.
[Blocked writes](../target/validation/bounded-shadow-intake-conformance-20261117.json) reached four pending inputs in an authored case.
[Paced WSS](../target/validation/regional-shadow-bounded-intake-natural-20261117.json) retained three provisional frames and three matching receipts.

The [signed original policy replay](../target/validation/signed-policy-pinned-original-20261117.json)
matched all 117 product cuts and authored input boundaries from 211 retained
records at six stations, including issue, update and expiry. The [two-process
authored check](../target/validation/shadow-boundary-signed-policy-separate-authored-restart-20261117.log)
covers cancellation and final-history recovery after receiver restart. Source and
receiver host UTC remain unqualified. [GR2 receiver timing and authored source exercise](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#signed-gr2-reception-and-authored-source-exercise).

At the recorded integration `186613f`, the [six-station comparison](../target/validation/regional-recorded-motion-retained-six-station-20261117.json)
observed 234/236 motion windows, with 6/9 available PGA and 9/13 available PGV.
The [finite/working comparison](../target/validation/working-motion-pinned-original-conformance-20261117.json)
matched 265 windows on 215 original records. The [native admission comparison](../target/validation/regional-native-retained-six-station-admitted-20261117.json)
retains zero picks and source births on both cuts. All schedules here are authored. A later [finite daemon WSS repeat](../target/validation/verified-regional-motion-natural-20261117.json)
closed one observed-motion head, with three windows and zero available PGA/PGV.

The [recorded count consumer](../target/validation/recorded-qualified-vertical-final-20261117.json) matched 324 original reference frames at
[velocity and accelerometer epochs](../target/validation/recorded-vertical-instrument-epochs-20261117.json). The [900 s archive](../target/validation/regional-vertical-counts-full-retained-development-20261117.json)
offered GSC 58,513 and PASC 31,133 count samples with zero candidates on its authored schedule.
[Actual opening tests](../target/validation/recorded-vertical-detector-readiness-20261117.json) at `c4af531` show that neither event-cut
stream reached 1000 uninterrupted samples. Only compressed pre-origin PASC tested
its opening threshold (1611 tests, peak 2.767, threshold 4.0). [Packet-start and
packet-end ordering](../target/validation/recorded-vertical-packet-end-ordering-20261117.json) both yielded zero eligible physical samples at six stations.
[Adjacent source records on the two verticals](../target/validation/qualified-count-original-boundary-residuals-20261117.json) have at most 2 µs between predicted and reported starts.
At original record-start spacing the [source-index check](../target/validation/recorded-vertical-source-prefix-accounting-20261117.json) at `cfe63aa` accounts for all
14,734 vertical samples. Closed windows withheld 1,943 across 34 of the 38 accepted packets.

The [six-station native replay](evidence/reports/2026-11-17-recorded-native-physical-triplets.md) supplied 132,590 valid /5 samples across 5,419 windows.
The [source consumer](../target/validation/recorded-native-source-authority-scoped-20261117.json) excluded four indeterminate picks and admitted one S, with zero births.
The [compressed socket run](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#six-station-compressed-journal) at `21b53aa` matched all 432 windows and 5,322 valid samples on 357 originals.
[Cold restart](../target/validation/verified-socket-six-station-gzip-cold-20261117.json) restored six frontiers and admitted 54 later originals. The [burst](../target/validation/verified-socket-six-station-gzip-burst-20261117.json) accounts for 43 refusals and 48 stale inputs.
At `b572b43`, [journal rollover](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#bounded-primary-journal-rollover) preserved all 357 originals across 84 files and recovered six frontiers from the second directory.

The [host-clock policy](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#host-clock-policy-and-acknowledged-decisions) at `425479a` acknowledged 23 revisions on new authored input. The [1× historical-clock drill](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#historical-waveform-stream-at-1-on-18-november) issued once, updated six times and expired once on 43 GR2 originals. The receiver verified 31 signed snapshots. Sending 68 historical originals under the current host clock produced zero decisions. At `e1c3824`, [independent service-clock replay](../target/validation/regional-policy-measured-service-replay-20261117.json) matched 26 authored cuts and all 35 no-submit GR2 cuts. [Two fresh ledger repeats](../target/validation/regional-canonical-policy-ledger-repeat-20261117.json) matched every original commit and control byte for both runs.
The [roadmap assessment](../target/validation/regional-scoped-jma-integrated-assessment-20261118.json)
records 20 implemented / 59 partial / 17 not implemented, 96 required, zero
invalid/stale and `software_complete=false`. Terrestrial and strong-motion channel support is partial.

## Last valid integrated checkpoint and pending work

Main/primary source remains the [PR #211](https://github.com/wellivea1/seismic-code/pull/211)
merge `f3dba6cc693ce44a56b3c1f0ee175c970df96abe`, tree
`702c2838e4365f06c16727ab46e4de8566b8b749`, identical to tested
`559156c07d5f758038e0a638448604de710c3c96`;
[checkpoint](../target/validation/map-notices-merged-validation-20261114.json).

- The [main aggregate](../target/validation/map-notices-final-integrated-ci-20261114-execution.json)
  passed 2378 Rust / 25 skips and 410 Python / one deselected.
- [Windows ASan](../target/validation/repair-ui-phase-local-asan-20261114/retained-binaries.json)
  retains all 64 protocol tests and 100,000 cases each for StationXML/configuration.
  Other platforms/sanitizer targets remain gaps.
- The [three-cut natural repeat](../target/validation/repair-ui-phase-natural-comparison-20261114.json)
  preserves 11,911,792 snapshot bytes and all 30 original input files at
  545/570/900 seconds. Scientific values, clocks, identities and lineage match.
- The [merged native review](../target/validation/map-notices-native-validation-20261114.json) covers bounded map notices, waveform reachability and earlier compact/wide/DPI checks.
- The [native console and regional map](design/2026-11-18-native-ui-and-map-review.md) from `998a58a` is integrated at `d859678`. The [combined Windows demo](../target/validation/regional-native-combined-screens-20261118.json) rendered 2,646 of 4,060 authored PGA cells, retained all 751 original values and reported zero perimeter cells. The [combined six-station archive](../target/validation/regional-native-combined-archive-t900-20261118.json) reproduced four PGA and two PGV cells, with exact values, quality and contributing stations on the 16 common grid cells at T+900 s. The [adaptive event footprint](design/2026-11-18-native-ui-and-map-review.md#earthquake-specific-model-coverage) at local `ca56404` follows the BA08 source domain and preserves pinned replay grids. The [Ogasawara stress test](evidence/reports/2026-11-18-ogasawara-map-stress.md) verified 645 waveform records. The native replay at local `88daa825` now maps all 2,281 JMA station intensities with inspection and rewind.
- Preserve draft [PR #212](https://github.com/wellivea1/seismic-code/pull/212),
  `codex/graticule-chrome-clearance` at `584d5fa3da55a7000ad56c97bd2ab2d5c4ac1e1e`.
  Its 204 console tests and strict Clippy pass; final native pan/zoom follow-through
  and a clean aggregate remain pending. Do not treat it as merged or let another
  UI-polish sequence displace continuous-runtime work.
- The [publishing boundary](policies/PUBLISHING.md) remains private.

## Scientific dependencies and limits

| Item | Current recorded state |
| --- | --- |
| Matrix | [Current assessment](../target/validation/regional-revalidated-source-fits-published-assessment-20261118.json) records 20 implemented, 59 partial, 17 not implemented and zero invalid or stale. Software incomplete. |
| Gate A | Scoped counts /3 and physical /5 passes for exact recorded development families/configurations on Windows MSVC |
| Native picking | Unselected; human/adjudicated labels and adequate event/continuous-noise evaluation remain absent |
| Six-station path | The fixed exclusion arm admitted twelve observations and yielded no fit. The paired conditional arm fit four stations using three indeterminate picks as P, then the finite source reached its 64-update lifetime cap. [Scope and original parent audit](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#conditional-p-interpretation-of-original-native-picks). |
| Input timing | Source-clock accuracy unknown; fixed 250 ms DJJ live case still fails; backlog processing is not timely coverage |

The original 284-candidate/52-unreviewed-pick census, masks, exclusions and failed
natural-gap diagnostic remain frozen. Four fifteen-minute floors pass; the
30,000 diagnostic still lacks 14,650 samples. PASC location `00` differs from
reference `10`; GSC HN differs from HH. Only WSS/DJJ native picks share those
exact reference channels. [Evidence and remaining scope](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md).

Explicit recorded GR2 /6 at `a25cb8c` matched all 901 canonical arrays and 43,518 detector-valid samples.
The [motion check](../target/validation/recorded-native-triplet-gr2-motion-reference-20261117.json) independently verified
859 PGA and 860 PGV windows plus all 8,595 peak values. A trailing two-channel window remained unavailable.
The default historical client still uses /5. Clocks, source selection and prospective accuracy remain open.

## Standing lanes and external dependencies

[Hosted run 569](../target/validation/pr214-hosted569-refusal-20261118.json) ended for `8561622` with zero executed steps across 24 jobs. GitHub cited a payment or spending-limit refusal, as in [run 568](../target/validation/pr214-hosted568-refusal-20261118.json).

The maintainer requests local checks; the existing
[local-evidence fallback](implementation/ci-and-branch-protection.md) remains.
Do not alter account/workflow/check requirements or count unexecuted jobs as passes.
Linux/macOS, independent review, devices, clock qualification, protected/prospective
evidence and release clearance retain their named gates.

The inspector advisory covers its supplied source. The waveform quota refusal yielded no review.
RUSTSEC-2026-0370/0371/0372 stay scoped to the [ADR-0032 accessibility stack](decisions/0032-rust-native-visualization-stack.md).

Last EPOS-France capture remains September 8: three records / 1560 bytes, one
metadata snapshot and three receipts. No active capture handle or qualified
standing health is established. Rights: CC BY 4.0, Epos-France (1962), RLBP,
DOI 10.15778/RESIF.FR. RT0 remains no-go pending its review/host/clock/activation.
SCEDC development inputs retain direct-grant terms and original receipts/hashes;
no new acquisition, redistribution or longer network run is authorized here.
External warnings and protective action remain disabled; official alerts remain
primary where available.

## One next bounded action

The [combined regional repeat](../target/validation/regional-native-combined-regional-replay-20261118.json) authenticated both pinned loss clocks and verified 78 frames, with four healthy-route deliveries during the reconnect. The [independent signed receiver](../target/validation/regional-native-combined-signed-receiver-20261118.log) authenticated issue, update, cancellation and expiry on the combined source.
At `ec99588`, [two retained-waveform crash restarts](../target/validation/regional-interrupted-grant-retained-loopback-20261118.json) each verified 68 originals, restored two frontiers and withheld six old inputs. The checkpoints left 32 and two raw receipts unknown. The `6533337` [native Ogasawara replay](../target/validation/regional-adaptive-combined-ogasawara-20261118.json) retains 128,360 count samples across nine channels and shows the external origin. Its [StationXML admission check](../target/validation/regional-adaptive-combined-ogasawara-stationxml-20261118.json) refused the four originals under both profiles. The [independent signed receiver](../target/validation/regional-adaptive-ogasawara-combined-signed-20261118.log) passed on the same revision.
Published `fa12b24` admits newly signed pins into predeclared loopback grants. The [retained-waveform run](../target/validation/regional-signed-grant-retained-loopback-20261118.json) verified 79 originals, with 17 WSS deliveries while GR2 awaited authorization.
Published `4887690` combines [route-scoped raw read-back stalls](../target/validation/regional-scoped-readback-focused-20261118.log) with [2,281 native JMA reports](../target/validation/regional-scoped-jma-integrated-native-20261118.json) verified at both window sizes.
Published `82074f9` [uses per-source count release bounds](evidence/reports/2026-11-17-bounded-vertical-count-release.md#per-source-assembly-bounds). GSC recovered 2,165 prefix samples, reached 7,523 tests and emitted one unselected candidate. PASC retained its five-second numerical output and reduced p95 observation wait to 5.06 s from 7.06 s under the shared seven-second setting.
Published `6871670` [scopes complete-triplet waits](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#per-station-triplet-assembly-deadlines). GSC and SPF gained 16,518 valid samples and the live replay authenticated 264 cuts. The [full 900-second comparison](../target/validation/regional-full-retained-triplet-source-comparison-20261118.json) recovered 84,100 additional valid samples. Both arms admitted only the same PASC S observation.
Published `6569b4e` exposes fixed unselected Baer–Kradolfer. [Paired replay](../target/validation/regional-full-retained-classical-comparison-20261118.json) matched the same physical frames and admitted five picks with only one station eligible at a time. The [exact reference and picker audit](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#exact-reference-coverage-and-phase-refusals) found candidates at all four exact stations.
Published `9ee92a1` pins an optional sample-time phase history. [Matched replays](../target/validation/regional-phase-history-comparison-20261118.json) changed older S-path reviews to P while the same picker refusals held. Admitted observations fell from one to zero for STA/LTA and from five to four for Baer–Kradolfer.
Published `4a636c5` [refuses both scored endpoints](../target/validation/regional-refinement-endpoints-comparison-20261118.json). The replay removed one indeterminate pick and retained nine admitted observations with zero source fits. Its [signed authored control](../target/validation/regional-refinement-endpoints-signed-positive-20261118.json) verified nine cuts.
Published `434d7b2` combines the [matched phase-energy replay](../target/validation/regional-crossing-aligned-phase-energy-comparison-20261118.json), [verified socket ingress](../target/validation/regional-crossing-aligned-phase-energy-live-20261118.log), [authored loss controls](../target/validation/regional-source-authored-pinned-loss-clock-repeat-20261118.log) and [independent signed control](../target/validation/regional-crossing-aligned-phase-energy-integrated-signed-20261118.json).
Published `8561622` searches declared depths under one work limit. The [reference comparison](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#declared-depth-search) found a four-P fit 2.88 km from the catalog and a later S reference displaced a still-feasible earlier fit. The [native replay](../target/validation/regional-declared-source-depths-retained-20261118.json) reproduced 41 picks and zero source fits.
Published `c9f7b45` includes the [scored-window polarization cutoff](../target/validation/regional-refinement-end-polarization-comparison-20261118.json) and [previous-fit revalidation](../target/validation/regional-source-lifecycle-revalidated-comparison-20261118.json). In the reference replay, both conditional arrival fields survived GR2 S. The same event later revised with six references and expired.
Local `36f0eca` runs the regional publisher on the recorded timeline when the series selects its rolling budget. [Recorded regional tests and strict Clippy](../target/validation/regional-rolling-source-focused-36f0eca-20261118.log) pass. Check the [matched replay](../target/validation/regional-rolling-source-retained-36f0eca-20261118.log) for continued source work beyond the finite limit, original station traces and ordered expiry.
