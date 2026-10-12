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
M5 connects default-off finite station processing through the background live-shadow
backend and console. Original candidates/picks, independent station PGA/PGV and
authored local direct grids retain native revisions, input/configuration hashes,
support and failure counts. Direct /2 separates numerical evaluation from actual
completion; the earliest original input lease bounds monotonic expiry. Original
bodies survive loss/failure/completion withdrawal and new episodes after recovery.
Health /3 retains /1–2 readers. Bounded native history reserves withdrawals;
comparison and computation limits refuse work explicitly. The console withholds
disconnected or display-expired grids without changing scientific revisions.
Capture/failure publication survives UI closure; replay/reconstruction authority
is refused. Source integration, live saved-site/policy clocks, wider loss/continuity
and qualification remain open. Spread-out DJJ arrivals yield no supported frames
under the unchanged 250 ms deadline; backlog checks establish no live coverage.
Private-site inspection now references each source/direct native cell with
original identity, centre, basis, age, expiry and explicit withholding. Compatible
natural Mw, regional selection, measured site response, calibrated fusion and total uncertainty remain open. M1 remains incomplete: the two
coincident DJJ/PASC/GSC windows have three stations, below the four-station minimum.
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
Latest source: 4924e9be5981c7f740c349a8df3bb28675a5ec37; tree 34538715ef289a453121cd3e66e18bed698c19e5.

- Full `cargo xtask ci` on `4924e9b` passed with terminal exit 0:
  2,183 Rust tests / 15 default opt-in skips, one doctest,
  406 locked Python tests / 1 deselected, workspace/fuzz strict
  Clippy, Rustdoc, dependency/license and repository checks; original libmseed and
  parser smoke checks. Windows x86_64 MSVC / Rust 1.97.0, one worker;
  no new hosted result is claimed. Doctests now share the all-features test/docs
  set; no tests were removed and no speed improvement is claimed.
- Live direct grids: 43 focused tests and strict Clippy pass. Four retained
  raw-to-native prefixes preserve all original motion bodies and repeat exactly;
  their batched latest cuts remain unsupported. Four original-native-revision
  component checks independently match 3,808 cells / 2,428 populated
  cells against CPython haversine/power calculations (maximum relative error
  0). All final fields withdraw original bodies. These are retained
  development samples under authored clocks, not timely live coverage or latency.
  [Compact validation](../target/validation/live-nowcast-validation-20261012.json)
  pins terminal logs, literal configurations, input/result identities and limits.
- [Upstream motion evidence](../target/validation/live-motion-validation-20261012.json)
  retains 375 records, 476 windows / 453 supported upstream frames, 480 native
  envelopes and 16 input-file hash entries. Two quiet contexts match 289 complete
  frozen SciPy-checked measurements / 1,445 peaks; onset consumed identities differ,
  so numerical equivalence remains insufficient there. No kernel was changed.
- Earlier [reconstruction](../target/validation/replay-reconstruction-natural-integrity-20261011.json),
  [saved-site](../target/validation/post-event-site-validation-20261011.json) and
  [source negative diagnostic](../target/validation/source-intensity-validation-20261010.json)
  retain original products/policy cuts, recovery, privacy and evidence limits.
  Compatible natural Mw, calibration and warning latency remain open.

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

Connect existing bounded source association/location to the finite live-shadow
backend using authored positive and retained negative checks. Preserve unselected
picks, original identities and source/alert state separation. The 96-criterion
campaign continues; warnings/protective action remain disabled.
