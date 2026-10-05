# Project status — 2026-10-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. Sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

The exact CI.DJJ.--.HHZ provider P/onset-i reference for event 37829088 is now
bound to fresh private waveforms and metadata. Acquisition retrieved five
objects / 45,396,095 bytes; all receipt hashes match. Metadata admission resolves
64,508 records uniquely. Development replay supports explicit one-station input
and independently metadata-bound units; frozen registered defaults remain.
Whole-object qualification rejects 440 vertical records with a new header form:
blockette 1001 microsecond octet 97. The exporter emits no production bundle.
[Acquisition, tooling and rejection evidence](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
owns exact identities, source choice, scope and next qualification boundary.
Gate A remains insufficient; no detector tuning or new natural comparison ran.

The backend retains registered lifecycle ownership and immutable restart history;
[ADR-0085](decisions/0085-atomic-lifecycle-ledger-commits.md) owns its limits.
Scientific association, source/protocol/full decision products and retention
continuation remain open. Windows directory/power-loss qualification is absent.
Explicit lifecycle startup enables offline bookkeeping, not warnings.

Source branch: codex/steim-initial-difference. Source commit
e9bdb489c42ef4ffa225943293c6e6e7d2ff0e10; source worktree clean.
No push or merge was performed. The campaign goal remains active.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 26 partial / 49 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission with independent sample references |
| Conditioned-count lineage | Decoder identity, hashes, resets and compatible readers implemented |
| Gate A / C1 | Prior numerical comparison passes; new exact impulsive source needs qualification/inspection / C1 not run |
| Station detection/picking | Engineering paths; thresholds unselected |
| Event lifecycle | Registered backend ownership/restart pass; scientific association/source products pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-05:

- source commit: e9bdb489c42ef4ffa225943293c6e6e7d2ff0e10;
- tested/committed tree: 246b1c29ae0ed47c56ada0aedad602c157ce0c44;
- cargo xtask ci: pass; 1,842 Rust tests, 336 selected locked Python tests,
  one registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/djj-development-ci-20261005.log;
  SHA-256 88871dd8bed4d9b551fc05f26f620fc8ebd254ddd076ff0926e76c220bb99b6f;
- focused checks: five Rust configuration and 17 development Python tests;
  actual single-station export/reference, wrong-unit rejection, frozen defaults,
  declared-source/claim/split failures, deterministic output and no-clobber;
- formatting, strict Clippy, doctests/Rustdoc, dependency policy, Python
  lint/types, typos, actionlint and taplo pass.

Hosted aggregate evidence remains incomplete: the last recorded PR #171
annotation reported billing/spending refusal. Do not poll the unchanged account
failure or claim zero-step jobs tested this candidate.

## Scientific cursor and exact blockers

The [Steim correction](evidence/reports/2026-09-08-steim-decoder-correction.md)
owns 33 authored positive, 18 malformed and 13 natural records / 6,520 samples
checked with libmseed 3.5.4 and applicable ObsPy 1.5.0. Current admission identifies
miniseed-rs/0.2.1+eew-preflight/2+eew-steim/1; explicit legacy readers remain.
[ADR-0084](decisions/0084-versioned-project-owned-steim-decoding.md) owns that boundary.

The [renewed main/supplemental comparison](evidence/reports/2026-10-04-qualified-count-decoder-lineage-development.md)
passes on 1,151,069 eligible samples with zero tolerance violations and zero
best-lag offset. Its SciPy reference uses admitted counts rather than independently
decoding every waveform. Old objects/results remain retained. Twenty-two plots
supply automated/implementer inspection, not independent human classification.
The exact PASC00 emergent reference and new DJJ impulsive reference have provider
provenance. DJJ's new profile still needs independent decoding and qualification,
then consumed-path comparison and inspection; morphology is not promoted yet.
No C1/H2 claim or protected-threshold relaxation is authorized.

France normalization has 1,236 samples matching ObsPy after the decoder repair.
Physical calibration still reports response_unit_chain_mismatch. No detector
accuracy, latency, prospective operation or independent human review is established.

Fresh private DJJ development root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/qualified-count-impulsive-development-20261005.
The report owns request/manifest/receipt/metadata/reference/configuration hashes.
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

SC-WN-01/SC-SP-01 remain partial: exact impulsive-source provenance is retained,
but profile qualification and consumed-path review remain. SC-SP-06/SC-RA-12
remain partial for scientific source/protocol/full decision products and retention.
Matrix: 97 total / 96 required, zero invalid/stale rows, software complete false.

Next independently decode representative retained DJJ records with microsecond
octet 97; add only justified development qualification, preserving frozen
EXP-0017 profiles, and replay/inspect in a fresh private output directory.
