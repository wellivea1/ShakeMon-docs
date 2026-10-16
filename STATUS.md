# Project status â€” 2026-10-15

## Current goal and milestone

Maintainer-authorized campaign: experimental software completion against all
96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md) owns stable M1â€“M7 acceptance;
software completion and operational qualification remain separate. The
[Opus 5.5 Max consultation](evidence/reports/2026-10-09-implementation-architecture-consultation.md)
prioritizes actual consumers, focused increments and milestone validation.
M1/D1/D2 has external/system development association, fixed-depth sources and
conditional arrivals through backend/client; [ADR-0095](decisions/0095-development-historical-source-estimates.md).
Independent finite-window station motion, MMI and original-scale local ML use
[ADR-0096](decisions/0096-independent-development-station-motion.md),
[ADR-0097](decisions/0097-finite-window-development-station-mmi.md) and
[ADR-0098](decisions/0098-causal-development-local-magnitude.md).
M2 now has separate bounded direct-motion envelopes and opt-in original BA08
source reference children through native-grid client maps/inspection, plus opt-in
component-aware conditional source MMI, backend nominal-site references and a named
submitted-amplitude maximum through the saved-site consumer. [ADR-0099](decisions/0099-development-submitted-motion-maximum.md)
retains original bases and conflicts; no posterior or physical-shaking bound. The
[reference basis](planning/13-reference-models-and-test-vectors.md#development-source-prediction-reference)
requires full Mw, explicit point-rupture distance and labelled uniform Vs30.
Native ML is retained and cannot supply Mw; total uncertainty remains unknown.
M3 has original-track opt-in replay policy profiles, hysteresis and recorded
saved-site timelines; [ADR-0100](decisions/0100-development-site-policy-replay-previews.md).
Original evaluation bodies/site revisions survive later scores and restart.
Calibration, geometry custody, polygon expansion and delivery remain open.
M4 signs ordered bounded-fresh local /3 messages with development keys;
[ADR-0101](decisions/0101-development-signed-local-state-messages.md).
Private reconstruction re-verifies inputs/software and resumes paused at a fresh
transport epoch; [ADR-0102](decisions/0102-development-private-replay-reconstruction.md).
Separate final station/site reviews retain original peaks, native tracks and
policy cuts; changed-site/missing-body comparisons are withheld. Finalized
DSP/JMA, natural outcomes, trust and external adapters remain open.
M5 connects default-off finite station processing through the background service
and console: original picks, independent station motion, authored direct grids
and bounded source hypotheses/location/conditional arrivals retain separate
identities. Source /3 and health /4 add actual compute/publication clocks and
monotonic leases, preserving older readers. Literal configuration and original
pick/candidate/metadata identities are retained. Reserved native history supports
original-body capture-failure withdrawal without a worker lock. Client display
leases withhold disconnected/stale fields without changing native bodies; a
backwards UTC jump cannot prevent monotonic source expiry. Replay/reconstruction
authority is refused. Saved-site nominal P/S now uses the actual saved surface
point, original source/arrival hashes and minimum parent live lease. Live
magnitude/prediction, motion-site/policy clocks, continuity and qualification
remain open. Fixed 250 ms DJJ failure remains; backlog establishes no timely live coverage.
Private sites inspect original source/direct cells with basis, age and withholding.
Compatible natural Mw, regional selection, measured site response and calibrated
fusion/uncertainty remain open. M1 is incomplete: retained coincident contexts have
three stations, below the unchanged four-station minimum.
Native UI integration follows the maintainer-selected clear selection plus compact
panels; [UI direction and concepts](planning/14-native-console-ui-design-specification.md#142-current-integration-direction-and-consultation).
Sites has focused tabs and private Details; live inspection has no countdown,
idle lease expiry schedules repaint, and source stars differ from site diamonds.
Original motion windows now have neutral map markers and shared ID selection;
compact track counts preserve default clock/loss/failure states and folded details.
Motion-only extents use original positions and presentation padding. Explicit native
field/cell selection preserves original grids, values and withholding. Three actual
Windows map/Sites screenshots were reviewed and layout defects fixed; broader views/AT remain open.
Audit/ledger/host/registration expansion stays frozen except defects or consumers.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 19 implemented / 53 partial / 24 not implemented / 1 superseded; SC-RA-05 reopened by review #176; zero invalid/stale |
| Historical playback | Backend, raw waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Detection/picking | Unselected; original physical census: 284 candidates / 52 unreviewed picks, 19 S / 33 indeterminate / zero P |
| Association/location | Development multi-hypothesis fixed-depth constant-velocity fit; regional calibration absent |
| Motion/intensity | Independent development-band PGA/PGV, causal MMI and direct envelope; unknown total uncertainty/clock accuracy |
| Magnitude | Original causal development waveform ML; calibration/distribution/saturation open |
| Source prediction / intensity | Named original BA08 PGA/PGV/selected PSA plus separate component-aware conditional MMI; current ML unavailable to model |
| Policy preview / public alerts / protective action | Opt-in original-track replay profiles and recorded timeline / disabled / disabled |
| Software complete / operationally qualified | false / false |

[Count Gate A](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
is native 100 Hz vertical counts, /3 prehistory and seven exact GSC/PASC/DJJ
profiles. [Physical Gate A](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md)
is exact /5: 100-to-50 Hz, 0.5â€“20 Hz, admitted response families/units, canonical
Z/N/E and Windows MSVC. Identity, epochs, causality, source time, validity,
product/state and rollback pass only in that scope; no other input or warning
qualification follows. Source-clock accuracy remains unknown.
The [physical census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md)
and [inspection packet](evidence/reports/2026-10-09-physical-candidate-inspection-packet.md)
retain unreviewed products; human/adjudicated/blinded/independent labels are absent.
Four original fifteen-minute floors pass. The natural-gap diagnostic still fails
30,000 with 14,650 remaining; original masks, PASC exclusions and phase barriers
remain. No threshold selection, calibrated coverage, false-pick rate, qualified
H2, protected/prospective evidence or warning-latency claim follows.

## Source and last recorded checks

Latest increment: codex/compact-replay-schedule; [draft PR #194](https://github.com/wellivea1/seismic-code/pull/194), bounded lossless replay retention; source 3333585fcfcf1a1b4e287d10f1bb83006c5fce24; tree 8dd148f31f5572bc6eef882d9faa6bddc0215be3.
Sites remains [ready PR #175](https://github.com/wellivea1/seismic-code/pull/175) at 720638486c1b0af773fee91763157096bf675bf4, tree 12b28caa3cfa06b8c01b4580f2182006dc6073f2.

- Full `cargo xtask ci` passes on `2a63b0f`; [integrated validation](../target/validation/prepared-schedule-move-integrated-validation-20261015.json) binds the clean source/tree and terminal result.
  2302 Rust passes / 19 opt-in skips; 406 Python passes / 1 deselected; workspace/fuzz strict Clippy, formatting, doctest, Rustdoc, dependency/license, reference and repository checks. One worker; pinned Python 3.14.7.
  [Cached-capacity validation](../target/validation/review176-r4-cache-validation-20261013.json) retains its earlier full pass and matched retained-input probes. Cached envelope sizes reuse journal validation and maintain prospective totals. 45 focused checks cover exact JSON size, revisions/retries, imports, terminals, aborts, overflow and whole-cut retirement; limits and readers are unchanged.
  Matched 120-request / 9-channel / 8192-point / 600-second probe: handler elapsed 55.909 to 26.026 s; capacity guard 29.785 s to 1.741 ms. All retained-byte observations match; retained allocation unchanged. Scoped instrumented component evidence, excluding preparation/transport/rendering.
  [Keyboard/native recovery](../target/validation/keyboard-native-validation-20261015.json): both accidental Play/Pause regressions fail before/fix after; 189 console passes / 6 skips, strict Clippy/release build. Nine actual PNGs reviewed: six focus states, unchanged ordinary map, original field during IPC loss and unavailable held arrival after a new service reconnect. Active 300-frame CPU p95 6.94 / max 9.53 ms fails the 8 ms maximum in this run; earlier scoped passes remain unchanged. The [aggregate](../target/validation/keyboard-integrated-validation-20261015.json) passed 2298 Rust tests / 18 skips, then failed the rustls advisory gate; Python was not reached. The separate security patch below addresses that dependency gate.
- [Sites UI validation](../target/validation/sites-screenshot-validation-v2-20261012.json): 360 passes / 5 opt-in skips, strict Clippy/build and the historical aggregate pass; ten native frames reviewed, catalogue/long-value regressions and private Details checked, verified Opus advice applied.
- [Replay clock cache](../target/validation/replay-clock-cache-validation-20261015.json): before/fix regression removes 50 decodes / 75.9 MB cumulative allocations from unchanged clock updates; both replay modes now reuse with zero allocations. Live expiry, reconnect and identity invalidation pass. 192 console checks / 6 skips, strict Clippy and release build pass; two actual PNGs inspected, settled map pixel-identical. One fresh 300-frame active CPU run records p95 3.53 / max 7.21 ms; stationary max 5.17 ms. Earlier 9.53 ms failure remains. Its clean c7d48ad aggregate and the latest integration pass.
- [Prepared schedule move](../target/validation/prepared-schedule-move-validation-20261015.json): the original 2773-product schedule and complete detection summary match on the same retained 900-second, 9-channel/3-station input. Assembly allocation peak falls from 2142.29 MB to 1.20 MB; test-process peak working set falls from 4.98 GB to 3.12 GB. Zero-allocation handoff regression, 518 consumer passes / 17 skips and strict backend/daemon/console Clippy pass. Its earlier scientific preparation still materializes ~2.14 GB of product trees; the subsequent cache below bounds retention after preparation. The clean 2a63b0f aggregate above passes.
- [Compact replay retention](../target/validation/compact-replay-validation-20261015.json): all 2773 original envelopes and the complete summary match. The 900-second retained input uses 109.7 MB of a separate 256 MiB schedule budget; each decoded body is capped at 16 MiB. Production preparation retains 137.8 MB of live allocation; final test-process working set is 192.7 MB, with an earlier 3.11 GB peak. Initial 64 MiB refusal and reconstruction timeout remain preserved; final codec passes six CI-profile checks, reconstruction at 54.9 s, and strict Clippy. Initial consumers pass 523 / 18 opt-in skips. Current clean 3333585 aggregate is running; no terminal pass or whole-application qualification is claimed.
- [TLS security patch](../target/validation/rustls-security-validation-20261015.json): root/fuzz lockfiles pin upstream rustls 0.23.46; all other package versions/features/trust policy remain. Both advisory graphs and strict consumer Clippy pass; 401 ingestion/tooling checks / 1 skip include real loopback TLS and certificate/hostname/trust refusals. No advisory exception is added; checks run early. The original failure and clean 7dd66de pass remain preserved.
- [Forward-release validation](../target/validation/review176-r1-validation-20261012.json): 496 consumer passes / 14 opt-in skips, strict Clippy and retained native-state comparison pass.
- [Backend motor validation](../target/validation/review176-r2-clock-validation-20261012.json): 501 passes / 14 opt-in skips; Clippy, retained timed comparison, daemon continuation and two paused native frames checked on 9bc; [ADR-0103](decisions/0103-backend-owned-monotonic-replay.md).
- [Execution-owner validation](../target/validation/review176-r2-owner-validation-20261012.json): 509 passes / 14 opt-in skips, strict Clippy and retained nine-channel comparison pass.
- [Preparation/activation validation](../target/validation/review176-r2-preparation-validation-20261012.json): 1,155 core/consumer passes / 14 opt-in skips, strict Clippy and retained nine-channel comparison pass.
- [Publication/forward-cut validation](../target/validation/review176-r3-publication-validation-20261013.json): 529 consumer passes / 14 opt-in skips, strict Clippy and retained nine-channel comparison pass.
- [Reset/control validation](../target/validation/review176-r3-transitions-validation-20261013.json): 537 consumer passes / 14 opt-in skips, strict Clippy, formatting and retained nine-channel comparison pass.
- [Persistent-site validation](../target/validation/review176-r3-sites-validation-20261013.json): 544 consumer passes / 14 opt-in skips, 27 focused passes, strict Clippy, formatting and retained nine-channel comparison pass.
- [Journal/receipt validation](../target/validation/review176-r4-retention-validation-20261013.json): 549 passes; default 64 MiB journals, 4 MiB metadata / 64 MiB general reply data and state-preserving fresh-epoch retry recovery checked.
- [Viewport retention validation](../target/validation/review176-r4-viewport-validation-20261013.json): 550 consumer passes / 15 opt-in skips, 27 focused passes, strict Clippy, formatting, dependency checks and retained nine-channel comparison pass.
  Separate 16 MiB / 16-response window; missed ephemeral cuts require complete snapshots. Matched 120-request probe: request-thread peak allocation growth 1.01 GiB to 157 MiB, retained growth 1,014 to 139 MiB.
  The earlier preparation peak (~4.63 GiB) and instrumented ~30 to ~61 second request-phase cost remain preserved; the newer ownership probe above lowers its paired process peak to 3.12 GB. Repeated complete-state byte scans are now removed with matched component evidence above; whole-application performance/interaction qualification remains open.
- Earlier [live source](../target/validation/live-source-validation-20261012.json),
  [direct-grid](../target/validation/live-nowcast-validation-20261012.json),
  [motion](../target/validation/live-motion-validation-20261012.json) and
  [private reconstruction](../target/validation/replay-reconstruction-natural-integrity-20261011.json)
  retain original clocks, natural checks, reference limits and failures; compatible natural Mw,
  calibrated impacts/uncertainty and warning latency remain open.

Last inspected hosted [run 38837315739](https://github.com/wellivea1/seismic-code/actions/runs/38837315739)
refused all 24 jobs before steps for billing on integrated head 2a63b0f. No deliberate
retry; SC-QG-04 stays partial pending owner correction and platform/coverage evidence.
Both repositories remain private; #174 is merged; Sites is ready #175; review repairs #177â€“#193 are draft.

## External dependencies and standing lanes

- Human labels, sampling uncertainty and continuous exposure gate S2 selection /
  calibration. Labelled development integration continues independently.
- RT0 remains no-go pending [independent review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md),
  [host/clock remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  and activation. No new host mutation or live run occurred.
- Last EPOS-France capture: September 8, three records / 1,560 bytes, one metadata
  snapshot and three receipts. Trusted age/complete exposure remain unqualified;
  standing health is absent; no active handle is established.
- EPOS-France: CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
  SCEDC inputs remain private development data under recorded terms. No new acquisition,
  redistribution or delivery authority follows from this work.
- H1 testing remains available. External warnings/notifications and protective
  action remain disabled pending applicable gates.

## One next bounded action

Finish the clean 3333585 aggregate and publish its terminal result before readiness. Then reduce the still-materialized scientific preparation peak through existing source/nowcast/post-event consumers, preserving exact native bodies and reader/activation boundaries. [Bounded compiler workers](../target/validation/build-worker-capacity-20261015.json) use two compilers with serial tests. Claude consultation hit its session usage limit; no new model review is claimed.
Native focus/loss/reconnect captures are reviewed; input-to-photon, devices/scales, whole-application RSS, independent assistive technology, preparation memory and all-96 completion remain open.
