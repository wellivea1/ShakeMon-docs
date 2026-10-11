# Project status — 2026-10-11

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
Classes/levels/hysteresis are explicit; calibrated policy, polygon expansion,
full target custody, durable delivery and operational qualification remain open.
Private-site inspection now references each source/direct native cell with
original identity, centre, basis, age, expiry and explicit withholding. Compatible
natural Mw, regional selection, measured site response, calibrated fusion and total uncertainty remain open. M1 remains incomplete: the two
coincident DJJ/PASC/GSC windows have three stations, below the four-station minimum.
Audit/ledger/host/registration expansion stays frozen except defects or consumers.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 47 partial / 29 not implemented / 1 superseded; zero invalid/stale |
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
Latest source: 0caad04be9e4f4de71df9c58dc9ac1d1da003f01;
tree 3704aa8db04d63634d2946ec91bc253aa44d879a.

- M3 focused kernel, lifecycle, original-input wire/hash, service reconnect/rewind,
  reader/accessibility, natural consumed-path and strict Clippy checks pass.
  The [compact engineering receipt](evidence/reports/2026-10-11-site-policy-development-integration.json)
  retains eight independent normal-tail cases, exact JSON float decoding and
  52 natural fields / 1,128 policy points (352 supported / 776 unavailable).
  Source-positive policy cases remain authored; no threshold selection or
  qualified probability/physical-warning-time claim follows.
- Full `cargo xtask ci` at `0caad04` passed with terminal exit 0: 2,124 Rust tests / 11 default opt-in skips, one doctest, 406 locked Python tests / one deselected, 23 legacy / 30 current libmseed cases and 43,785 parser smoke cases. Workspace/fuzz strict Clippy, Rustdoc, dependency and repository checks pass on Windows x86_64 MSVC / Rust 1.97.0 with one worker. The receipt retains the initial disk failure, package-scoped cache cleanup and fuzz-lock repair.
- Backend nominal-site references use original inputs through shared Rust
  operators, with separate source/direct bases, exact site/parent-set joining,
  raw hashes, leases, known scatter and unknown total uncertainty. Location
  radius/elevation are excluded from conditional surface references; qualified
  impact remains unavailable. Retry, edit, rewind, reconnect, privacy deletion,
  input capacity, message pressure and accessibility withholding pass. The
  [compact engineering record](evidence/reports/2026-10-10-nominal-site-motion-development-integration.md)
  retains 52 natural fields / 1,128 point checks: 352 supported, 776 unavailable,
  unchanged inputs, exact support/winner/age/clipping and independent scalar
  differences at rounding level. Compatible natural Mw and four-station natural
  sources remain absent. No selection or qualified impact/latency claim.
- Native-cell inspection remains alongside point references, preserving separate
  original grids and cells. Earlier
  [native-cell receipt](../target/validation/site-field-references-validation-20261010.json)
  retains its own focused candidate/evidence scope unchanged.
- Source reference conformance retains 440 pinned primary USGS cases and 161
  independent Python vectors. Component-aware source MMI adds 12 primary USGS
  expectations and 180 independent vectors across PGA/PGV, explicit rupture
  distance/floor and MMI clipping. Original complete prediction payloads/hashes,
  separate bases, source leases/revisions, unknown total uncertainty, unavailable
  native ML/withdrawal, reader refusal and native-cell client inspection pass.
  Input-model/component ln scatter and GMICE MMI scatter remain separate.
  This is engineering conformance, not regional selection or natural accuracy.
- One retained natural negative diagnostic admits two phase references and
  refuses 475 for metadata support; one station is below the four-station
  minimum. Under unchanged fitting rules it emits zero sources/predictions/MMI.
  Historical/modeled availability only; no new acquisition, tuning, natural Mw
  coverage or captured/prospective accuracy/latency claim.
  [Compact receipt](../target/validation/source-intensity-validation-20261010.json)
  pins reference/input/check identities and the full aggregate result. Earlier
  [source-prediction receipt](../target/validation/source-prediction-validation-20261010.json)
  preserves the previous failed aggregate attempt and repairs unchanged.
- Earlier [direct-motion integration](evidence/reports/2026-10-10-direct-observed-motion-development-integration.md)
  retains 6,008 field records / 96,128 cells / 17,996 original-input hash checks
  with zero numerical difference; 5,436 frames / 68 candidates / 19 picks and zero
  sources. [Local-magnitude conformance](../target/validation/local-magnitude-natural-20261010/validation.json)
  retains 445,308 independent checks over 148,436 WA vectors, max difference
  5.2042e-18 m. [MMI receipt](../target/validation/station-mmi-natural-20261010/validation.json)
  retains separate PGA/PGV conversion bases. No source/magnitude accuracy claim.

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

Advance M4 with one bounded local signed decision-distribution/reconstruction
consumer, preserving ordered revisions, cancellation/expiry and reconnect in an
explicit development namespace. External delivery and protective action remain
disabled; compatible natural Mw, four-station sources, S2 and all 96 criteria remain open.
