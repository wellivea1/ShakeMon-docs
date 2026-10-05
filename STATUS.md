# Project status — 2026-10-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

The Rust lifecycle ledger now retains each complete revision batch and checkpoint
in one immutable hash-linked commit. Startup replays commands and compares both
outputs before adopting state, checks an externally retained acknowledgement
anchor and records clock-epoch expiry as a new commit. A bounded storage worker
provides explicit pressure/failure results and drains accepted work on close.
[ADR-0085](decisions/0085-atomic-lifecycle-ledger-commits.md) owns that subset.
Scientific association, backend adoption, full decision products and retention
continuation remain open. Windows directory/power-loss qualification is absent.

Main/supplemental comparisons pass on 1,151,069 eligible samples with zero
tolerance violations and zero best-lag offset. All 33 development objects were
rehashed and all 86 prior artifacts remain unchanged. Gate A remains insufficient
for exact-source impulsive morphology provenance; detector tuning stays gated.

Source branch: codex/steim-initial-difference. Source commit
5bdeb0d37c727b7563918342ac2ae96ed258d84c; source worktree clean.
No push or merge was performed.
The current chat's campaign goal remains active.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 26 partial / 49 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission with independent sample references |
| Conditioned-count lineage | Decoder identity, hashes, resets and compatible readers implemented |
| Gate A / C1 | Numerical comparison and automated inspection renewed; morphology insufficient / C1 not run |
| Station detection/picking | Engineering paths; thresholds unselected |
| Event lifecycle | Core owner and immutable ledger pass; association/backend integration pending |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-05:

- source commit: 5bdeb0d37c727b7563918342ac2ae96ed258d84c;
- tested tree: 6fee21d96efe0a027c491f3002a01023a6d7ae94; the commit was
  authored after the passing working-tree aggregate, with the same source tree;
- cargo xtask ci: pass; 1,833 Rust tests, 335 selected locked Python tests,
  one registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/event-lifecycle-ledger-ci-20261005.log;
  SHA-256 d4dd1bfef001432d642200471dc67af896e2352f1a13451100ff2549be091e05;
- focused checks: 24 core/ledger tests, including atomic replacement, lost
  acknowledgements, corrupted history/checkpoint/anchors, quotas, writer locks,
  blocked-worker pressure, immutable old bytes and actual child-process exit;
- formatting, strict Clippy, doctests/Rustdoc, dependency policy, Python
  lint/types, typos, actionlint and taplo pass.

The prior decoder-lineage comparison and rustls repair remain in the
[consolidated result](evidence/reports/2026-10-04-qualified-count-decoder-lineage-development.md).
No waveform/DSP or scientific performance claim is made by this increment.
Evidence class is fixed per owner. Receipts expose completed flush calls:
Windows file flush succeeds while directory durability remains unqualified.
The process/fault tests do not establish physical power-loss qualification.

Hosted aggregate evidence remains incomplete: the last recorded PR #171
annotation reported billing/spending refusal. Do not poll the unchanged account
failure or claim zero-step jobs tested the current candidate.

## Scientific cursor and exact blockers

The [Steim correction](evidence/reports/2026-09-08-steim-decoder-correction.md)
owns 33 authored positive, 18 malformed and 13 natural records / 6,520 samples
checked with libmseed 3.5.4 and applicable ObsPy 1.5.0. Current decoding identifies
miniseed-rs/0.2.1+eew-preflight/2+eew-steim/1; explicit legacy reproduction remains.
[ADR-0084](decisions/0084-versioned-project-owned-steim-decoding.md) owns that boundary.

The renewed conditioning reference uses admitted counts and independently
realizes the SOS filter in SciPy; it does not decode all waveforms independently.
Ownership, native times, eligibility and continuity match retained legacy outputs
while decoded/conditioned values change. Old frozen results and the
[old anchor review](evidence/reports/2026-09-05-first-sample-anchor-development-review.md)
remain historical evidence for legacy admission.

The exact CI.PASC.00.HHZ emergent provider reference is retained. The prior
29-file search found no exact target impulsive reference. The new bounded
32-file search retained 108,931 bytes and found no PASC/GSC references, as
recorded in the [consolidated result](evidence/reports/2026-10-04-qualified-count-decoder-lineage-development.md#bounded-morphology-metadata-follow-up--2026-10-05).
Different channels/locations cannot supply that label. Renewed plots assign no
morphology or phase labels. Required evidence is an exact impulsive arrival with
defensible source provenance, or qualified classification of an existing exact
source case. Threshold selection and protected evaluation remain gated.

France normalization has 1,236 samples matching ObsPy after the decoder repair.
Physical calibration still reports response_unit_chain_mismatch. No detector
accuracy, latency, prospective operation or independent human review is
established by these input/reference checks.

Fresh private development directory:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/qualified-count-decoder-development-20261004.
The consolidated result owns execution, manifest/result, compatibility, review
and comparison identities. Provider rights/retention and split roles are unchanged;
no protected access or redistribution occurred.

## Development acquisition and standing lanes

- The last bounded EPOS-France daemon run remains the September 8 development
  capture: three raw records / 1,560 bytes, one metadata snapshot and three pinned
  receipts. Raw read-back and metadata wiring pass; old receipts remain retained.
- Receipt UTC remains unqualified. Clock offset/uncertainty and trusted age are
  unknown; complete exposure and latency are not claimed. This run does not
  establish standing-lane health.
- EPOS-France use remains under its existing CC BY 4.0/provider record;
  attribution: Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR. The consolidated
  development result retains SCEDC's separate source-terms identity.
- Registered RT0 remains blocked by independent review, host/clock remediation
  and activation: [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  and [host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
  No host remediation or new provider run occurred in this increment.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

SC-SP-06 and SC-RA-12 are partial: core bookkeeping and lifecycle retention
exist; scientific association, backend adoption and full decision products
remain incomplete. SC-WN-01 and SC-SP-01 remain
partial. Matrix assessment: 97 total / 96 required, zero invalid/stale rows,
software complete false. The full campaign stays active.

Next integrate lifecycle ledger ownership, creation registration, acknowledged
anchor retention and recovery with the headless backend. Keep raw capture and
semantic decisions separate and source/location products unavailable until
scientific producers supply them. Preserve the event/alert-action boundary.
Gate A still needs exact-source morphology provenance or qualified classification;
no C1/H2 claim, detector tuning or protected-threshold relaxation is authorized.
