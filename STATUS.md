# Project status â€” 2026-10-09

## Current goal and milestone

Maintainer-authorized campaign: experimental software completion against all
96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md) owns stable M1â€“M7 acceptance;
software completion and operational qualification remain separate.
The [Opus 5.5 Max consultation](evidence/reports/2026-10-09-implementation-architecture-consultation.md)
reorders work toward actual scientific consumers. M1/D1 now has opt-in external
phase association, fixed-depth location and conditional arrivals through the
backend/client. [ADR-0095](decisions/0095-development-historical-source-estimates.md)
owns development scope and unknown coverage. Natural multi-station fitting
evidence is absent; D2 is the next independent implementation action.
Audit/ledger/host/registration expansion remains frozen except concrete defects
or consuming features. Validation is batched at integrated delivery.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 37 partial / 39 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | User-testable backend, waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Unselected; 284 physical candidates / 52 unreviewed picks: 19 S, 33 indeterminate, zero P; human labels pending |
| Event/decision lifecycle | Acknowledged persistent bookkeeping owners; development source assignments drive separate historical lifecycle products |
| External phase input | Bounded STP/session /3; source configuration opt-in /4; exact origin/offset and metadata epoch support/refusals |
| Association/location | Scoped development multi-hypothesis/fixed-depth constant-velocity fit; no regional calibration or qualified system-pick path |
| Magnitude/ground motion/scientific policy/public alerts/protective action | Absent as an authoritative end-to-end system |
| Software complete / operationally qualified | false / false |

[Count Gate A](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
is native 100 Hz observed vertical counts, /3 first-sample constant prehistory,
seven exact GSC/PASC/DJJ profiles. [Physical Gate A](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md)
is exact /5 development configurations: 100-to-50 Hz, 0.5â€“20 Hz, admitted response
families/units, canonical Z/N/E and Windows MSVC. Identity, epochs, causality,
source time, validity, product/state and rollback pass in scope. Backend still
defaults to legacy physical processing; explicit /5 selection is the D2 gap.
These input passes establish development readiness, not picking accuracy/warnings.

The [physical census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md)
has four single-station contexts on different days. [Diagnostics](evidence/reports/2026-10-09-actual-physical-station-diagnostics.md)
retain ranges and typed dispositions. The [physical packet](evidence/reports/2026-10-09-physical-candidate-inspection-packet.md)
has 284 figures and a blank worklist; the [count packet](evidence/reports/2026-10-06-candidate-census-inspection-packet.md)
has 93 figures. Human/adjudicated/blinded/independent labels remain absent.
The [reference join](evidence/reports/2026-10-05-primary-reference-exposure-join.md)
and [budget diagnostic](evidence/reports/2026-10-05-primary-development-proximity-and-warning-budget.md)
retain uncertain references/unselected methods, with no measured warning opportunity.

Four original fifteen-minute floors pass; the short natural-gap diagnostic still
fails 30,000 with 14,650 remaining. PASC warmup exclusion, six phase barriers,
unknown source clock accuracy and original masks remain. No selected threshold,
calibrated coverage, false-pick rate, C1/H2, protected/prospective or warning-latency
claim follows. Broader response-removal/live qualification remains open.

## Source and last recorded checks

Source branch: codex/steim-initial-difference; [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174).
Integrated D1 candidate: 82fd39b19f49f39bdfefd74b82e06d330458ecc0;
tree 4768a0c85702ef79a2b87d6b82be9bba2c345386. The old standalone travel
prototype remains archived; this producer consumes shared arrival arithmetic.

- `cargo xtask ci` passed at the candidate above: 2,049 Rust tests / two default
  skips, one doctest, 388 locked Python tests / one deselected, 23 legacy/30 current
  libmseed cases and 43,785 deterministic parser cases. Strict Clippy/Rustdoc,
  dependency and repository checks pass. Windows x86_64 MSVC / Rust 1.97.0;
  one build job/test worker. Retained JUnit has zero failures/errors.
- Log: target/validation/historical-source-integrated-ci-20261009.log;
  SHA-256 3549520cc497bf95a7bbe87c571e397d69ebe481df0d5aac85d3de803cefee12.
  JUnit SHA-256 757af7062321225d72250e52eecf9eab94e7fc47e1213a0f03ee8a0826e8c681.
  The first attempt stopped before tests on a stale fuzz dependency lockfile;
  its log remains retained. Offline correction added only the local source crate.
- Authored fitting/concurrency and frozen independent Python inverse/reference
  checks pass. Only calculated wire floats use the existing 2e-9 reference bound;
  identity, metadata, UTC integers, config hashes, shape and same-runtime replay
  remain exact. No regional accuracy/latency or GlobalQuake comparison follows.
- Real backend checks cover two concurrent sources/four arrivals, revisions,
  modeled availability, repeated/backward seek, expiry, work refusal and framed
  reconnect. Owner checks cover split/merge/cancel/expiry and tentative geometry/
  boundary dispositions. Client retains plural sources/surfaces, unknown coverage,
  withdrawn history and explicit conditional-arrival limits.
- Existing five permitted phase files contain 477 observations. Supplied DJJ
  StationXML supports two observations at one station; 475 lack matching epochs.
  The actual source consumer emits no source/arrivals. Natural multi-station
  fitting evidence remains absent; phase-row coordinates are never substituted.
  Original phase/receipt hashes are unchanged; no provider contact occurred.
- Compact record: target/validation/source-integration-validation-20261009.json.
  Source /2 uses null calibrated origin/location bounds and unavailable magnitude;
  schema-1 source and schemas 1â€“3 session readers remain; default session /2 is unchanged.
- Six source rows are partial, not completed: probability, regional models/
  corrections, calibration, catastrophic-error/edge qualification, global fallback
  and remaining tracks stay open. SC-AD-09 remains partial for amplitudes/providers.
- Persisted event/decision byte audits and eight-journal continuity remain under
  [ADR-0092](decisions/0092-offline-decision-reference-content-verification.md),
  [ADR-0093](decisions/0093-bounded-immutable-decision-continuation.md) and
  [ADR-0094](decisions/0094-anchored-decision-event-reference-binding.md).
  Historical source preparation is separate from operational bookkeeping;
  it establishes no live source continuity, policy or custody qualification.

[Earlier hosted execution](https://github.com/wellivea1/seismic-code/actions/runs/37907055013)
passed Windows tests/docs/parser and all 16 sanitizers. Its Linux/macOS/coverage
demo pin failures preceded the numerical conformance fix; these are earlier-head
results. [Latest published STP run](https://github.com/wellivea1/seismic-code/actions/runs/37993574518)
refused all 24 jobs before steps for account payment/spending limits. SC-QG-04
stays partial; owner billing correction and current native/coverage execution
remain required. Do not repeatedly retry unchanged billing failure. Both
repositories remain private; PR remains draft, with no merge/public release.

## External dependencies and standing lanes

- Human/adjudication input, sampling uncertainty and broader continuous exposure
  gate S2 selection/calibration and stronger SC-SP-01 evidence. Do not tune on
  protected data or manufacture labels; labelled development integration proceeds.
- Registered RT0 remains no-go pending [independent review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md),
  [host/clock remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  and activation. No new host mutation or live run occurred.
- Last EPOS-France capture remains September 8: three records / 1,560 bytes,
  one metadata snapshot and three receipts. Receipt UTC, trusted age and complete
  exposure remain unqualified. Standing health is absent; no active handle is established.
- EPOS-France: CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
  SCEDC retains private terms. New acquisition needs actual authority.
- H1 testing remains available. Redistribution, external warnings, notifications
  and protective action remain gated.

## One next bounded action

Implement explicit labelled backend selection of the exact admitted /5 development
processing configuration, preserving released legacy defaults/readers and recording
actual selection in DetectionRunSummary. Then connect unselected system onsets to
the same source owner under a distinct basis, preserving original S/indeterminate
assessment and any explicit P assumption. Independent causal station PGA/PGV is
the remaining D2 path. Natural coincident source diagnostics and S2 remain open;
all 96 required criteria and scientific/deployment gates remain. M1 is incomplete.
