# Project status — 2026-10-13

## Current goal and milestone

Maintainer-authorized campaign: experimental software completion against all
96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md) owns stable M1–M7 acceptance;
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
is exact /5: 100-to-50 Hz, 0.5–20 Hz, admitted response families/units, canonical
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

Latest increment: codex/shared-console-projection; [draft PR #186](https://github.com/wellivea1/seismic-code/pull/186), integrating Sites #175 with backend review repairs #177–#185; source b194bf62f3f91145c6aefcf9ec4cc6749e07220e; tree df609a61de13e68cf10467f4d0e086d1c878bd34.
Sites remains [ready PR #175](https://github.com/wellivea1/seismic-code/pull/175) at 720638486c1b0af773fee91763157096bf675bf4, tree 12b28caa3cfa06b8c01b4580f2182006dc6073f2.

- Integrated checks on `b194bf6`; [integrated UI validation](../target/validation/review176-r5-shared-validation-20261013.json) bind source/tree: 2270 Rust passes / 18 opt-in skips and passed Clippy/docs/dependencies; Python gate rerun passes with pinned 3.14.7.
  2270 Rust passes / 18 opt-in skips; 406 Python passes / 1 deselected; strict workspace/fuzz Clippy, doctest, Rustdoc, dependency/license and repository checks. One worker, Windows MSVC/Rust 1.97.
  Aggregate exited 1 at Python setup after an incorrect 3.12 override; corrected Python gate passes. Fresh uninterrupted aggregate remains required before readiness.
  Shared immutable views and cached projection retain idle/future lease boundaries and reconnect withholding; 512 populated unchanged handoff/projection frames allocate zero bytes.
  Three actual native map/held-cell/raw-waveform frames reviewed; debug native p95 18.6 ms exceeds the 8 ms target. Release, interaction and contended-publisher qualification remain open.
- [Sites UI validation](../target/validation/sites-screenshot-validation-v2-20261012.json): 360 passes / 5 opt-in skips; strict Clippy/build pass.
  Ten actual Windows frames use unchanged authored site-registry bytes; map detail remains below the fold.
  Catalogue/long-value regressions fail before/fix after; changing sites resets Details.
  Verified Opus 5.5 Max advice applied; full aggregate passed at this head; review #176 remediation is separate.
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
  Preparation still dominates lifetime process peak (~4.63 GiB); instrumented request phase took ~30 to ~61 seconds. Complete-state preflight cost, whole-application qualification, R5–R6 and integrated aggregate remain open.
- Earlier [live source](../target/validation/live-source-validation-20261012.json),
  [direct-grid](../target/validation/live-nowcast-validation-20261012.json),
  [motion](../target/validation/live-motion-validation-20261012.json) and
  [private reconstruction](../target/validation/replay-reconstruction-natural-integrity-20261011.json)
  retain original clocks, natural checks, reference limits and failures; compatible natural Mw,
  calibrated impacts/uncertainty and warning latency remain open.

Last inspected hosted [run 38354408031](https://github.com/wellivea1/seismic-code/actions/runs/38354408031)
refused all 24 jobs before steps for billing on UI head b194bf6. No deliberate
retry; SC-QG-04 stays partial pending owner correction and platform/coverage evidence.
Both repositories remain private; #174 is merged; Sites is ready #175; review repairs #177–#186 are draft.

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

[Review #176 R6](https://github.com/wellivea1/seismic-code/issues/176): make session/recovery/viewport admission survive a full queue, coalesce obsolete viewports and protect controls.
Use queue-saturation and partial-admission checks with explicit queued/acknowledged/failed outcomes. Preserve lease-driven projection and the integrated Sites UI.
R4 preflight cost, UI performance/interaction qualification and all-96 software completion remain open.
