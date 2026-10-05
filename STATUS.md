# Project status — 2026-10-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. Sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

DJJ's exact provider P/onset-i reference is retained. All 440 additional-profile
records now match current Rust, libmseed and ObsPy; 445 natural records / 182,088
samples including controls have exact values/identity/time agreement. Explicit
count development pipeline /3 adds only that header signature; frozen six-profile
classifiers and default v1/v2 behavior remain. Two fresh natural comparisons pass
on 108,000 eligible samples with zero tolerance violations and zero lag.
Fourteen plots were inspected as automated implementation inspection, not human,
blinded or independent review. Original acquisition artifacts/objects remain intact.
[Consolidated acquisition, qualification and DSP evidence](evidence/reports/2026-10-05-impulsive-source-development-admission.md)
owns identities, failed retries, clock/class limits and the current comparisons.
Gate A still needs the consolidated consumed-scope audit across GSC/PASC/DJJ;
no detector tuning, protected evaluation or new acquisition occurred.

The backend retains registered lifecycle ownership and immutable restart history;
[ADR-0085](decisions/0085-atomic-lifecycle-ledger-commits.md) owns its limits.
Scientific association, source/protocol/full decision products and retention
continuation remain open. Windows directory/power-loss qualification is absent.
Explicit lifecycle startup enables offline bookkeeping, not warnings.

Source branch: codex/steim-initial-difference. Source commit
ddf67b09f7535849ef2efce1c05e46b451d9413c; source worktree clean.
No push or merge was performed. The campaign goal remains active.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 26 partial / 49 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission with independent sample references |
| Conditioned-count lineage | Decoder identity, hashes, resets and compatible readers implemented |
| Gate A / C1 | Natural comparisons pass; consolidated current consumed-scope audit pending / C1 not run |
| Station detection/picking | Engineering paths; thresholds unselected |
| Event lifecycle | Registered backend ownership/restart pass; scientific association/source products pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-05:

- source commit: ddf67b09f7535849ef2efce1c05e46b451d9413c;
- tested/committed tree: 39c74f057668b270bf311d38efaa1c486cecd0a3;
- cargo xtask ci: pass; 1,843 Rust tests, 337 selected locked Python tests,
  one registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/djj-profile97-final-ci-20261005.log;
  SHA-256 87f5b265869417ed6f295cb6183240350ef544588d41e9318506cb661ddb775f;
- focused checks: 13 core count tests, one header-classifier regression and
  18 development Python tests; explicit profile scope, frozen/default refusals,
  anchored packetization/prefix/station order/restart/reset and failure atomicity;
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
provenance. DJJ's new profile is independently decoded and qualified, with consumed-path
comparison and automated inspection. Consolidate current /3 scope next; no new
morphology classification is inferred from waveforms.
No C1/H2 claim or protected-threshold relaxation is authorized.

France normalization has 1,236 samples matching ObsPy after the decoder repair.
Physical calibration still reports response_unit_chain_mismatch. No detector
accuracy, latency, prospective operation or independent human review is established.

Fresh private DJJ development root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/qualified-count-impulsive-development-20261005.
The report owns acquisition/raw-reference/export/comparison/inspection hashes.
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
with passing qualified /3 comparisons; consolidated scope audit remains. SC-SP-06/SC-RA-12
remain partial for scientific source/protocol/full decision products and retention.
Matrix: 97 total / 96 required, zero invalid/stale rows, software complete false.

Next reconcile/replay the prior GSC/PASC main and supplemental inputs under /3
where required; audit document 10 against the declared consumed representation
and record a scoped Gate A verdict in the consolidated report. Tuning stays gated.
