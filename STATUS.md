# Project status — 2026-10-10

## Current goal and milestone

Maintainer-authorized campaign: experimental software completion against all
96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md) owns stable M1–M7 acceptance;
software completion and operational qualification remain separate.
The [Opus 5.5 Max consultation](evidence/reports/2026-10-09-implementation-architecture-consultation.md)
prioritizes actual scientific consumers and milestone validation. M1/D1 has
external-phase association, fixed-depth sources and conditional arrivals through
backend/client; [ADR-0095](decisions/0095-development-historical-source-estimates.md)
owns development scope and unknown coverage. D2 has explicit compensated
/5 processing and schema-6 unselected system-onset association under a distinct
producer/authority. Independent finite-window station PGA/PGV now reaches the
backend/client under [ADR-0096](decisions/0096-independent-development-station-motion.md).
M2 has separate causal development MMI bases under
[ADR-0097](decisions/0097-finite-window-development-station-mmi.md), and opt-in
waveform local ML through actual source revisions and client inspection under
[ADR-0098](decisions/0098-causal-development-local-magnitude.md). Total uncertainty,
calibration, saturation and source prediction/fusion remain open. A bounded opt-in
source-independent spatial envelope now reaches actual backend revisions and client
maps/inspection; [engineering note](evidence/reports/2026-10-10-direct-observed-motion-development-integration.md).
Two fixed coincident DJJ/PASC/GSC development windows have run with exact
per-file StationXML provenance. Three stations remain below the four-station
fitter minimum; no source is inferred. Original phase assessments remain.
Audit/ledger/host/registration expansion stays frozen except concrete defects or
consuming features. Routine increments use focused checks; full aggregates run
at integrated feature/milestone delivery. M1 remains incomplete.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 42 partial / 34 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | Backend, raw waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Unselected; original physical census has 284 candidates / 52 unreviewed picks: 19 S, 33 indeterminate, zero P |
| Event/decision lifecycle | Persistent bookkeeping owners; separate development source assignments drive historical lifecycle products |
| External phases/source | STP/session /3, source /4, explicit processing /5 and distinct system-onset consumer /6 |
| Association/location | External/system development multi-hypothesis fixed-depth constant-velocity fit; regional calibration absent |
| Independent station motion/intensity | Development-band native/converted PGA/PGV /2 and opt-in causal MMI /1; unknown total uncertainty/clock accuracy |
| Magnitude | Opt-in causal development waveform ML; original scale and unknown uncertainty; no calibrated distribution |
| Prediction/fusion/scientific policy/public alerts/protective action | Absent as an authoritative end-to-end system |
| Software complete / operationally qualified | false / false |

[Count Gate A](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
is native 100 Hz observed vertical counts, /3 constant prehistory and seven exact
GSC/PASC/DJJ profiles. [Physical Gate A](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md)
is exact /5 development configurations: 100-to-50 Hz, 0.5–20 Hz, admitted response
families/units, canonical Z/N/E and Windows MSVC. Identity, epochs, causality,
source time, validity, product/state and rollback pass in scope. Session /5 now
selects this configuration explicitly; omission preserves legacy defaults.
Selection alone qualifies no other input, picking accuracy or warning.

The [physical census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md),
[diagnostics](evidence/reports/2026-10-09-actual-physical-station-diagnostics.md) and
[physical inspection packet](evidence/reports/2026-10-09-physical-candidate-inspection-packet.md)
retain unreviewed products. [Count inspection](evidence/reports/2026-10-06-candidate-census-inspection-packet.md)
and the [reference join](evidence/reports/2026-10-05-primary-reference-exposure-join.md)
remain available. Human/adjudicated/blinded/independent labels are absent.
Four original fifteen-minute floors pass; the natural-gap diagnostic still fails
30,000 with 14,650 remaining. Original masks, PASC exclusions, phase barriers and
unknown clock accuracy remain. No threshold selection, calibrated coverage,
false-pick rate, H2, protected/prospective or warning-latency claim follows.

## Source and last recorded checks

Source branch: codex/steim-initial-difference; [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174).
Latest source: 40ad31d220dc3a178513c769da999cf4f60b698c;
tree c09d178ec4bedf5b512ff576d491a36743815cb2.

- Integrated `cargo xtask ci` passes: 2,087 Rust tests / eight default opt-in
  skips, one doctest, 392 locked Python tests / one deselected, 23 legacy / 30
  current libmseed cases, 43,785 parser smoke cases, strict Clippy/Rustdoc and
  repository checks. The final native-grid client fix then passes all 335 affected
  tests / one opt-in skip and strict Clippy; 2,088 distinct Rust tests are covered.
  Windows x86_64 MSVC / Rust 1.97.0; one build/test worker. Retained aggregate and
  final-client JUnit have zero failures/errors; skipped opt-ins are not XML cases.
- The new direct-motion consumer passes source-independent revision/expiry,
  replay/seek/reconnect, zero/missing/stale/clipped/ambiguous input, accessibility,
  native-grid placement and inspection checks. Two retained natural contexts keep
  5,436 frames / 68 candidates / 19 original picks and zero sources. Independent
  checks match 6,008 field records, 96,128 cells and 17,996 original-input
  revision/hash references with zero numerical difference. The initial preparation
  refusal and bounded engineering correction remain recorded in the linked note.
  Compact receipt: target/validation/direct-motion-natural-20261010/validation.json.
- Actual authored source replay passes waveform ML publication, original scale,
  parent-payload binding, deterministic replay, unchanged lease on waveform-only
  revisions, and terminal replay at the declared 120-second end. Expired/cancelled
  children carry protocol reasons and validate before preparation adoption.
  Accessible client inspection and rejection of false precision pass.
- Native velocity/acceleration WA response has frozen independent vectors and
  analytic transfer checks. Focused consumer tests cover clipped/stale/future/
  zero/ambiguous/unaligned inputs. Unknown clipping survives mixed contributors;
  the reader rejects a contradictory clean assessment. Released defaults remain.
- Two pinned March 14 DJJ/PASC/GSC contexts retain 5,436 frames / 68 candidates /
  19 picks. Actual consumed WA outputs pass 445,308 independent SciPy scalar
  checks over 148,436 vectors; max absolute difference 5.2042e-18 metres.
  Numerical conformance only: current vector checks do not establish natural
  source or magnitude accuracy. No acquisition, protected access or tuning.
- Current compact result: target/validation/local-magnitude-natural-20261010/validation.json.
  It pins the fixture, paired numerical exports/comparison, focused checks,
  aggregate and retained JUnit. Superseded interrupted aggregates remain recorded;
  no pass is claimed for them. Evidence is authored engineering or historical
  development replay with modeled complete-record/frame-ready availability,
  not captured/prospective latency or calibrated magnitude evidence.
- Earlier MMI delivery at 9fe0913 retains 8,648 available conversions / 2,236
  unavailable outcomes, max difference zero, and 5,442 valid emitted records;
  target/validation/station-mmi-natural-20261010/validation.json. That source
  replay had zero sources: three stations are below the four-station fitter
  minimum. Original assessments and unselected classifier sensitivity remain.
- Event/decision bookkeeping stays separate from scientific policy and live
  continuity qualification; [ADR-0092](decisions/0092-offline-decision-reference-content-verification.md),
  [ADR-0093](decisions/0093-bounded-immutable-decision-continuation.md),
  [ADR-0094](decisions/0094-anchored-decision-event-reference-binding.md).

Hosted execution remains blocked by account payment/spending limits: last inspected
[run 38002201769](https://github.com/wellivea1/seismic-code/actions/runs/38002201769)
refused all 24 jobs before steps at the earlier D1 head. SC-QG-04 stays partial;
owner billing correction and current platform/coverage evidence remain required.
Both repositories remain private; PR remains draft. No repeated billing retry.

## External dependencies and standing lanes

- Human labels, sampling uncertainty and continuous exposure gate S2 selection/
  calibration. Independent labelled development integration continues.
- Registered RT0 remains no-go pending [independent review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md),
  [host/clock remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  and activation. No new host mutation or live run occurred.
- Last EPOS-France capture: September 8, three records / 1,560 bytes, one metadata
  snapshot and three receipts. Receipt UTC, trusted age and complete exposure
  remain unqualified. Standing health is absent; no active handle is established.
- EPOS-France: CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
  SCEDC inputs remain private development data under recorded terms. New
  acquisition needs actual authority; no redistribution or delivery is authorized.
- H1 testing remains available. External warnings, notifications and protective
  action stay disabled pending applicable gates.

## One next bounded action

Implement opt-in source-based regional prediction from actual source/magnitude
products through existing Rust/reference and client owners. Require explicit
model, magnitude-scale, units and site-basis compatibility; retain unknown
uncertainty and native geometry. Start with appropriate reference/conformance
inputs, keep source prediction/direct motion/fusion separate and do not convert
ML to Mw without an accepted relation. M1 natural source fitting still needs at
least four supported stations; S2 and all 96 required criteria remain.
