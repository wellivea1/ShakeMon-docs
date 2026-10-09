# Project status — 2026-10-09

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all 96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05)
owns sequence and acceptance; software completion and operational qualification remain separate.

Gate A passes for two declared development representations: native 100 Hz
observed vertical counts with /3 first-sample conditioning and seven profiles
under the [count audit](evidence/reports/2026-10-05-impulsive-source-development-admission.md),
and exact GSC/PASC/DJJ physical /5 configurations under the [consumed-scope audit](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md).
The physical scope is 100-to-50 Hz, 0.5–20 Hz, supported response families and
canonical Z/N/E on Windows MSVC, with station /5 validity, source-time, complete
product/state and rollback checks. Original masks, floors, gap and unavailable
states remain. These passes establish development readiness, not picker accuracy
or warning capability. Automated implementer inspection only; C1 not run,
Gate B not assessed, no human/blinded/independent review claimed.

The [reference/exposure join](evidence/reports/2026-10-05-primary-reference-exposure-join.md)
owns exact provider phase provenance, actual method readiness and two chronological
DJJ blocks. The [proximity census and provisional warning budget](evidence/reports/2026-10-05-primary-development-proximity-and-warning-budget.md)
now retain two method-specific assignments to one uncertain nominal P point.
Crossings are +10.394/+20.394 ms; confirmation wait is 50 ms for all 93 candidates.
Every candidate remains unreviewed. These sample-domain offsets are not pick
error, P identification, EEW latency or accuracy. Criteria and original joins
remain unchanged across byte-identical repeats, including the logged method-bound
engineering fix. Five of nine assumed budget cases miss the three-second planning
objective; no measured warning opportunity is established. Thresholds are unselected.

The [private inspection packet](evidence/reports/2026-10-06-candidate-census-inspection-packet.md)
now contains all 93 waveform/context figures, full health/reset/basis metadata
and a blank review worklist. Rust-exported slices match all 8,874 original frame
hashes. Integrity/layout checks pass; human/adjudicated labels and reviewer input
remain absent. Automated layout inspection supplies no scientific labels.

The backend's [acknowledged event view](decisions/0087-acknowledged-lifecycle-client-view.md)
and [immutable event history](decisions/0085-atomic-lifecycle-ledger-commits.md) retain
complete replacement/reconnect state and background expiry. [Eight-journal continuation](decisions/0086-bounded-immutable-lifecycle-continuation.md)
preserves old bytes and anchors. A distinct [local-decision owner](decisions/0088-independent-local-decision-lifecycle.md)
and [registered immutable ledger](decisions/0089-immutable-local-decision-ledger.md)
retain caller-authored actions, policy/evidence provenance, acknowledged receipts,
restart, explicit daemon ownership and anchored clock-free CLI inspection.
Complete event/decision views share one delta; typed console readers preserve
recorded actions/clocks and explicit storage, lease-clock, mode and resource
unavailability. Resource recovery and accessible Products details pass authored
checks. Referenced-content verification, policy/hysteresis, scientific products
and delivery remain open. No notification or protective action is enabled.

Source branch: codex/steim-initial-difference; source worktree clean.
Commit 9bac123efacaaff443fd3aeb322d0c54a9f22a86; [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174) updated; no merge.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 30 partial / 46 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform/count lineage | Versioned Steim and StationXML v4 count units; exact provenance and released readers |
| Gate A / C1 / Gate B | Scoped count /3 and physical /5 development pass / not run / not assessed |
| Station detection/picking | Count packet and actual physical census: 284 candidates / 52 unreviewed picks; readiness diagnostics, labels/calibration pending |
| Event lifecycle | Acknowledged client view/background expiry and immutable continuation; scientific products pending |
| Decision lifecycle | Registered daemon/ledger, acknowledged client view, expiry and anchored CLI; content/policy/delivery pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/scientific policy/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-09:

- code/aggregate commit: 9bac123efacaaff443fd3aeb322d0c54a9f22a86; tree: 91552556d29e0e8bba1902551b9399d94419c5fe;
- cargo xtask ci: pass; 1,990 nextest tests, one doctest, 388 locked Python tests / one deselected;
  23 immutable-v1/30 current-v2 libmseed cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/physical-products-final-ci-20261009.log;
  SHA-256 1a96dc2e87ae362153fba7f750d80aed20f6ce0db89f468a386800442722cc8e;
- 16 physical exporter examples pass, including actual synthetic products/configuration/ownership and /4/protected/hash/no-clobber refusal;
- the [physical classical census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md) retains complete products from four fifteen-minute contexts plus exact DJJ repeat;
  6,745,386 exact producer f64 comparisons pass without excluded fields; input masks, floors and all bounds remain;
  284 candidates / 52 picks / 232 declines across distinct contexts, all unreviewed; warmup/readiness and individual refusal reasons unavailable;
- original demo trace/four pins remain unchanged; JUnit has 1,990 cases, no errors/failures;
- formatting, strict Clippy/Rustdoc, dependency policy, Python lint/types and repository lints pass.

Hosted [e335177 execution](https://github.com/wellivea1/seismic-code/actions/runs/37907055013): Windows completes tests/docs/parser smoke and uploads usable JUnit (1,977 pass).
Linux/macOS/coverage each fail only the original demo byte-pin test; same-runtime hashes pass.
Independent trace comparison finds only calculated float differences (at most seven ulps); exact metadata/categories match.
All 16 sanitizer jobs pass, including all 100,000 context-package cases. Coverage artifact remains unverified.
The [9bac123 run](https://github.com/wellivea1/seismic-code/actions/runs/37944170802) refuses all 24 jobs before steps: account payment/spending-limit failure.
This is no executed current-head evidence. SC-QG-04 stays partial; owner billing correction and native/coverage execution remain required.
Both repositories remain private; no complete hosted pass or merge is claimed.
Completion assessment: zero invalid/stale rows, expected incomplete exit 1.

## Scientific cursor and exact blockers

The [Steim correction](evidence/reports/2026-09-08-steim-decoder-correction.md) and
[ADR-0084](decisions/0084-versioned-project-owned-steim-decoding.md) own current
sample admission and compatible legacy readers. The Gate A audit retains prior
GSC/PASC results and DJJ natural/gap references. PASC's emergent reference remains
inside warmup; no success is inferred. Provider reference uncertainty and natural
gap cause remain unknown.

The count /3 scope excludes zero-state, other rates/float samples, unsupported
profiles and physical/vector paths. The [physical /5 scope audit](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md)
owns exact response/unit/time/delay, natural-set, complete-product and failure
proofs plus exclusions. Four original fifteen-minute input floors pass; the
short-gap diagnostic still fails 30,000 with 14,650 remaining. Original count
PASC warmup exclusion, six phase barriers and unknown source clock accuracy
remain. No selected threshold, calibrated uncertainty, accuracy, false-pick
rate, C1/H2, protected/prospective or measured warning-latency claim follows.
Broader response-removal/live qualification and detector/picker evaluation remain.

Actual human/adjudication input, sampling fraction/uncertainty, broader continuous
exposure and qualification of the picker-consumed path remain. Reviewer requested.

## Development acquisition and standing lanes

- Last bounded EPOS-France daemon run remains September 8: three raw records /
  1,560 bytes, one metadata snapshot and three pinned receipts. Read-back and
  metadata wiring pass; receipt UTC, trusted age and complete exposure are
  unqualified/unknown. Standing health is absent.
- EPOS-France retains CC BY 4.0/provider attribution: Epos-France (1962), RLBP,
  DOI 10.15778/RESIF.FR. SCEDC retains its separate private source-terms identity.
- Registered RT0 remains blocked by independent review, host/clock remediation
  and activation: [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  and [host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
  No host remediation or new live run occurred in this increment.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

SC-WN-01/SC-SP-01 remain partial for broader physical qualification and labelled
detector/picker evaluation. Scientific source/full decision products and broader
retention remain open in SC-SP-06/SC-RA-12. Matrix: 97 total / 96 required; software complete false.

Next expose bounded actual method readiness and individual pick refusal diagnostics for the physical classical census.
Hosted execution waits for owner billing correction.
Human labels remain an external SC-SP-01 dependency; protected selection stays behind Gate B/frozen criteria.
