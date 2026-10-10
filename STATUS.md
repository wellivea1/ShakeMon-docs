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
Two fixed coincident DJJ/PASC/GSC development windows have run with exact
per-file StationXML provenance. Three stations remain below the four-station
fitter minimum; no source is inferred. Original phase assessments remain.
Audit/ledger/host/registration expansion stays frozen except concrete defects or
consuming features. Routine increments use focused checks; full aggregates run
at integrated feature/milestone delivery. M1 remains incomplete.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 38 partial / 38 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | Backend, raw waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Unselected; original physical census has 284 candidates / 52 unreviewed picks: 19 S, 33 indeterminate, zero P |
| Event/decision lifecycle | Persistent bookkeeping owners; separate development source assignments drive historical lifecycle products |
| External phases/source | STP/session /3, source /4, explicit processing /5 and distinct system-onset consumer /6 |
| Association/location | External/system development multi-hypothesis fixed-depth constant-velocity fit; regional calibration absent |
| Independent station motion | Development-band native/converted PGA/PGV /2; unknown uncertainty/clock accuracy |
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
Latest source: f02aa5f4fb9726f450c0c40bc590c1b4c981f841;
tree 9efb644c2ac80577061105280b67519b8fa5e92f.
Schema 6 permits per-file StationXML retrieval URLs, with legacy global fallback,
explicit invalid-URL refusal and rejection on earlier schemas or other file kinds.
This increment passes 172 backend tests / four opt-in skips, strict backend/daemon/
console Clippy, formatting, spelling and diff checks. The opt-in coincident test
passes separately; its later export-only narrowing is compiled and independently
checked against the original output, without repeating numerical processing.

- Two original fifteen-minute March 14 windows consume 5,436 frames, 68 candidates
  and 19 unselected picks (zero P / seven S / twelve indeterminate). Motion remains
  available independently. Both system phase policies and external references
  yield zero sources with the four-station minimum unchanged. Exact channel/time
  inspection retains 660 in-window phase rows: six metadata-supported and 654
  missing epochs. All six STP/catalog origin joins agree; no correctness labels,
  calibration, H2, measured latency or threshold selection follows. Initial day-
  start grid declarations failed; the corrected overlapping-record declarations
  preserve the original anchor phases, encoded UTC and existing barriers.
  Result: target/validation/coincident-development-fixed-v2-20261009/validation.json.

- Eleven focused motion/core/product/backend/client tests pass. Final framed first/
  reconnect and accessible-client checks pass. Native and converted values, zero/
  unavailable distinction, actual coefficient bits, bounded transfer, full history,
  phase/gap recovery, units, validity, replay, expiry and unchanged-state refusal
  are covered. Released defaults and observation /1 remain readable.
- Four retained natural contexts preserve 3,613 frames, 60 candidates, 17 picks
  and all 42 original input/reference hashes. Independent SciPy convolution/window
  checks pass for 32,480 scalar peaks. Original masks, phases and thresholds remain.
  These earlier-head checks are historical development numerical checks with modeled complete-record/
  frame-ready availability and zero modeled motion handoff/compute, not measured
  latency, calibrated broadband/strong-motion accuracy or picking evidence.
- Native/converted PGA/PGV are independent of source association. Unknown sigma,
  source-clock accuracy and unsupported/clipped/ineligible inputs remain explicit.
  33/513-tap conversion needs full valid history and adds 0.32/5.12 s signal delay.
  A retained later-window 2-microsecond UTC overlap resets history without retiming;
  explicit expiry operations prevent stale owned products remaining active.
- Earlier-head aggregate at bf7b7ad passed 2,065 Rust tests / four default opt-in skips, one
  doctest, 390 locked Python tests / one deselected, 23 legacy/30 current libmseed
  cases, 43,785 parser cases, strict Clippy/Rustdoc and dependency checks. It exited
  2 at final spellcheck of hex tokens; the narrow rule and affected repository
  checks pass, with a prose-rejection control. Original failure remains. Windows
  x86_64 MSVC / Rust 1.97.0, one worker; this is earlier-head evidence.
- Compact result: target/validation/station-motion-validation-20261009.json;
  natural results: target/validation/station-motion-natural-fixed-20261009/;
  original pins/cases: target/validation/compensated-backend-natural-v4-20261009/.
  Exact aggregate/JUnit identities remain in that compact validation record.
- The prior uninterrupted aggregate at d42fc7c remains earlier-head evidence.
  Unselected classifier sample/frame-offset sensitivity, missing reviewed labels,
  calibrated source coverage and natural multi-station fits remain open. Existing
  external STP inspection has two supported DJJ observations and 475 missing
  metadata epochs; no source/arrival is invented. Source /2 has unavailable magnitude.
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

Begin M2 by consuming independent station PGA/PGV in an explicitly finite-window
development MMI inspection using the existing Worden conversion owner/reference.
Preserve native/converted provenance, unknown overall uncertainty and causal
scope; no spatial extrapolation or warning claim. Magnitude/source prediction
remain open. M1's natural source fit still needs at least four supported stations;
the completed diagnostic is insufficient evidence for that fit. S2 stays
independent; all 96 criteria and scientific/deployment gates remain.
