# Project status — 2026-10-09

## Current goal and milestone

Maintainer-authorized campaign: experimental software completion against all
96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md) owns stable acceptance and
M1–M7; software completion and operational qualification remain separate.
The [Opus 5.5 Max consultation](evidence/reports/2026-10-09-implementation-architecture-consultation.md)
reorders implementation toward actual historical event/source products. M1/D1
is current; its external phase-input/session boundary is implemented, while
association/location/arrival producers remain pending. [Planning/15](planning/15-live-scientific-backend-console-integration-plan.md#15-immediate-action)
owns D1/D2. S2 scientific selection proceeds independently; qualified H2 remains
pending. Existing ledger/audit/host/registration expansion is frozen except
concrete defects or real consumer needs. Full validation is batched at integrated
feature/milestone delivery; final all-required campaign acceptance is unchanged.

## Capability and last valid scientific gate

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 31 partial / 45 not implemented / 1 superseded; zero invalid/stale |
| Historical playback | User-testable backend, waveforms, station products, console/GIS and private sites |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Unselected; 284 physical candidates / 52 unreviewed picks: 19 S, 33 indeterminate, zero P; human labels pending |
| Event/decision lifecycle | Existing acknowledged owners, immutable eight-journal continuation, byte audits and event-reference binding; actual science/policy/custody/delivery pending |
| External phase input | Bounded STP reader/session /3; exact origin/offset, metadata epoch support/refusals; amplitudes and scientific consumers pending |
| Association/location/magnitude | No authoritative data-derived end-to-end implementation |
| Ground motion/scientific policy/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

[Count Gate A](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
is native 100 Hz observed vertical counts, /3 first-sample constant prehistory,
seven exact GSC/PASC/DJJ profiles. [Physical Gate A](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md)
is exact /5 development configurations: 100-to-50 Hz, 0.5–20 Hz, admitted
response families/units, canonical Z/N/E and Windows MSVC. Identity, epochs,
causality, source time, validity, product/state and rollback checks pass in scope.
Backend still defaults to the legacy physical response profile; exact /5
application selection is a demonstrated D2 gap, not a completed capability.
These input passes establish development readiness, not picker accuracy/warnings.

The [physical census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md)
uses four single-station contexts on different days; no coincident multi-station
natural association window is established. [Actual diagnostics](evidence/reports/2026-10-09-actual-physical-station-diagnostics.md)
retain products, ranges and typed dispositions. The [physical packet](evidence/reports/2026-10-09-physical-candidate-inspection-packet.md)
has all 284 figures/context records and a blank worklist; the [count packet](evidence/reports/2026-10-06-candidate-census-inspection-packet.md)
has all 93 figures. Human/adjudicated/blinded/independent labels remain absent.
The [reference join](evidence/reports/2026-10-05-primary-reference-exposure-join.md)
and [proximity/budget diagnostic](evidence/reports/2026-10-05-primary-development-proximity-and-warning-budget.md)
retain uncertain provider references and unselected methods; sample-domain offsets
and assumed warning budgets establish no accuracy or measured warning opportunity.

Four original fifteen-minute floors pass; the short natural-gap diagnostic still
fails 30,000 with 14,650 remaining. PASC count warmup exclusion, six phase barriers,
unknown source clock accuracy and original masks remain. No selected threshold,
calibrated coverage, false-pick rate, C1/H2, protected/prospective or warning-latency
claim follows. Broader response-removal/live qualification remains open.

## Source and last recorded checks

Source branch: codex/steim-initial-difference; [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174).
Last full local aggregate candidate: b4820772b77810b6aa5a566f3c90f1a16a36837b;
tree 6f4e70fc4e93957129060ee381b9b20660d411a6. Current draft increment:
4bbd1d5b8854ba03d5ff35945b98a920e33112c0, external STP phase/session admission.
The earlier travel wrapper remains archived; no standalone travel capability.

- `cargo xtask ci` passed on that runtime candidate: 2,023 Rust tests, one doctest,
  388 locked Python tests / one deselected, 23 legacy/30 current libmseed cases,
  43,785 deterministic parser cases; strict Clippy/Rustdoc, dependency and repository checks.
- Windows x86_64 MSVC / Rust 1.97.0; one build job and one test worker.
- Log: target/validation/decision-event-binding-final-ci-retry-20261009.log;
  SHA-256 8df6404d0f6580cd5be81cdbd05adaf15636c7d3a0b70bad6ada3a0901020173.
- JUnit: 2,023 cases, zero failures/errors; SHA-256
  ae48ea797733d40c337af5f5421ec9b6f13ca2d8b918312be556e3d762858ce7.
- 97 focused event-reference checks pass; [ADR-0094](decisions/0094-anchored-decision-event-reference-binding.md)
  owns exact emitted revisions, complete/pruned histories, original acknowledgement
  prefixes and retained locks. [ADR-0093](decisions/0093-bounded-immutable-decision-continuation.md)
  and [ADR-0092](decisions/0092-offline-decision-reference-content-verification.md)
  own compatible continuation and byte audit. None qualifies scientific policy.
- Initial aggregate failed before tests from disk exhaustion; package-scoped
  xtask cleanup reclaimed 56.0 GiB, then the same-source serial retry passed.
- Current draft checks: 157 backend tests, three authored STP checks and one
  explicitly executed natural conformance test: all 477 observations in five
  existing permitted development files match the independent Python reader.
  Original phase/receipt hashes remain unchanged. Strict Clippy passes for
  ingest/backend/CLI/daemon/console; formats, spelling and diffs pass.
- Compact record: target/validation/stp-phase-boundary-validation-20261009.json.
  Phase references retain their own origin, raw rows and uncalibrated quality;
  catalog disagreements do not rebase arrivals. Missing/ambiguous metadata and
  out-of-session observations refuse support; external sources need no waveform.
- Schema 3 adds phase references; schemas 1/2 and default waveform /2 remain.
  An initial output-capability entry changed the pinned demo; it was removed,
  and unchanged demo fingerprints pass. Full aggregate is deferred to the
  integrated M1/D1 candidate; this draft increment is not that acceptance.
- SC-AD-09 is now partial; amplitudes/other providers and scientific consumption
  remain open. Completion assessment remains expected incomplete exit 1.

[Earlier hosted execution](https://github.com/wellivea1/seismic-code/actions/runs/37907055013)
passed Windows tests/docs/parser (1,977 Rust cases) and all 16 sanitizers, including
100,000 context cases. Linux/macOS/coverage failed the old demo byte-pin comparison;
the subsequent conformance fix retains exact structure and the existing numerical
bound. These earlier-head results are not complete current-head native/coverage evidence.
[Last-aggregate hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37983430876)
refused all 24 jobs before steps for account payment/spending-limit failure.
SC-QG-04 stays partial; owner billing correction and applicable native/coverage
execution remain required. Do not repeatedly retry unchanged billing failures.
Both repositories remain private; no merge or complete hosted pass is claimed.

## External dependencies and standing lanes

- Human/adjudication input, sampling uncertainty and broader continuous exposure
  gate S2 selection/calibration and stronger SC-SP-01 evidence. Do not tune on
  protected data or manufacture labels. They do not block labelled M1 development.
- Registered RT0 remains no-go pending [independent review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md),
  [host/clock remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  and activation. No new host mutation or live run occurred.
- Last bounded EPOS-France capture remains September 8: three records / 1,560
  bytes, one metadata snapshot and three pinned receipts. Read-back/metadata
  wiring passed; receipt UTC, trusted age and complete exposure remain unqualified.
  Standing health is absent; no active capture handle is established.
- EPOS-France: CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
  SCEDC retains separate private terms. Any new acquisition needs actual authority.
- H1 user testing remains available. Public release/visibility, redistribution,
  external warning, notification qualification and protective action remain gated.

## One next bounded action

Implement the scoped Rust association/location consumer for admitted external
phase onsets, sharing arrival arithmetic and existing lifecycle/backend/client
owners. Derive hypotheses and source estimates from observations, keeping provider
header grouping/origin/geometry as comparison references rather than inferred
answers. Retain modeled availability and uncalibrated/unknown uncertainty.
All 96 required criteria and scientific/deployment gates remain; M1 is incomplete.
