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
M2 adds source-independent causal development MMI inspection with separate PGA/PGV
bases; [ADR-0097](decisions/0097-finite-window-development-station-mmi.md).
Two fixed coincident DJJ/PASC/GSC development windows have run with exact
per-file StationXML provenance. Three stations remain below the four-station
fitter minimum; no source is inferred. Original phase assessments remain.
Audit/ledger/host/registration expansion stays frozen except concrete defects or
consuming features. Routine increments use focused checks; full aggregates run
at integrated feature/milestone delivery. M1 remains incomplete.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 39 partial / 37 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | Backend, raw waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Unselected; original physical census has 284 candidates / 52 unreviewed picks: 19 S, 33 indeterminate, zero P |
| Event/decision lifecycle | Persistent bookkeeping owners; separate development source assignments drive historical lifecycle products |
| External phases/source | STP/session /3, source /4, explicit processing /5 and distinct system-onset consumer /6 |
| Association/location | External/system development multi-hypothesis fixed-depth constant-velocity fit; regional calibration absent |
| Independent station motion/intensity | Development-band native/converted PGA/PGV /2 and opt-in causal MMI /1; unknown total uncertainty/clock accuracy |
| Magnitude/prediction/fusion/scientific policy/public alerts/protective action | Absent as an authoritative end-to-end system |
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
Latest source: 9fe091343877feac0f3c57ee49b3153fc0a9f63d;
tree 698f4391e71d5f6a9d35d45afbfa33d64bca2e57.

- This integrated candidate passes `cargo xtask ci`: 2,073 Rust tests / six default
  opt-in skips, one doctest, 392 locked Python tests / one deselected, 23 legacy/
  30 current libmseed cases, 43,785 parser smoke cases, strict Clippy/Rustdoc,
  dependency, formatting, spelling and repository checks. Windows x86_64 MSVC /
  Rust 1.97.0; one build/test worker. JUnit records 2,073 selected tests and zero
  skipped entries; opt-in skips are reported by nextest selection.
- Final focused MMI numerical, refusal, coefficient/default-config identity,
  actual publication, replay/reconnect/expiry, complete-run limit and accessible
  client checks pass. Released defaults and motion observation /1 and /2 remain.
  The original motion revision/payload digest and actual conversion bits are
  bound. Zero, unavailable history, clipping and range clamping remain distinct.
  Relation scatter is separate from unknown total uncertainty and applicability.
- Two fixed permitted March 14 DJJ/PASC/GSC windows preserve all 18 input pins,
  original grids/masks and the 5,436-frame / 68-candidate / 19-pick census: zero P,
  seven S and twelve indeterminate. MMI emits 5,436 windows and six expiries.
  Independent Python checks 8,648 available conversions and 2,236 unavailable
  outcomes with maximum numerical difference zero. The final Rust reader checks
  all 5,442 emitted records. No threshold tuning or new acquisition occurred.
- Both system phase policies and external references still yield zero sources:
  three stations remain below the unchanged four-station fitter minimum. Original
  assessments remain. Per-file StationXML URLs preserve retrieval provenance;
  fallback and schema/kind/invalid-URL refusal checks pass. The earlier coincident
  diagnostic retains 660 in-window phase rows, six metadata-supported, and six
  matching STP/catalog origin joins; no accuracy labels or H2 claim follows.
- Current compact result: target/validation/station-mmi-natural-20261010/validation.json.
  It pins focused/natural outputs, the aggregate log and a retained JUnit copy.
  Evidence is historical development numerical replay with modeled complete-
  record/frame-ready availability and zero modeled motion handoff/compute, not
  measured latency, calibrated amplitude/intensity accuracy or picking evidence.
- Earlier station-motion references retain four contexts, 3,613 frames and 32,480
  independent SciPy scalar checks; target/validation/station-motion-validation-20261009.json.
  Its original aggregate spellcheck failure and subsequent narrow repair remain
  historical evidence. Native/converted motion stays independent of association;
  full 33/513-tap history adds 0.32/5.12 s signal delay. The retained 2-microsecond
  UTC overlap resets history without retiming. Explicit expiry prevents stale
  owned products remaining active. Source /2 still has unavailable magnitude.
  Unselected classifier sample/frame-offset sensitivity remains open.
- Persistent event/decision bookkeeping remains separate from scientific policy,
  live source continuity and custody qualification; [ADR-0092](decisions/0092-offline-decision-reference-content-verification.md),
  [ADR-0093](decisions/0093-bounded-immutable-decision-continuation.md),
  [ADR-0094](decisions/0094-anchored-decision-event-reference-binding.md).

Hosted execution remains blocked by account payment/spending limits: last inspected
[run 38002201769](https://github.com/wellivea1/seismic-code/actions/runs/38002201769)
refused all 24 jobs before steps at the D1 head. Earlier platform/sanitizer passes
are earlier-head evidence. SC-QG-04 stays partial; owner billing correction and
applicable current platform/coverage execution remain required. Do not repeatedly
retry unchanged billing. Both repositories remain private; PR remains draft.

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

Implement an opt-in causal waveform Wood-Anderson amplitude measure and an
explicitly uncalibrated local-magnitude source consumer. Select a named regional
relation from primary references; retain original scale, source-conditioned
windows/revisions, clipping, reset/history support and unknown total uncertainty.
Do not infer waveform amplitude from scalar PGA/PGV or convert ML to Mw without
an accepted relation. Source prediction/fusion and site impact remain open. M1's
natural source fit still needs at least four supported stations. S2 stays
independent; all 96 criteria and scientific/deployment gates remain.
