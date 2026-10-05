# Project status — 2026-10-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The sequence remains in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Decoder lineage is bound into qualified-count public/streaming bases, basis
hashes and reset logic. Legacy/current transitions restart causal state, warmup
and first-sample anchoring. Released bases without the field remain readable
with unknown decoder lineage. The corrected comparison and renewed 22-plot
inspection are in the [consolidated result](evidence/reports/2026-10-04-qualified-count-decoder-lineage-development.md).

Main/supplemental comparisons pass on 1,151,069 eligible samples with zero
tolerance violations and zero best-lag offset. All 33 development objects were
rehashed and all 86 prior artifacts remain unchanged. Gate A remains insufficient
for exact-source impulsive morphology provenance; detector tuning stays gated.

Source branch: codex/steim-initial-difference. Source commit
9d8f835ed2e4bdfc9ee5b946c863bb8322e9a313; source worktree clean.
No push or merge was performed. The current chat's campaign goal remains active.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 25 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Waveform input | Corrected versioned Steim admission with independent sample references |
| Conditioned-count lineage | Decoder identity, hashes, resets and compatible readers implemented |
| Gate A / C1 | Numerical comparison and automated inspection renewed; morphology insufficient / C1 not run |
| Station detection/picking | Engineering paths; thresholds unselected |
| Live development capture | Bounded raw capture, HTTPS metadata admission and pinned receipts implemented |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-10-05:

- source commit: 9d8f835ed2e4bdfc9ee5b946c863bb8322e9a313;
- tree: 86b84d782098a76b3045826996bbbb924d69f199;
- cargo xtask ci: pass; 1,809 Rust tests, 335 selected locked Python tests,
  one registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0; one test worker;
- log: target/validation/decoder-lineage-final-ci-20261005.log;
  SHA-256 904196cdc4f8fb76f0522f4b5c2246e7a95c279298a08b73c3e446973d30bed0;
- focused checks: 12 count-input Rust tests, 25 combined Python development/count
  tests, 16 development tests after the test-import fix, strict Clippy/types/lint,
  and 28 TLS/HTTPS integration tests.

The first aggregate exposed RUSTSEC-2026-0285 in rustls 0.23.42; the dependency
is pinned to patched 0.23.45, with both lockfiles updated and no advisory exemption.
A subsequent test-only typing error was corrected. Failed logs and the final
pass are retained in the consolidated result. Count/DSP processing is unchanged
by the TLS update; the development replay performs no provider contact.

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
bounded 29-file search found no exact target impulsive reference; different
channels/locations cannot supply that label. Renewed plots assign no morphology
or phase labels. Required evidence is an exactly admitted impulsive arrival with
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

Decoder lineage, compatible reading, renewed development comparison and the
required TLS dependency repair are implemented, checked and committed. SC-WN-01
and SC-SP-01 remain partial. Matrix assessment: 97 total / 96 required,
zero invalid/stale rows, software complete false. The full campaign remains active.

Resolve Gate A's exact-source impulsive morphology provenance gap using bounded
permitted development evidence or qualified classification. If the needed input
is externally unavailable, continue independent record/state-machine engineering
under planning/03 without claiming C1/H2, relaxing criteria or tuning detectors.
