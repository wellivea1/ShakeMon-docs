# Project status — 2026-10-12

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
M3 now has opt-in observed-motion and conditional source-model probability /
nominal-arrival profiles through existing volatile replay decision records and
the saved-site timeline; [ADR-0100](decisions/0100-development-site-policy-replay-previews.md).
Classes/levels/hysteresis are explicit. Bounded original evaluation bodies now
survive later scores/restart and appear with original site revision and clocks.
Calibrated policy, full geometry custody, polygon expansion and delivery remain open.
M4 authenticates original local /3 messages through the daemon and pinned console;
[ADR-0101](decisions/0101-development-signed-local-state-messages.md). Fresh
challenges, ordering, duplicate suppression, bounded freshness, queued admission
and coherent reconnect preserve products and scientific clocks. Keys/host UTC
remain unqualified. Explicit private replay reconstruction now re-verifies inputs
and software, retains science/policy state, and resumes paused at a fresh transport
epoch; [ADR-0102](decisions/0102-development-private-replay-reconstruction.md).
Separate final station and saved-site reviews retain original peaks, native
source/direct/MMI tracks, support, site snapshots and a frozen policy cut.
The client withholds changed-site/missing-body comparisons. Finalized DSP/JMA,
complete natural outcomes, calibrated impacts, trust and external adapters remain open.
M5 connects default-off finite station processing through the background service
and console: original picks, independent station motion, authored direct grids
and bounded source hypotheses/location/conditional arrivals retain separate
identities. Source /3 and health /4 add actual compute/publication clocks and
monotonic leases, preserving older readers. Literal configuration and original
pick/candidate/metadata identities are retained. Reserved native history supports
original-body capture-failure withdrawal without a worker lock. Client display
leases withhold disconnected/stale fields without changing native bodies; a
backwards UTC jump cannot prevent monotonic source expiry. Replay/reconstruction
authority is refused. Live magnitude/prediction/policy children, saved-site clocks,
representative continuity and qualification remain open. The fixed 250 ms DJJ
negative diagnostic remains; backlog checks establish no timely live coverage.
Private sites inspect original source/direct cells with basis, age and withholding.
Compatible natural Mw, regional selection, measured site response and calibrated
fusion/uncertainty remain open. M1 is incomplete: retained coincident contexts have
three stations, below the unchanged four-station minimum.
Audit/ledger/host/registration expansion stays frozen except defects or consumers.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 52 partial / 24 not implemented / 1 superseded; zero invalid/stale |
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

Source branch: codex/steim-initial-difference; [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174).
Latest source: 2f40662a5aef1feccafd5324f6a765036354f70d; tree 58c39b07434ecdd752a02c633df0c8d39193278b.

- Full `cargo xtask ci` on `2f40662` passed with terminal exit 0;
  [compact validation](../target/validation/live-source-validation-20261012.json)
  pins exact source/tree, raw logs, terminal summaries and retained configurations.
  Windows x86_64 MSVC / Rust 1.97.0, one worker; no new hosted result.
- Live source: 51 focused tests and strict package/consumer Clippy pass. Actual
  authored six-station input produces original unselected S/explicit assumed-P
  hypotheses, sources and arrivals with exact repeats. Tampered hash/phase/clock,
  invented coverage and altered arrivals refuse atomically. Monotonic expiry
  survives backwards UTC; capture failure survives a held worker lock and bounded
  history reserves original withdrawals. These are engineering checks.
- Four retained raw-to-native prefixes / 375 records preserve 480 original motion
  envelopes and repeat exactly. Exact epochs are registered; no source is born
  under insufficient station support. Authored backlogged clocks qualify no live
  coverage, picking accuracy, calibrated location or latency.
- [Direct-grid validation](../target/validation/live-nowcast-validation-20261012.json)
  retains 3,808 independently checked cells / 2,428 populated (maximum relative
  error 0), unsupported batched latest cuts and original withdrawals.
- [Motion validation](../target/validation/live-motion-validation-20261012.json)
  retains 476 windows / 453 supported frames and 16 input hashes. Quiet contexts
  match 289 frozen SciPy-checked measurements / 1,445 peaks; onset consumed
  identities differ, so equivalence remains insufficient there. No kernel changed.
- Earlier [reconstruction](../target/validation/replay-reconstruction-natural-integrity-20261011.json),
  [saved-site](../target/validation/post-event-site-validation-20261011.json) and
  [source negative diagnostic](../target/validation/source-intensity-validation-20261010.json)
  retain original policy cuts, recovery, privacy and evidence limits. Compatible
  natural Mw, calibration and warning latency remain open.

Last inspected hosted [run 38002201769](https://github.com/wellivea1/seismic-code/actions/runs/38002201769)
refused all 24 jobs before steps due to account payment/spending limits. No new
hosted result is claimed or repeated billing retry made. SC-QG-04 remains partial;
owner correction and current platform/coverage evidence remain required.
Both repositories remain private; PR remains draft.
## External dependencies and standing lanes

- Human labels, sampling uncertainty and continuous exposure gate S2 selection /
  calibration. Labelled development integration continues independently.
- RT0 remains no-go pending [independent review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md),
  [host/clock remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  and activation. No new host mutation or live run occurred.
- Last EPOS-France capture: September 8, three records / 1,560 bytes, one metadata
  snapshot and three receipts. Trusted age/complete exposure remain unqualified;
  standing health is absent and no active handle is established.
- EPOS-France: CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
  SCEDC inputs remain private development data under recorded terms. No new
  acquisition, redistribution or delivery authority follows from this work.
- H1 testing remains available. External warnings/notifications and protective
  action remain disabled pending applicable gates.

## One next bounded action

Connect existing nominal saved-site source/arrival references to finite live
source revisions with explicit clock and display-lease withholding. Keep policy,
warning delivery and protective action disabled; the 96-criterion campaign remains
incomplete and scientific/operational gates remain unchanged.
