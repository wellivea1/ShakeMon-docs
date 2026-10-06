# Project status — 2026-10-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. Sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Gate A **passes within the declared development scope**: native 100 Hz observed
vertical digital counts for GSC/PASC/DJJ, first-sample constant prehistory,
seven exact profiles, explicit core/station /3. The consolidated audit records
1,315,382 numerical comparison rows, zero tolerance violations and zero lag;
these are not unique continuous exposure. A natural 2.37-second header gap remains
empty and restarts anchor/warmup. Current /3 streaming/restart/rollback tests and
the opt-in station adapter pass. Automated implementation inspection is recorded;
no human, blinded or independent review is claimed. C1 is not run; Gate B is not
assessed. [Consolidated scope, audit and evidence](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
owns identities, limits, initial failures and unchanged historical results.
The [reference/exposure join](evidence/reports/2026-10-05-primary-reference-exposure-join.md)
now records actual per-method readiness and provider phase provenance. The first
DJJ hour retains all previous frames/totals and 5/28 unreviewed candidates; its
two catalog events have no exact vertical reference. The complete 17:00 hour
yields 6/54 candidates and joins one uncertain DJJ P reference to quiet,
characteristic-available DetectOnly state. All 93 candidate records remain
unreviewed/unmatched. A 2,708-byte bounded metadata GET fills one missing phase;
waveforms and old results are unchanged. No accuracy, timing-match success,
false-pick rate, threshold tuning or protected evaluation is claimed. The
[original pilot](evidence/reports/2026-10-05-continuous-candidate-development-pilot.md)
owns reset-heavy first-hour exposure and independent native-boundary references.

The backend's [acknowledged event view](decisions/0087-acknowledged-lifecycle-client-view.md)
preserves complete replacements, allocator/pruning, recorded leases and explicit
degradation across deltas/reconnect, with background expiry and bounded transport.
[Immutable event history](decisions/0085-atomic-lifecycle-ledger-commits.md) and
[eight-journal continuation](decisions/0086-bounded-immutable-lifecycle-continuation.md)
retain old bytes and anchors. A separate bounded Rust local-decision owner now
implements issue/update/escalate/downgrade, target-set expansion/contraction,
cancellation and expiry under [ADR-0088](decisions/0088-independent-local-decision-lifecycle.md).
Caller references and fixed episode policy/class survive atomic rejection,
clock-free inspection and conservative epoch recovery independently of events.
The [immutable decision ledger](decisions/0089-immutable-local-decision-ledger.md)
stores revision/checkpoint commits with anchored replay and bounded storage/queue.
[Registered backend ownership](../crates/eew-backend/src/decision.rs) now retains
complete acknowledgement history and adopts exact receipts after verified restart.
Faults preserve the prior cache; background expiry/process recovery pass authored
checks, including an incomplete client frame. Explicit offline
[daemon ownership](../apps/eewd/src/serve/decision.rs) and [anchored CLI inspection](../apps/eewctl/tests/decision_inspect.rs)
now preserve registered history, full-capacity reads and verified tails. Client
projection now carries complete acknowledged decision checkpoints through one
combined event/decision delta, catch-up and reconnect. Canonical typed readers
reject corruption and qualification inflation; recorded actions, references,
clocks and degradation reach the accessible Products view. Resource-bounded
views retain metadata and recover when space returns without idle revisions.
Reference-content verification, policy evaluation/hysteresis, full scientific
products and delivery remain open. No protective action is enabled.

Source branch: codex/steim-initial-difference. Source commit
c0ff6bfeae4022fbf93493ec5817d36e03372dfd; source worktree clean.
No push or merge was performed. The campaign goal remains active.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 29 partial / 46 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission with independent sample references |
| Conditioned-count lineage | Decoder identity, hashes, resets and compatible readers implemented |
| Gate A / C1 / Gate B | Scoped /3 development pass / not run / not assessed |
| Station detection/picking | Two-method readiness/reference join and 93-record census plan; actual review/calibration pending |
| Event lifecycle | Acknowledged client view/background expiry and immutable restart/continuation; scientific products pending |
| Decision lifecycle | Registered daemon/ledger, acknowledged protocol/client view, background expiry and anchored CLI inspection; content verification/policy/delivery pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/scientific policy/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-05:

- source commit: c0ff6bfeae4022fbf93493ec5817d36e03372dfd;
- tested/committed tree: a3f6cffe14d27d20d7c580fd181928ea776615b4;
- cargo xtask ci: pass; 1,931 nextest tests, one doctest, 357 selected locked Python tests,
  one registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/decision-view-final-ci-20261005.log;
  SHA-256 0a9d34abe997c884296a6b5928051275feb1ec7afd50104e9f47fb80b315e4d1;
- focused checks: eight new backend view cases and two typed/accessibility cases
  cover exact checkpoints, pre-acknowledgement exclusion, combined deltas,
  reconnect/pruning, clock/storage/mode degradation and publication recovery.
  Extended daemon/partial-frame checks read the published expired owner. Legacy
  snapshot fingerprints are reproduced after removing only the new advertisement;
- formatting, strict Clippy, doctests/Rustdoc, dependency policy, Python
  lint/types, typos, actionlint and taplo pass.

Hosted aggregate evidence remains incomplete: the last recorded PR #171
annotation reported billing/spending refusal. Do not poll the unchanged account
failure or claim zero-step jobs tested this candidate.

## Scientific cursor and exact blockers

The [Steim correction](evidence/reports/2026-09-08-steim-decoder-correction.md)
owns the versioned current decoder and independent authored/natural references;
[ADR-0084](decisions/0084-versioned-project-owned-steim-decoding.md) owns that boundary.
The current audit replays the prior GSC/PASC main/supplement under /3 and retains
all old results. DJJ's 445 records / 182,088 samples and two natural-gap records /
942 samples match current Rust, libmseed and ObsPy. Provider onset-e/onset-i
references remain uncertain provenance. PASC's emergent reference is inside a
warmup exclusion; no detection success is inferred. Natural gap cause is unknown.

Gate A excludes /3 zero-state, other rates/float samples, unknown profiles,
unsupported metadata, physical/vector paths, response removal, resampling,
learned/geodetic tracks and P/S picking. No detector accuracy, selected threshold,
latency, C1/H2, protected comparison or prospective claim is established.
France normalization has 1,236 samples matching ObsPy after the decoder repair;
physical calibration still reports response_unit_chain_mismatch.

Fresh private candidate root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/primary-reference-exposure-development-20261005.
Reports own acquisition/reference/export/comparison/inspection/audit hashes.
Provider terms and development splits remain; no protected access or redistribution.

## Development acquisition and standing lanes

- Last bounded EPOS-France daemon run remains September 8: three raw records /
  1,560 bytes, one metadata snapshot and three pinned receipts. Raw read-back
  and metadata wiring pass. Receipt UTC remains unqualified; trusted age,
  offset/uncertainty and complete exposure are unknown. Standing health is absent.
- EPOS-France retains CC BY 4.0/provider attribution: Epos-France (1962), RLBP,
  DOI 10.15778/RESIF.FR. SCEDC has its separate private source-terms identity.
- Registered RT0 remains blocked by independent review, host/clock remediation
  and activation: [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  and [host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
  No host remediation or new live provider run occurred in this increment.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

SC-WN-01/SC-SP-01 remain partial: consumed-count Gate A passes, broader physical
qualification and labelled detector/picker evaluation remain. SC-SP-06/SC-RA-12
remain partial for scientific source/protocol/full decision products and broader retention.
Matrix: 97 total / 96 required, zero invalid/stale rows, software complete false.

Next record provisional development warning-budget, timing/matching and duplicate
criteria for the retained continuous candidates. Broader exposure and actual
candidate review remain necessary. Picking needs consumed-path qualification;
protected comparison remains behind Gate B and frozen criteria.
