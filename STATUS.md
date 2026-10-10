# Project status — 2026-10-09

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
producer/authority. Independent station motion and coincident natural source
diagnostics remain.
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
| External phases/source | STP/session /3, source /4, explicit processing /5 and distinct system-onset consumer /6 |
| Association/location | External/system development multi-hypothesis fixed-depth constant-velocity fit; regional calibration absent |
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
Latest integrated source: d42fc7c19b7a43bc35eddfa138069e13c5947911;
tree 674e5ff777dbc89423c4db6d72efc260c07bfe9a.

- Focused all-feature backend/client checks: 299 tests passed / two default skips;
  strict all-target/all-feature Clippy passed. Authored checks cover original S,
  explicit indeterminate interpretation, source clocks, track coexistence,
  repeat/backward seek, expiry and unchanged-state work/configuration refusal.
  Original schemas 1–5/default readers and source /1 readers remain.
- Four retained natural contexts match 60 candidates / 17 picks, exact onset/
  crossing grids, original phases and 3,613 consumed frames. Exclusion admits
  seven S assessments; explicit conditional P admits all 17, retaining the seven
  S assessments and ten original indeterminate assessments. All four single-
  station contexts yield zero sources. All 42 input/reference pins are unchanged.
  No acquisition, protected access, threshold tuning or labels occurred.
- Compact record: target/validation/system-source-validation-20261009.json;
  actual natural results: target/validation/system-source-natural-20261009/;
  original pins/cases: target/validation/compensated-backend-natural-v4-20261009/.
  Config SHA: 33313de296d49ed45b7d38b8d3c3baaf3de77d671d5cd4fd25a24ad4a58989cb.
  Evidence is historical scientific replay with modeled complete-record
  availability and zero modeled station handoff/compute, not measured latency.
- Failed authored fixtures retain unselected classifier sample/frame-offset
  sensitivity. The final S-consumer fixture uses a shared authored offset to
  isolate consumption; it establishes no picking accuracy. Original natural
  masks, input bytes, references and scientific criteria remain unchanged.
- Full `cargo xtask ci` passed at the current head/tree: 2,054 Rust tests /
  three default skips, one doctest, 388 locked Python tests / one deselected,
  23 legacy/30 current libmseed cases and 43,785 deterministic parser cases.
  Strict Clippy/Rustdoc, repository and dependency checks pass. Windows x86_64
  MSVC / Rust 1.97.0; one build/test worker. Log/JUnit identities:
  d88d0892ed8d155ad0cff132d31468c93361f46a1da53a9e3c2e3600cbd4d3f6;
  f82dbfc058aeb492b989aff9ee980a6662e1c4dcb5c032715f6f1b9b571a5098.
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

Publish independent causal station PGA/PGV from the same admitted physical
frames, with explicit units, valid windows, conversion/state/delay provenance,
unknown uncertainty, failure/recovery and natural-reference checks. Preserve
released observation readers. S2 remains independent; all 96 required criteria
and scientific/deployment gates remain. M1 is incomplete.
