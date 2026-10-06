# Project status — 2026-10-06

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all 96 required criteria. [GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05)
owns sequence and acceptance; software completion and operational qualification
remain separate. The campaign remains active.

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

Source branch: codex/steim-initial-difference. Source commit
814b1ed1d3f94056bee35828a832ff3792c30f3f; source worktree clean.
No push or merge was performed.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 29 partial / 46 not implemented / 1 superseded |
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

Latest complete local aggregate, 2026-10-06:

- source commit: 814b1ed1d3f94056bee35828a832ff3792c30f3f;
- tested/committed tree: 219ccdaff99e79d7237e937f09a7e222ee342fba;
- cargo xtask ci: pass; 1,935 nextest tests, one doctest, 384 selected locked Python
  tests / one registered-schema test deselected, 23 immutable-v1/30 current-v2
  libmseed cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/compact-physical-final-ci-20261006.log;
  SHA-256 9856f6d0dcacc648bc25a7b275a4f9f973bfe5b8708c7cde2e01e1792d1e17ea;
- focused checks: five Rust exporter tests for /1-/3 and nine Python reader tests
  pass; exact reconstruction retains every float bit, owner and unavailable state;
- natural check: 712 DJJ records; 271,210 corrected / 135,500 resampled / 135,300
  canonical values match independent references; old formats and compact repeat are identical;
- formatting, strict Clippy, doctests/Rustdoc, dependency policy, Python lint/types,
  typos, actionlint and taplo pass. The consolidated report owns hashes and limits.

Hosted aggregate evidence remains incomplete: PR #171 last reported billing/
spending refusal. Do not poll the unchanged account failure or claim zero-step
jobs tested this candidate. Completion assessment has zero invalid/stale rows;
its exit 1 is the expected incomplete-roadmap result.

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
admits DJJ's 0.03 Hz / 2/5 response under explicit /4. The [lossless compact /3 export](evidence/reports/2026-10-06-compact-physical-continuous-development-export.md)
retains the original fifteen-minute block in 100,880,804 bytes under the unchanged
128 MiB limit. Independent arrays/transfer/timing and byte repeat pass; five
partial-boundary refusals remain. Its 44 selected-phase seams split 45 segments;
14,900 of 43,468 valid vectors remain after unchanged edge exclusions, below the
30,000 floor. Clock accuracy is unknown; full physical Gate A remains open.

Current private census root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/candidate-proximity-development-20261005.
Inspection root: C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/candidate-census-inspection-development-20261006,
entry packet-v2/index.html. The packet report owns 13 authored checks, 188 artifact
and local-link checks, preserved version 1 and all source/execution hashes.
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
retention remain open in SC-SP-06/SC-RA-12. Matrix: 97 total / 96 required,
software complete false.

Next inspect and bound selected-grid continuity across the observed phase seams,
then qualify prefix, packetization, gap/restart and station-order behavior with
unchanged criteria. Human labels remain an external SC-SP-01 dependency;
protected selection stays behind Gate B/frozen criteria.
