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
No detector tuning, protected evaluation or new acquisition occurred.

The backend retains registered lifecycle ownership and immutable restart history;
[ADR-0085](decisions/0085-atomic-lifecycle-ledger-commits.md) owns its limits.
Scientific association, source/protocol/full decision products and retention
continuation remain open. Windows directory/power-loss qualification is absent.
Explicit lifecycle startup enables offline bookkeeping, not warnings.

Source branch: codex/steim-initial-difference. Source commit
525c1eba3c2ebdc233a90bbe64d3c950c83cd0fe; source worktree clean.
No push or merge was performed. The campaign goal remains active.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 26 partial / 49 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission with independent sample references |
| Conditioned-count lineage | Decoder identity, hashes, resets and compatible readers implemented |
| Gate A / C1 / Gate B | Scoped /3 development pass / not run / not assessed |
| Station detection/picking | Engineering paths; thresholds unselected; continuous evaluation next |
| Event lifecycle | Registered backend ownership/restart pass; scientific association/source products pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-05:

- source commit: 525c1eba3c2ebdc233a90bbe64d3c950c83cd0fe;
- tested/committed tree: 74a69db8f84d700f87fcb5429748dc14e9dd85f8;
- cargo xtask ci: pass; 1,844 Rust tests, 337 selected locked Python tests,
  one registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/gate-a-v3-final-ci-20261005.log;
  SHA-256 2311f22e9753fd99e02e9f6a9279c39a57c37201a6a1643b7eeb2df5e87ffc9b;
- focused checks: 14 core count tests, four station integration tests and strict
  core/station Clippy; actual /3 packetization/prefix/station order/restart/reset,
  late-clock atomicity, adapter identity/initialization refusal and candidate lineage;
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

Fresh private audit root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/qualified-count-gate-a-v3-development-20261005.
The report owns acquisition/reference/export/comparison/inspection/audit hashes.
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
qualification and continuous detector/picker evaluation remain. SC-SP-06/SC-RA-12
remain partial for scientific source/protocol/full decision products and retention.
Matrix: 97 total / 96 required, zero invalid/stale rows, software complete false.

Next evaluate the existing transparent candidate methods on continuous
chronological primary-development exposure within the declared Gate A scope,
retaining unmatched candidates, coverage/reset/health accounting and exact
provider references. Picking requires its own consumed-path qualification;
protected comparison remains behind Gate B and frozen criteria.
