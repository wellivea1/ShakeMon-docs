# Project status — 2026-10-10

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
source reference children through native-grid client maps/inspection. The
[reference basis](planning/13-reference-models-and-test-vectors.md#development-source-prediction-reference)
requires full Mw, explicit point-rupture distance and labelled uniform Vs30.
Native ML is retained and cannot supply Mw; total uncertainty remains unknown.
Source intensity/GMICE, compatible natural Mw, regional selection, measured site
response, fusion and calibration remain open. M1 remains incomplete: the two
coincident DJJ/PASC/GSC windows have three stations, below the four-station minimum.
Audit/ledger/host/registration expansion stays frozen except defects or consumers.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 44 partial / 32 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | Backend, raw waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Detection/picking | Unselected; original physical census: 284 candidates / 52 unreviewed picks, 19 S / 33 indeterminate / zero P |
| Association/location | Development multi-hypothesis fixed-depth constant-velocity fit; regional calibration absent |
| Motion/intensity | Independent development-band PGA/PGV, causal MMI and direct envelope; unknown total uncertainty/clock accuracy |
| Magnitude | Original causal development waveform ML; calibration/distribution/saturation open |
| Source prediction | Named original BA08 conditional PGA/PGV/selected PSA scenarios; current ML unavailable to model |
| Fusion/policy/public alerts/protective action | Absent as an authoritative end-to-end system |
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
Latest source: 8dd6d14668fe2e1580dee0a21c490f9e92fb462a;
tree 318cb1432d5b901636bf4928437a991c6019ca3e.

- The configured check set is covered by the aggregate attempt and focused
  repairs: 2,099 Rust tests / eight default opt-in skips, one doctest, 398 locked
  Python tests / one deselected, 23 legacy / 30 current libmseed cases, 43,785
  parser smoke cases, strict Clippy/Rustdoc, dependency and repository checks.
  Final client/renderer changes pass all 336 affected tests / one opt-in skip.
  Retained aggregate and final-client JUnit have zero failures/errors. Windows
  x86_64 MSVC / Rust 1.97.0; one worker.
- The aggregate command stopped at a stale link to the test-only scene builder.
  After repair, Rustdoc retries hit allocation failures; clean-directory
  isolation passed and the preserved shared documentation cache was rebuilt.
  Full original documentation scope then passed. No monolithic terminal-zero
  aggregate is claimed for this candidate; all remaining/final gates passed.
- Source reference conformance matches 440 pinned primary USGS cases and 161
  independent Python vectors across PGA/PGV/all 21 supported PSA periods and
  nonlinear branches. Original coefficient bits, native/SI units, scope refusal,
  unknown total uncertainty, actual parent-payload binding, revision/expiry,
  deterministic seek, native grids, product-specific previews and accessibility
  pass. This is engineering conformance, not model selection or natural accuracy.
- One retained natural negative diagnostic admits two phase references and
  refuses 475 for metadata support; one station is below the four-station
  minimum. It emits zero sources and prediction values under unchanged fitting
  rules. Historical/modeled availability only; no new acquisition or tuning.
  [Compact receipt](../target/validation/source-prediction-validation-20261010.json)
  retains exact identities, failures, repair results and checks.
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

Add opt-in source intensity from actual source-prediction PGA/PGV children using
explicit separate GMICE bases, original parent identities and unknown total
uncertainty; preserve unsupported outcomes and keep direct motion/fusion separate.
Compatible natural Mw, four-station natural sources, S2 and all 96 criteria remain.
