# Project status — 2026-11-20

## Current goal and milestone

Native desktop 817ded0 adds saved Map + alert, Station explorer and Network monitor layouts. The Windows client reopened all three presets and a custom Waveforms home, and the compact setup preserved the live card. [First-run design](../guide/design-language.md#first-launch-and-startup-layout) · [Nine-channel array](../target/validation/native-setup-20261128/delivered/retained-array.png) · [Console checks](../target/validation/native-setup-20261128/test-package.log). Native desktop cut b752683 completes Neon’s review of the map, alert and station workspaces. Windows replay verified the original nine-channel archive, actual gaps in the afternoon recording, 2,281 JMA reports and the 640 × 420 layout. [Design language](../guide/design-language.md) · [Sketch comparison](../target/validation/operator-workspace-20261128/final-comparison.png) · [Independent review and checks](../target/validation/operator-workspace-20261128/Neon-review-results.md)

Deliver the continuous multi-source EEW objective, then all 96 required release
criteria, applicable evidence and final `cargo xtask ci`, with
`software_complete=true` and zero invalid/stale rows. [GOAL_PROMPT](GOAL_PROMPT.md)
remains stable. [ADR-0105](decisions/0105-continuous-regional-runtime-and-review213.md)
orders regional runtime/state → measured native science → independent signed
shadow delivery → scale and remaining completion. Operational qualification is
separate; intermediate PRs and component counts do not complete this goal.

[PR #214](https://github.com/wellivea1/seismic-code/pull/214) and
[PR #212](https://github.com/wellivea1/seismic-code/pull/212) are merged into `main` at `bd88ea6`.
The [merge receipt](../target/validation/pr214-pr212-merged-6a5cb92-20261118.json) confirms both heads and the exact validated tree.
The [clean local aggregate](../target/validation/pr214-pr212-combined-ci-6a5cb92-20261118-execution.json)
passed 2,582 Rust tests with 42 skips and 410 Python tests with one deselection.
The [independent receiver](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#independent-signed-conditional-source-decisions) authenticated eight local cuts for two authored sources, including two issues, two updates, scoped cancellation and expiry. The retained conditional source lacked compatible Mw and had negative nominal S lead.
The [two-route retained-waveform loopback](../target/validation/regional-capture-successors-bounded-io-retained-loopback-20261118.json) verified 79 originals and admitted 78 deliveries across two GR2 capture grants and one WSS grant. GR2 withdrew its old motion revision before successor delivery. WSS processed 18 records between grants without resetting. [Authored scale](../target/validation/regional-capture-successors-bounded-io-64-stations-20261118.log) processed 768 originals at 64 stations across two connections.
The [closed-epoch loopback](../target/validation/regional-closed-epoch-series-loopback-20261118.json) verified 49 raw receipts across two runs, withheld one exact repeat and recorded unknown loss at the session change. The [six-station replay](../target/validation/regional-closed-epoch-six-station-scale-20261118.json) verified 357 originals on an authored schedule. The [raw-rotation loopback](../target/validation/regional-rotated-raw-series-loopback-20261118.json) verified 49 GR2 frames across seven directories under the original capture limits.
The [stopped-run command](../target/validation/regional-stopped-policy-exact-cli-20261118.json) reproduced the authored, GR2 and six-station decisions from sealed grids and recorded service clocks. The [independent observer restart](../target/validation/regional-signed-observer-pinned-restart-processes-20261118.json) restored a closed transcript and refused a lower cut. The [stalled-observer check](../target/validation/regional-signed-slow-client-isolation-20261118.json) delivered all 26 original cuts to a healthy peer and recovered the terminal cut after a stalled session ended.
At local `58fdb9c`, the [six-station reconstruction](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#six-station-reconstruction-from-the-original-concurrent-run) matched all 251 grid batches, 253 policy cuts and four ledger/control files twice. Signed reception authenticated all 253 cuts.
[WSS standby](../target/validation/regional-physical-standby-retained-wss-20261117.json) preserved its frontier and renewed all three channel witnesses on restart.

The finite daemon pools exact subscriptions, pins metadata, isolates station loss and retains bounded closed progress. Checkpoint/1 distinguishes confirmed frontiers and unknown captured intervals. [Recovery and lease checks](../target/validation/regional-confirmed-checkpoint-focused-20261117-execution.json) cover killed processes and late I/O. The published recorded-series consumer preserves station state across local pinned segments. The [WSS comparison](../target/validation/recorded-regional-series-natural-20261117.json) preserves split/unsplit science. [Six stations](../target/validation/recorded-series-six-station-integrated-20261117.log) retain 4140 selected inputs, 12 redundant observations and one boundary overlap. [Cold replacement](../target/validation/recorded-cold-failover-integrated-natural-20261117.json) requires explicit loss and compatible overlap. Provider and station lineage survive.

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
The [local roadmap assessment](../target/validation/shakemon-parallel-completion-20261120.json)
records 20 implemented / 61 partial / 15 not implemented, 96 required, zero
invalid/stale and `software_complete=false`. Terrestrial and strong-motion channel support is partial.

## Last valid integrated checkpoint and pending work

[PR 217](https://github.com/wellivea1/seismic-code/pull/217) merged into `main` at `3ac48be`. The [remote merge receipt](../target/validation/pr217-merged-main-20261119.json) verifies the tested `12de61c` tree exactly. The [local aggregate](../target/validation/compact-regional-journal-ci-12de61c-20261119-execution.json) passed 2,594 Rust and 410 Python tests, with 42 Rust skips and one Python deselection. [Earlier gzip checkpoint](../target/validation/pr216-merged-main-20261118.json)

- The earlier [map notice checkpoint](../target/validation/map-notices-merged-validation-20261114.json) at `f3dba6c` passed 2,378 Rust and 410 Python tests. [Exact aggregate](../target/validation/map-notices-final-integrated-ci-20261114-execution.json)
- [Windows ASan](../target/validation/repair-ui-phase-local-asan-20261114/retained-binaries.json)
  retains all 64 protocol tests and 100,000 cases each for StationXML/configuration.
  Other platforms/sanitizer targets remain gaps.
- The [three-cut natural repeat](../target/validation/repair-ui-phase-natural-comparison-20261114.json)
  preserves 11,911,792 snapshot bytes and all 30 original input files at
  545/570/900 seconds. Scientific values, clocks, identities and lineage match.
- The [merged native review](../target/validation/map-notices-native-validation-20261114.json) covers bounded map notices, waveform reachability and earlier compact/wide/DPI checks.
- The [native console and regional map](design/2026-11-18-native-ui-and-map-review.md) from `998a58a` is integrated at `d859678`. The [combined Windows demo](../target/validation/regional-native-combined-screens-20261118.json) rendered 2,646 of 4,060 authored PGA cells, retained all 751 original values and reported zero perimeter cells. The [combined six-station archive](../target/validation/regional-native-combined-archive-t900-20261118.json) reproduced four PGA and two PGV cells, with exact values, quality and contributing stations on the 16 common grid cells at T+900 s. The [adaptive event footprint](design/2026-11-18-native-ui-and-map-review.md#earthquake-specific-model-coverage) at local `ca56404` follows the BA08 source domain and preserves pinned replay grids. The [Ogasawara stress test](evidence/reports/2026-11-18-ogasawara-map-stress.md) verified 645 waveform records. The native replay at local `88daa825` now maps all 2,281 JMA station intensities with inspection and rewind.
- The graticule change has four verified [native fit, pan and zoom captures](../target/validation/pr212-graticule-native-readiness-20261118.json) for `584d5fa`.
  Its [standalone aggregate](../target/validation/pr212-graticule-merge-ci-584d5fa-20261118-execution.json)
  stopped on inherited `RUSTSEC-2026-0543`. The combined tree includes the chrono replacement,
  the newer map behavior and all three [graticule regressions](../target/validation/pr214-pr212-combined-focus-6a5cb92-20261118.log).
- The [publishing boundary](policies/PUBLISHING.md) remains private.

## Scientific dependencies and limits

| Item | Current recorded state |
| --- | --- |
| Matrix | The [local review](../target/validation/shakemon-combined-integration-review-3310d91-20261119.json) moves SC-CR-08 and SC-AP-05 to partial. The latest merged assessment at `0d68959` remains 20 implemented, 59 partial and 17 unimplemented. |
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

[Hosted PR run 588](../target/validation/pr217-hosted588-refusal-20261119.json) and [main run 589](https://github.com/wellivea1/seismic-code/actions/runs/44465521073) started zero jobs because of the GitHub payment or spending-limit restriction also seen in [run 586](../target/validation/pr216-hosted586-refusal-20261118.json).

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

Published `3b93c13` [recovers the regional source after rolling saturation](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#recovery-from-rolling-source-saturation). The authored loopback resumed at the exact monotonic retry cut while both peers were quiet. The [retained parity audit](../target/validation/regional-source-deferral-parity-20261118.json) and separate [independent signed receiver](../target/validation/regional-source-deferral-signed-3b93c13-20261118.log) passed.

Local `223fc61` [corrected waveform health exposure](../target/validation/assembled-health-replay-223fc61-20261118.json), with independent agreement on 16,232 channel windows. Local `bde1e88` adds response-qualified displacement startup. The [full retained comparison](../target/validation/qualified-displacement-startup-replay-bde1e88-20261118.json) verifies 787,000 eligible samples and all 5,750 original products at the same impulse limits and health exclusions. The [sealed native prefix](../target/validation/qualified-displacement-source-prefix-bde1e88-20261118.json) confirms 80 DJJ reference P samples and 103 at the original source publication, including 54 within the external P window. The other three source-assigned stations supply zero. The [integrated aggregate](../target/validation/qualified-displacement-ci-bde1e88-20261118-execution.json) passed. [Short outlier controls](../target/validation/causal-short-outlier-controls-20261118.json) refused clearing exclusions from waveform shape. Local `9ad9d32` keeps [unconfirmed short samples outside the peak](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#short-outlier-controls-and-pending-displacement-samples). The [retained check](../target/validation/displacement-pending-tail-replay-9ad9d32-20261118.json) verified the corrected peak and all original products. The [guard aggregate](../target/validation/displacement-pending-tail-ci-9ad9d32-20261118-execution.json) passed. Local `f5979e3` verifies [130,200 samples](../target/validation/prepared-live-displacement-bit-reference-f5979e3-20261118.json) over six local socket stations and [266 independent signed policy cuts](../target/validation/prepared-live-displacement-signed-f5979e3-20261118.json). The [bounds](../target/validation/prepared-live-displacement-capacity-f5979e3-20261118.json) have 2.727 seconds of preparation headroom and 250,342 stored-data bytes. The [aggregate](../target/validation/prepared-live-displacement-ci-f5979e3-20261118-execution.json) passed.

Published `141ff2b` follows a signed regional retirement into a distinct successor authority. The retained 210-second loopback restored all six frontiers after an actual producer kill. It captured 1,134 original packets and authenticated 126 predecessor cuts, retirement cut 127 and all 127 successor cuts. After recovery, 563 packets were delivered and 18 were withheld against uncertain prior outcomes. Independent reconstruction matched 1,732 displacement vectors. The 2,611 Rust and 410 Python checks passed on the exact tree. GitHub billing prevented hosted jobs from starting. The completion audit remains at 20 of 96 implemented and zero invalid or stale rows. The fixed 4,805-input replay reproduced all 235 detection and 45 pick payloads. The exact DJJ frame had detector input, and its closest same-channel P-time pick remains indeterminate. [Retained restart and science](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#linked-policy-and-native-checkpoint-across-six-stations) · [Exact aggregate](../target/validation/signed-regional-successor-aggregate-f191ee8-20261119-execution.json) · [Completion audit](../target/validation/signed-regional-successor-completion-f191ee8-20261119.json) · [Current exact-channel replay](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#fixed-native-replay-on-the-linked-handoff-tree)

[PR #238](https://github.com/wellivea1/seismic-code/pull/238) merged at `016a4d0` and continues the regional decision ledger through a guarded writer transfer. The authored six-station run authenticated 734 cuts from 1,956 originals and reproduced 641 ledger commits. The exact Windows aggregate passed 2,625 Rust and 410 Python tests. GitHub billing refused 24 hosted jobs before any steps. The merged audit reports 20 of 96 implemented, zero invalid or stale, and `software_complete=false`. [Merge receipt](../target/validation/pr238-merged-main-20261119.json) · [Exact aggregate](../target/validation/observed-ledger-continuation-ci-9a74516-20261119-execution.json) · [Merged audit](../target/validation/observed-ledger-continuation-completion-016a4d0-20261119.json)

The retained repeat verified 1,317 originals per route before both hit the 200-second capture boundary and reported post-write capacity-probe failure. Stopped replay matched 994 cuts, 834 commits and two ledger continuations. The retained result isolates the diagnostic to the capture deadline boundary. [Retained duration finding](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#retained-capture-deadline-diagnostic)

[PR #239](https://github.com/wellivea1/seismic-code/pull/239) merged at `f8a180d` and separates the run deadline from a storage fault. Eighty-nine focused tests and strict Clippy passed. The unpaced two-route check verified all 3,396 packets with zero probe failures, and an independent receiver authenticated 829 cuts across one rollover. Stopped replay matched 700 commits and 595 explicit omissions. A separate paced control verified 3,666 packets and recorded two rollovers. Its source lane reported a deadline refusal. Its independent receiver authenticated all 1,233 cuts and stopped replay matched 978 commits. The 100 ms clock control matched the same input exactly. Its source closed normally, and direct motion expired its last admitted PGA and PGV at a missed publication lease. Observed policy recorded upstream loss and stopped replay refused the unaccounted grid history. Exact-revision CI passed 2,626 Rust and 410 Python tests. The merged audit remains at 20 of 96 implemented and zero invalid or stale rows. The fixed retained replay matched 235 detections and 45 pick payloads. This retained failure anchors the matched recovery control. [Capture and policy evidence](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#capture-deadline-classification-and-observed-policy-pressure) · [Exact aggregate](../target/validation/capture-probe-run-deadline-ci-2a06f16-20261119-execution.json) · [Hosted billing refusal](../target/validation/capture-deadline-hosted-44611826417-20261119.json) · [Merged audit](../target/validation/capture-deadline-completion-f8a180d-20261119.json)

[PR #240](https://github.com/wellivea1/seismic-code/pull/240) merged at `0c7f079` and recovers the direct-motion lease boundary. The matched 3,666-packet authored trial withheld the same late projection at 71.750 s, expired the two admitted grids and published fresh PGA and PGV revisions from six original station inputs. Direct motion processed all 1,232 batches and source closed normally. Stopped replay matched 1,245 cuts, 985 commits and two rollovers. It accounted for 272 omitted policy inputs. A separate receiver authenticated every cut and fresh-session recovery. It withheld an issue on the first recovered grid and authenticated an authored issue after later support. A separate retained waveform run verified 4,805 originals through eight grants and authenticated 1,157 cuts. Its stopped replay matched every cut and all 1,155 grid inputs. The exact Windows aggregate passed 2,628 Rust and 410 Python tests. The audit remains at 20 of 96 implemented with zero invalid or stale rows. [Matched recovery](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#recovery-at-a-missed-direct-motion-publication-lease) · [Exact aggregate](../target/validation/regional-motion-lease-ci-c7a939f-20261119-execution.json) · [Hosted refusal](../target/validation/regional-motion-lease-hosted-44618259207-20261119.json) · [Merged audit](../target/validation/regional-motion-lease-completion-0c7f079-20261119.json)

[PR #241](https://github.com/wellivea1/seismic-code/pull/241) merged at `0efb146` with the tested tree. The two-interval development comparison replayed 9,742 originals with 413 primary crossings and 94 picks. It added seven opt-in S picks and measured bounded recovery after single-fit exhaustion. The classified-only control formed one tentative source and two revisions using up to five stations. Poor azimuthal support withheld point geometry. The exact Windows aggregate passed 2,630 Rust and 410 Python tests. GitHub billing refused all 24 hosted jobs before any steps. The exact-tree audit remains at 20 of 96 implemented and zero invalid or stale rows. [Comparison report](evidence/reports/2026-11-19-native-development-event-and-unmatched-exposure.md) · [Merge receipt](../target/validation/native-held-trigger-control-20261119/pr241-merged-main.json) · [Exact-tree audit](../target/validation/native-held-trigger-control-20261119/completion-exact-tree-0efb146.json)

The retained host-clock audit linked 1,154 exact PGA grids to signed site assessments. All 11,811 available station bindings exceeded the 600-second age limit because sample UTC remained in 2017 and service UTC was in 2026. Quiet provider-fed shadow still requires documented permissions, qualified clocks and signed receipt on a separate approved host. [Grid and age audit](../target/validation/regional-motion-lease-retained-age-audit-20261119.json) · [Planning advisory](../target/validation/live-alerting-gemini-4-neon-0efb146-20261119-review.md)

[Draft PR #242](https://github.com/wellivea1/seismic-code/pull/242) removed cumulative snapshot retention from the recorded relay. An independently checked 800-delivery historical-clock control exceeded the original relay's memory cap. A separate receiver authenticated all 522 cuts on the candidate and recovered the final snapshot. The exact Windows aggregate is running. GitHub billing refused all 24 hosted jobs before any steps. Both full historical-clock controls stopped at the separate writer file limit. Verify the exact aggregate before readiness, then address full-run journal storage. [Control and signed receipt](evidence/reports/2026-11-17-recorded-native-physical-triplets.md#signed-recorded-policy-after-cumulative-memory-saturation)
