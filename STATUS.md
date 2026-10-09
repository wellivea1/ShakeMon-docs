# Project status — 2026-10-09

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all 96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05)
owns sequence and acceptance; software completion and operational qualification remain separate.

Gate A **passes within the declared development scope**: native 100 Hz observed
vertical digital counts for GSC/PASC/DJJ, first-sample constant prehistory, seven
exact profiles and explicit core/station /3. The [consolidated audit](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
records 1,315,382 numerical comparison rows, zero tolerance violations and zero
lag; these are not unique continuous exposure. The natural 2.37-second header gap
remains empty and restarts anchor/warmup. Streaming/restart/rollback and opt-in
station checks pass. Automated inspection is recorded; no human, blinded or
independent review is claimed. C1 is not run; Gate B is not assessed.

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
Commit f7bf96ab4560429a40c432099ee04311faf39f40; [draft PR #174](https://github.com/wellivea1/seismic-code/pull/174) updated; no merge.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 20 implemented / 30 partial / 46 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform/count lineage | Versioned Steim and StationXML v4 count units; exact provenance and released readers |
| Gate A / C1 / Gate B | Scoped /3 development pass / not run / not assessed |
| Station detection/picking | Two unselected methods and 93-record waveform/context packet; human reviews/calibration pending |
| Event lifecycle | Acknowledged client view/background expiry and immutable continuation; scientific products pending |
| Decision lifecycle | Registered daemon/ledger, acknowledged client view, expiry and anchored CLI; content/policy/delivery pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/scientific policy/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-09:

- code/aggregate commit: f7bf96ab4560429a40c432099ee04311faf39f40; tree: 1309fc0b49b0ca909414c2613016c2acbdee8bab;
- cargo xtask ci: pass; 1,988 nextest tests, one doctest, 388 locked Python tests / one deselected;
  23 immutable-v1/30 current-v2 libmseed cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/physical-rollback-final-ci-20261009.log;
  SHA-256 e4238bb04cfb58a0bb709793477a936439620a506750101a8a4b52dfef9ca170;
- 130 focused checks/two exporters pass; /5 restores failed-frame scientific state/counters and exact picks on retry;
- retained natural checks pass 2,608,879 exact f64 comparisons; all consumed bits,
  times/loss/resets match /4 except three version identities; producer bytes match;
- original demo trace/four pins remain unchanged; JUnit has 1,988 cases, no errors/failures;
- formatting, strict Clippy/Rustdoc, dependency policy, Python lint/types and repository lints pass.

Hosted [e335177 execution](https://github.com/wellivea1/seismic-code/actions/runs/37907055013): Windows completes tests/docs/parser smoke and uploads usable JUnit (1,977 pass).
Linux/macOS/coverage each fail only the original demo byte-pin test; same-runtime hashes pass.
Independent trace comparison finds only calculated float differences (at most seven ulps); exact metadata/categories match.
All 16 sanitizer jobs pass, including all 100,000 context-package cases. Coverage artifact remains unverified.
The [f7bf96a run](https://github.com/wellivea1/seismic-code/actions/runs/37930656983) refuses all 24 jobs before steps: account payment/spending-limit failure.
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

Gate A excludes /3 zero-state, other rates/float samples, unknown profiles,
unsupported metadata, physical/vector paths, response removal, resampling,
learned/geodetic tracks and P/S picking. No selected threshold, calibrated
uncertainty, accuracy, false-pick rate, C1/H2, protected or prospective claim is
established. [StationXML v4 count normalization](evidence/reports/2026-10-06-versioned-stationxml-count-unit-normalization.md)
retains its scoped France sensitivity check and compatible v2/v3 readers.
The [versioned complete anchor](evidence/reports/2026-10-06-versioned-complete-response-anchor.md)
under [ADR-0090](decisions/0090-versioned-complete-response-sensitivity-anchor.md)
admits DJJ's 0.03 Hz / 2/5 response under explicit /4. The [admitted-continuity fix](evidence/reports/2026-10-06-precision-continuity-development-readiness.md)
aligns development readiness with ADR-0036/0039 under artifact /4, retaining
every value/time and /1-/3 result. The original fifteen-minute block has 34,450
of 43,468 valid vectors after unchanged edge exclusions, passing the 30,000 floor.
Five partial-boundary refusals remain. [Whole-product checks](evidence/reports/2026-10-06-complete-anchor-product-invariants-and-natural-gap.md) supply prefix/packet/gap/restart invariants.
[Bounded recovery and natural checks](evidence/reports/2026-10-06-complete-anchor-bounded-recovery-and-multistation.md) supply typed failures and GSC/PASC isolation.
The [compensated /5 reference](evidence/reports/2026-10-06-compensated-response-design-and-natural-reference.md) passes the unchanged 1e-8 coefficient criterion and preserves masks/floors.
The [natural /5 review](evidence/reports/2026-10-06-physical-natural-review-contexts.md) passes PASC onset-e and original GSC/PASC quiet/noisy arrays/floors.
Old /3 count exclusion remains; physical /4-/5 masks match. Automated inspection only.
The [direct /5 product/gap/isolation result](evidence/reports/2026-10-06-compensated-product-invariants-and-natural-gap.md) passes unchanged criteria.
The [physical consumer /2 fix](evidence/reports/2026-10-06-physical-station-validity-consumption.md) gates canonical validity, preserves suffix UTC and discards invalid history.
Prior timing-absence finding was wrong: observe already finalizes timing.
The [physical consumer /3 fix](evidence/reports/2026-10-06-physical-station-precision-continuity.md) removes all 56 false precision resets and retains source UTC/other resets.
[Physical /4 provenance](evidence/reports/2026-10-09-physical-station-configuration-provenance.md) binds full configuration and rebuilds rate-derived state; natural bits/receipts match.
[Physical consumer /5 recovery](evidence/reports/2026-10-09-physical-station-frame-rollback.md) restores failed-frame state/counters and preserves natural bits/receipts.
Consumed-scope qualification remains open; six phase barriers and unknown source clock accuracy remain.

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

Next finish the consolidated /5 consumed-scope audit. Hosted execution waits for owner billing correction.
Human labels remain an external SC-SP-01 dependency; protected selection stays behind Gate B/frozen criteria.
