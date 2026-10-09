# Project status — 2026-10-09

## Current goal and milestone

Maintainer-authorized campaign: experimental software completion against all
96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md) owns stable M1–M7 acceptance;
software completion and operational qualification remain separate.
The [Opus 5.5 Max consultation](evidence/reports/2026-10-09-implementation-architecture-consultation.md)
prioritizes actual scientific consumers and milestone validation. M1/D1 has
external-phase association, fixed-depth sources and conditional arrivals through
backend/client; [ADR-0095](decisions/0095-development-historical-source-estimates.md)
owns development scope and unknown coverage. D2 now has explicit compensated
/5 processing selection in the backend and console. System-onset association,
independent station motion and coincident natural source diagnostics remain.
Audit/ledger/host/registration expansion stays frozen except concrete defects or
consuming features. Routine increments use focused checks; full aggregates run
at integrated feature/milestone delivery. M1 remains incomplete.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 37 partial / 39 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | Backend, raw waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Unselected; original physical census has 284 candidates / 52 unreviewed picks: 19 S, 33 indeterminate, zero P |
| Event/decision lifecycle | Persistent bookkeeping owners; separate development source assignments drive historical lifecycle products |
| External phases/source | STP/session /3 and source configuration /4; /5 inherits both and adds explicit station processing |
| Association/location | Development multi-hypothesis fixed-depth constant-velocity fit; system-pick consumer and regional calibration absent |
| Magnitude/ground motion/scientific policy/public alerts/protective action | Absent as an authoritative end-to-end system |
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
Latest profile increment: 66ce1529d23dbf5a8d4780f23909cd1708cca4c4;
tree 238b7f66eeb31838d3987b487a81b976fa49d1f0.

- Focused all-feature backend/client checks: 295 tests passed / two default skips;
  strict all-target/all-feature Clippy and format/diff checks pass. Authored checks
  cover legacy defaults on schemas 2/5, schema-1–4 selection refusal, unavailable
  registry/raw fallback, configuration provenance and exact repeat/backward seek.
- Four retained natural contexts through the actual STA/LTA backend match 60
  candidates / 17 picks, exact crossing/onset UTC, original phase assessments,
  station configuration SHA 2472998246568f5914c80ae6ff407e51ca8d65842b00103488bc9386eca915f9,
  and 3,613 consumed frames. Pipeline emission counts remain separately visible.
  All 42 input/reference pins are unchanged. No acquisition or protected access.
- Compact record: target/validation/compensated-backend-validation-20261009.json;
  natural cases/results/input pins: target/validation/compensated-backend-natural-v4-20261009/.
  Config SHA: 33313de296d49ed45b7d38b8d3c3baaf3de77d671d5cd4fd25a24ad4a58989cb.
  Preparation/counter-boundary failures are retained; no numerical or scientific
  threshold changed. This is a focused draft increment, not full D2 delivery.
- Last full `cargo xtask ci`: 82fd39b19f49f39bdfefd74b82e06d330458ecc0,
  tree 4768a0c85702ef79a2b87d6b82be9bba2c345386. Passed 2,049 Rust tests / two skips,
  one doctest, 388 locked Python tests / one deselected, 23 legacy/30 current
  libmseed cases and 43,785 parser cases; strict Clippy/Rustdoc and repository/
  dependency checks pass. Windows x86_64 MSVC / Rust 1.97.0; one build/test worker.
  Log SHA 3549520cc497bf95a7bbe87c571e397d69ebe481df0d5aac85d3de803cefee12;
  JUnit SHA 757af7062321225d72250e52eecf9eab94e7fc47e1213a0f03ee8a0826e8c681.
- D1 authored inverse/concurrency, lifecycle, seek/expiry/refusal and framed-client
  checks pass; source /2 retains null calibrated bounds and unavailable magnitude.
  Five permitted STP files have 477 observations: supplied DJJ metadata supports
  two at one station, with 475 missing epochs; no source/arrivals are invented.
  Natural multi-station fitting evidence remains absent. Six source rows are partial.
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

Connect the selected /5 unselected system onsets to the existing source owner
under a distinct basis. Preserve original S/indeterminate assessment and any
explicit P assumption. Then publish independent causal station PGA/PGV.
Use permitted coincident natural inputs when available; S2 remains independent.
All 96 required criteria and scientific/deployment gates remain. M1 is incomplete.
